export function inner(a,b) {
  let sum=0, correction=0;
  for(let i=0;i<a.length;i++) {
    const y=a[i]*b[i]-correction;
    const t=sum+y;
    correction=(t-sum)-y;
    sum=t;
  }
  return sum;
}
export function addScaled(target,source,scale) {
  for(let i=0;i<target.length;i++) target[i]+=scale*source[i];
}
