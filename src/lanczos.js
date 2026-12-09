import { euclidean } from './norm.js';
import { residual } from './residual.js';
import { breakdown } from './breakdown.js';
export function lanczos(operator, probe, steps, tolerance) {
  const norm=euclidean(probe), basis=[probe.map(x=>x/norm)];
  const diagonal=[], off=[];
  let terminalResidual=0, converged=false;
  for(let step=0;step<steps;step++) {
    const transformed=operator.apply(basis[step]);
    const scale=euclidean(transformed);
    diagonal.push(residual(transformed,basis,off.at(-1)??0));
    terminalResidual=euclidean(transformed);
    converged=breakdown(terminalResidual,scale,tolerance);
    if(converged || step+1===steps) break;
    off.push(terminalResidual);
    basis.push(transformed.map(x=>x/terminalResidual));
  }
  return {diagonal,off,norm,terminalResidual,converged};
}
