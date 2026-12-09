export function euclidean(vector) {
  let max=0;
  for(const x of vector) max=Math.max(max,Math.abs(x));
  if(!max) return 0;
  let sum=0;
  for(const x of vector) sum+=(x/max)**2;
  return max*Math.sqrt(sum);
}
