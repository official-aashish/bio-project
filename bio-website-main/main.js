'use strict';
/* ================================================================
   NEURON SIMULATOR & BRAIN–AI EXPLORER  |  main.js
   All interactive logic — no dependencies, no build step needed.
   ================================================================ */

// ================================================================
// 1. DATA
// ================================================================

const NEURON_PARTS = [
  { name: 'Dendrites',        color: '#38bdf8', sel: '#dendrite-group', desc: 'Receive incoming electrochemical signals from other neurons' },
  { name: 'Soma',             color: '#a78bfa', sel: '#soma-group',     desc: 'Cell body — integrates all incoming signals; contains the nucleus' },
  { name: 'Axon Hillock',     color: '#fbbf24', sel: '#axon-hillock',   desc: 'Initiates the action potential when threshold (–55 mV) is reached' },
  { name: 'Myelin Sheath',    color: '#34d399', sel: '.myelin-seg',     desc: 'Insulates the axon; produced by Schwann cells; speeds conduction' },
  { name: 'Node of Ranvier',  color: '#f59e0b', sel: '.ranvier-node',   desc: 'Exposed axon gap — action potential is regenerated here (saltatory conduction)' },
  { name: 'Axon Terminal',    color: '#c084fc', sel: '.synaptic-knob',  desc: 'Releases neurotransmitters into the synaptic cleft to signal the next neuron' },
];

const BRAIN_REGIONS = [
  {
    id: 'prefrontal', name: 'Prefrontal Cortex', abbr: 'PFC',
    lobe: 'Frontal Lobe', color: '#38bdf8', cx: 66, cy: 92, r: 20,
    bioFunc: 'Executive functions: decision-making, planning ahead, working memory, impulse control, and goal-directed behaviour.',
    aiAnalogue: 'Reinforcement Learning (RL) Agents',
    aiDesc: 'RL agents (DQN, PPO) learn to maximise long-term cumulative reward through trial-and-error — directly analogous to PFC-driven planning under uncertainty.',
    aiExamples: ['DQN', 'PPO', 'AlphaGo'],
    section: 'Table I, Row 1',
  },
  {
    id: 'brocas', name: "Broca's Area", abbr: "B's",
    lobe: 'Left Frontal Lobe', color: '#818cf8', cx: 82, cy: 170, r: 16,
    bioFunc: "Controls speech production and grammatical processing. Damage causes Broca's aphasia — comprehension intact but fluent speech is lost.",
    aiAnalogue: 'Natural Language Processing / Large Language Models',
    aiDesc: 'LLMs (GPT, BERT) learn hierarchical syntactic and semantic representations of language — mirroring Broca\'s and Wernicke\'s cooperative language system.',
    aiExamples: ['GPT-4', 'BERT', 'T5'],
    section: 'Table I, Row 2',
  },
  {
    id: 'visual', name: 'Visual Cortex', abbr: 'V1',
    lobe: 'Occipital Lobe', color: '#f472b6', cx: 316, cy: 128, r: 20,
    bioFunc: 'Hierarchical processing of visual input: V1 detects edges and orientation, V4 handles colour, IT cortex recognises objects.',
    aiAnalogue: 'Convolutional Neural Networks (CNN)',
    aiDesc: 'CNNs mirror the visual cortex\'s hierarchy — early layers detect edges/textures; deeper layers recognise complex objects. Inspired by Hubel & Wiesel (1959).',
    aiExamples: ['ResNet', 'VGG', 'YOLO'],
    section: 'Table I, Row 3',
  },
  {
    id: 'hippocampus', name: 'Hippocampus', abbr: 'HC',
    lobe: 'Medial Temporal Lobe', color: '#34d399', cx: 194, cy: 232, r: 16,
    bioFunc: 'Critical for forming new declarative memories and spatial navigation. Famous patient H.M. lost the ability to form new memories after bilateral hippocampal removal.',
    aiAnalogue: 'LSTM & Memory Networks',
    aiDesc: 'LSTM\'s gated memory cells (input, forget, output gates) mimic the hippocampus\'s selective storage and retrieval of sequential information.',
    aiExamples: ['LSTM', 'GRU', 'Neural Turing Machine'],
    section: 'Table I, Row 4',
  },
  {
    id: 'amygdala', name: 'Amygdala', abbr: 'AMY',
    lobe: 'Medial Temporal Lobe', color: '#f87171', cx: 148, cy: 222, r: 16,
    bioFunc: 'Processes emotions (especially fear and reward), assigns emotional significance to memories, and modulates memory consolidation based on arousal.',
    aiAnalogue: 'Sentiment Analysis / Affective Computing',
    aiDesc: 'Neural classifiers trained on affective datasets replicate the amygdala\'s role in categorising emotional valence and arousal from text, audio, or facial data.',
    aiExamples: ['EmoNet', 'BERT-Sentiment', 'FER CNN'],
    section: 'Table I, Row 5',
  },
  {
    id: 'cerebellum', name: 'Cerebellum', abbr: 'CB',
    lobe: 'Posterior Fossa', color: '#fbbf24', cx: 330, cy: 255, r: 20,
    bioFunc: 'Fine motor coordination, balance, and timing. Acts as a predictive error-correction engine — compares intended vs. actual movement.',
    aiAnalogue: 'Model-Based RL / Adaptive Control',
    aiDesc: 'The cerebellum\'s internal forward model for motor prediction inspired model-based RL and adaptive control networks that predict and correct errors online.',
    aiExamples: ['Model-Based RL', 'PID Control', 'Motor GAN'],
    section: 'Table I, Row 6',
  },
];

const COMPARISON_DATA = [
  { f: 'Processing Speed',        bio: '~100–200 Hz neuron firing rate; serial bottleneck in complex tasks',           ai: 'Billions of ops/sec; GHz clock speeds on dedicated GPU/TPU hardware',    edge: 'ai',  el: 'AI' },
  { f: 'Energy Consumption',      bio: '~20 watts for the entire brain including all sensory processing',               ai: '100 W – 100+ kW depending on scale (GPU clusters, data centres)',         edge: 'bio', el: 'Brain' },
  { f: 'Number of Neurons/Nodes', bio: '~86 billion neurons; ~100 trillion synaptic connections',                       ai: 'GPT-4: ~1.8 trillion parameters; varies widely by architecture',           edge: 'bio', el: 'Brain' },
  { f: 'Learning Method',         bio: 'Hebbian plasticity, LTP/LTD, unsupervised & reinforcement learning lifelong',  ai: 'Backpropagation + gradient descent; mostly requires supervised labels',      edge: 'bio', el: 'Brain' },
  { f: 'Adaptability',            bio: 'Neuroplasticity allows lifelong structural reorganisation after injury/learning', ai: 'Fixed after training; continual learning without catastrophic forgetting is unsolved', edge: 'bio', el: 'Brain' },
  { f: 'Parallelism',             bio: 'Massively parallel — all regions process simultaneously in real time',          ai: 'GPU/TPU parallelism; transformer attention is highly parallelisable',       edge: 'tie', el: 'Comparable' },
  { f: 'Fault Tolerance',         bio: 'Graceful degradation — function partially preserved after localised damage',   ai: 'Generally brittle; hardware or model failure often causes total breakdown', edge: 'bio', el: 'Brain' },
  { f: 'Memory Type',             bio: 'Associative / content-addressable; holographically distributed',               ai: 'Discrete addressable RAM; knowledge distributed in network weights',         edge: 'tie', el: 'Comparable' },
  { f: 'Generalisation',          bio: 'Excellent few-shot learning from limited examples',                            ai: 'Requires large datasets; LLM few-shot learning is improving rapidly',       edge: 'bio', el: 'Brain' },
  { f: 'Precision',               bio: 'Approximate, noisy, probabilistic — stochastic synaptic release',              ai: 'High-precision arithmetic; deterministic (unless using probabilistic models)', edge: 'ai',  el: 'AI' },
  { f: 'Speed of Learning',       bio: 'Slow consolidation; sleep required for memory consolidation',                  ai: 'Training is fast (hours/days on GPUs) with large datasets',                 edge: 'ai',  el: 'AI' },
  { f: 'Consciousness',           bio: 'Present — subjective experience, meta-cognition, self-awareness',              ai: 'Absent — no genuine self-awareness in any current AI system',               edge: 'bio', el: 'Brain' },
];

const QUIZ_QUESTIONS = [
  {
    topic: 'Neuron Biology',
    q: 'At approximately what membrane potential does a neuron fire an action potential?',
    opts: ['−70 mV (resting potential)', '−55 mV (threshold potential)', '0 mV (neutral)', '+40 mV (peak depolarisation)'],
    ans: 1,
    exp: 'The threshold is ~−55 mV. Below it no AP occurs (all-or-nothing law). The resting potential is ~−70 mV and the peak depolarisation is ~+40 mV.',
  },
  {
    topic: 'AI Architecture',
    q: 'Which AI architecture is most directly modelled on the visual cortex?',
    opts: ['Recurrent Neural Network (RNN)', 'Convolutional Neural Network (CNN)', 'Transformer', 'Generative Adversarial Network (GAN)'],
    ans: 1,
    exp: 'CNNs are directly inspired by Hubel & Wiesel\'s work on simple/complex cells in V1. They use hierarchical convolutional filters mirroring the V1→V2→V4→IT pathway.',
  },
  {
    topic: 'Neuron Math',
    q: 'In the formal artificial neuron model ŷ = f(Σwᵢxᵢ + b), what does the bias term b control?',
    opts: ['The learning rate during backpropagation', 'The weight of each individual input', 'The activation threshold — shifting when the neuron fires', 'The number of hidden layers'],
    ans: 2,
    exp: 'The bias shifts the activation function left or right, effectively controlling the threshold. Without bias, the neuron could not activate when all inputs are zero.',
  },
  {
    topic: 'Brain Anatomy',
    q: 'Which brain region is the primary site for forming new long-term declarative memories?',
    opts: ['Amygdala', 'Cerebellum', 'Hippocampus', 'Prefrontal Cortex'],
    ans: 2,
    exp: 'Patient H.M. became the most famous case in neuroscience: after bilateral hippocampal removal, he could no longer form new declarative memories, proving the hippocampus\'s role.',
  },
  {
    topic: 'Neuron Biology',
    q: 'What is saltatory conduction and why is it important?',
    opts: [
      'A backpropagation optimisation technique in deep learning',
      'Action potential jumping between nodes of Ranvier in myelinated axons — dramatically increases conduction speed',
      'The transfer of neurotransmitters across the synaptic cleft',
      'A form of long-term potentiation in the hippocampus',
    ],
    ans: 1,
    exp: 'Saltatory (from Latin saltare — to jump) conduction increases axon signal speed from ~1 m/s (unmyelinated) to ~120 m/s (myelinated) by allowing the AP to jump between exposed nodes of Ranvier.',
  },
  {
    topic: 'Comparison',
    q: 'Approximately how much power does the human brain consume?',
    opts: ['2 watts', '20 watts', '200 watts', '2,000 watts'],
    ans: 1,
    exp: '~20 watts — remarkably efficient. A modern high-end GPU consumes 300–400 W. This efficiency gap is a key driver of neuromorphic chip research (Intel Loihi, IBM TrueNorth).',
  },
  {
    topic: 'AI Architecture',
    q: 'Which AI model type is analogous to the hippocampus due to its gated sequential memory?',
    opts: ['CNN (Convolutional Neural Network)', 'Transformer (self-attention only)', 'LSTM (Long Short-Term Memory)', 'Perceptron'],
    ans: 2,
    exp: 'LSTM\'s input gate, forget gate, and output gate allow selective storage and retrieval of sequential information — mirroring the hippocampus\'s role in working memory and consolidation.',
  },
  {
    topic: 'Neuron Biology',
    q: 'What is the primary function of the myelin sheath?',
    opts: [
      'Produces neurotransmitters at the synaptic terminal',
      'Electrically insulates the axon to speed up signal transmission via saltatory conduction',
      'Stores the neuron\'s DNA and genetic material',
      'Receives incoming synaptic signals from other neurons',
    ],
    ans: 1,
    exp: 'Myelin (produced by Schwann cells in the PNS and oligodendrocytes in the CNS) insulates the axon between nodes of Ranvier, enabling saltatory conduction and a 100x speed increase.',
  },
  {
    topic: 'Neuron Math',
    q: 'The ReLU (Rectified Linear Unit) activation function is defined as:',
    opts: ['f(z) = 1 / (1 + e⁻ᶻ)', 'f(z) = max(0, z)', 'f(z) = (eᶻ − e⁻ᶻ) / (eᶻ + e⁻ᶻ)', 'f(z) = 1 if z > 0, else 0'],
    ans: 1,
    exp: 'ReLU = max(0, z): outputs z when positive, 0 otherwise. It is the most widely used activation function because it avoids vanishing gradients and is computationally cheap.',
  },
  {
    topic: 'Comparison',
    q: 'What is neuroplasticity and what is its closest AI equivalent?',
    opts: [
      "The brain's faster firing rate — equivalent to GPU clock speed",
      "The brain's structural reorganisation in response to experience or injury — analogous to transfer learning and continual learning",
      "The brain's parallel processing — equivalent to multi-thread computing",
      'Neurotransmitter release — equivalent to the softmax output layer',
    ],
    ans: 1,
    exp: 'Neuroplasticity (synaptic remodelling) allows the brain to rewire after learning or injury. Transfer learning and continual/lifelong learning research in AI aims to replicate this adaptive capability.',
  },
];

// ================================================================
// 2. APP STATE
// ================================================================
let apAnimFrame  = null;
let apRunning    = false;
let sortState    = { col: -1, dir: 1 };
let filterText   = '';
let activeRegion = null;
let quizState    = { current: 0, score: 0, answered: false, questions: [] };

// ================================================================
// 3. TOOLTIP
// ================================================================
let tooltipEl;

function initTooltip() {
  tooltipEl = document.getElementById('tooltip');
  document.addEventListener('mousemove', (e) => {
    tooltipEl.style.left = (e.clientX + 16) + 'px';
    tooltipEl.style.top  = (e.clientY - 12) + 'px';
  });
}

function showTooltip(text) {
  tooltipEl.textContent = text;
  tooltipEl.classList.add('visible');
  tooltipEl.setAttribute('aria-hidden', 'false');
}

function hideTooltip() {
  tooltipEl.classList.remove('visible');
  tooltipEl.setAttribute('aria-hidden', 'true');
}

// ================================================================
// 4. TAB NAVIGATION
// ================================================================
function initTabs() {
  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });
}

function switchTab(tabId) {
  document.querySelectorAll('.tab-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.tab === tabId);
  });
  document.querySelectorAll('.tab-section').forEach((s) => {
    s.classList.toggle('active', s.id === 'section-' + tabId);
  });
  // Redraw canvas if switching to calc
  if (tabId === 'neuron-calc') { computeAndUpdate(); }
}

// ================================================================
// 5. NEURON VISUALIZER
// ================================================================

// Myelin segment x-ranges [start, end] and IDs
const MYELIN_SEGS = [
  { x1: 268, x2: 358, id: 'myelin-1' },
  { x1: 378, x2: 468, id: 'myelin-2' },
  { x1: 488, x2: 578, id: 'myelin-3' },
  { x1: 598, x2: 688, id: 'myelin-4' },
];
// Node of Ranvier x-centers (midpoint of each gap)
const RANVIER_XS = [368, 478, 588];

function buildNeuronSVG() {
  return `
<svg viewBox="0 0 820 280" xmlns="http://www.w3.org/2000/svg" aria-label="Biological neuron anatomy diagram">
  <defs>
    <radialGradient id="somaGrad" cx="38%" cy="35%" r="65%">
      <stop offset="0%"   stop-color="#a78bfa"/>
      <stop offset="100%" stop-color="#3b0764"/>
    </radialGradient>
    <radialGradient id="nucleusGrad" cx="40%" cy="38%" r="62%">
      <stop offset="0%"   stop-color="#7c3aed"/>
      <stop offset="100%" stop-color="#1e1b4b"/>
    </radialGradient>
    <linearGradient id="myelinGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%"   stop-color="#6ee7b7" stop-opacity="0.95"/>
      <stop offset="100%" stop-color="#065f46" stop-opacity="0.95"/>
    </linearGradient>
    <radialGradient id="knobGrad" cx="38%" cy="35%" r="65%">
      <stop offset="0%"   stop-color="#d8b4fe"/>
      <stop offset="100%" stop-color="#581c87"/>
    </radialGradient>
    <filter id="apGlow" x="-80%" y="-80%" width="260%" height="260%">
      <feGaussianBlur in="SourceGraphic" stdDeviation="8" result="blur"/>
      <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
    <filter id="somaGlow" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="blur"/>
      <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
    <filter id="nodeGlow" x="-150%" y="-150%" width="400%" height="400%">
      <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="blur"/>
      <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  </defs>

  <!-- ── AXON LINE (behind myelin) ── -->
  <line x1="242" y1="140" x2="695" y2="140"
        stroke="#38bdf8" stroke-width="7" stroke-linecap="round" opacity="0.35"/>

  <!-- ── MYELIN SHEATHS ── -->
  <rect class="myelin-seg" id="myelin-1" x="268" y="127" width="90" height="26" rx="13"
        fill="url(#myelinGrad)" stroke="#34d399" stroke-width="1.5"
        data-tooltip="Myelin Sheath — electrically insulates the axon; produced by Schwann cells"/>
  <rect class="myelin-seg" id="myelin-2" x="378" y="127" width="90" height="26" rx="13"
        fill="url(#myelinGrad)" stroke="#34d399" stroke-width="1.5"
        data-tooltip="Myelin Sheath — speeds conduction velocity up to 120 m/s"/>
  <rect class="myelin-seg" id="myelin-3" x="488" y="127" width="90" height="26" rx="13"
        fill="url(#myelinGrad)" stroke="#34d399" stroke-width="1.5"
        data-tooltip="Myelin Sheath — insulation segment; action potential jumps over this"/>
  <rect class="myelin-seg" id="myelin-4" x="598" y="127" width="90" height="26" rx="13"
        fill="url(#myelinGrad)" stroke="#34d399" stroke-width="1.5"
        data-tooltip="Myelin Sheath — final segment before the axon terminal"/>

  <!-- ── NODES OF RANVIER ── -->
  <circle class="ranvier-node" id="ranvier-1" cx="368" cy="140" r="6"
          fill="#fbbf24" stroke="#f59e0b" stroke-width="1.5"
          data-tooltip="Node of Ranvier — exposed axon gap; action potential regenerates here (saltatory conduction)"/>
  <circle class="ranvier-node" id="ranvier-2" cx="478" cy="140" r="6"
          fill="#fbbf24" stroke="#f59e0b" stroke-width="1.5"
          data-tooltip="Node of Ranvier — the AP jumps from node to node, not along the full axon"/>
  <circle class="ranvier-node" id="ranvier-3" cx="588" cy="140" r="6"
          fill="#fbbf24" stroke="#f59e0b" stroke-width="1.5"
          data-tooltip="Node of Ranvier — high density of voltage-gated Na⁺ channels here"/>

  <!-- ── DENDRITES ── -->
  <g id="dendrite-group"
     data-tooltip="Dendrites — branched extensions that receive incoming synaptic signals from other neurons">
    <!-- Main branches -->
    <line x1="5"  y1="32"  x2="155" y2="110" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="5"  y1="78"  x2="140" y2="123" stroke="#38bdf8" stroke-width="2"   stroke-linecap="round"/>
    <line x1="5"  y1="140" x2="138" y2="140" stroke="#38bdf8" stroke-width="3"   stroke-linecap="round"/>
    <line x1="5"  y1="202" x2="140" y2="157" stroke="#38bdf8" stroke-width="2"   stroke-linecap="round"/>
    <line x1="5"  y1="248" x2="155" y2="170" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round"/>
    <!-- Sub-branches upper -->
    <line x1="55" y1="56"  x2="28"  y2="34"  stroke="#38bdf8" stroke-width="1.5" stroke-linecap="round"/>
    <line x1="55" y1="56"  x2="22"  y2="76"  stroke="#38bdf8" stroke-width="1.5" stroke-linecap="round"/>
    <!-- Sub-branches lower -->
    <line x1="55" y1="220" x2="26"  y2="203" stroke="#38bdf8" stroke-width="1.5" stroke-linecap="round"/>
    <line x1="55" y1="220" x2="20"  y2="240" stroke="#38bdf8" stroke-width="1.5" stroke-linecap="round"/>
  </g>

  <!-- ── SOMA (cell body) ── -->
  <g id="soma-group" data-tooltip="Soma (Cell Body) — integrates all incoming signals; contains the nucleus">
    <ellipse id="soma" cx="190" cy="140" rx="52" ry="48"
             fill="url(#somaGrad)" stroke="#a78bfa" stroke-width="2"
             filter="url(#somaGlow)"/>
    <!-- Nucleus -->
    <circle cx="190" cy="140" r="19" fill="url(#nucleusGrad)" stroke="#7c3aed" stroke-width="1.5"/>
    <!-- Nucleolus -->
    <circle cx="185" cy="136" r="9"  fill="#312e81" opacity="0.85"/>
  </g>

  <!-- ── AXON HILLOCK ── -->
  <polygon id="axon-hillock"
           points="242,149 268,143 268,137 242,131"
           fill="#fbbf24" opacity="0.9" stroke="#f59e0b" stroke-width="1"
           data-tooltip="Axon Hillock — integrates signals; initiates AP if net input exceeds –55 mV threshold"/>

  <!-- ── AXON TERMINAL branches ── -->
  <line x1="695" y1="140" x2="733" y2="97"  stroke="#c084fc" stroke-width="3" stroke-linecap="round"/>
  <line x1="695" y1="140" x2="752" y2="140" stroke="#c084fc" stroke-width="3" stroke-linecap="round"/>
  <line x1="695" y1="140" x2="733" y2="183" stroke="#c084fc" stroke-width="3" stroke-linecap="round"/>

  <!-- ── SYNAPTIC KNOBS ── -->
  <circle class="synaptic-knob" id="knob-1" cx="747" cy="92"  r="12"
          fill="url(#knobGrad)" stroke="#c084fc" stroke-width="2"
          data-tooltip="Synaptic Knob — vesicles here release neurotransmitters into the synaptic cleft"/>
  <circle class="synaptic-knob" id="knob-2" cx="766" cy="140" r="12"
          fill="url(#knobGrad)" stroke="#c084fc" stroke-width="2"
          data-tooltip="Synaptic Knob — signal is converted from electrical to chemical here"/>
  <circle class="synaptic-knob" id="knob-3" cx="747" cy="188" r="12"
          fill="url(#knobGrad)" stroke="#c084fc" stroke-width="2"
          data-tooltip="Synaptic Knob — neurotransmitters bind to receptors on the post-synaptic cell"/>

  <!-- ── LABELS ── -->
  <text x="5"   y="268" font-family="Inter,sans-serif" font-size="10" fill="#4b6078" letter-spacing="1">DENDRITES</text>
  <text x="150" y="210" font-family="Inter,sans-serif" font-size="10" fill="#4b6078" letter-spacing="0.8" text-anchor="middle">SOMA</text>
  <text x="255" y="175" font-family="Inter,sans-serif" font-size="9"  fill="#4b6078" text-anchor="middle">AXON</text>
  <text x="255" y="185" font-family="Inter,sans-serif" font-size="9"  fill="#4b6078" text-anchor="middle">HILLOCK</text>
  <!-- Myelin label + pointer -->
  <text x="313" y="103" font-family="Inter,sans-serif" font-size="9"  fill="#4b6078" text-anchor="middle">MYELIN</text>
  <text x="313" y="113" font-family="Inter,sans-serif" font-size="9"  fill="#4b6078" text-anchor="middle">SHEATH</text>
  <line x1="313" y1="115" x2="313" y2="127" stroke="#3d506b" stroke-width="1" stroke-dasharray="3,2"/>
  <!-- Node label + pointer -->
  <text x="368" y="90"  font-family="Inter,sans-serif" font-size="9"  fill="#4b6078" text-anchor="middle">NODE OF</text>
  <text x="368" y="100" font-family="Inter,sans-serif" font-size="9"  fill="#4b6078" text-anchor="middle">RANVIER</text>
  <line x1="368" y1="102" x2="368" y2="132" stroke="#3d506b" stroke-width="1" stroke-dasharray="3,2"/>
  <!-- Axon label -->
  <text x="440" y="172" font-family="Inter,sans-serif" font-size="10" fill="#4b6078" text-anchor="middle" letter-spacing="1">AXON</text>
  <!-- Terminal label -->
  <text x="756" y="220" font-family="Inter,sans-serif" font-size="9"  fill="#4b6078" text-anchor="middle">AXON TERMINAL</text>
  <text x="756" y="231" font-family="Inter,sans-serif" font-size="9"  fill="#4b6078" text-anchor="middle">(SYNAPTIC KNOBS)</text>

  <!-- ── ACTION POTENTIAL PULSE (hidden initially) ── -->
  <circle id="ap-pulse" cx="268" cy="140" r="14"
          fill="#fbbf24" opacity="0" filter="url(#apGlow)"/>
</svg>`.trim();
}

function initNeuronViz() {
  document.getElementById('neuron-svg-wrap').innerHTML = buildNeuronSVG();
  buildNeuronLegend();

  // Tooltip on SVG parts
  document.querySelectorAll('[data-tooltip]').forEach((el) => {
    el.addEventListener('mouseenter', () => showTooltip(el.dataset.tooltip));
    el.addEventListener('mouseleave', () => hideTooltip());
  });

  document.getElementById('fire-btn').addEventListener('click', fireActionPotential);
  document.getElementById('reset-btn').addEventListener('click', resetNeuron);
}

function buildNeuronLegend() {
  const leg = document.getElementById('neuron-legend');
  leg.innerHTML = NEURON_PARTS.map((p) => `
    <span class="legend-item" data-sel="${p.sel}" title="${p.desc}" role="button" tabindex="0">
      <span class="legend-dot" style="background:${p.color}"></span>${p.name}
    </span>
  `).join('');

  leg.querySelectorAll('.legend-item').forEach((item) => {
    item.addEventListener('click', () => highlightNeuronPart(item.dataset.sel));
    item.addEventListener('keydown', (e) => { if (e.key === 'Enter') highlightNeuronPart(item.dataset.sel); });
  });
}

function highlightNeuronPart(sel) {
  const targets = document.querySelectorAll(sel);
  targets.forEach((el) => {
    el.style.filter = 'drop-shadow(0 0 10px rgba(251,191,36,0.85))';
    setTimeout(() => { el.style.filter = ''; }, 1800);
  });
}

const AP_STATUS_STAGES = [
  { p: 0.00, text: '⚡ Threshold reached — depolarisation initiated (Na⁺ rushing in)' },
  { p: 0.15, text: '📈 Action potential propagating along axon…' },
  { p: 0.38, text: '🦘 Saltatory conduction — jumping to next Node of Ranvier' },
  { p: 0.60, text: '📉 Repolarisation — K⁺ ions rushing out, membrane resets' },
  { p: 0.80, text: '🎯 Signal reaching axon terminal…' },
  { p: 0.96, text: '🧪 Neurotransmitters released into synaptic cleft!' },
];

function setStatus(text, mode) {
  document.getElementById('ap-status-text').textContent = text;
  const dot = document.getElementById('status-dot');
  dot.className = 'status-dot ' + (mode || 'ready');
}

function fireActionPotential() {
  if (apRunning) return;
  apRunning = true;

  const fireBtn  = document.getElementById('fire-btn');
  const resetBtn = document.getElementById('reset-btn');
  fireBtn.disabled  = true;
  resetBtn.disabled = true;

  const pulse    = document.getElementById('ap-pulse');
  const startX   = 268, endX = 695;
  const DURATION = 2800; // ms
  let startTime  = null;
  let lastStage  = -1;

  function frame(ts) {
    if (!startTime) startTime = ts;
    const elapsed  = ts - startTime;
    const progress = Math.min(elapsed / DURATION, 1);
    const curX     = startX + (endX - startX) * progress;

    // Move pulse
    pulse.setAttribute('cx', curX);
    pulse.setAttribute('opacity', '1');

    // Status text
    for (let i = AP_STATUS_STAGES.length - 1; i >= 0; i--) {
      if (progress >= AP_STATUS_STAGES[i].p && i !== lastStage) {
        setStatus(AP_STATUS_STAGES[i].text, 'firing');
        lastStage = i;
        break;
      }
    }

    // Myelin glow
    MYELIN_SEGS.forEach((seg) => {
      const el = document.getElementById(seg.id);
      if (!el) return;
      if (curX >= seg.x1 && curX <= seg.x2) {
        el.style.filter   = 'drop-shadow(0 0 6px rgba(52,211,153,0.8))';
        el.style.opacity  = '1';
      } else {
        el.style.filter  = '';
        el.style.opacity = '0.85';
      }
    });

    // Node of Ranvier flash
    RANVIER_XS.forEach((nx, i) => {
      const el = document.getElementById('ranvier-' + (i + 1));
      if (!el) return;
      if (Math.abs(curX - nx) < 22) {
        el.style.fill   = '#ffffff';
        el.style.filter = 'url(#nodeGlow)';
        el.setAttribute('r', '9');
      } else {
        el.style.fill   = '#fbbf24';
        el.style.filter = '';
        el.setAttribute('r', '6');
      }
    });

    // Terminal knob flash
    if (progress > 0.93) {
      ['knob-1','knob-2','knob-3'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) {
          el.style.fill   = '#e879f9';
          el.style.filter = 'drop-shadow(0 0 8px rgba(232,121,249,0.9))';
        }
      });
    }

    if (progress < 1) {
      apAnimFrame = requestAnimationFrame(frame);
    } else {
      // Completion
      setTimeout(() => {
        pulse.setAttribute('opacity', '0');
        setStatus('✅ Signal transmitted — neurotransmitters released', 'done');
        MYELIN_SEGS.forEach((seg) => {
          const el = document.getElementById(seg.id);
          if (el) { el.style.filter = ''; el.style.opacity = '0.85'; }
        });
        setTimeout(() => {
          apRunning = false;
          resetNeuron();
        }, 2200);
      }, 400);
    }
  }

  apAnimFrame = requestAnimationFrame(frame);
}

function resetNeuron() {
  if (apAnimFrame) { cancelAnimationFrame(apAnimFrame); apAnimFrame = null; }
  apRunning = false;

  const pulse = document.getElementById('ap-pulse');
  if (pulse) { pulse.setAttribute('opacity', '0'); pulse.setAttribute('cx', '268'); }

  MYELIN_SEGS.forEach((seg) => {
    const el = document.getElementById(seg.id);
    if (el) { el.style.filter = ''; el.style.opacity = '0.85'; }
  });
  RANVIER_XS.forEach((_, i) => {
    const el = document.getElementById('ranvier-' + (i + 1));
    if (el) { el.style.fill = '#fbbf24'; el.style.filter = ''; el.setAttribute('r', '6'); }
  });
  ['knob-1','knob-2','knob-3'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) { el.style.fill = ''; el.style.filter = ''; }
  });

  setStatus('Ready — click "Fire!" to begin', 'ready');
  document.getElementById('fire-btn').disabled  = false;
  document.getElementById('reset-btn').disabled = false;
}

// ================================================================
// 6. ARTIFICIAL NEURON CALCULATOR
// ================================================================
const CALC_PARAMS = [
  { id: 'x1', label: 'Input x₁',    min: -5, max: 5, step: 0.1, init: 1.0 },
  { id: 'w1', label: 'Weight w₁',   min: -5, max: 5, step: 0.1, init: 0.5 },
  { id: 'x2', label: 'Input x₂',    min: -5, max: 5, step: 0.1, init: 2.0 },
  { id: 'w2', label: 'Weight w₂',   min: -5, max: 5, step: 0.1, init: 0.8 },
  { id: 'b',  label: 'Bias b',       min: -5, max: 5, step: 0.1, init: 0.0 },
];

const ACTIVATIONS = {
  sigmoid: (z) => 1 / (1 + Math.exp(-z)),
  relu:    (z) => Math.max(0, z),
  tanh:    (z) => Math.tanh(z),
  step:    (z) => (z >= 0 ? 1 : 0),
};

const GRAPH_Y_RANGE = {
  sigmoid: { yMin: -0.1, yMax: 1.1 },
  relu:    { yMin: -0.5, yMax: 5.5 },
  tanh:    { yMin: -1.2, yMax: 1.2 },
  step:    { yMin: -0.3, yMax: 1.3 },
};

function initCalc() {
  const container = document.getElementById('calc-sliders');
  container.innerHTML = CALC_PARAMS.map((p) => `
    <div class="input-row">
      <label class="slider-label" for="${p.id}">${p.label}</label>
      <div class="slider-group">
        <input type="range" class="slider" id="${p.id}"
               min="${p.min}" max="${p.max}" step="${p.step}" value="${p.init}">
        <span class="slider-val" id="${p.id}-val">${p.init.toFixed(1)}</span>
      </div>
    </div>
  `).join('');

  CALC_PARAMS.forEach((p) => {
    const slider = document.getElementById(p.id);
    const valEl  = document.getElementById(p.id + '-val');
    slider.addEventListener('input', () => {
      valEl.textContent = parseFloat(slider.value).toFixed(1);
      computeAndUpdate();
    });
  });

  document.getElementById('activation-fn').addEventListener('change', computeAndUpdate);
  computeAndUpdate();
}

function getCalcValues() {
  return {
    x1: parseFloat(document.getElementById('x1').value),
    w1: parseFloat(document.getElementById('w1').value),
    x2: parseFloat(document.getElementById('x2').value),
    w2: parseFloat(document.getElementById('w2').value),
    b:  parseFloat(document.getElementById('b').value),
    fn: document.getElementById('activation-fn').value,
  };
}

function fmt(n) { return n.toFixed(4); }
function fmtS(n) {
  const s = n.toFixed(1);
  return n >= 0 ? s : s; // keep sign
}

function computeAndUpdate() {
  const { x1, w1, x2, w2, b, fn } = getCalcValues();
  const z    = w1 * x1 + w2 * x2 + b;
  const yhat = ACTIVATIONS[fn](z);

  // Step-by-step math
  const stepsEl = document.getElementById('math-steps');
  stepsEl.innerHTML = `
    <div class="math-step">
      <span class="sn">Step 1</span>
      <span class="se">Weighted Sum: z = w₁x₁ + w₂x₂ + b</span>
      <span class="sv"></span>
    </div>
    <div class="math-step hl">
      <span class="sn">Step 2</span>
      <span class="se">z = (${fmtS(w1)})×(${fmtS(x1)}) + (${fmtS(w2)})×(${fmtS(x2)}) + (${fmtS(b)})</span>
      <span class="sv">= ${fmt(z)}</span>
    </div>
    <div class="math-step hl">
      <span class="sn">Step 3</span>
      <span class="se">ŷ = ${fnLabel(fn)}(${fmt(z)})</span>
      <span class="sv">= ${fmt(yhat)}</span>
    </div>
  `;

  // Output display
  document.getElementById('output-value').textContent = fmt(yhat);

  // Bar fill (normalised)
  const norm = normOutput(yhat, fn);
  document.getElementById('output-fill').style.width = (norm * 100).toFixed(1) + '%';

  // Graph
  drawGraph(fn, z);
}

function fnLabel(fn) {
  return { sigmoid: 'σ', relu: 'ReLU', tanh: 'tanh', step: 'step' }[fn] || fn;
}

function normOutput(yhat, fn) {
  if (fn === 'sigmoid' || fn === 'step') return Math.min(Math.max(yhat, 0), 1);
  if (fn === 'tanh')   return Math.min(Math.max((yhat + 1) / 2, 0), 1);
  if (fn === 'relu')   return Math.min(yhat / 5, 1);
  return 0.5;
}

function drawGraph(fn, currentZ) {
  const canvas = document.getElementById('act-canvas');
  if (!canvas) return;
  const ctx  = canvas.getContext('2d');
  const W    = canvas.width;
  const H    = canvas.height;
  const { yMin, yMax } = GRAPH_Y_RANGE[fn];
  const zMin = -5, zMax = 5;

  ctx.clearRect(0, 0, W, H);

  // Background
  ctx.fillStyle = 'rgba(0,0,0,0.28)';
  ctx.fillRect(0, 0, W, H);

  function toX(z) { return (z - zMin) / (zMax - zMin) * W; }
  function toY(y) { return (1 - (y - yMin) / (yMax - yMin)) * H; }

  // Grid lines
  ctx.strokeStyle = 'rgba(255,255,255,0.05)';
  ctx.lineWidth = 1;
  for (let z = zMin; z <= zMax; z++) {
    ctx.beginPath(); ctx.moveTo(toX(z), 0); ctx.lineTo(toX(z), H); ctx.stroke();
  }
  for (let y = Math.ceil(yMin * 2) / 2; y <= yMax; y += 0.5) {
    ctx.beginPath(); ctx.moveTo(0, toY(y)); ctx.lineTo(W, toY(y)); ctx.stroke();
  }

  // Axes
  ctx.strokeStyle = 'rgba(255,255,255,0.18)';
  ctx.lineWidth = 1.5;
  const axisY = toY(0);
  const axisX = toX(0);
  if (axisY >= 0 && axisY <= H) {
    ctx.beginPath(); ctx.moveTo(0, axisY); ctx.lineTo(W, axisY); ctx.stroke();
  }
  if (axisX >= 0 && axisX <= W) {
    ctx.beginPath(); ctx.moveTo(axisX, 0); ctx.lineTo(axisX, H); ctx.stroke();
  }

  // Axis labels
  ctx.fillStyle = 'rgba(255,255,255,0.25)';
  ctx.font = '11px Inter, sans-serif';
  ctx.fillText('z', W - 12, axisY > 20 ? axisY - 6 : 14);
  ctx.fillText('f(z)', axisX + 4, 13);

  // Function curve
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth   = 2.5;
  ctx.beginPath();
  let first = true;
  for (let px = 0; px <= W; px++) {
    const z = zMin + (px / W) * (zMax - zMin);
    const y = ACTIVATIONS[fn](z);
    const cy = toY(Math.max(yMin, Math.min(yMax, y)));
    if (first) { ctx.moveTo(px, cy); first = false; }
    else        ctx.lineTo(px, cy);
  }
  ctx.stroke();

  // Current z marker
  if (currentZ !== undefined && currentZ >= zMin && currentZ <= zMax) {
    const cy = toY(Math.max(yMin, Math.min(yMax, ACTIVATIONS[fn](currentZ))));
    const cx = toX(currentZ);

    // Dashed vertical
    ctx.save();
    ctx.strokeStyle = 'rgba(251,191,36,0.45)';
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.moveTo(cx, 0); ctx.lineTo(cx, H); ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    // Point
    ctx.beginPath();
    ctx.arc(cx, cy, 5.5, 0, Math.PI * 2);
    ctx.fillStyle = '#fbbf24';
    ctx.fill();
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }
}

// ================================================================
// 7. BRAIN EXPLORER
// ================================================================
function buildBrainSVG() {
  const gradDefs = BRAIN_REGIONS.map((r) => `
    <radialGradient id="rg-${r.id}" cx="50%" cy="45%" r="55%">
      <stop offset="0%"   stop-color="${r.color}" stop-opacity="0.75"/>
      <stop offset="100%" stop-color="${r.color}" stop-opacity="0.18"/>
    </radialGradient>
  `).join('');

  const hotspots = BRAIN_REGIONS.map((r) => `
    <g class="region-hotspot" data-region="${r.id}" role="button" tabindex="0"
       aria-label="Brain region: ${r.name}">
      <circle class="region-ring" cx="${r.cx}" cy="${r.cy}" r="${r.r + 8}"
              fill="${r.color}" opacity="0.07"/>
      <circle class="region-circle" cx="${r.cx}" cy="${r.cy}" r="${r.r}"
              fill="url(#rg-${r.id})" stroke="${r.color}" stroke-width="2"/>
      <text x="${r.cx}" y="${r.cy + 1}" text-anchor="middle" dominant-baseline="middle"
            font-family="Inter,sans-serif" font-size="7.5" font-weight="700"
            fill="rgba(255,255,255,0.92)" pointer-events="none">${r.abbr}</text>
    </g>
  `).join('');

  return `
<svg viewBox="0 0 420 300" xmlns="http://www.w3.org/2000/svg" aria-label="Human brain lateral view">
  <defs>
    ${gradDefs}
  </defs>

  <!-- Brain outline (lateral hemisphere) -->
  <path d="M 155,265 C 130,265 105,255 84,240 C 63,225 47,205 37,182
           C 27,158 24,132 30,107 C 37,82 53,60 76,45 C 100,29 130,20 162,17
           C 193,14 225,18 253,30 C 280,42 302,62 316,86 C 330,110 334,137 328,162
           C 322,187 307,207 286,221 C 268,233 246,240 223,246
           C 205,251 188,256 172,261 C 165,263 160,265 155,265 Z"
        fill="rgba(56,189,248,0.04)" stroke="rgba(56,189,248,0.22)" stroke-width="2.5"/>

  <!-- Cerebellum -->
  <ellipse cx="330" cy="255" rx="50" ry="33"
           fill="rgba(56,189,248,0.04)" stroke="rgba(56,189,248,0.22)" stroke-width="2.5"/>
  <!-- Cerebellum folia -->
  <path d="M 285,255 Q 330,248 375,255" stroke="rgba(56,189,248,0.14)" stroke-width="1" fill="none"/>
  <path d="M 283,263 Q 330,256 377,263" stroke="rgba(56,189,248,0.12)" stroke-width="1" fill="none"/>
  <path d="M 290,247 Q 330,241 370,247" stroke="rgba(56,189,248,0.10)" stroke-width="1" fill="none"/>

  <!-- Brainstem -->
  <path d="M 163,264 C 165,274 168,284 170,297"
        stroke="rgba(56,189,248,0.28)" stroke-width="6" stroke-linecap="round" fill="none"/>

  <!-- Central sulcus (dashed) -->
  <path d="M 197,19 Q 196,55 190,92 Q 184,130 178,162"
        stroke="rgba(56,189,248,0.18)" stroke-width="1.5" stroke-dasharray="5,3" fill="none"/>

  <!-- Sylvian (lateral) fissure (dashed) -->
  <path d="M 74,187 Q 130,177 180,171 Q 225,167 268,174 Q 295,179 310,185"
        stroke="rgba(56,189,248,0.18)" stroke-width="1.5" stroke-dasharray="5,3" fill="none"/>

  <!-- Minor sulci for texture -->
  <path d="M 82,126 Q 116,114 154,111" stroke="rgba(56,189,248,0.10)" stroke-width="1" stroke-dasharray="3,2" fill="none"/>
  <path d="M 220,20 Q 256,28 281,46"   stroke="rgba(56,189,248,0.10)" stroke-width="1" stroke-dasharray="3,2" fill="none"/>
  <path d="M 291,76 Q 311,91 317,110"  stroke="rgba(56,189,248,0.10)" stroke-width="1" stroke-dasharray="3,2" fill="none"/>

  <!-- Lobe labels -->
  <text x="108" y="74"  font-family="Inter,sans-serif" font-size="9" fill="rgba(56,189,248,0.22)" text-anchor="middle" letter-spacing="0.5">FRONTAL</text>
  <text x="240" y="58"  font-family="Inter,sans-serif" font-size="9" fill="rgba(56,189,248,0.20)" text-anchor="middle" letter-spacing="0.5">PARIETAL</text>
  <text x="320" y="108" font-family="Inter,sans-serif" font-size="8" fill="rgba(56,189,248,0.18)" text-anchor="middle" letter-spacing="0.5">OCCIPITAL</text>
  <text x="170" y="198" font-family="Inter,sans-serif" font-size="8" fill="rgba(56,189,248,0.18)" text-anchor="middle" letter-spacing="0.5">TEMPORAL</text>
  <text x="330" y="297" font-family="Inter,sans-serif" font-size="8" fill="rgba(56,189,248,0.18)" text-anchor="middle" letter-spacing="0.5">CEREBELLUM</text>

  <!-- Region hotspots -->
  ${hotspots}
</svg>`.trim();
}

function initBrainExplorer() {
  document.getElementById('brain-svg-wrap').innerHTML = buildBrainSVG();

  // Wire SVG hotspot clicks
  document.querySelectorAll('.region-hotspot').forEach((el) => {
    el.addEventListener('click', () => showRegion(el.dataset.region));
    el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') showRegion(el.dataset.region); });
  });

  // Quick-buttons below diagram
  const container = document.getElementById('region-buttons');
  container.innerHTML = BRAIN_REGIONS.map((r) => `
    <button class="region-btn" data-region="${r.id}" style="border-color:${r.color}22">
      <span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:${r.color};margin-right:6px;vertical-align:middle"></span>${r.name}
    </button>
  `).join('');

  container.querySelectorAll('.region-btn').forEach((btn) => {
    btn.addEventListener('click', () => showRegion(btn.dataset.region));
  });
}

function showRegion(regionId) {
  const r = BRAIN_REGIONS.find((x) => x.id === regionId);
  if (!r) return;
  activeRegion = regionId;

  // Update SVG selected state
  document.querySelectorAll('.region-hotspot').forEach((el) => {
    const isActive = el.dataset.region === regionId;
    el.classList.toggle('selected', isActive);
    const circle = el.querySelector('.region-circle');
    if (circle) circle.setAttribute('stroke-width', isActive ? '3.5' : '2');
  });

  // Update quick-buttons
  document.querySelectorAll('.region-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.region === regionId);
  });

  // Show info
  document.getElementById('brain-placeholder').style.display = 'none';
  const content = document.getElementById('brain-info-content');
  content.style.display = 'block';

  const tagStyle = `background:${r.color}22;color:${r.color};border:1px solid ${r.color}44`;

  content.innerHTML = `
    <div class="region-name">${r.name}</div>
    <div class="region-lobe" style="${tagStyle}">${r.lobe}</div>

    <div class="region-section">
      <h4>🧬 Biological Function</h4>
      <p>${r.bioFunc}</p>
    </div>

    <div class="region-section">
      <h4>🤖 AI Analogue</h4>
      <p><strong style="color:var(--purple)">${r.aiAnalogue}</strong></p>
      <p style="margin-top:6px">${r.aiDesc}</p>
      <div class="ai-tags">
        ${r.aiExamples.map((ex) => `<span class="ai-tag">${ex}</span>`).join('')}
      </div>
    </div>

    <p class="paper-ref">📄 ${r.section} of your report</p>
  `;
}

// ================================================================
// 8. COMPARISON TABLE
// ================================================================
let compRows = [...COMPARISON_DATA];

function initTable() {
  renderTableRows();

  document.getElementById('table-filter').addEventListener('input', (e) => {
    filterText = e.target.value.toLowerCase();
    renderTableRows();
  });

  document.querySelectorAll('.comp-table th.sortable').forEach((th) => {
    th.addEventListener('click', () => {
      const col = parseInt(th.dataset.col);
      if (sortState.col === col) {
        sortState.dir *= -1;
      } else {
        sortState.col = col;
        sortState.dir = 1;
      }
      document.querySelectorAll('.comp-table th.sortable').forEach((t) => {
        t.classList.remove('sort-asc', 'sort-desc');
      });
      th.classList.add(sortState.dir === 1 ? 'sort-asc' : 'sort-desc');
      renderTableRows();
    });
  });
}

function getCellText(row, col) {
  switch (col) {
    case 0: return row.f;
    case 1: return row.bio;
    case 2: return row.ai;
    case 3: return row.el;
    default: return '';
  }
}

function renderTableRows() {
  let rows = [...COMPARISON_DATA];

  // Filter
  if (filterText) {
    rows = rows.filter((r) =>
      [r.f, r.bio, r.ai, r.el].some((v) => v.toLowerCase().includes(filterText))
    );
  }

  // Sort
  if (sortState.col >= 0) {
    rows.sort((a, b) => {
      const va = getCellText(a, sortState.col).toLowerCase();
      const vb = getCellText(b, sortState.col).toLowerCase();
      return va < vb ? -sortState.dir : va > vb ? sortState.dir : 0;
    });
  }

  document.getElementById('row-count').textContent = `${rows.length} row${rows.length !== 1 ? 's' : ''}`;

  const tbody = document.getElementById('comp-tbody');
  if (!rows.length) {
    tbody.innerHTML = `<tr><td colspan="4" style="text-align:center;color:var(--text-3);padding:32px">No matching rows</td></tr>`;
    return;
  }

  tbody.innerHTML = rows.map((r) => {
    const badgeCls = { bio: 'edge-bio', ai: 'edge-ai', tie: 'edge-tie' }[r.edge] || 'edge-tie';
    return `
      <tr>
        <td>${r.f}</td>
        <td>${r.bio}</td>
        <td>${r.ai}</td>
        <td><span class="edge-badge ${badgeCls}">${r.el}</span></td>
      </tr>
    `;
  }).join('');
}

// ================================================================
// 9. QUIZ
// ================================================================
const TOPIC_COLORS = {
  'Neuron Biology':  '#38bdf8',
  'AI Architecture': '#818cf8',
  'Neuron Math':     '#34d399',
  'Brain Anatomy':   '#f472b6',
  'Comparison':      '#fbbf24',
};

function initQuiz() {
  quizState.questions = [...QUIZ_QUESTIONS]; // no shuffle — keep ordered
  quizState.current   = 0;
  quizState.score     = 0;
  quizState.answered  = false;
  buildTopicList();
  renderQuestion();
}

function buildTopicList() {
  const topics = [...new Set(QUIZ_QUESTIONS.map((q) => q.topic))];
  const container = document.getElementById('topic-list');
  container.innerHTML = topics.map((t) => `
    <div class="topic-row" id="topic-row-${t.replace(/\s+/g,'-')}">
      <span class="topic-dot" style="background:${TOPIC_COLORS[t] || '#64748b'}"></span>
      <span class="topic-name">${t}</span>
      <span class="topic-badge" id="topic-badge-${t.replace(/\s+/g,'-')}" style="background:rgba(255,255,255,0.06);color:var(--text-3)">—</span>
    </div>
  `).join('');
}

function updateScoreDisplay() {
  const answered = quizState.current;
  const score    = quizState.score;
  document.getElementById('score-display').textContent = `${score} / ${answered}`;
  const pct = answered ? Math.round((score / answered) * 100) : null;
  const pctEl = document.getElementById('score-pct');
  pctEl.textContent = pct !== null ? pct + '%' : '—';
  pctEl.style.color = pct === null ? 'var(--text-3)' : pct >= 70 ? 'var(--green)' : pct >= 40 ? 'var(--yellow)' : 'var(--red)';
}

function renderQuestion() {
  const { questions, current } = quizState;
  if (current >= questions.length) { showFinalScore(); return; }

  const q        = questions[current];
  const total    = questions.length;
  const progress = (current / total) * 100;
  const topicColor = TOPIC_COLORS[q.topic] || '#64748b';

  const container = document.getElementById('quiz-main');
  container.innerHTML = `
    <div class="q-progress-bar">
      <div class="q-progress-fill" style="width:${progress}%"></div>
    </div>
    <div class="q-meta">
      <span class="q-counter">Question ${current + 1} of ${total}</span>
      <span class="q-topic-badge" style="background:${topicColor}22;color:${topicColor}">${q.topic}</span>
    </div>
    <p class="q-text">${q.q}</p>
    <div class="q-options">
      ${q.opts.map((opt, i) => `
        <button class="q-option" id="opt-${i}" data-idx="${i}">${opt}</button>
      `).join('')}
    </div>
    <div class="q-explanation" id="q-explanation">💡 ${q.exp}</div>
    <div class="q-btn-row" id="q-btn-row">
      <button class="btn btn-ghost" id="next-btn" style="display:none">
        ${current + 1 < total ? 'Next Question →' : 'See Results'}
      </button>
    </div>
  `;

  quizState.answered = false;

  // Wire option clicks
  container.querySelectorAll('.q-option').forEach((btn) => {
    btn.addEventListener('click', () => selectAnswer(parseInt(btn.dataset.idx)));
  });

  document.getElementById('next-btn').addEventListener('click', () => {
    quizState.current++;
    renderQuestion();
    updateScoreDisplay();
  });
}

function selectAnswer(idx) {
  if (quizState.answered) return;
  quizState.answered = true;

  const q = quizState.questions[quizState.current];
  const correct = idx === q.ans;
  if (correct) quizState.score++;

  // Style options
  for (let i = 0; i < q.opts.length; i++) {
    const btn = document.getElementById('opt-' + i);
    if (!btn) continue;
    btn.disabled = true;
    if (i === q.ans) btn.classList.add('correct');
    else if (i === idx && !correct) btn.classList.add('wrong');
  }

  // Show explanation
  const expEl = document.getElementById('q-explanation');
  if (expEl) expEl.style.display = 'block';

  // Show next button
  const nextBtn = document.getElementById('next-btn');
  if (nextBtn) nextBtn.style.display = 'inline-flex';

  // Update topic badge
  const topicKey = q.topic.replace(/\s+/g, '-');
  const badge = document.getElementById('topic-badge-' + topicKey);
  if (badge) {
    badge.textContent = correct ? '✓' : '✗';
    badge.style.background = correct ? 'rgba(52,211,153,0.15)' : 'rgba(248,113,113,0.15)';
    badge.style.color       = correct ? 'var(--green)'          : 'var(--red)';
  }

  updateScoreDisplay();
}

function showFinalScore() {
  const { score, questions } = quizState;
  const total = questions.length;
  const pct   = Math.round((score / total) * 100);
  const msg   = pct >= 80 ? '🎉 Excellent! You\'re well prepared.' :
                pct >= 60 ? '👍 Good effort. Review the missed topics.' :
                            '📖 Keep studying — revisit your paper notes.';

  document.getElementById('quiz-main').innerHTML = `
    <div class="final-score-view">
      <div class="big-score" style="color:${pct>=70?'var(--green)':pct>=40?'var(--yellow)':'var(--red)'}">
        ${score} / ${total}
      </div>
      <div class="score-msg">${pct}% — ${msg}</div>
      <button class="btn btn-primary" id="restart-quiz-btn">↺ Try Again</button>
    </div>
  `;

  document.getElementById('restart-quiz-btn').addEventListener('click', () => {
    initQuiz();
    updateScoreDisplay();
  });
}

// ================================================================
// 10. INITIALISE EVERYTHING
// ================================================================
document.addEventListener('DOMContentLoaded', () => {
  initTooltip();
  initTabs();
  initNeuronViz();
  initCalc();
  initBrainExplorer();
  initTable();
  initQuiz();
  updateScoreDisplay();
});
