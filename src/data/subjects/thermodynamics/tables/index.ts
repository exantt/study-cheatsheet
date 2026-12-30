import type { PropertyTableDef } from '../../../../types/course';
import { GAS_TABLES } from './gases';
import { WATER_SAT_TABLES } from './waterSat';
import { WATER_SUPER_TABLES } from './waterSuper';
import { R12_TABLES } from './r12';
import { OTHER_TABLES } from './ammoniaR134aOther';

export const THERMO_TABLES: Record<string, PropertyTableDef> = {
  ...GAS_TABLES,
  ...WATER_SAT_TABLES,
  ...WATER_SUPER_TABLES,
  ...R12_TABLES,
  ...OTHER_TABLES,
};
