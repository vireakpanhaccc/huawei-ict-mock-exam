// Cloud Track · AI direction (40% of the exam). Covers only the scope rows ticked for the
// Preliminary Stage: AI basics (basic concepts, technology fields, cutting-edge technologies,
// basics of large models) and the Huawei AI development platform (full-stack, all-scenario AI and
// ModelArts usage). Questions are original. Same compact format as bank/cloud/cloud.js.
window.BANK = window.BANK || {};
window.BANK.ai = [];
(function () {
  var bank = window.BANK.ai, n = {};
  function add(lesson, area, items) {
    items.forEach(function (it) {
      var last = it[it.length - 1];
      var extra = last && typeof last === "object" && !Array.isArray(last) ? it.pop() : {};
      var t = it[0], key = lesson + "-" + t;
      n[key] = (n[key] || 0) + 1;
      var q = { id: key + n[key], type: t === "s" ? "single" : t === "m" ? "multi" : "tf", area: area, lesson: lesson, q: it[1] };
      if (t === "tf") { q.answer = it[2]; q.why = it[3]; } else { q.options = it[2]; q.answer = it[3]; q.why = it[4]; }
      if (extra.group) q.group = extra.group;
      bank.push(q);
    });
  }
  var CONCEPTS = "Basic AI concepts", FIELDS = "AI technology fields", EDGE = "Cutting-edge AI", LLM = "Basics of large models",
    STACK = "Huawei full-stack AI and ModelArts", USE = "ModelArts usage";

  // ------------------------------------------------------------ AI basics
  add("ai-concepts", CONCEPTS, [
    ["s", "Which relationship between AI, machine learning and deep learning is correct?",
      ["Deep learning ⊂ machine learning ⊂ artificial intelligence", "AI ⊂ machine learning ⊂ deep learning", "Machine learning ⊂ deep learning ⊂ AI", "They are three unrelated fields"], "A",
      "Deep learning is one kind of machine learning, which is one approach to AI."],
    ["tf", "Machine learning lets a system improve from data instead of following only hand-written rules.", true,
      "That's the core idea of machine learning: learn patterns from examples."],
    ["s", "Which school of AI builds intelligence from logic and rules, as in expert systems?",
      ["Symbolism", "Connectionism", "Behaviorism", "Evolutionism"], "A",
      "Symbolism represents knowledge as symbols and rules.", { group: "ai-schools" }],
    ["s", "Neural networks and deep learning belong to which school of AI?",
      ["Connectionism", "Symbolism", "Behaviorism", "Formalism"], "A",
      "Connectionism models intelligence as networks of simple connected neurons.", { group: "ai-schools" }],
    ["tf", "Today's AI systems, such as image classifiers and chatbots, are examples of strong (general) AI.", false,
      "They are **weak (narrow)** AI: good at specific tasks. Strong, general AI doesn't exist yet."],
    ["s", "What does the Turing test check?",
      ["Whether a judge can tell a machine from a human through text conversation", "How fast a computer multiplies numbers", "Whether a robot can walk", "How much memory a program uses"], "A",
      "Alan Turing proposed it in 1950 as a test of machine intelligence."],
    ["m", "Which are the three main schools of AI? (Choose all that apply)",
      ["Symbolism", "Connectionism", "Behaviorism (actionism)", "Containerism"], "ABC",
      "Symbolism (rules), connectionism (neural networks) and behaviorism (perception and action).", { group: "ai-schools" }],
    ["s", "What does behaviorism (actionism) focus on?",
      ["Perceiving and acting in the environment, as robots and control systems do", "Logic rules written by experts", "Very large neural networks only", "Databases of facts"], "A",
      "Behaviorism sees intelligence in the loop between perception and action."]
  ]);

  add("ai-history", CONCEPTS, [
    ["s", "At which 1956 event was the term \"artificial intelligence\" coined?",
      ["The Dartmouth workshop", "The first ImageNet challenge", "The release of ChatGPT", "The launch of the World Wide Web"], "A",
      "John McCarthy and colleagues organized the 1956 Dartmouth workshop, the birth of AI as a field."],
    ["s", "Which 2016 event showed deep learning and reinforcement learning beating a world champion at Go?",
      ["AlphaGo vs Lee Sedol", "Deep Blue vs Kasparov", "Watson on Jeopardy!", "AlexNet on ImageNet"], "A",
      "AlphaGo won 4–1. Deep Blue (1997) played chess."],
    ["tf", "IBM's Deep Blue beat the world chess champion Garry Kasparov in 1997.", true,
      "A milestone for search-based AI."],
    ["tf", "AI developed steadily without setbacks; there were never any \"AI winters\".", false,
      "AI went through booms and two winters, when funding and interest collapsed after promises weren't met."],
    ["s", "Which 2012 result started the modern deep learning boom in computer vision?",
      ["AlexNet winning the ImageNet challenge", "The Turing test proposal", "The first expert system", "Deep Blue's chess victory"], "A",
      "AlexNet, a deep CNN trained on GPUs, beat other methods by a wide margin."],
    ["m", "Which drove the recent AI boom? (Choose all that apply)",
      ["Large amounts of data", "Powerful computing (GPUs and AI chips)", "Better algorithms such as deep neural networks", "The end of the internet"], "ABC",
      "Data, computing power and algorithms: the three drivers."],
    ["s", "Which 2017 paper introduced the Transformer architecture?",
      ["Attention Is All You Need", "Computing Machinery and Intelligence", "A Relational Model of Data for Large Shared Data Banks", "The Dartmouth proposal"], "A",
      "The Transformer is the basis of today's large language models."]
  ]);

  add("ai-fields", FIELDS, [
    ["s", "Which computer vision task answers \"what objects are in the image, and where?\" with boxes?",
      ["Object detection", "Image classification", "Image segmentation", "Speech synthesis"], "A",
      "Detection gives labels plus bounding boxes; classification gives one label; segmentation labels pixels."],
    ["s", "Which computer vision task assigns a label to every pixel of an image?",
      ["Image segmentation", "Image classification", "Object detection", "OCR"], "A",
      "Segmentation works at pixel level."],
    ["s", "What does ASR do?",
      ["Converts speech into text", "Converts text into speech", "Writes captions for images", "Detects objects in video"], "A",
      "ASR = automatic speech recognition. Text to speech is TTS.", { group: "ai-asr" }],
    ["tf", "TTS (text to speech) and ASR (automatic speech recognition) are the same task.", false,
      "They're opposites: ASR listens (speech → text), TTS speaks (text → speech).", { group: "ai-asr" }],
    ["tf", "OCR, which extracts text from images of documents, is a computer vision application.", true,
      "OCR reads text from images, so it belongs to computer vision."],
    ["m", "Which are NLP tasks? (Choose all that apply)",
      ["Machine translation", "Sentiment analysis", "Named entity recognition", "Image segmentation"], "ABC",
      "Image segmentation is a computer vision task."],
    ["s", "An app reads customer reviews and labels each one positive or negative. Which task is this?",
      ["Sentiment analysis", "Speech recognition", "Object detection", "Face recognition"], "A",
      "Judging the opinion in a text is sentiment analysis, an NLP task."],
    ["m", "Which are speech processing tasks? (Choose all that apply)",
      ["Speech recognition (ASR)", "Speech synthesis (TTS)", "Speaker (voiceprint) recognition", "Text summarization", "Image classification"], "ABC",
      "Summarization is NLP and image classification is CV."],
    ["s", "Which three AI technology fields does the exam outline list?",
      ["Computer vision, NLP and automatic speech recognition", "Databases, storage and networking", "Containers, VMs and bare metal", "Chess, Go and poker"], "A",
      "The outline's \"AI technology fields\" row: computer vision, NLP and ASR."]
  ]);

  add("ai-applications", CONCEPTS, [
    ["m", "Which are common AI applications? (Choose all that apply)",
      ["Medical image analysis", "Fraud detection in finance", "Visual quality inspection in factories", "Product recommendations in e-commerce"], "ABCD",
      "AI is used across healthcare, finance, manufacturing, retail and more."],
    ["tf", "Deep learning models are often hard to explain, which is called the \"black box\" problem.", true,
      "Millions of learned weights don't map to human-readable reasons."],
    ["s", "Which is NOT a usual challenge of applying AI?",
      ["AI models never need any data", "Data privacy and security", "Bias in the training data", "Explaining a model's decisions"], "A",
      "Models need data, often lots of it; that's a challenge in itself."],
    ["tf", "Biased training data can lead an AI model to make unfair decisions.", true,
      "Models learn the patterns in their data, including its biases."],
    ["s", "A customer-service bot answers common questions in natural language. Which field does it mainly rely on?",
      ["Natural language processing", "Computer vision", "Speech synthesis only", "Robot control"], "A",
      "Understanding and generating text is NLP."],
    ["tf", "Because AI learns from data, collecting personal data for training raises no privacy concerns.", false,
      "Personal data in training sets is a major privacy and legal concern."]
  ]);

  // ------------------------------------------------------------ cutting-edge AI
  add("ai-driving", EDGE, [
    ["s", "At which SAE level does the system handle both steering and speed, while the driver must supervise all the time?",
      ["L2 partial automation", "L1 driver assistance", "L3 conditional automation", "L5 full automation"], "A",
      "L2 controls steering **and** speed, but the human is still responsible and watching."],
    ["s", "At which level can the system drive in set conditions, but the driver must take over when asked?",
      ["L3", "L2", "L4", "L0"], "A",
      "L3 is conditional automation: the system drives, with a human fallback."],
    ["tf", "At L4, no human driver is needed within the system's designed operating conditions.", true,
      "L4 is high automation inside its design domain; L5 works everywhere."],
    ["tf", "Adaptive cruise control on its own (speed only) is L3 automation.", false,
      "Helping with speed **or** steering alone is L1 driver assistance."],
    ["m", "Which sensors do intelligent driving systems use for perception? (Choose all that apply)",
      ["Cameras", "LiDAR", "Millimeter-wave radar", "Ultrasonic radar"], "ABCD",
      "Systems fuse several sensor types for a reliable picture of the road."],
    ["s", "Which order matches an intelligent driving system?",
      ["Perception → planning and decision → control", "Control → perception → planning", "Planning → control → perception", "Decision → perception → control"], "A",
      "Sense the world, decide what to do, then steer, brake and accelerate."],
    ["s", "How many SAE driving automation levels are there?",
      ["6 (L0 to L5)", "5 (L1 to L5)", "4 (L1 to L4)", "3 (L1 to L3)"], "A",
      "L0 (no automation) through L5 (full automation)."],
    ["tf", "Intelligent driving uses the cloud to train and simulate models on large amounts of road data, then updates cars over the air.", true,
      "Road data → labeling → training → simulation → OTA update is the data loop."]
  ]);

  add("ai-rl", EDGE, [
    ["s", "In reinforcement learning, what does the agent try to maximize?",
      ["The cumulative (long-term) reward", "The number of labels", "The size of the dataset", "The number of actions per second"], "A",
      "The goal is the total reward over time, not just the next reward."],
    ["m", "Which are core elements of reinforcement learning? (Choose all that apply)",
      ["Agent", "Environment", "Action", "Reward", "A label for every example"], "ABCD",
      "Labels belong to supervised learning."],
    ["s", "Which type of learning needs labeled examples (an input plus the correct answer)?",
      ["Supervised learning", "Reinforcement learning", "Unsupervised learning", "Clustering"], "A",
      "Supervised learning maps inputs to known answers.", { group: "ai-learning-types" }],
    ["s", "Grouping customers by behavior without any labels is which type of learning?",
      ["Unsupervised learning", "Supervised learning", "Reinforcement learning", "Instruction tuning"], "A",
      "Finding structure in unlabeled data is unsupervised learning.", { group: "ai-learning-types" }],
    ["tf", "Reinforcement learning learns by trial and error from rewards, not from a labeled dataset.", true,
      "The agent acts, sees the reward, and improves its policy."],
    ["tf", "In reinforcement learning, the policy is the reward that the environment returns.", false,
      "The **policy** maps states to actions. The **reward** is the environment's feedback."],
    ["s", "What is the exploration–exploitation trade-off?",
      ["Choosing between trying new actions and using the best action known so far", "Choosing between CPUs and GPUs", "Choosing between labels and features", "Choosing between SNAT and DNAT"], "A",
      "Explore to learn more, exploit to collect reward now."],
    ["m", "Where is reinforcement learning used? (Choose all that apply)",
      ["Game playing, such as AlphaGo", "Robot control", "Aligning large language models with human feedback (RLHF)", "Storing objects in OBS"], "ABC",
      "RL fits any problem with actions and feedback."]
  ]);

  add("ai-agents", EDGE, [
    ["m", "Which are building blocks of an AI agent built on a large model? (Choose all that apply)",
      ["A large model as the \"brain\"", "Planning (breaking a goal into steps)", "Memory", "Tool use (APIs, search, code)", "A fixed list of if-then rules only"], "ABCD",
      "Agents add planning, memory and tools around a large model."],
    ["tf", "An AI agent can call external tools, look at the results and decide its next step by itself.", true,
      "That think → act → observe loop is what makes it an agent."],
    ["tf", "A chatbot that answers one message at a time, with no tools or actions, is a full AI agent.", false,
      "Agents pursue a goal over many steps and act with tools; a plain chatbot doesn't."],
    ["s", "An agent searches the web, drafts a report, checks it and fixes errors before answering. Which loop is this?",
      ["Plan, act with tools, observe, repeat", "Pre-training, fine-tuning, RLHF", "Perception, control, braking", "SNAT, DNAT, routing"], "A",
      "This plan–act–observe cycle is the classic agent loop."],
    ["s", "What is memory for in an agent?",
      ["Keeping context and earlier results to use in later steps", "Speeding up the GPU", "Encrypting network traffic", "Labeling images"], "A",
      "Short-term memory is the current context; long-term memory is stored knowledge."],
    ["s", "Several agents with different roles (planner, coder, reviewer) work together. What is this called?",
      ["A multi-agent system", "A single-layer perceptron", "A DaemonSet", "A shared EVS disk"], "A",
      "Specialized agents collaborating form a multi-agent system."],
    ["m", "Which risks must be managed when agents take actions? (Choose all that apply)",
      ["Wrong or harmful actions caused by model mistakes", "Data leaking through the tools they use", "The need for permission limits and human approval for risky steps", "Agents being unable to use any tools"], "ABC",
      "Agents can and do use tools; that's exactly why they need guardrails."]
  ]);

  // ------------------------------------------------------------ large models
  add("ai-llm-basics", LLM, [
    ["tf", "A large model is a deep learning model with a very large number of parameters, pre-trained on massive data.", true,
      "Big parameters, big data and big compute define a large model."],
    ["s", "What is a foundation model?",
      ["A large pre-trained general model that can be adapted to many tasks", "A model trained from scratch for one narrow task", "A database index", "A Kubernetes object"], "A",
      "Pre-train once, adapt many times."],
    ["s", "What are \"emergent abilities\" of large models?",
      ["Abilities such as in-context learning that appear once models are large enough", "Abilities that only small models have", "Errors caused by too much data", "Running without electricity"], "A",
      "Some abilities appear only at scale."],
    ["tf", "Multimodal large models can work with more than one kind of data, such as text and images.", true,
      "Multimodal = text, images, audio and more in one model."],
    ["tf", "BERT is a decoder-only model built mainly to generate text, like GPT.", false,
      "BERT is an **encoder** model for understanding text; GPT models are decoders for generation."],
    ["m", "Which statements about how large models developed are correct? (Choose all that apply)",
      ["The Transformer (2017) is the basis of most large language models", "GPT-3 (2020) has about 175 billion parameters", "ChatGPT (2022) brought large models to the general public", "Large models appeared before neural networks were invented"], "ABC",
      "Large models are themselves very large neural networks."],
    ["s", "What do scaling laws describe?",
      ["Performance improves predictably as model size, data and compute grow", "Models get worse with more data", "Only the number of layers matters", "How GPU prices change over time"], "A",
      "Scaling laws are why models kept getting bigger."]
  ]);

  add("ai-llm-training", LLM, [
    ["s", "What is the main training task in LLM pre-training?",
      ["Predicting the next token on huge amounts of unlabeled text (self-supervised)", "Labeling every sentence by hand", "Playing games for rewards", "Clustering documents"], "A",
      "The text itself supplies the answer, so no human labels are needed."],
    ["s", "Which step teaches a pre-trained model to follow instructions, using example prompt–answer pairs?",
      ["Supervised fine-tuning (SFT)", "Pre-training", "Tokenization", "Quantization"], "A",
      "SFT trains on curated instruction → answer examples.", { group: "ai-stages" }],
    ["s", "What does RLHF use to align a model?",
      ["Human preference rankings, a reward model and reinforcement learning", "Only more pre-training data", "A bigger vocabulary", "Image labels"], "A",
      "Humans rank answers, a reward model learns those preferences, and RL optimizes the model against it."],
    ["tf", "Pre-training is usually the most expensive stage, needing huge amounts of data and compute.", true,
      "Fine-tuning and alignment cost far less than pre-training."],
    ["tf", "LoRA updates all of a model's parameters, so it costs more than full fine-tuning.", false,
      "LoRA is **parameter-efficient**: it trains a small number of added weights."],
    ["m", "Which are parameter-efficient fine-tuning methods? (Choose all that apply)",
      ["LoRA", "Adapters", "Prompt tuning", "Full retraining from scratch"], "ABC",
      "Retraining from scratch is the opposite of efficient."],
    ["s", "Which order is typical when building a chat model?",
      ["Pre-training → supervised fine-tuning → RLHF alignment", "RLHF → pre-training → fine-tuning", "Fine-tuning → pre-training → RLHF", "Deployment → pre-training → SFT"], "A",
      "Knowledge first, then instruction following, then alignment with human preferences.", { group: "ai-stages" }],
    ["s", "Which technique shrinks a model for cheaper deployment by using lower-precision numbers?",
      ["Quantization", "RLHF", "Tokenization", "Data labeling"], "A",
      "For example, storing weights as 8-bit integers instead of 16- or 32-bit floats."]
  ]);

  add("ai-transformer", LLM, [
    ["s", "What does self-attention let a Transformer do?",
      ["Weigh how much each token relates to every other token in the input", "Store data in OBS", "Read images pixel by pixel only", "Replace all training data"], "A",
      "Attention builds context: each token looks at all the others."],
    ["tf", "LLMs generate text one token at a time, each new token depending on the tokens before it.", true,
      "This is autoregressive generation."],
    ["tf", "A higher temperature setting makes a model's output more deterministic.", false,
      "Higher temperature = more random and varied; lower temperature = more predictable."],
    ["s", "What is a token?",
      ["A piece of text, such as a word or part of a word, that the model reads and writes", "A password for the model", "A GPU core", "A kind of image label"], "A",
      "Models work on tokens, not characters or whole sentences."],
    ["s", "What is the context window?",
      ["The maximum number of tokens a model can consider at once", "The model's training time", "The number of GPUs used", "The size of the vocabulary file"], "A",
      "Everything (prompt, documents, conversation) must fit in the context window."],
    ["s", "A model confidently invents a citation that doesn't exist. What is this called?",
      ["Hallucination", "Overfitting to labels", "Quantization", "Tokenization"], "A",
      "Fluent but false output is a hallucination; RAG helps reduce it."],
    ["m", "Which are parts of the Transformer architecture? (Choose all that apply)",
      ["Self-attention (multi-head attention)", "Feed-forward layers", "Positional encoding", "Convolution-only layers with no attention"], "ABC",
      "The Transformer replaced recurrence and convolution with attention."],
    ["s", "What turns tokens into vectors of numbers that the model can process?",
      ["Embeddings", "RLHF", "Labels", "Snapshots"], "A",
      "Each token is mapped to an embedding vector."]
  ]);

  add("ai-layers", LLM, [
    ["s", "What does the \"5\" in Huawei Pangu's \"5+N+X\" architecture stand for?",
      ["Five L0 foundation models: NLP, CV, multimodal, prediction and scientific computing", "Five L2 scenario models", "Five Ascend chips", "Five cloud regions"], "A",
      "Pangu Models 3.0: 5 foundation models (L0), N industry models (L1), X scenario models (L2).", { group: "ai-pangu-l0" }],
    ["s", "Which layer holds models trained with industry data, such as for government, finance or mining?",
      ["L1 industry models", "L0 foundation models", "L2 scenario models", "The chip layer"], "A",
      "L1 = N industry models."],
    ["s", "Which layer provides ready-to-use models for one specific business scenario?",
      ["L2 scenario models", "L0 foundation models", "L1 industry models", "The chip layer"], "A",
      "L2 = X scenario models, the closest to the business task."],
    ["tf", "L0 is the top layer, closest to a single business task.", false,
      "L0 is the **base**: general foundation models. L2 is closest to the task."],
    ["tf", "Customers can train their own models from Pangu L0 or L1 models using their own data.", true,
      "That's the point of layering: specialize a general model instead of starting from scratch."],
    ["m", "Which are L0 foundation models in Pangu Models 3.0? (Choose all that apply)",
      ["NLP", "CV", "Multimodal", "Prediction", "Scientific computing", "Kubernetes"], "ABCDE",
      "Kubernetes is a container orchestrator, not a model.", { group: "ai-pangu-l0" }],
    ["s", "What is the main idea of layering large models (L0 → L1 → L2)?",
      ["Build general ability once, then specialize it for industries and scenarios", "Train every scenario model from scratch", "Use one layer per GPU", "Store each layer in a different region"], "A",
      "Specializing a shared foundation saves data, compute and time."]
  ]);

  add("ai-rag", LLM, [
    ["s", "What does RAG stand for?",
      ["Retrieval-augmented generation", "Random attention graph", "Reinforced answer grading", "Rapid AI gateway"], "A",
      "Retrieve relevant information, augment the prompt with it, then generate."],
    ["s", "In RAG, what happens before the model generates its answer?",
      ["Relevant document chunks are retrieved and added to the prompt", "The model is fully retrained", "The question is turned into an image", "The GPU is replaced"], "A",
      "The retrieved chunks give the model facts to ground its answer."],
    ["tf", "RAG changes the model's weights every time a new document is added.", false,
      "RAG changes only the **input**; you update the document store, not the model."],
    ["tf", "RAG can reduce hallucinations by grounding answers in retrieved sources.", true,
      "The model answers from the provided text and can cite it."],
    ["s", "Where are document embeddings usually stored for fast similarity search?",
      ["In a vector database", "In an EIP", "In a security group", "In a Docker image tag"], "A",
      "Vector databases find the chunks whose embeddings are closest to the question's."],
    ["m", "Which steps belong to building a RAG knowledge base? (Choose all that apply)",
      ["Split documents into chunks", "Turn the chunks into embeddings", "Store the vectors in a vector database", "Delete the source documents"], "ABC",
      "You keep the sources: answers should be able to cite them."],
    ["s", "Company policies change every week, and answers must quote them. Which approach fits best?",
      ["RAG over the policy documents", "Pre-training a new model every week", "Raising the temperature", "Shrinking the context window"], "A",
      "Updating documents is cheap; retraining weekly isn't."],
    ["m", "Which are advantages of RAG over fine-tuning for adding knowledge? (Choose all that apply)",
      ["Knowledge is updated by updating documents, without retraining", "Answers can show their sources", "Private data can stay in your own store", "It always makes the model smaller"], "ABC",
      "RAG doesn't change the model's size."],
    ["tf", "Fine-tuning is usually a better choice than RAG for teaching a model a new output style or format.", true,
      "RAG adds knowledge; fine-tuning changes behavior, style and format."]
  ]);

  // ------------------------------------------------------------ Huawei AI
  add("ai-fullstack", STACK, [
    ["s", "Which layer of Huawei's full-stack AI is CANN?",
      ["Chip enablement: the heterogeneous compute architecture for Ascend", "The AI framework", "The application platform", "The storage service"], "A",
      "CANN sits between the Ascend chips and frameworks such as MindSpore."],
    ["s", "Which Ascend processor is mainly for training?",
      ["Ascend 910", "Ascend 310", "Kunpeng 920", "Atlas 200"], "A",
      "Ascend 910 trains; Ascend 310 does inference. Kunpeng 920 is a general-purpose server CPU.", { group: "ai-ascend" }],
    ["s", "Which Ascend processor is mainly for inference, including at the edge?",
      ["Ascend 310", "Ascend 910", "Kunpeng 920", "Atlas 900"], "A",
      "Ascend 310 is the low-power inference processor.", { group: "ai-ascend" }],
    ["tf", "MindSpore is Huawei's open-source AI framework for device, edge and cloud.", true,
      "MindSpore supports training and inference across device, edge and cloud."],
    ["m", "Which layers make up Huawei's full-stack AI? (Choose all that apply)",
      ["Chips (Ascend)", "Chip enablement (CANN)", "AI framework (MindSpore)", "Application enablement (ModelArts)", "Object storage (OBS)"], "ABCD",
      "Full stack = chips, chip enablement, framework, application enablement."],
    ["tf", "\"All-scenario\" means Huawei's AI targets only the public cloud.", false,
      "All-scenario covers public cloud, private cloud, edge computing, industrial IoT devices and consumer devices."],
    ["s", "What is Atlas?",
      ["Huawei's AI hardware family built on Ascend: modules, cards, edge stations, servers and clusters", "A container image registry", "A database engine", "A load balancing algorithm"], "A",
      "Atlas products bring Ascend chips to device, edge and cloud."],
    ["s", "When did Huawei announce its full-stack, all-scenario AI strategy?",
      ["2018, at Huawei Connect", "2008", "2012", "2023"], "A",
      "Announced at Huawei Connect 2018, together with the Ascend 310."]
  ]);

  add("ai-modelarts", STACK, [
    ["s", "What is ModelArts?",
      ["Huawei Cloud's one-stop AI development platform", "A container image registry", "A relational database", "A VPN gateway"], "A",
      "It covers data, development, training, model management and deployment."],
    ["tf", "ModelArts keeps datasets, training outputs and models in OBS buckets rather than in storage of its own.", true,
      "ModelArts has no data storage of its own: input, output and cache files live in OBS."],
    ["s", "Which order matches the ModelArts AI development workflow?",
      ["Data preparation → development → training → model management → deployment", "Deployment → training → data preparation", "Training → data preparation → development → deployment", "Model management → data → deployment → training"], "A",
      "Prepare the data, write the code, train, register the model, deploy it."],
    ["m", "Which can you do in ModelArts? (Choose all that apply)",
      ["Label and manage data", "Develop code in notebooks", "Run training jobs", "Deploy models as services", "Create VPC peering connections"], "ABCD",
      "VPC peering is a networking task, not ModelArts."],
    ["s", "Where in ModelArts can you share or subscribe to datasets, algorithms and models?",
      ["AI Gallery", "KooGallery images", "SWR", "Cloud Eye"], "A",
      "AI Gallery is the ModelArts community for sharing AI assets."],
    ["tf", "ModelArts supports only Huawei's MindSpore; PyTorch and TensorFlow can't be used.", false,
      "ModelArts supports mainstream frameworks, including PyTorch and TensorFlow, as well as MindSpore."],
    ["s", "In the HCIA course, which ModelArts feature trains models with zero code from labeled data?",
      ["ExeML (automatic learning)", "Notebook", "Workflow", "Edge service"], "A",
      "ExeML automates training for tasks such as image classification and object detection."],
    ["m", "Which compute resources can ModelArts training use? (Choose all that apply)",
      ["CPUs", "GPUs", "Ascend AI processors", "OBS storage classes"], "ABC",
      "OBS storage classes are storage, not compute."]
  ]);

  add("ai-ma-data", USE, [
    ["s", "An image dataset needs a box drawn around each car. Which labeling type is this?",
      ["Object detection", "Image classification", "Image segmentation", "Sound classification"], "A",
      "Boxes around objects = object detection."],
    ["s", "Each photo needs exactly one tag, \"cat\" or \"dog\". Which labeling type is this?",
      ["Image classification", "Object detection", "Named entity recognition", "Speech labeling"], "A",
      "One label per image = classification."],
    ["tf", "Team labeling lets several labelers share and review the work on one dataset.", true,
      "Work is split among team members, with review."],
    ["tf", "Auto labeling removes the need for any human-labeled examples.", false,
      "You label some data first; auto labeling pre-labels the rest, and people confirm the results."],
    ["s", "Where does ModelArts import raw data from?",
      ["OBS", "SWR", "IAM", "EIP"], "A",
      "Datasets are imported from OBS buckets."],
    ["m", "Which are labeling types for text? (Choose all that apply)",
      ["Text classification", "Named entity recognition", "Object detection", "Image segmentation"], "AB",
      "Object detection and segmentation are image labeling types."],
    ["s", "Why publish a dataset version before training?",
      ["To fix a snapshot of the labeled data, so training uses it and results can be reproduced", "To delete unlabeled images", "To encrypt the OBS bucket", "To create an IAM user"], "A",
      "A version freezes the data a model was trained on."]
  ]);

  add("ai-ma-dev-train", USE, [
    ["s", "Which ModelArts feature gives you an online JupyterLab environment for writing and debugging code?",
      ["Notebook (development environment)", "Batch service", "AI Gallery", "Workflow"], "A",
      "Notebooks are for interactive development."],
    ["tf", "You can connect to a ModelArts notebook from a local IDE such as VS Code over SSH.", true,
      "Remote development from local IDEs is supported, as well as JupyterLab in the browser."],
    ["m", "What do you specify when creating a training job? (Choose all that apply)",
      ["The algorithm (your code or a subscribed algorithm)", "The input data location in OBS", "The output location in OBS", "The resource flavor (CPU, GPU or Ascend)", "A DNAT rule"], "ABCD",
      "DNAT rules belong to NAT gateways."],
    ["tf", "A running notebook instance costs nothing, so there's no need to stop it.", false,
      "Running notebooks consume billed resources; stop them when you're done."],
    ["s", "A model is too big to train on one server in a reasonable time. What helps?",
      ["Distributed training on several nodes", "Changing the OBS storage class", "Adding a security group", "Binding an EIP"], "A",
      "ModelArts supports distributed training across many nodes."],
    ["s", "Which resource pool gives a team exclusive, reserved compute for training?",
      ["A dedicated resource pool", "The public resource pool", "KooGallery", "Shared bandwidth"], "A",
      "Public pools are shared; dedicated pools are reserved for you."],
    ["s", "Where does a training job write the trained model files?",
      ["To the OBS output path set in the job", "To the IAM console", "To the VPC route table", "Automatically to the user's laptop"], "A",
      "Outputs go to the OBS path you choose."]
  ]);

  add("ai-ma-deploy", USE, [
    ["s", "An app needs a prediction within a second for each user request. How do you deploy the model?",
      ["As a real-time service", "As a batch service", "As an edge service", "As a dataset version"], "A",
      "Real-time services answer each API call immediately.", { group: "ai-deploy-type" }],
    ["s", "Ten million images in OBS need to be classified overnight. How do you deploy the model?",
      ["As a batch service", "As a real-time service", "In a notebook", "In AI Gallery"], "A",
      "Batch services process a large dataset and write results to OBS.", { group: "ai-deploy-type" }],
    ["s", "A factory line must run inference on site with low latency, even when the internet is down. How do you deploy the model?",
      ["As an edge service", "As a real-time service in the cloud", "As a batch service", "As a training job"], "A",
      "Edge services run on devices or nodes close to the data.", { group: "ai-deploy-type" }],
    ["tf", "A real-time service exposes the model as an API endpoint that applications call.", true,
      "Apps send requests and get predictions back immediately."],
    ["tf", "A batch service returns each prediction to the caller immediately over an API.", false,
      "Batch services work asynchronously on stored data; results are written to OBS."],
    ["m", "Which are sources for creating a model to deploy in ModelArts? (Choose all that apply)",
      ["A training job's output", "A model stored in OBS", "A container image", "An EVS snapshot"], "ABC",
      "Models come from training jobs, OBS or container images; EVS snapshots are disk backups."],
    ["m", "Which assets can be shared in AI Gallery? (Choose all that apply)",
      ["Datasets", "Algorithms", "Models", "Notebooks (code examples)"], "ABCD",
      "AI Gallery shares all of these."],
    ["s", "You no longer need a real-time service. What do you do to stop paying for it?",
      ["Stop or delete the service", "Delete only the training dataset", "Remove an IAM user", "Change the OBS storage class"], "A",
      "A running service is billed until you stop it."]
  ]);

  // ------------------------------------------------------------ more "NOT" and two-answer questions
  add("ai-fields", FIELDS, [
    ["s", "Which is NOT a computer vision task?",
      ["Machine translation", "Object detection", "Image segmentation", "Face recognition"], "A",
      "Machine translation is an NLP task."]
  ]);
  add("ai-concepts", CONCEPTS, [
    ["m", "Which statements about strong (general) AI are correct? (Choose all that apply)",
      ["It would handle any intellectual task a human can", "It doesn't exist yet", "Today's chatbots are strong AI", "Image classifiers are strong AI"], "AB",
      "Everything deployed today, chatbots included, is weak (narrow) AI."]
  ]);
  add("ai-llm-training", LLM, [
    ["s", "Which is NOT a usual stage of building a chat model?",
      ["Labeling every pre-training sentence by hand", "Pre-training", "Supervised fine-tuning", "RLHF alignment"], "A",
      "Pre-training is self-supervised: the next token is the label, so no hand labeling."]
  ]);
  add("ai-rag", LLM, [
    ["m", "What does a RAG vector database store? (Choose all that apply)",
      ["Embedding vectors of the document chunks", "The chunk text, or a link to it, for building the prompt", "The large model's weights", "GPU drivers"], "AB",
      "It stores vectors plus the text they came from; the model's weights live elsewhere."]
  ]);
  add("ai-ma-deploy", USE, [
    ["s", "Which is NOT a ModelArts deployment type?",
      ["Spot service", "Real-time service", "Batch service", "Edge service"], "A",
      "Models are deployed as real-time, batch or edge services."]
  ]);
  add("ai-fullstack", STACK, [
    ["m", "Which are Ascend AI processors? (Choose all that apply)",
      ["Ascend 310", "Ascend 910", "Kunpeng 920", "Atlas 800", "MindSpore"], "AB",
      "Kunpeng 920 is a general-purpose CPU, Atlas 800 is a server, MindSpore is a framework."]
  ]);
})();
