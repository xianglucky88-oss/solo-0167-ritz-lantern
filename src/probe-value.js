import { lanczos } from './lanczos.js';
import { ritzNodes } from './spectrum.js';
export function measureProbe(operator,probe,options) {
  const projection=lanczos(operator,probe,options.steps,options.tolerance);
  return {nodes:ritzNodes(projection),norm:projection.norm, products:projection.diagonal.length,
    residual:projection.terminalResidual, converged:projection.converged};
}
