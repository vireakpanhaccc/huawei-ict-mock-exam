// Visual lessons for kunpeng (HCIA level, Preliminary Stage). Same format as bank/visual-openeuler.js;
// the block types are described at the top of js/visual.js. Chapter ids start with "kp".
window.CHAPTERS = (window.CHAPTERS || []).concat([
  { id: "kp1", dir: "kunpeng", title: "1 · Computing basics and Kunpeng hardware" },
  { id: "kp2", dir: "kunpeng", title: "2 · Porting principles and workflow" },
  { id: "kp3", dir: "kunpeng", title: "3 · Porting code and dependencies" },
  { id: "kp4", dir: "kunpeng", title: "4 · DevKit and BoostKit" },
  { id: "kp5", dir: "kunpeng", title: "5 · Performance and ecosystem" }
]);
window.LESSONS = window.LESSONS || {};
[
  { id: "kp-computer", ch: "kp1", title: "From a program to running instructions", blocks: [
    { t: "flow", steps: [["Source", "C, Rust, Java…", 7], ["Compile", "high-level code → object code", 1], ["Assemble", "assembly → object code", 1], ["Link", "combine objects and libraries", 3], ["Load", "OS places program in memory", 2], ["Fetch · decode · execute", "CPU repeats the instruction cycle", 4]] },
    { t: "compare", cols: ["Style", "Typical path", "Porting thought"], rows: [["Compiled", "build before run", "native binary may need rebuilding per target"], ["Interpreted", "runtime reads source/bytecode", "runtime and native extensions still need a target build"], ["CISC / x86", "many instruction forms", "x86-specific instructions may not exist on Arm"], ["RISC / Arm", "regular instruction set, load/store design", "recompile and check assumptions; source is not automatically portable"]] },
    { t: "stack", layers: [["Application", "business code and dependencies", 2], ["Libraries and runtime", "native libraries, JVM, Python runtime", 4], ["openEuler", "operating system", 1], ["Kunpeng processor", "Arm-based CPU", 3], ["TaiShan server", "board, memory, storage, network", 7]] },
    { t: "cards", items: [["openEuler", "Operating system", "runs applications", 1], ["openGauss", "Database", "stores and serves data", 2], ["openLooKeng", "Data query engine", "queries data across sources", 4]] }
  ], key: ["The CPU executes machine instructions after software is built and loaded.", "A target architecture change requires checking binaries and native dependencies."] },
  { id: "kp-hardware", ch: "kp1", title: "Kunpeng 920 and the server stack", blocks: [
    { t: "cards", cols: 3, items: [["Armv8.2", "Instruction architecture", "Kunpeng 920", 1], ["7 nm", "Manufacturing process", "documented specification", 3], ["Up to 64", "CPU cores", "model dependent", 2], ["8 channels", "DDR4 memory", "Kunpeng 920", 4], ["PCIe 4.0", "I/O expansion", "plus CCIX", 5], ["100G", "Integrated network capability", "listed by HiSilicon", 6]] },
    { t: "flow", steps: [["Kunpeng processor", "CPU", 1], ["Motherboard", "connects CPU, memory and I/O", 3], ["TaiShan server", "complete server system", 2], ["Software stack", "openEuler · openGauss · applications", 4]] },
    { t: "compare", cols: ["TaiShan 200 model", "Type"], rows: [["2280", "balanced (2U, 2 sockets)"], ["5280", "storage (4U, many drives)"], ["1280", "high-density (1U)"], ["X6000", "high-density (2U, 4 nodes)"], ["2480", "high-performance (4 sockets)"]] },
    { t: "tip", text: "A processor is one component. A motherboard provides the platform around it; a TaiShan server packages the platform as a deployable system." }
  ], key: ["Kunpeng 920 is Arm-based; its documented maximum core count is 64.", "Do not confuse CPU, motherboard and complete server."] },
  { id: "kp-software", ch: "kp1", title: "The Kunpeng software platform", blocks: [
    { t: "stack", layers: [["Industry and cloud applications", "services built for platform workloads", 4], ["openGauss", "enterprise open-source database", 2], ["openEuler", "operating system for the server", 1], ["TaiShan server", "server platform powered by Kunpeng", 3], ["Kunpeng processor", "Arm-based compute", 7]] },
    { t: "compare", cols: ["Name", "Role"], rows: [["openEuler", "Operating system"], ["openGauss", "Database"], ["openLooKeng", "Distributed query engine for data across sources"], ["TaiShan", "Server family"]] },
    { t: "tip", text: "Applications depend on lower layers: a database needs an operating system, and the operating system runs on server hardware. openLooKeng is a query engine, not the operating system or database." }
  ], key: ["openEuler, openGauss and openLooKeng have distinct roles.", "Kunpeng processors power TaiShan server platforms."] },
  { id: "kp-workflow", ch: "kp2", title: "The five porting stages", blocks: [
    { t: "flow", steps: [["1 · Technical analysis", "inventory architecture, code, libraries and risk", 7], ["2 · Compile and port", "adapt source and rebuild for target", 1], ["3 · Verify function", "check behavior and compatibility", 2], ["4 · Tune performance", "measure, locate bottleneck, improve", 3], ["5 · Commercial use", "release after acceptance and support planning", 4]] },
    { t: "compare", cols: ["Software", "Typical action"], rows: [["Open source", "inspect license, source, dependencies; adapt and rebuild where needed"], ["Commercial", "check vendor support and target package; obtain a compatible release or vendor assistance"], ["Porting is done", "only after functional checks and target performance validation"]] },
    { t: "tip", text: "A successful compile is only stage 2. It does not prove correct behavior or acceptable performance." }
  ], key: ["Keep the order: analyze → port → verify → tune → commercial use.", "Treat function and performance as separate checks."] },
  { id: "kp-packages", ch: "kp2", title: "Languages, packages and containers", tricky: true, blocks: [
    { t: "compare", cols: ["Application part", "Usually recompile for Arm?", "Why"], rows: [["C / C++", "Yes", "native machine code"], ["Go / Rust / Fortran", "Yes", "produce target-specific binaries"], ["Java bytecode", "Usually no", "a compatible JVM runs bytecode"], ["Python source", "Usually no", "the interpreter runs source"], ["JNI / JNA / C extension", "Yes", "contains or loads native machine code"]] },
    { t: "anatomy", parts: [["RPM / DEB", "package format", 1], ["aarch64", "Arm 64-bit target", 2], ["x86_64", "x86 64-bit target", 6]], caption: "A package can share its packaging format and still contain incompatible architecture-specific binaries." },
    { t: "flow", label: "Container image portability", steps: [["Source", "image layers and binaries", 7], ["Build per architecture", "aarch64 and x86_64 variants", 1], ["Publish manifest", "multi-arch tag selects a matching image", 2], ["Run", "host needs a compatible image", 4]] },
    { t: "code", title: "Which architecture is this? (checked on openEuler aarch64)", term: true, lines: [["uname -m", "aarch64  (x86 servers print x86_64)", 1], ["file -L /bin/ls", "ELF 64-bit LSB pie executable, ARM aarch64, …", 2], ["rpm -q --qf '%{NAME} %{ARCH}\\n' bash", "bash aarch64", 3]] },
    { t: "tip", text: "A Python or Java application can still fail when a bundled native extension, JNI/JNA library, or other dependency was built only for x86." }
  ], key: ["Interpreted or bytecode code may be portable; bundled native code is not.", "Container images are architecture-specific unless a multi-architecture manifest provides variants."] },
  { id: "kp-native", ch: "kp3", title: "C/C++ porting: compiler and instruction traps", tricky: true, blocks: [
    { t: "compare", cols: ["x86 assumption", "What to check on Arm"], rows: [["`-m64`, `-msse`", "remove or replace unsupported x86 compiler flags"], ["SSE / AVX intrinsic", "rewrite using portable code or an appropriate Arm NEON implementation"], ["Inline x86 assembly", "replace with portable code or Arm assembly"], ["C `char` signedness", "plain `char` is **unsigned** on Arm64 (GCC) but **signed** on x86-64: use `signed char` / `unsigned char`, or build with `-fsigned-char`"], ["x86 ordering assumption", "Arm permits weaker memory ordering; use correct atomics/barriers for synchronization"]] },
    { t: "flow", steps: [["Porting report flags code", "inspect the exact line and build context", 7], ["Classify", "flag, intrinsic, assembly, library, assumption", 3], ["Choose fix", "portable rewrite / Arm equivalent / rebuild", 1], ["Test", "compile, function test, concurrency test", 2]] },
    { t: "code", title: "Checked with GCC 12 on openEuler aarch64", lines: [["char c = 200;  printf(\"%d\", c);", "prints 200: plain char is unsigned on Arm64", 3], ["gcc -fsigned-char t.c", "now prints -56, as on x86", 2], ["gcc -m64 t.c   /   gcc -msse2 t.c", "error: unrecognized command-line option (x86-only)", 6], ["signed char delta = -1;  unsigned char byte = 255;", "best fix: say what you mean", 1]] }
  ], key: ["Do not mechanically keep x86 flags or instructions on Arm.", "Make signedness and synchronization intent explicit."] },
  { id: "kp-other-languages", ch: "kp3", title: "Fortran, Rust and native dependencies", blocks: [
    { t: "flow", steps: [["Find native parts", "source, build files, linked libraries", 7], ["Select Arm toolchain", "for example gfortran or flang", 1], ["Build target", "Rust target: aarch64-unknown-linux-gnu", 2], ["Resolve dependencies", "replace or rebuild incompatible libraries", 3], ["Verify", "run tests on target architecture", 4]] },
    { t: "compare", cols: ["Symptom", "Likely next check"], rows: [["Linker cannot find library", "is the dependency installed for aarch64?"], ["Wrong ELF class / machine", "was an x86 library or executable reused?"], ["Fortran build fails", "check compiler availability and flags; rebuild modules and libraries"], ["Rust target missing", "install/configure the target toolchain and compatible linker"]] },
    { t: "tip", text: "Replacing one library may expose another x86-only dependency. Follow the dependency chain until every loaded native component matches the target." }
  ], key: ["Native libraries must match the target architecture.", "Compile and test the whole dependency chain, not just the top-level program."] },
  { id: "kp-devkit", ch: "kp4", title: "DevKit: porting and diagnosis tools", blocks: [
    { t: "hub", center: ["Kunpeng DevKit", "developer tools"], spokes: [
      { to: ["Porting Advisor", "assess, inspect source, rebuild packages", 1], go: "port", back: "report" },
      { to: ["Java Profiler", "JVM, heap, GC, threads, hotspots", 2], go: "Java", back: "profile" },
      { to: ["System Profiler", "system and function performance", 3], go: "system", back: "hotspots" },
      { to: ["Tuning Assistant + System Diagnosis", "tuning guidance · resource diagnosis", 4], go: "tune / diagnose", back: "guidance / findings" }
    ] },
    { t: "flow", steps: [["Assess", "software/package feasibility", 7], ["Scan source", "find portability issues and suggestions", 1], ["Edit and rebuild", "apply fixes, produce target package", 2], ["Verify", "test the result on target", 3]] },
    { t: "flow", label: "Installing and deploying Porting Advisor", steps: [
      ["Pick a server", "one x86 **or** Kunpeng server (Kunpeng preferred)", 7],
      ["Get the package", "the full DevKit, or the **Porting Advisor-only** package", 1],
      ["Run ./install.sh", "choose the mode; Web mode needs **root**", 2],
      ["Open the WebUI", "https://<server IP>:<port> in a browser (8086 by default in recent versions)", 3]] },
    { t: "cards", cols: 3, items: [["WebUI", "in a browser, several users", "", 1], ["CLI", "command line, scripts", "", 2], ["IDE plug-in", "VS Code", "", 3]] },
    { t: "compare", cols: ["Tool", "Reach for it when…"], rows: [
      ["System Profiler", "you need system-wide performance data and the **hotspot functions**"],
      ["Java Profiler", "a **Java** program: heap, GC, threads, hot methods"],
      ["Tuning Assistant", "you want guided tuning: it links metrics, hotspot functions and system configuration into a **resource consumption chain**"],
      ["System Diagnosis", "something is wrong: **memory leaks** (with call stack and source line), **network packet loss**, storage I/O limits (pressure test: throughput, IOPS, latency)"]] },
    { t: "tip", text: "Ports and installer menus change between DevKit releases. Know the three modes, the x86-or-Kunpeng choice and which tool fits which job." }
  ], key: ["Porting Advisor helps find and address portability issues; it does not replace target testing.", "Choose profilers by workload: Java Profiler for JVM, System Profiler for system hotspots."] },
  { id: "kp-boostkit", ch: "kp4", title: "BoostKit: application enablement", blocks: [
    { t: "compare", cols: ["Toolkit", "Main purpose", "Examples"], rows: [["DevKit", "develop, port, profile and diagnose", "Porting Advisor, profilers"], ["BoostKit", "application enablement and acceleration", "libraries and scenario solutions"]] },
    { t: "cards", items: [["Big Data", "BoostKit solution area", "name only", 1], ["Database", "BoostKit solution area", "name only", 2], ["Virtualization", "BoostKit solution area", "name only", 3], ["HPC", "BoostKit solution area", "name only", 4], ["SDS", "Storage solution area", "name only", 5]] },
    { t: "tip", text: "At this level, recognize the distinction: DevKit supports developer tasks; BoostKit provides enablement libraries and solutions for application scenarios." }
  ], key: ["DevKit is the developer toolset; BoostKit is application enablement.", "Know BoostKit scenario names without assuming a specific implementation."] },
  { id: "kp-testing", ch: "kp5", title: "Performance testing: workload to evidence", blocks: [
    { t: "flow", steps: [["Define workload and target", "PTGM / GAME(A) organize performance testing", 7], ["Run repeatable test", "LoadRunner: load; JMeter: applications/services; Sysbench: database/system benchmarks", 1], ["Find bottleneck", "CPU, memory, storage I/O or network?", 3], ["Analyze hotspot", "top, perf, vmstat, iostat, sar", 4], ["Tune and retest", "repeat until target is met", 2]] },
    { t: "compare", cols: ["Tool", "Best first question"], rows: [["LoadRunner", "Can this application sustain the target load?"], ["JMeter", "How does this service behave under generated load?"], ["Sysbench", "How does this database/system benchmark perform?"], ["perf", "Which CPU functions are hot?"], ["iostat", "What is device I/O doing?"]] },
    { t: "tip", text: "PTGM and GAME(A) are performance test models. Use them to structure a test and monitoring tools to explain measured behavior. Compare repeatable runs." }
  ], key: ["Tune the measured bottleneck, then retest the same workload.", "perf locates CPU hotspots; iostat focuses on storage I/O; vmstat reports system and memory activity."] },
  { id: "kp-tuning", ch: "kp5", title: "Tune the subsystem that limits the workload", tricky: true, blocks: [
    { t: "compare", cols: ["Subsystem", "HCIA-level checks"], rows: [["CPU", "profile hotspots; bind workload/interrupts when justified"], ["Memory", "NUMA placement; huge pages when workload benefits"], ["Drive I/O", "measure latency/queue; check I/O scheduler"], ["Network", "check NIC queues, interrupts and offloads"], ["Java", "measure heap pressure and GC behavior before changing heap or collector"]] },
    { t: "flow", steps: [["Measure", "identify the limiting subsystem", 7], ["Analyze", "confirm cause with metrics/profiles", 1], ["Change one thing", "NUMA, I/O, network or JVM setting", 3], ["Repeat workload", "compare against target and baseline", 2]] },
    { t: "compare", cols: ["Subsystem", "Look with", "Typical tuning"], rows: [["CPU", "top, perf, mpstat", "core / NUMA binding (taskset, numactl), interrupt binding"], ["Memory", "free, vmstat, numastat", "NUMA-local memory, huge pages"], ["Drive I/O", "iostat", "I/O scheduler, read-ahead, RAID / cache settings"], ["Network", "sar -n DEV, ethtool", "NIC multi-queue, interrupt binding, offloads"], ["Java", "GC logs, Java Profiler", "heap size (-Xms = -Xmx), collector choice"]] },
    { t: "compare", cols: ["Memory setting", "Effect"], rows: [
      ["Huge pages", "one TLB entry covers e.g. **2 MB** instead of 4 KB → far fewer TLB misses for big memory users such as databases"],
      ["vm.swappiness (60 by default)", "lower = keep application memory in RAM longer; `sysctl vm.swappiness=10`"],
      ["NUMA-local memory", "`numactl --membind` keeps memory on the node that uses it"]] },
    { t: "tip", text: "NUMA binding, huge pages, I/O schedulers and NIC settings are workload-dependent. Keep a baseline and change one relevant area at a time." }
  ], key: ["Choose tuning methods from measured evidence.", "Retest after changing CPU, memory, drive I/O, network or JVM settings."] },
  { id: "kp-ecosystem", ch: "kp5", title: "Kunpeng community and solutions", blocks: [
    { t: "hub", center: ["Kunpeng ecosystem", "hardware + software + partners"], spokes: [
      { to: ["Processors", "Kunpeng", 1], go: "compute", back: "platform" },
      { to: ["Servers", "TaiShan", 2], go: "deploy", back: "hardware" },
      { to: ["Open software", "openEuler · openGauss", 3], go: "run", back: "software" },
      { to: ["Community", "learn, contribute, release code", 4], go: "participate", back: "share" }
    ] },
    { t: "cards", items: [["hikunpeng.com", "Community portal", "learning and ecosystem resources", 1], ["HPC", "General solution", "high-performance computing", 2], ["BigData Pro", "General solution", "big data workloads", 3], ["Industry", "Carrier, government, finance…", "including hybrid Kunpeng + x86 deployments", 4]] },
    { t: "tip", text: "Community participation includes learning, contributing and sharing code. A hybrid deployment can keep suitable workloads on x86 while adopting Kunpeng for others." }
  ], key: ["Kunpeng solutions span general computing and industry workloads.", "The ecosystem includes hardware, software and community contribution."] }
].forEach(function (l) { window.LESSONS[l.id] = l; });
