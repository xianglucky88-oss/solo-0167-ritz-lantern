import { estimateMany } from './estimate-many.js';
export function estimateTrace(operator,fn,config) { return estimateMany(operator,[fn],config)[0]; }
