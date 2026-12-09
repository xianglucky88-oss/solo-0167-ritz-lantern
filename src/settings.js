export function settings(size, {probes=32, steps=Math.min(size,24), seed=1, tolerance=1e-13}={}) {
  if(!Number.isSafeInteger(steps)||steps<1||steps>Math.min(size,64)||!Number.isSafeInteger(probes)||probes<1||probes>10000||
     !Number.isSafeInteger(seed)||seed<0||seed>0xffffffff||!Number.isFinite(tolerance)||tolerance<0||tolerance>=1) {
    throw new RangeError('Invalid estimation controls');
  }
  return {steps,probes,seed,tolerance};
}
