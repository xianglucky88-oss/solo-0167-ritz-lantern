import { addScaled,inner } from './vector.js';
import { orthogonalize } from './orthogonal.js';
export function residual(applied, basis, previousWeight) {
  const current=basis.at(-1), previous=basis.at(-2);
  const diagonal=inner(current,applied);
  if(previous) addScaled(applied,previous,-previousWeight);
  addScaled(applied,current,-diagonal);
  orthogonalize(applied,basis);
  return diagonal;
}
