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
const PDF_REF_RE = /\.pdf\b|sourcePdf/i;

const SUBJECT_DATASETS = [
  {
    id: 'difeq',
    entryFor: (loc) => `src/data/locales/${loc}/index.ts`,
    exportFor: (loc) => `${loc}CourseData`,
    baseline: 'ru',
  },
  {
    id: 'thermodynamics',
    entryFor: (loc) => `src/data/subjects/thermodynamics/locales/${loc}/index.ts`,
    exportFor: (loc) => `${loc}ThermoData`,
    baseline: 'en',
  },
];

const errors = [];
const warnings = [];

function scanDirForCyrillic(dirPath, label) {
  if (!fs.existsSync(dirPath)) return;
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

function scanDirForPdfRefs(dirPath, label) {
  if (!fs.existsSync(dirPath)) return;
  const entries = fs.readdirSync(dirPath, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      scanDirForPdfRefs(full, `${label}/${entry.name}`);
    } else if (entry.name.endsWith('.ts') || entry.name.endsWith('.tsx')) {
      const content = fs.readFileSync(full, 'utf8');
      const lines = content.split(/\r?\n/);
      lines.forEach((line, idx) => {
        if (PDF_REF_RE.test(line)) {
          errors.push(`[PDF ref in ${label}/${entry.name}:${idx + 1}] ${line.trim().slice(0, 140)}`);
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
    scanDirForCyrillic(
      path.join(projectRoot, `src/data/subjects/thermodynamics/locales/${loc}`),
      `data/subjects/thermodynamics/locales/${loc}`,
    );
  }

  // 1b. Ensure zero .pdf filenames or sourcePdf references remain in UI/data
  scanDirForPdfRefs(path.join(projectRoot, 'src/components'), 'components');
  scanDirForPdfRefs(path.join(projectRoot, 'src/data/locales'), 'data/locales');
  scanDirForPdfRefs(path.join(projectRoot, 'src/data/subjects'), 'data/subjects');

  // 1b-2. Validate property table files for PDF refs and Cyrillic outside ru fields
  const tablesDir = path.join(projectRoot, 'src/data/subjects/thermodynamics/tables');
  if (fs.existsSync(tablesDir)) {
    scanDirForPdfRefs(tablesDir, 'thermo/tables');
  }

  // 1c. Validate subjects registry metadata across all locales
  const subjectsOut = path.join(tempDir, 'bundle_subjects.mjs');
  await esbuild.build({
    entryPoints: [path.join(projectRoot, 'src/data/subjects.ts')],
    bundle: true,
    format: 'esm',
    outfile: subjectsOut,
    platform: 'node',
  });
  const subjectsMod = await import(pathToFileURL(subjectsOut).href);
  const subjects = subjectsMod.SUBJECTS ?? [];
  for (const subject of subjects) {
    for (const loc of locales) {
      for (const field of ['title', 'subtitle', 'description']) {
        const val = subject[field]?.[loc];
        if (!val || typeof val !== 'string' || !val.trim()) {
          errors.push(`[Subject missing ${field}] ${subject.id}.${loc}`);
        } else if (loc !== 'ru' && CYRILLIC_RE.test(val)) {
          errors.push(`[Cyrillic in subject ${subject.id}.${field}.${loc}] ${val}`);
        }
      }
      for (const optField of ['searchPlaceholder', 'cardGeneralFormLabel']) {
        if (subject[optField]) {
          const val = subject[optField][loc];
          if (!val || typeof val !== 'string' || !val.trim()) {
            errors.push(`[Subject missing ${optField}] ${subject.id}.${loc}`);
          } else if (loc !== 'ru' && CYRILLIC_RE.test(val)) {
            errors.push(`[Cyrillic in subject ${subject.id}.${optField}.${loc}] ${val}`);
          }
        }
      }
      if (subject.plannedModules) {
        const mods = subject.plannedModules[loc];
        if (!Array.isArray(mods) || mods.length === 0) {
          errors.push(`[Subject missing plannedModules] ${subject.id}.${loc}`);
        } else if (loc !== 'ru') {
          mods.forEach((m, mi) => {
            if (CYRILLIC_RE.test(m)) {
              errors.push(`[Cyrillic in subject ${subject.id}.plannedModules.${loc}[${mi}]] ${m}`);
            }
          });
        }
      }
    }
  }
  console.log(`[subjects] count=${subjects.length} (${subjects.map((s) => `${s.id}:${s.status}`).join(', ')})`);

  let grandTotalFormulas = 0;

  // 2. Validate every ready subject across all locales
  for (const ds of SUBJECT_DATASETS) {
    const loadedData = {};

    for (const loc of locales) {
      const outFile = path.join(tempDir, `bundle_${ds.id}_${loc}.mjs`);
      await esbuild.build({
        entryPoints: [path.join(projectRoot, ds.entryFor(loc))],
        bundle: true,
        format: 'esm',
        outfile: outFile,
        platform: 'node',
      });
      const mod = await import(pathToFileURL(outFile).href);
      loadedData[loc] = mod[ds.exportFor(loc)];
    }

    for (const loc of locales) {
      const data = loadedData[loc];
      if (!data) {
        errors.push(`[${ds.id} Missing export] ${ds.exportFor(loc)}`);
        continue;
      }

      let locExamples = 0;
      let locFormulas = 0;
      let locTableRefs = 0;
      const seenIds = new Set();

      // Validate propertyTables schema if present
      if (data.propertyTables) {
        for (const [tid, tbl] of Object.entries(data.propertyTables)) {
          if (tbl.id !== tid) {
            errors.push(`[${ds.id}/${loc} Table ID mismatch] key=${tid}, id=${tbl.id}`);
          }
          if (!tbl.bookTitle || !tbl.columns.length || !tbl.rows.length) {
            errors.push(`[${ds.id}/${loc} Incomplete table] ${tid}`);
          }
          const seenKeys = new Set();
          tbl.rows.forEach((row, ri) => {
            if (row.length !== tbl.columns.length) {
              errors.push(
                `[${ds.id}/${loc} Table col mismatch] ${tid}[${ri}]: expected ${tbl.columns.length}, got ${row.length}`,
              );
            }
            if (seenKeys.has(row[0])) {
              errors.push(`[${ds.id}/${loc} Table dup key] ${tid}: ${row[0]}`);
            }
            seenKeys.add(row[0]);
          });
          if (loc !== 'ru') {
            if (CYRILLIC_RE.test(tbl.title[loc] ?? '')) {
              errors.push(`[${ds.id}/${loc} Cyrillic in table title] ${tid}: ${tbl.title[loc]}`);
            }
            if (tbl.footnote && CYRILLIC_RE.test(tbl.footnote[loc] ?? '')) {
              errors.push(`[${ds.id}/${loc} Cyrillic in table footnote] ${tid}`);
            }
          }
        }
      }

      function checkLatex(latex, ctx, displayMode = false) {
        locFormulas += 1;
        grandTotalFormulas += 1;
        try {
          katex.renderToString(latex, {
            displayMode,
            throwOnError: true,
            strict: (errorCode, errorMsg) => {
              if (errorCode === 'unicodeTextInMathMode') {
                warnings.push(`[${ds.id}/${loc} unicodeText] ${ctx}: ${errorMsg}`);
                return 'ignore';
              }
              return 'ignore';
            },
          });
        } catch (err) {
          errors.push(`[${ds.id}/${loc} KaTeX] ${ctx}: ${err.message}\n   LaTeX: ${latex}`);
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
              errors.push(`[${ds.id}/${loc} Unbalanced $$] ${ctx}: ${text}`);
              return;
            }
            checkLatex(text.slice(i + 2, end).trim(), `${ctx} ($$)`, true);
            i = end + 2;
            continue;
          }
          if (text[i] === '$') {
            const end = text.indexOf('$', i + 1);
            if (end === -1) {
              errors.push(`[${ds.id}/${loc} Unbalanced $] ${ctx}: ${text}`);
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
          errors.push(`[${ds.id}/${loc} Unbalanced **] ${ctx}: ${text}`);
        }
      }

      for (const topic of data.topics) {
        if (topic.examples.length !== topic.totalLectureExamples) {
          errors.push(
            `[${ds.id}/${loc} Count mismatch] ${topic.id}: examples=${topic.examples.length}, total=${topic.totalLectureExamples}`,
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
            errors.push(`[${ds.id}/${loc} Duplicate ID] ${ex.id}`);
          }
          seenIds.add(ex.id);
          if (ex.source.includes('$')) {
            errors.push(`[${ds.id}/${loc} Raw $ in source] ${ex.id}: ${ex.source}`);
          }
          if (PDF_REF_RE.test(ex.source)) {
            errors.push(`[${ds.id}/${loc} PDF ref in source] ${ex.id}: ${ex.source}`);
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
          if (ex.tableRefs) {
            for (const ref of ex.tableRefs) {
              locTableRefs += 1;
              const tbl = data.propertyTables?.[ref.tableId];
              if (!tbl) {
                errors.push(`[${ds.id}/${loc} Missing tableId] ${ex.id}: ${ref.tableId}`);
                continue;
              }
              const rowKeys = new Set(tbl.rows.map((r) => r[0]));
              for (const hk of ref.highlightKeys) {
                if (!rowKeys.has(hk)) {
                  errors.push(
                    `[${ds.id}/${loc} Missing highlightKey] ${ex.id} -> ${ref.tableId}: "${hk}"`,
                  );
                }
              }
            }
          }
        }
      }

      console.log(
        `[${ds.id}/${loc}] branches=${data.branches.length}, topics=${data.topics.length}, examples=${locExamples}, formulas=${locFormulas}${locTableRefs ? `, tableRefs=${locTableRefs}` : ''}`,
      );
    }

    // 3. Structural parity check against baseline locale
    const baseline = loadedData[ds.baseline];
    if (baseline) {
      for (const loc of locales) {
        if (loc === ds.baseline) continue;
        const cur = loadedData[loc];
        if (!cur) continue;
        const baseBranchIds = baseline.branches.map((b) => b.id).join(',');
        const curBranchIds = cur.branches.map((b) => b.id).join(',');
        if (baseBranchIds !== curBranchIds) {
          errors.push(`[${ds.id} Parity branches] ${loc}: expected ${baseBranchIds}, got ${curBranchIds}`);
        }
        if (baseline.topics.length !== cur.topics.length) {
          errors.push(
            `[${ds.id} Parity topics length] ${loc}: expected ${baseline.topics.length}, got ${cur.topics.length}`,
          );
        } else {
          for (let i = 0; i < baseline.topics.length; i++) {
            const bt = baseline.topics[i];
            const ct = cur.topics[i];
            if (bt.id !== ct.id) {
              errors.push(`[${ds.id} Parity topic id] ${loc}[${i}]: expected ${bt.id}, got ${ct.id}`);
              continue;
            }
            if (bt.examples.length !== ct.examples.length) {
              errors.push(
                `[${ds.id} Parity examples length] ${loc}.${ct.id}: expected ${bt.examples.length}, got ${ct.examples.length}`,
              );
              continue;
            }
            for (let j = 0; j < bt.examples.length; j++) {
              if (bt.examples[j].id !== ct.examples[j].id) {
                errors.push(
                  `[${ds.id} Parity example id] ${loc}.${ct.id}[${j}]: expected ${bt.examples[j].id}, got ${ct.examples[j].id}`,
                );
              }
              const bRefs = bt.examples[j].tableRefs ?? [];
              const cRefs = ct.examples[j].tableRefs ?? [];
              if (bRefs.length !== cRefs.length) {
                errors.push(
                  `[${ds.id} Parity tableRefs len] ${loc}.${ct.examples[j].id}: expected ${bRefs.length}, got ${cRefs.length}`,
                );
              } else {
                for (let k = 0; k < bRefs.length; k++) {
                  if (
                    bRefs[k].tableId !== cRefs[k].tableId ||
                    bRefs[k].highlightKeys.join('|') !== cRefs[k].highlightKeys.join('|')
                  ) {
                    errors.push(
                      `[${ds.id} Parity tableRef] ${loc}.${ct.examples[j].id}[${k}]: expected ${bRefs[k].tableId}(${bRefs[k].highlightKeys.join(',')}), got ${cRefs[k].tableId}(${cRefs[k].highlightKeys.join(',')})`,
                    );
                  }
                }
              }
            }
            if (bt.theory.length !== ct.theory.length) {
              errors.push(
                `[${ds.id} Parity theory blocks] ${loc}.${ct.id}: expected ${bt.theory.length}, got ${ct.theory.length}`,
              );
            }
            if (bt.algorithm.length !== ct.algorithm.length) {
              errors.push(
                `[${ds.id} Parity algorithm steps] ${loc}.${ct.id}: expected ${bt.algorithm.length}, got ${ct.algorithm.length}`,
              );
            }
          }
        }
      }
    }
  }

  console.log(`Grand total KaTeX formulas verified: ${grandTotalFormulas}`);
  console.log(`Unicode-text-in-math warnings (non-fatal): ${warnings.length}`);
  if (warnings.length > 0) {
    console.log(warnings.slice(0, 20).join('\n'));
  }
  console.log(`Errors found: ${errors.length}`);

  if (errors.length > 0) {
    console.log(errors.slice(0, 80).join('\n'));
    if (errors.length > 80) console.log(`... and ${errors.length - 80} more`);
    process.exitCode = 1;
  }
} finally {
  fs.rmSync(tempDir, { recursive: true, force: true });
}
