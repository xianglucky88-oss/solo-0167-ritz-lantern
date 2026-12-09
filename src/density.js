import { intervalBins } from './bins.js';
import { estimateMany } from './estimate-many.js';
export function spectrumDensity(operator,edges,config) {
  const bins=intervalBins(edges);
  const masses=estimateMany(operator,bins.map(({from,to})=>x=>Number(x>=from&&x<to)),config);
  return bins.map((bin,i)=>({...bin,...masses[i],mass:masses[i].value/operator.size}));
}
