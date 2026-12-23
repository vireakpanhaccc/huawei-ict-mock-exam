// Visual lessons for the AI direction of the Cloud Track (Preliminary Stage, HCIA level).
// Block types are described at the top of js/visual.js. Chapter ids start with "ai".
window.CHAPTERS = (window.CHAPTERS || []).concat([
  { id: "ai1", dir: "ai", title: "1 · AI basics and technology fields" },
  { id: "ai2", dir: "ai", title: "2 · Cutting-edge AI: driving, RL and agents" },
  { id: "ai3", dir: "ai", title: "3 · Large models and RAG" },
  { id: "ai4", dir: "ai", title: "4 · Huawei AI: full stack and ModelArts" }
]);
window.LESSONS = window.LESSONS || {};
[
  // ---------------------------------------------------------------- 1 · AI basics
  { id: "ai-concepts", ch: "ai1", title: "AI, machine learning and deep learning", tricky: true, blocks: [
    { t: "stack", layers: [
      ["Artificial intelligence", "machines doing tasks that need human intelligence", 1],
      ["Machine learning", "learns from data instead of only hand-written rules", 2],
      ["Deep learning", "multi-layer neural networks learn features themselves", 3],
      ["Large models", "very large deep learning models", 4]], caption: "Each layer is part of the one above it: DL ⊂ ML ⊂ AI" },
    { t: "compare", cols: ["School", "Idea", "Example"], rows: [
      ["Symbolism", "intelligence = logic and symbols, rules written by experts", "expert systems, knowledge graphs"],
      ["Connectionism", "intelligence = networks of simple neurons", "neural networks, deep learning"],
      ["Behaviorism (actionism)", "intelligence = perceiving and acting in the world", "robots, control systems"]] },
    { t: "compare", cols: ["", "Weak (narrow) AI", "Strong (general) AI"], rows: [["Does", "one kind of task well", "any intellectual task a human can"], ["Exists today?", "yes: classifiers, chatbots, Go programs", "no"]] },
    { t: "tip", text: "**Turing test** (Alan Turing, 1950): a judge chats in text with a hidden human and a machine. If the judge can't reliably tell which is the machine, it passes." }
  ], key: ["DL ⊂ ML ⊂ AI.", "Three schools: symbolism (rules), connectionism (neural nets), behaviorism (perception–action)."] },

  { id: "ai-history", ch: "ai1", title: "A short history of AI", blocks: [
    { t: "timeline", items: [
      ["1950", "Turing proposes the Turing test", 7],
      ["1956", "Dartmouth workshop: the term \"artificial intelligence\" is coined", 1],
      ["1970s–90s", "booms and two \"AI winters\"; expert systems in the 1980s", 6],
      ["1997", "IBM Deep Blue beats chess champion Garry Kasparov", 3],
      ["2012", "AlexNet wins ImageNet: the deep learning boom starts", 2],
      ["2016", "AlphaGo beats Go champion Lee Sedol (4–1)", 4],
      ["2017", "the Transformer: \"Attention Is All You Need\"", 5],
      ["2022", "ChatGPT brings large models to everyone", 1]] },
    { t: "cards", cols: 3, items: [["Data", "big data to learn from", "", 1], ["Computing power", "GPUs and AI chips", "", 2], ["Algorithms", "deep neural networks", "", 3]] },
    { t: "tip", text: "The three drivers of today's AI: **data, computing power, algorithms**." }
  ], key: ["1956 Dartmouth = birth of the name AI.", "AlexNet 2012, AlphaGo 2016, Transformer 2017, ChatGPT 2022."] },

  { id: "ai-fields", ch: "ai1", title: "Computer vision, NLP and speech", tricky: true, blocks: [
    { t: "compare", cols: ["CV task", "Question it answers", "Output"], rows: [
      ["Image classification", "What is in this image?", "one label: \"cat\""],
      ["Object detection", "What objects, and where?", "labels + bounding boxes"],
      ["Image segmentation", "Which pixels belong to what?", "a label for every pixel"],
      ["OCR", "What text is in the image?", "machine-readable text"]] },
    { t: "split", cols: [
      { h: "NLP: language", c: 2, blocks: [{ t: "cards", cols: 1, items: [["Machine translation", "", "", 2], ["Sentiment analysis", "positive or negative?", "", 2], ["Named entity recognition", "find names, places, dates", "", 2], ["Question answering · summarization · text generation", "", "", 2]] }] },
      { h: "Speech", c: 3, blocks: [{ t: "cards", cols: 1, items: [["ASR", "speech → text", "", 3], ["TTS", "text → speech", "", 3], ["Speaker recognition", "who is speaking (voiceprint)", "", 3]] }] }] },
    { t: "tip", text: "The outline's three fields: **computer vision, NLP and automatic speech recognition (ASR)**. Don't mix up ASR (listen) and TTS (speak)." }
  ], key: ["Classification = what; detection = what + where; segmentation = every pixel.", "ASR turns speech into text; TTS turns text into speech."] },

  { id: "ai-applications", ch: "ai1", title: "Where AI is used, and its challenges", blocks: [
    { t: "cards", cols: 4, items: [["Healthcare", "medical image analysis", "", 6], ["Finance", "fraud detection, risk control", "", 3], ["Manufacturing", "visual quality inspection", "", 7], ["Retail", "recommendations", "", 4], ["Transport", "intelligent driving, smart cities", "", 1], ["Service", "chatbots and assistants", "", 2], ["Science", "weather, drug discovery", "", 5], ["Office", "writing, coding, search", "", 4]] },
    { t: "cards", cols: 3, items: [["Data", "quality, quantity, labeling cost", "", 7], ["Privacy and security", "personal data, attacks on models", "", 6], ["Explainability", "deep models are a \"black box\"", "", 4], ["Bias and fairness", "biased data → unfair decisions", "", 3], ["Hallucination", "generative AI can state false things fluently", "", 1], ["Cost", "compute and energy", "", 2]] }
  ], key: ["AI = data + algorithms + computing power + a real scenario.", "Biased data gives biased models; personal data needs privacy protection."] },

  // ---------------------------------------------------------------- 2 · cutting-edge AI
  { id: "ai-driving", ch: "ai2", title: "Intelligent driving: SAE levels", tricky: true, blocks: [
    { t: "compare", cols: ["Level", "Name", "Who drives"], rows: [
      ["L0", "No automation", "the human, with warnings at most"],
      ["L1", "Driver assistance", "system helps with steering **or** speed (e.g. adaptive cruise)"],
      ["L2", "Partial automation", "system steers **and** controls speed; the human supervises all the time"],
      ["L3", "Conditional automation", "system drives in set conditions; the human must take over when asked"],
      ["L4", "High automation", "no human needed inside its design conditions"],
      ["L5", "Full automation", "anywhere, any conditions"]] },
    { t: "flow", steps: [["Perception", "cameras, LiDAR, mmWave radar, ultrasonic", 1], ["Fusion and prediction", "where is everything going?", 4], ["Planning and decision", "route and behavior", 3], ["Control", "steer, brake, accelerate", 2]] },
    { t: "tip", text: "Up to **L2** the human is driving; from **L3** the system drives while it's engaged. The cloud trains and simulates on road data, then updates cars over the air." }
  ], key: ["6 levels, L0 to L5.", "L2 = steering and speed but human supervises; L3 = human takes over on request."] },

  { id: "ai-rl", ch: "ai2", title: "Reinforcement learning", tricky: true, blocks: [
    { t: "hub", center: ["Agent", "chooses actions by its policy"], spokes: [
      { to: ["Environment", "the world the agent acts in", 2], go: "action", back: "new state + reward" }] },
    { t: "cards", cols: 3, items: [["State", "the situation now", "", 1], ["Action", "what the agent does", "", 2], ["Reward", "feedback number", "", 3], ["Policy", "state → action", "", 4], ["Value", "expected long-term reward", "", 5], ["Goal", "maximize cumulative reward", "", 6]] },
    { t: "compare", cols: ["Learning type", "Learns from", "Example"], rows: [
      ["Supervised", "labeled examples (input + right answer)", "spam or not spam"],
      ["Unsupervised", "unlabeled data, finding structure", "customer clustering"],
      ["Reinforcement", "trial and error with rewards", "AlphaGo, robot control, RLHF"]] },
    { t: "tip", text: "**Exploration vs exploitation**: try something new to learn more, or use the best action known so far." }
  ], key: ["Loop: agent → action → environment → state + reward → agent.", "The policy maps states to actions; the reward is the feedback."] },

  { id: "ai-agents", ch: "ai2", title: "AI agents", blocks: [
    { t: "hub", center: ["Large model", "the \"brain\""], spokes: [
      { to: ["Planning", "split the goal into steps, reflect", 1], go: "plans" },
      { to: ["Memory", "context now, stored knowledge later", 2], go: "remembers" },
      { to: ["Tools", "search, APIs, code, databases", 3], go: "calls", back: "results" },
      { to: ["Action", "does things, checks the outcome", 4], go: "acts" }] },
    { t: "flow", steps: [["Goal", "", 7], ["Think", "plan the next step", 1], ["Act", "call a tool", 3], ["Observe", "read the result", 2], ["Answer or repeat", "", 4]] },
    { t: "compare", cols: ["", "Chatbot", "Agent"], rows: [["Works on", "one message at a time", "a goal, over many steps"], ["Uses tools", "no", "yes"], ["Takes actions", "no", "yes, and checks the results"]] },
    { t: "tip", text: "Several specialized agents working together = a **multi-agent system**. Agents need limits: permissions, guardrails and human approval for risky actions." }
  ], key: ["Agent = large model + planning + memory + tools.", "Loop: think → act → observe → repeat."] },

  // ---------------------------------------------------------------- 3 · large models
  { id: "ai-llm-basics", ch: "ai3", title: "What a large model is", blocks: [
    { t: "cards", cols: 3, items: [["Big parameters", "billions or more", "", 1], ["Big data", "trained on massive datasets", "", 2], ["Big compute", "thousands of AI chips", "", 3]] },
    { t: "timeline", items: [["2017", "Transformer", 1], ["2018", "BERT (Google, encoder: understanding) and GPT-1 (OpenAI, decoder: generation)", 2], ["2020", "GPT-3, about 175 billion parameters", 3], ["2022", "ChatGPT", 4], ["2023", "multimodal models; Huawei Pangu Models 3.0", 5]] },
    { t: "cards", cols: 3, items: [["Foundation model", "one pre-trained model adapts to many tasks", "", 1], ["Multimodal", "text + images + audio…", "", 4], ["Emergent abilities", "e.g. in-context learning appear at scale", "", 2], ["Scaling laws", "more size, data and compute → predictably better", "", 3]] }
  ], key: ["Large model = big parameters + big data + big compute, pre-trained then adapted.", "BERT = encoder (understand); GPT = decoder (generate)."] },

  { id: "ai-llm-training", ch: "ai3", title: "How a large model is built", tricky: true, blocks: [
    { t: "flow", steps: [["Pre-training", "predict the next token on huge unlabeled text (self-supervised); most expensive", 1], ["Supervised fine-tuning", "instruction → answer examples", 2], ["Alignment (RLHF)", "human rankings → reward model → RL", 4], ["Deployment", "inference; quantization to shrink", 3]] },
    { t: "compare", cols: ["", "Full fine-tuning", "Parameter-efficient (LoRA, adapters, prompt tuning)"], rows: [["Updates", "all weights", "a small number of extra or selected weights"], ["Cost", "high", "much lower"]] },
    { t: "compare", cols: ["Approach", "Changes", "Use it to"], rows: [["Prompt engineering", "the input only", "steer behavior quickly"], ["RAG", "the input: adds retrieved documents", "add fresh or private knowledge"], ["Fine-tuning", "the model's weights", "teach a task, style or format"]] }
  ], key: ["Pre-train → SFT → RLHF → deploy.", "LoRA trains few parameters; quantization uses lower-precision numbers."] },

  { id: "ai-transformer", ch: "ai3", title: "Tokens, attention and generation", blocks: [
    { t: "anatomy", parts: [["Huawei", "token 1", 1], [" Cloud", "token 2", 2], [" is", "token 3", 3], [" great", "token 4", 4]], caption: "Text is split into tokens: words or parts of words" },
    { t: "flow", steps: [["Tokens", "", 7], ["Embeddings", "each token → a vector", 1], ["Transformer layers", "self-attention + feed-forward", 4], ["Next-token probabilities", "", 3], ["Pick one, append, repeat", "autoregressive generation", 2]] },
    { t: "cards", cols: 3, items: [["Self-attention", "each token weighs every other token", "", 4], ["Positional encoding", "tells the model word order", "", 5], ["Context window", "max tokens it can consider at once", "", 1], ["Temperature", "higher = more random, lower = more deterministic", "", 3], ["Hallucination", "fluent but false output", "", 6], ["Encoder / decoder", "understand (BERT) / generate (GPT)", "", 2]] }
  ], key: ["Generation is one token at a time, each depending on the ones before.", "Self-attention is the core of the Transformer."] },

  { id: "ai-layers", ch: "ai3", title: "Layering: from foundation models to scenarios", tricky: true, blocks: [
    { t: "stack", layers: [
      ["L2: X scenario models", "ready-to-use models for one business scenario (e.g. a government hotline, foreign-object detection on a conveyor belt)", 3],
      ["L1: N industry models", "trained with industry data: government, finance, manufacturing, mining, meteorology", 2],
      ["L0: 5 foundation models", "NLP · CV · multimodal · prediction · scientific computing", 1],
      ["AI platform and compute", "ModelArts on Ascend", 7]], caption: "Huawei Pangu Models 3.0 (July 2023): the \"5+N+X\" three-layer architecture" },
    { t: "tip", text: "Build general ability once (L0), specialize it for an industry (L1), then for a scenario (L2). Customers can train their own models from L0 or L1 with their own data." }
  ], key: ["5 = five L0 foundation models; N = industry models; X = scenario models.", "L0 is the base layer, L2 is closest to the business task."] },

  { id: "ai-rag", ch: "ai3", title: "RAG: retrieval-augmented generation", tricky: true, blocks: [
    { t: "flow", label: "1 · Build the knowledge base (once, and whenever documents change)", steps: [["Documents", "", 7], ["Split into chunks", "", 2], ["Embedding model", "chunk → vector", 4], ["Vector database", "", 1]] },
    { t: "flow", label: "2 · Answer a question", steps: [["Question", "", 7], ["Similarity search", "top-k chunks", 1], ["Prompt", "question + chunks", 3], ["Large model", "", 4], ["Answer with sources", "", 2]] },
    { t: "compare", cols: ["", "RAG", "Fine-tuning"], rows: [["Changes the weights", "no", "yes"], ["Update knowledge", "update the documents", "train again"], ["Shows sources", "yes", "no"], ["Best for", "facts that change, private data", "style, format, task behavior"]] }
  ], key: ["RAG retrieves relevant chunks and adds them to the prompt before generating.", "It reduces hallucination and needs no retraining."] },

  // ---------------------------------------------------------------- 4 · Huawei AI
  { id: "ai-fullstack", ch: "ai4", title: "Huawei's full-stack, all-scenario AI", tricky: true, blocks: [
    { t: "stack", layers: [
      ["Application enablement", "ModelArts: develop, train, deploy", 2],
      ["AI framework", "MindSpore: open source, device–edge–cloud", 1],
      ["Chip enablement", "CANN: heterogeneous compute architecture for Ascend", 4],
      ["Ascend chips", "Ascend 910: training · Ascend 310: inference", 3],
      ["Atlas hardware", "modules, cards, edge stations, servers, clusters", 7]], caption: "Full stack = chips + chip enablement + framework + application enablement" },
    { t: "cards", cols: 5, items: [["Public cloud", "", "", 1], ["Private cloud", "", "", 2], ["Edge", "", "", 3], ["Industrial IoT devices", "", "", 4], ["Consumer devices", "", "", 5]] },
    { t: "timeline", items: [["2018", "Huawei Connect: the full-stack, all-scenario AI strategy; Ascend 310", 1], ["2019", "Ascend 910 for training", 2], ["2020", "MindSpore open-sourced", 3]] }
  ], key: ["Ascend 910 trains, Ascend 310 infers; CANN enables the chips; MindSpore is the framework; ModelArts is the platform.", "All-scenario = public cloud, private cloud, edge, IoT and consumer devices."] },

  { id: "ai-modelarts", ch: "ai4", title: "ModelArts: one-stop AI development", blocks: [
    { t: "flow", steps: [["Data preparation", "import, label, process", 2], ["Development", "Notebook (JupyterLab)", 1], ["Training", "training jobs on CPU/GPU/Ascend", 3], ["Model management", "create models from outputs", 4], ["Deployment", "real-time · batch · edge", 5]] },
    { t: "cards", cols: 3, items: [["OBS", "holds datasets, outputs and models (ModelArts has no storage of its own)", "", 7], ["AI Gallery", "share and subscribe: datasets, algorithms, models, notebooks", "", 4], ["ExeML", "zero-code automatic training (in the HCIA course)", "", 2]] },
    { t: "tip", text: "Frameworks: MindSpore, PyTorch, TensorFlow and others. Older consoles call deployable models \"AI applications\"." }
  ], key: ["Data → develop → train → manage → deploy.", "Data, outputs and models live in OBS."] },

  { id: "ai-ma-data", ch: "ai4", title: "ModelArts data management and labeling", blocks: [
    { t: "flow", steps: [["Import from OBS", "", 7], ["Label", "manual · team · auto", 1], ["Process", "clean, augment", 2], ["Publish a version", "a fixed snapshot", 3], ["Train", "", 4]] },
    { t: "compare", cols: ["Labeling type", "You mark"], rows: [
      ["Image classification", "one tag per image"],
      ["Object detection", "a box around each object"],
      ["Image segmentation", "the outline (pixels) of each object"],
      ["Text classification", "a category per text"],
      ["Named entity recognition", "names, places, dates in text"],
      ["Sound classification / speech", "sounds or spoken words"]] },
    { t: "tip", text: "**Auto labeling**: label some data, the system pre-labels the rest, you confirm. **Team labeling**: split the work among labelers, with review." }
  ], key: ["Box around objects = object detection; one tag = classification.", "Auto labeling still needs some human labels and checking."] },

  { id: "ai-ma-dev-train", ch: "ai4", title: "Notebook and training jobs", blocks: [
    { t: "cards", cols: 3, items: [["Notebook", "JupyterLab in the browser", "or remote development from VS Code over SSH", 1], ["Training job", "algorithm + data + image + resources", "inputs and outputs in OBS", 3], ["Resource pools", "public (shared) or dedicated (reserved for you)", "CPU · GPU · Ascend", 2]] },
    { t: "flow", steps: [["Write and debug", "in a Notebook", 1], ["Code and data", "in OBS", 7], ["Create a training job", "algorithm, data, output path, flavor", 3], ["Watch logs and metrics", "", 4], ["Model files", "in the OBS output path", 2]] },
    { t: "tip", text: "Too slow on one server? Use **distributed training** on several nodes. Stop notebooks you aren't using: they're billed while running." }
  ], key: ["Notebook = develop; training job = train at scale.", "Training reads from and writes to OBS."] },

  { id: "ai-ma-deploy", ch: "ai4", title: "Deploying models, and AI Gallery", tricky: true, blocks: [
    { t: "compare", cols: ["Deploy as", "Works like", "Use when"], rows: [
      ["Real-time service", "an API endpoint, answers each request now", "apps need predictions within seconds"],
      ["Batch service", "processes a big dataset in OBS, writes results to OBS", "lots of data, results later"],
      ["Edge service", "runs on devices or nodes near the data", "low latency on-site, works offline"]] },
    { t: "flow", steps: [["Model source", "training job · OBS · container image", 7], ["Create the model", "", 1], ["Deploy", "real-time · batch · edge", 3], ["Call and monitor", "", 2], ["Stop when done", "to stop paying", 6]] },
    { t: "cards", cols: 4, items: [["Datasets", "", "", 1], ["Algorithms", "", "", 2], ["Models", "", "", 3], ["Notebooks", "code examples", "", 4]] },
    { t: "tip", text: "AI Gallery: publish and subscribe to AI assets, so you don't start from zero." }
  ], key: ["Real-time = now; batch = lots, later; edge = on-site.", "A running service keeps billing until you stop it."] }
].forEach(function (l) { window.LESSONS[l.id] = l; });
