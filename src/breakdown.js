export function breakdown(remainder,scale,tolerance) {
  return remainder===0 || remainder<=tolerance*scale;
}
