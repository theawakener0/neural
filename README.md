# Meet the Machine Brain

A playful, hands-on prototype about neural networks: poke a neuron, free a line with bias, feel backpropagation tug a boundary smarter, scrub 80 years of history, then train your own tiny network in the browser and try to break it.

**Stack:** Astro + Tailwind CSS (v4) · vanilla TypeScript widgets · tiny in-browser MLP · WebAudio sound blips (no audio files)

## Run

```bash
npm install
npm run dev     # prototype at http://localhost:4321
npm run build   # static output in dist/
```

## What's inside

- `src/components/NeuronVisualizer.astro` — weighted-vote neuron you can fire
- `src/components/BiasLine.astro` — why a line pinned at the origin fails, and how bias frees it
- `src/components/TrainingTug.astro` — forward guess → backward tug → nudge, animated
- `src/components/Timeline.astro` + `src/data/history.ts` — 1943 → today scrubber
- **Act II · Under the hood** — `DotProduct.astro` (vectors & matching), `MatrixPlayground.astro` (layers morph space), `Activations.astro` (the bend + XOR proof), each with just-in-time math and optional “go deeper” panels
- `src/components/DrawClassifier.astro` + `src/scripts/mlp.ts` — draw shapes, teach/train a real tiny neural net
- `src/scripts/sound.ts` — tiny synth sounds with a mute toggle

Design: “Paper Lab” — warm paper, ink, coral + teal, Fraunces / Instrument Sans / IBM Plex Mono. Playful, minimal, professional.
