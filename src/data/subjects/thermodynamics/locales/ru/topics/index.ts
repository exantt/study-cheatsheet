import type { BranchId, Topic } from '../../../../../../types/course';
import { ch1Topics } from './chapter01';
import { ch2Topics } from './chapter02';
import { ch3Topics } from './chapter03';
import { ch4Topics } from './chapter04';
import { ch5Topics } from './chapter05';
import { ch6Topics } from './chapter06';

export const ALL_TOPICS: Topic[] = [
  ...ch1Topics,
  ...ch2Topics,
  ...ch3Topics,
  ...ch4Topics,
  ...ch5Topics,
  ...ch6Topics,
];

export const TOPICS_BY_BRANCH: Record<BranchId, Topic[]> = {
  'thermo-ch1': ch1Topics,
  'thermo-ch2': ch2Topics,
  'thermo-ch3': ch3Topics,
  'thermo-ch4': ch4Topics,
  'thermo-ch5': ch5Topics,
  'thermo-ch6': ch6Topics,
};
