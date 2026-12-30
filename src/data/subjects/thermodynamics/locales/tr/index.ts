import type { CourseData } from '../../../../../types/course';
import { THERMO_TABLES } from '../../tables';
import { BRANCHES } from './branches';
import { ALL_TOPICS, TOPICS_BY_BRANCH } from './topics';

export const trThermoData: CourseData = {
  branches: BRANCHES,
  topics: ALL_TOPICS,
  topicsByBranch: TOPICS_BY_BRANCH,
  propertyTables: THERMO_TABLES,
};
