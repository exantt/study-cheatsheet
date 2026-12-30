import { createRequire } from 'node:module';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');

const require = createRequire(path.join(projectRoot, 'package.json'));
const katex = require('katex');
const esbuild = require('esbuild');

const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'study-cheatsheet-verify-'));
const locales = ['en', 'tr', 'ru'];
const CYRILLIC_RE = /[А-Яа-яЁё]/;

const errors = [];
const warnings = [];
const loadedData = {};

function scanDirForCyrillic(dirPath, label) {
  const entries = fs.readdirSync(dirPath, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      scanDirForCyrillic(full, `${label}/${entry.name}`);
    } else if (entry.name.endsWith('.ts')) {
      const content = fs.readFileSync(full, 'utf8');
      const lines = content.split(/\r?\n/);
      lines.forEach((line, idx) => {
        if (CYRILLIC_RE.test(line)) {
          errors.push(`[Cyrillic in ${label}/${entry.name}:${idx + 1}] ${line.trim().slice(0, 140)}`);
        }
      });
    }
  }
}

try {
  // 1. Ensure non-Russian UI and course data contain zero stray Cyrillic characters
  for (const loc of ['en', 'tr']) {
    const uiFile = path.join(projectRoot, `src/i18n/${loc}.ts`);
    const uiContent = fs.readFileSync(uiFile, 'utf8');
    uiContent.split(/\r?\n/).forEach((line, idx) => {
      if (CYRILLIC_RE.test(line)) {
        errors.push(`[Cyrillic in i18n/${loc}.ts:${idx + 1}] ${line.trim().slice(0, 140)}`);
      }
    });
    scanDirForCyrillic(path.join(projectRoot, `src/data/locales/${loc}`), `data/locales/${loc}`);
  }

  // 2. Bundle and import each locale module via esbuild into an OS temp folder
  for (const loc of locales) {
    const outFile = path.join(tempDir, `bundle_${loc}.mjs`);
    await esbuild.build({
      entryPoints: [path.join(projectRoot, `src/data/locales/${loc}/index.ts`)],
      bundle: true,
      format: 'esm',
      outfile: outFile,
      platform: 'node',
    });
    const mod = await import(pathToFileURL(outFile).href);
    loadedData[loc] = mod[`${loc}CourseData`];
  }

  let grandTotalFormulas = 0;

  // 3. Validate KaTeX syntax, balanced delimiters, source fields, and example counts
  for (const loc of locales) {
    const data = loadedData[loc];
    if (!data) {
      errors.push(`[Missing export] ${loc}CourseData`);
      continue;
    }

    let locExamples = 0;
    let locFormulas = 0;
    const seenIds = new Set();

    function checkLatex(latex, ctx, displayMode = false) {
      locFormulas += 1;
      grandTotalFormulas += 1;
      try {
        katex.renderToString(latex, {
          displayMode,
          throwOnError: true,
          strict: (errorCode, errorMsg) => {
            if (errorCode === 'unicodeTextInMathMode') {
              warnings.push(`[${loc} unicodeText] ${ctx}: ${errorMsg}`);
              return 'ignore';
            }
            return 'ignore';
          },
        });
      } catch (err) {
        errors.push(`[${loc} KaTeX] ${ctx}: ${err.message}\n   LaTeX: ${latex}`);
      }
    }

    function checkProse(text, ctx) {
      let i = 0;
      let boldCount = 0;
      while (i < text.length) {
        if (text[i] === '\\' && (text[i + 1] === '$' || text[i + 1] === '*')) {
          i += 2;
          continue;
        }
        if (text[i] === '$' && text[i + 1] === '$') {
          const end = text.indexOf('$$', i + 2);
          if (end === -1) {
            errors.push(`[${loc} Unbalanced $$] ${ctx}: ${text}`);
            return;
          }
          checkLatex(text.slice(i + 2, end).trim(), `${ctx} ($$)`, true);
          i = end + 2;
          continue;
        }
        if (text[i] === '$') {
          const end = text.indexOf('$', i + 1);
          if (end === -1) {
            errors.push(`[${loc} Unbalanced $] ${ctx}: ${text}`);
            return;
          }
          checkLatex(text.slice(i + 1, end).trim(), `${ctx} ($)`, false);
          i = end + 1;
          continue;
        }
        if (text[i] === '*' && text[i + 1] === '*') {
          boldCount += 1;
          i += 2;
          continue;
        }
        i += 1;
      }
      if (boldCount % 2 !== 0) {
        errors.push(`[${loc} Unbalanced **] ${ctx}: ${text}`);
      }
    }

    for (const topic of data.topics) {
      if (topic.examples.length !== topic.totalLectureExamples) {
        errors.push(
          `[${loc} Count mismatch] ${topic.id}: examples=${topic.examples.length}, total=${topic.totalLectureExamples}`,
        );
      }
      checkProse(topic.title, `${topic.id}.title`);
      checkLatex(topic.generalFormLatex, `${topic.id}.generalFormLatex`, false);
      checkLatex(topic.previewExampleLatex, `${topic.id}.previewExampleLatex`, false);
      topic.algorithm.forEach((s, i) => checkProse(s, `${topic.id}.algorithm[${i}]`));
      topic.theory.forEach((b, i) => {
        checkProse(b.heading, `${topic.id}.theory[${i}].heading`);
        checkProse(b.body, `${topic.id}.theory[${i}].body`);
        if (b.formula) checkLatex(b.formula, `${topic.id}.theory[${i}].formula`, true);
        b.bullets?.forEach((bl, j) => checkProse(bl, `${topic.id}.theory[${i}].bullets[${j}]`));
        b.table?.headers.forEach((h, j) =>
          checkProse(h, `${topic.id}.theory[${i}].table.headers[${j}]`),
        );
        b.table?.rows.forEach((r, ri) =>
          r.forEach((c, ci) => checkProse(c, `${topic.id}.theory[${i}].table[${ri}][${ci}]`)),
        );
        if (b.callout) checkProse(b.callout.text, `${topic.id}.theory[${i}].callout`);
      });

      for (const ex of topic.examples) {
        locExamples += 1;
        if (seenIds.has(ex.id)) {
          errors.push(`[${loc} Duplicate ID] ${ex.id}`);
        }
        seenIds.add(ex.id);
        if (ex.source.includes('$')) {
          errors.push(`[${loc} Raw $ in source] ${ex.id}: ${ex.source}`);
        }
        checkProse(ex.problem, `${ex.id}.problem`);
        checkLatex(ex.problemMath, `${ex.id}.problemMath`, true);
        ex.steps.forEach((st, si) => {
          checkProse(st.title, `${ex.id}.steps[${si}].title`);
          checkProse(st.explanation, `${ex.id}.steps[${si}].explanation`);
          if (st.math) checkLatex(st.math, `${ex.id}.steps[${si}].math`, true);
        });
        checkLatex(ex.answerMath, `${ex.id}.answerMath`, true);
        if (ex.note) checkProse(ex.note, `${ex.id}.note`);
      }
    }

    console.log(
      `[${loc}] branches=${data.branches.length}, topics=${data.topics.length}, examples=${locExamples}, formulas=${locFormulas}`,
    );
  }

  // 4. Structural parity check against Russian baseline (or English if preferred)
  const baseline = loadedData.ru;
  if (baseline) {
    for (const loc of ['en', 'tr']) {
      const cur = loadedData[loc];
      if (!cur) continue;
      const baseBranchIds = baseline.branches.map((b) => b.id).join(',');
      const curBranchIds = cur.branches.map((b) => b.id).join(',');
      if (baseBranchIds !== curBranchIds) {
        errors.push(`[Parity branches] ${loc}: expected ${baseBranchIds}, got ${curBranchIds}`);
      }
      if (baseline.topics.length !== cur.topics.length) {
        errors.push(
          `[Parity topics length] ${loc}: expected ${baseline.topics.length}, got ${cur.topics.length}`,
        );
      } else {
        for (let i = 0; i < baseline.topics.length; i++) {
          const bt = baseline.topics[i];
          const ct = cur.topics[i];
          if (bt.id !== ct.id) {
            errors.push(`[Parity topic id] ${loc}[${i}]: expected ${bt.id}, got ${ct.id}`);
            continue;
          }
          if (bt.examples.length !== ct.examples.length) {
            errors.push(
              `[Parity examples length] ${loc}.${ct.id}: expected ${bt.examples.length}, got ${ct.examples.length}`,
            );
            continue;
          }
          for (let j = 0; j < bt.examples.length; j++) {
            if (bt.examples[j].id !== ct.examples[j].id) {
              errors.push(
                `[Parity example id] ${loc}.${ct.id}[${j}]: expected ${bt.examples[j].id}, got ${ct.examples[j].id}`,
              );
            }
          }
          if (bt.theory.length !== ct.theory.length) {
            errors.push(
              `[Parity theory blocks] ${loc}.${ct.id}: expected ${bt.theory.length}, got ${ct.theory.length}`,
            );
          }
          if (bt.algorithm.length !== ct.algorithm.length) {
            errors.push(
              `[Parity algorithm steps] ${loc}.${ct.id}: expected ${bt.algorithm.length}, got ${ct.algorithm.length}`,
            );
          }
        }
      }
    }
  }

  console.log(`Grand total KaTeX formulas verified: ${grandTotalFormulas}`);
  console.log(`Unicode-text-in-math warnings (non-fatal): ${warnings.length}`);
  console.log(`Errors found: ${errors.length}`);

  if (errors.length > 0) {
    console.log(errors.slice(0, 80).join('\n'));
    if (errors.length > 80) console.log(`... and ${errors.length - 80} more`);
    process.exitCode = 1;
  }
} finally {
  fs.rmSync(tempDir, { recursive: true, force: true });
}
