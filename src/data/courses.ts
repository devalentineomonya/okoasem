import { DWM_UNIT } from './dwm';
import { DA_UNIT } from './da';
import { KBS_UNIT } from './kbs';
import { UPCOMING_UNITS } from './schedule';
import { CourseUnit } from '@/types/course';

export const PHASE_1_UNITS: CourseUnit[] = [DWM_UNIT, DA_UNIT, KBS_UNIT];
export const ALL_UNITS: CourseUnit[] = [...PHASE_1_UNITS, ...UPCOMING_UNITS];

export { DWM_UNIT, DA_UNIT, KBS_UNIT, UPCOMING_UNITS };
export { SEVEN_DAY_PLAN } from './schedule';
