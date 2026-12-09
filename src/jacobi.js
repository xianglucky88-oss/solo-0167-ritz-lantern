import { jacobiRotate } from './jacobi-rotate.js';
export function eigenspectrum(input) {
  const n=input.length;
  let scale=0;
  for(const row of input) for(const v of row) scale=Math.max(scale,Math.abs(v));
  const matrix=input.map(row=>Float64Array.from(row,value=>scale?value/scale:0));
  const first=new Float64Array(n);
  first[0]=1;
  const tolerance=Number.EPSILON*4;
  for(let sweep=0;sweep<80;sweep++) {
    let work=0;
    for(let i=0;i<n;i++) for(let j=i+1;j<n;j++) if(Math.abs(matrix[i][j])>tolerance) {
      jacobiRotate(matrix,first,i,j);
      work++;
    }
    if(!work) return {values:matrix.map((row,i)=>row[i]*scale),weights:Array.from(first,x=>x*x)};
  }
  throw new RangeError('Reduced eigensolver did not converge');
}
