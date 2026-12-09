import { denseOperator } from './dense.js';
import { traceSquareDense } from './trace-squares.js';
import { eigenspectrum } from './jacobi.js';
import { spectralFunction } from './functions.js';
export function denseTrace(rows,fn) {
  if(rows.length>64) throw new RangeError('Dense reference limit');
  denseOperator(rows);
  if(fn==='identity') return rows.reduce((sum,row,i)=>sum+row[i],0);
  if(fn==='square') return traceSquareDense(rows);
  const apply=spectralFunction(fn);
  return eigenspectrum(rows).values.reduce((sum,node)=>{
    const value=apply(node);
    if(!Number.isFinite(value)||!Number.isFinite(sum+value)) throw new RangeError('Reference outside numeric domain');
    return sum+value;
  },0);
}
