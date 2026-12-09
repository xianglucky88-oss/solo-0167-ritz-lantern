import { inner } from './vector.js';
export function quadrature(nodes, norm, fn) {
  const weights=[], values=[];
  for(const {node,weight} of nodes) {
    const value=fn(node);
    if(!Number.isFinite(value)) throw new RangeError(`Spectral function undefined at ${node}`);
    weights.push(weight);
    values.push(value);
  }
  const estimate=inner(weights,values)*norm*norm;
  if(!Number.isFinite(estimate)) throw new RangeError('Spectral integral overflow');
  return estimate;
}
