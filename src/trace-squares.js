export function traceSquareDense(rows) {
  return rows.reduce((sum,row)=>row.reduce((part,x)=>part+x*x,sum),0);
}
