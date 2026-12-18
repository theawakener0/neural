// A tiny real neural network in the browser: input -> hidden (tanh) -> softmax.
// Forward pass, backprop, plain SGD. No libraries.

export interface TrainResult { loss: number; mistakes: number; accuracy: number; }

const tanh = (x: number) => Math.tanh(x);

export class TinyNet {
  private w1: number[][]; // [hidden][input]
  private b1: number[];
  private w2: number[][]; // [output][hidden]
  private b2: number[];
  readonly inSize: number;
  readonly hidSize: number;
  readonly outSize: number;

  constructor(inSize: number, hidSize: number, outSize: number) {
    this.inSize = inSize;
    this.hidSize = hidSize;
    this.outSize = outSize;
    const rnd = () => (Math.random() * 2 - 1) * Math.sqrt(2 / inSize);
    this.w1 = Array.from({ length: hidSize }, () => Array.from({ length: inSize }, rnd));
    this.b1 = Array(hidSize).fill(0);
    this.w2 = Array.from({ length: outSize }, () => Array.from({ length: hidSize }, () => (Math.random() * 2 - 1) * 0.5));
    this.b2 = Array(outSize).fill(0);
  }

  forward(x: number[]): { hidden: number[]; out: number[] } {
    const hidden = this.w1.map((row, j) => {
      let s = this.b1[j];
      for (let i = 0; i < x.length; i++) s += row[i] * x[i];
      return tanh(s);
    });
    const raw = this.w2.map((row, k) => {
      let s = this.b2[k];
      for (let j = 0; j < hidden.length; j++) s += row[j] * hidden[j];
      return s;
    });
    const m = Math.max(...raw);
    const ex = raw.map((v) => Math.exp(v - m));
    const sum = ex.reduce((a, b) => a + b, 0);
    return { hidden, out: ex.map((v) => v / sum) };
  }

  predict(x: number[]): number[] { return this.forward(x).out; }

  private trainOne(x: number[], label: number, lr: number) {
    const { hidden, out } = this.forward(x);
    // gradients at output (softmax + cross-entropy)
    const dOut = out.map((p, k) => p - (k === label ? 1 : 0));
    // backprop to hidden
    const dHidden = hidden.map((h, j) => {
      let s = 0;
      for (let k = 0; k < this.outSize; k++) s += this.w2[k][j] * dOut[k];
      return s * (1 - h * h); // tanh derivative
    });
    // update output layer
    for (let k = 0; k < this.outSize; k++) {
      for (let j = 0; j < this.hidSize; j++) this.w2[k][j] -= lr * dOut[k] * hidden[j];
      this.b2[k] -= lr * dOut[k];
    }
    // update hidden layer
    for (let j = 0; j < this.hidSize; j++) {
      for (let i = 0; i < this.inSize; i++) this.w1[j][i] -= lr * dHidden[j] * x[i];
      this.b1[j] -= lr * dHidden[j];
    }
  }

  /** Train for `epochs` passes. Calls onProgress each chunk (async-friendly). */
  async train(
    data: { x: number[]; y: number }[],
    epochs: number,
    lr = 0.25,
    onProgress?: (epoch: number, res: TrainResult) => void,
  ): Promise<TrainResult> {
    for (let epoch = 1; epoch <= epochs; epoch++) {
      const shuffled = [...data].sort(() => Math.random() - 0.5);
      for (const d of shuffled) this.trainOne(d.x, d.y, lr);
      if (onProgress && (epoch % 15 === 0 || epoch === epochs)) {
        onProgress(epoch, this.evaluate(data));
        await new Promise((r) =>
          typeof requestAnimationFrame === 'function' ? requestAnimationFrame(() => r(undefined)) : setTimeout(r, 0),
        );
      }
    }
    return this.evaluate(data);
  }

  evaluate(data: { x: number[]; y: number }[]): TrainResult {
    let loss = 0, mistakes = 0;
    for (const d of data) {
      const out = this.predict(d.x);
      loss += -Math.log(Math.max(out[d.y], 1e-9));
      const guess = out.indexOf(Math.max(...out));
      if (guess !== d.y) mistakes++;
    }
    return { loss: loss / data.length, mistakes, accuracy: 1 - mistakes / data.length };
  }
}
