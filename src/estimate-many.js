import { asOperator } from './operator.js';
import { measureProbe } from './probe-value.js';
import { probeSequence } from './schedule.js';
import { settings } from './settings.js';
import { Moments } from './moments.js';
import { spectralFunction } from './functions.js';
import { quadrature } from './quadrature.js';
import { resultOf } from './report.js';
export function estimateMany(input, names, config) {
  if(!Array.isArray(names)||!names.length) throw new RangeError('Expected spectral functions');
  const functions=names.map(spectralFunction), operator=asOperator(input), options=settings(operator.size,config);
  const moments=functions.map(()=>new Moments());
  let products=0, converged=0, maxResidual=0;
  for(const probe of probeSequence(operator.size,options.seed,options.probes)) {
    const sample=measureProbe(operator,probe,options);
    functions.forEach((fn,i)=>moments[i].append(quadrature(sample.nodes,sample.norm,fn)));
    products+=sample.products;
    converged+=Number(sample.converged);
    maxResidual=Math.max(maxResidual,sample.residual);
  }
  return moments.map(sample=>resultOf(sample,options,products,converged,maxResidual));
}
