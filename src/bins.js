export function intervalBins(edges) {
  if(!Array.isArray(edges)||edges.length<2||edges.some((edge,i)=>!Number.isFinite(edge)||(i>0&&edge<=edges[i-1]))) {
    throw new RangeError('Density edges must be strictly increasing finite numbers');
  }
  return [{from:-Infinity,to:edges[0]},...edges.slice(1).map((to,i)=>({from:edges[i],to})),{from:edges.at(-1),to:Infinity}];
}
