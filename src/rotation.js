export function givens(a,b,d) {
  const tau=(d-a)/(2*b);
  const t=(tau<0?-1:1)/(Math.abs(tau)+Math.hypot(1,tau));
  const c=1/Math.hypot(1,t);
  return {c,s:c*t,t};
}
