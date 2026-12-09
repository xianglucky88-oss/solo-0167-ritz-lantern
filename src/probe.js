export function signs(count,random) { return Float64Array.from({length:count},()=>random()<0.5?-1:1); }
