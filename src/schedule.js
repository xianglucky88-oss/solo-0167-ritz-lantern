import { seededRandom } from './random.js';
import { signs } from './probe.js';
export function probeSequence(size, seed, count) {
  const random=seededRandom(seed);
  return { *[Symbol.iterator](){ for(let i=0;i<count;i++) yield signs(size,random); } };
}
