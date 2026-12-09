export class Moments {
  count=0;
  mean=0;
  #scale=0;
  #scaledMean=0;
  #scaledSquares=0;
  append(value) {
    if (Math.abs(value)>this.#scale) {
      const ratio=this.#scale/Math.abs(value);
      this.#scaledMean*=ratio;
      this.#scaledSquares*=ratio*ratio;
      this.#scale=Math.abs(value);
    }
    const scaled=this.#scale?value/this.#scale:0;
    const delta=scaled-this.#scaledMean;
    this.#scaledMean+=delta/++this.count;
    this.#scaledSquares+=delta*(scaled-this.#scaledMean);
    this.mean=this.#scaledMean*this.#scale;
  }
  standardError(){ return this.count>1 ? Math.sqrt(Math.max(0,this.#scaledSquares)/(this.count-1)/this.count)*this.#scale : null; }
}
