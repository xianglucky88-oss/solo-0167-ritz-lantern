import { inner,addScaled } from './vector.js';
export function orthogonalize(vector, basis) {
  for(let sweep=0;sweep<2;sweep++) for(const item of basis) addScaled(vector,item,-inner(item,vector));
}
