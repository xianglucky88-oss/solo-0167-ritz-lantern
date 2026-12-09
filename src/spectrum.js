import { eigenspectrum } from './jacobi.js';
import { tridiagonal } from './tridiagonal.js';
export function ritzNodes(projection) {
  const roots=eigenspectrum(tridiagonal(projection.diagonal,projection.off));
  const values=roots.values.map((node,i)=>({node,weight:roots.weights[i]})).sort((a,b)=>a.node-b.node);
  const weight=values.reduce((mass,x)=>mass+x.weight,0);
  return values.map(({node,weight:w})=>({node,weight:w/weight}));
}
