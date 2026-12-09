import { givens } from './rotation.js';
export function jacobiRotate(matrix, first, p, q) {
  const edge=matrix[p][q];
  const {c,s,t}=givens(matrix[p][p],edge,matrix[q][q]);
  matrix[p][p]-=t*edge;
  matrix[q][q]+=t*edge;
  matrix[p][q]=matrix[q][p]=0;
  for(let k=0;k<matrix.length;k++) {
    if(k===p||k===q) continue;
    const a=matrix[k][p], b=matrix[k][q];
    matrix[k][p]=matrix[p][k]=c*a-s*b;
    matrix[k][q]=matrix[q][k]=s*a+c*b;
  }
  const a=first[p],b=first[q];
  first[p]=c*a-s*b;
  first[q]=s*a+c*b;
}
