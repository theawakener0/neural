export interface Era {
  year: number;
  title: string;
  who: string;
  body: string;
  changed: string;
}

export const eras: Era[] = [
  {
    year: 1943,
    title: 'The first artificial neuron',
    who: 'McCulloch & Pitts',
    body: 'Two scientists build the first mathematical model of a neuron — a tiny on/off switch that adds up signals and fires. Proof that simple units could compute.',
    changed: 'A neuron became something you could build.',
  },
  {
    year: 1958,
    title: 'The Perceptron learns',
    who: 'Frank Rosenblatt',
    body: 'Rosenblatt’s machine adjusts its own dials after every mistake and learns to recognize pictured shapes. The press calls it the seed of a computer brain.',
    changed: 'Machines could learn from examples, not just follow rules.',
  },
  {
    year: 1969,
    title: 'A famous roadblock',
    who: 'Minsky & Papert',
    body: 'A single layer hits a wall: simple machines can’t solve certain puzzles (like XOR) where the answer flips depending on context. Excitement cools for years.',
    changed: 'One layer isn’t enough — the field needs depth.',
  },
  {
    year: 1986,
    title: 'Learning from mistakes, efficiently',
    who: 'Rumelhart, Hinton & Williams',
    body: 'Backpropagation spreads blame backwards through every layer, so each dial learns exactly how it contributed to a mistake. Deep networks become trainable.',
    changed: 'That “tug” you just felt became the engine of modern AI.',
  },
  {
    year: 2012,
    title: 'The deep learning boom',
    who: 'AlexNet',
    body: 'A deep network crushes the world’s hardest image contest. More data, more compute, and many layers finally click together.',
    changed: 'Depth + data = breakthroughs in vision and beyond.',
  },
  {
    year: 2017,
    title: 'Transformers pay attention',
    who: 'Google researchers',
    body: '“Attention Is All You Need” lets networks weigh which words matter to each other — no matter how far apart. Language models take off.',
    changed: 'Machines started reading whole books at once.',
  },
  {
    year: 2024,
    title: 'AI everywhere',
    who: 'Everyone, now',
    body: 'Chatbots, image generators, voice assistants — all built from the same layered neurons, weights, biases, and backpropagation you just played with.',
    changed: 'The ideas from 1943 now live in your pocket.',
  },
];
