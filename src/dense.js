import { inner } from './vector.js';
export function denseOperator(rows) {
  const n = rows.length;
  if (!n || rows.some(row=>row.length!==n)) throw new RangeError('Expected a square matrix');
  const matrix = rows.map(row=>Float64Array.from(row,value=>{
    if (!Number.isFinite(value)||Math.abs(value)>1e100) throw new RangeError('Invalid matrix entry');
    return value;
  }));
  for (let i=0;i<n;i++) for(let j=0;j<i;j++) if(matrix[i][j]!==matrix[j][i]) throw new RangeError('Matrix is not symmetric');
  return {size:n,apply:vector=>Float64Array.from(matrix,row=>inner(row,vector))};
}
