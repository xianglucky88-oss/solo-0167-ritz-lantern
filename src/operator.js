export function asOperator(candidate) {
  const n = candidate?.size;
  if (!Number.isSafeInteger(n) || n < 1 || typeof candidate.apply !== 'function') throw new TypeError('Invalid symmetric operator');
  return { size:n, apply(vector) {
    if (vector.length !== n) throw new RangeError('Operator input length');
    const out = candidate.apply(Float64Array.from(vector));
    if (!out || out.length !== n) throw new RangeError('Operator output length');
    return Float64Array.from(out, value => {
      if (!Number.isFinite(value) || Math.abs(value)>1e100) throw new RangeError('Operator output outside supported range');
      return value;
    });
  }};
}
