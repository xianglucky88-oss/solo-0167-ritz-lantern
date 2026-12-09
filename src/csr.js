export function sparseOperator(size, entries) {
  if (!Number.isSafeInteger(size)||size<1) throw new RangeError('Invalid sparse matrix size');
  const rows=Array.from({length:size},()=>new Map());
  for (const [i,j,value] of entries) {
    if (!Number.isSafeInteger(i)||!Number.isSafeInteger(j)||j<0||j>i||i>=size||!Number.isFinite(value)||Math.abs(value)>1e100||rows[i].has(j)) {
      throw new RangeError('Expected unique finite lower-triangular entries');
    }
    rows[i].set(j,value);
    if(i!==j) rows[j].set(i,value);
  }
  const ptr=[0], cols=[], vals=[];
  for (const row of rows) {
    for(const [col,value] of [...row].sort((a,b)=>a[0]-b[0])) { cols.push(col); vals.push(value); }
    ptr.push(cols.length);
  }
  return {size, apply(vector){
    const out=new Float64Array(size);
    for(let i=0;i<size;i++) for(let at=ptr[i];at<ptr[i+1];at++) out[i]+=vals[at]*vector[cols[at]];
    return out;
  }};
}
