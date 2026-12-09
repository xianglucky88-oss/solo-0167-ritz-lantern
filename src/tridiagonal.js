export function tridiagonal(diagonal, off) {
  return diagonal.map((value,i)=>Float64Array.from(diagonal,(_,j)=>{
    if(i===j) return value;
    if(Math.abs(i-j)===1) return off[Math.min(i,j)];
    return 0;
  }));
}
