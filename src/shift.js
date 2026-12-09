import { asOperator } from './operator.js';
export function shiftOperator(candidate, amount) {
  const operator=asOperator(candidate);
  if (!Number.isFinite(amount) || Math.abs(amount)>1e100) throw new RangeError('Invalid shift');
  return {size:operator.size,apply:v=>operator.apply(v).map((value,i)=>value+amount*v[i])};
}
