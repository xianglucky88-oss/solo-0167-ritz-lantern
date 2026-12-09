import assert from 'node:assert/strict';
import {estimateTrace,estimateMany,spectrumDensity,denseOperator,sparseOperator,shiftOperator,denseTrace} from '../src/index.js';
const rows=[[3,1,0],[1,4,0],[0,0,8]];
const sparse=sparseOperator(3,[[0,0,3],[1,0,1],[1,1,4],[2,2,8]]);
const options={steps:3,probes:512,seed:13};
function close(x,y,tolerance=1e-10){assert.ok(Math.abs(x-y)<tolerance,`${x} != ${y}`);}
const demos={
  diagonal(){const a=denseOperator([[1,0,0],[0,3,0],[0,0,7]]);const report=estimateMany(a,['identity','square','log'],options);
    close(report[0].value,11);close(report[1].value,59);close(report[2].value,Math.log(21));return report;},
  sparse(){const a=estimateTrace(denseOperator(rows),'square',options),b=estimateTrace(sparse,'square',options);
    close(a.value,b.value);close(a.value,denseTrace(rows,'square'),4*a.standardError);return b;},
  breakdown(){const operator={size:8,apply:v=>v.map(x=>x*4)};const report=estimateTrace(operator,'identity',{steps:5,probes:4});
    assert.equal(report.products,4);assert.equal(report.converged,4);close(report.value,32);return report;},
  density(){const r=spectrumDensity(denseOperator([[-3,0],[0,5]]),[-1,0,1],{steps:2,probes:4});
    close(r[0].mass,.5);close(r.at(-1).mass,.5);close(r.reduce((sum,b)=>sum+b.mass,0),1);return r;},
  shift(){assert.throws(()=>estimateTrace(denseOperator([[-2]]),'log'),/undefined/);
    const report=estimateTrace(shiftOperator(denseOperator([[-2]]),5),'log');close(report.value,Math.log(3));return report;},
  shared(){let calls=0;const r=estimateMany({size:3,apply(v){calls++;return sparse.apply(v);}},['identity','square'],options);
    assert.equal(r[0].products,calls);assert.equal(r[1].products,calls);assert.deepEqual(r,estimateMany(sparse,['identity','square'],options));return calls;},
};
console.log(JSON.stringify(demos[process.argv[2]]()));
