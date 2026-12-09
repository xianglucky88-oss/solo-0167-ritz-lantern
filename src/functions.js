const builtins={ identity:x=>x, square:x=>x*x, log:x=>Math.log(x), inverse:x=>1/x, absolute:x=>Math.abs(x) };
export function spectralFunction(name) {
  if(typeof name==='function') return name;
  if(typeof name==='string' && Object.hasOwn(builtins,name)) return builtins[name];
  throw new TypeError('Unknown spectral function');
}
