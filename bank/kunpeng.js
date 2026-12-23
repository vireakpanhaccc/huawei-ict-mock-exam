// Kunpeng Application Developer questions (20% of the exam), HCIA Preliminary Stage only.
// Format is explained at the top of bank/openeuler.js. All questions below are original.
window.BANK = window.BANK || {};
window.BANK.kunpeng = [
  // True / false: 30
  { id: "kp-tf-1", type: "tf", area: "Program execution", lesson: "kp-computer", group: "kp-cycle", q: "After linking, the operating system loads a program so the CPU can fetch, decode and execute its instructions.", answer: true, why: "Building creates an executable; loading places it in a running process. Fetch, decode and execute describe the CPU instruction cycle." },
  { id: "kp-tf-2", type: "tf", area: "Processor architecture", lesson: "kp-computer", group: "kp-arch", q: "Because Arm is RISC and x86 is CISC, every x86 program must be rewritten from scratch before it can run on Kunpeng.", answer: false, why: "Architecture differences matter, but source code can often be recompiled or adapted. The key issue is native instructions and dependencies, not rewriting every program." },
  { id: "kp-tf-3", type: "tf", area: "Languages", lesson: "kp-computer", group: "kp-language", q: "A compiled native executable built for x86_64 is generally a drop-in executable on aarch64.", answer: false, why: "Native machine code targets an instruction set and ABI. Rebuild or obtain an aarch64 build." },
  { id: "kp-tf-4", type: "tf", area: "Hardware", lesson: "kp-hardware", group: "kp-920", q: "Kunpeng 920 is an Armv8.2 processor, and documented models include up to 64 cores.", answer: true, why: "Those are documented Kunpeng 920 characteristics. Up to 64 is a maximum, not a claim about every model." },
  { id: "kp-tf-5", type: "tf", area: "Hardware", lesson: "kp-hardware", group: "kp-920", q: "Kunpeng 920 documentation lists 8 DDR4 channels and PCIe 4.0 support.", answer: true, why: "The listed specification includes eight DDR4 channels and PCIe 4.0. These are platform capabilities, not a guarantee every board exposes every option." },
  { id: "kp-tf-6", type: "tf", area: "Hardware", lesson: "kp-hardware", group: "kp-stack", q: "A TaiShan server is the processor itself, while its motherboard is the complete server enclosure.", answer: false, why: "The processor is one component; the motherboard connects components, and the TaiShan server is the complete server system." },
  { id: "kp-tf-7", type: "tf", area: "Software stack", lesson: "kp-software", group: "kp-products", q: "openEuler is an operating system, openGauss is a database, and openLooKeng is a data query engine.", answer: true, why: "They serve different software-stack roles. They are not interchangeable product names." },
  { id: "kp-tf-8", type: "tf", area: "Porting workflow", lesson: "kp-workflow", group: "kp-order", q: "Functional verification belongs before performance tuning in the five-step Kunpeng porting process.", answer: true, why: "The sequence is technical analysis, compilation/porting, functionality verification, performance tuning, then commercial use." },
  { id: "kp-tf-9", type: "tf", area: "Porting workflow", lesson: "kp-workflow", group: "kp-order", q: "Once a project compiles for aarch64, it has completed both functionality verification and performance tuning.", answer: false, why: "Compilation is only the build step. Behavior and performance require separate tests." },
  { id: "kp-tf-10", type: "tf", area: "Porting policy", lesson: "kp-workflow", group: "kp-policy", q: "For commercial software, checking vendor support and obtaining a compatible target build can be part of the porting approach.", answer: true, why: "Commercial code may not be available to rebuild. Confirm target support and use a vendor-provided build or assistance where needed." },
  { id: "kp-tf-11", type: "tf", area: "Interpreted languages", lesson: "kp-packages", group: "kp-native", q: "A Python script needs no porting checks if it uses a C extension packaged as an x86 shared library.", answer: false, why: "The Python source may be portable, but the native extension must match aarch64 and its ABI." },
  { id: "kp-tf-12", type: "tf", area: "Packages", lesson: "kp-packages", group: "kp-archpkg", q: "An RPM package name alone proves that its executable is compatible with both x86_64 and aarch64.", answer: false, why: "RPM is a package format. Architecture-specific binaries still need matching target builds." },
  { id: "kp-tf-13", type: "tf", area: "Containers", lesson: "kp-packages", group: "kp-multiarch", q: "A multi-architecture container manifest can select an aarch64 image on Arm and an x86_64 image on x86.", answer: true, why: "The manifest points to architecture-specific variants. A single x86-only image does not become an Arm image by moving it." },
  { id: "kp-tf-14", type: "tf", area: "C/C++ flags", lesson: "kp-native", group: "kp-flags", q: "If an Arm compiler rejects `-msse`, a good first step is to check whether the option assumes x86 instructions.", answer: true, why: "SSE is x86-specific. Remove the x86-only option or replace the implementation with portable code or a suitable Arm path." },
  { id: "kp-tf-15", type: "tf", area: "C/C++ signedness", lesson: "kp-native", group: "kp-char", q: "With GCC on Kunpeng (Arm64), a plain `char` is unsigned by default, while on x86-64 it is signed.", answer: true, why: "Checked with GCC 12 on openEuler aarch64: `(char)200` stays 200, and with `-fsigned-char` it becomes -56. On x86-64 a plain char is signed, so code that expects negative chars can behave differently after porting." },
  { id: "kp-tf-16", type: "tf", area: "Memory ordering", lesson: "kp-native", group: "kp-memory-order", q: "Code that accidentally relies on x86 ordering may expose a race on Arm unless synchronization is expressed correctly.", answer: true, why: "Arm allows weaker memory ordering. Correct atomics and barriers express the required ordering rather than relying on incidental hardware behavior." },
  { id: "kp-tf-17", type: "tf", area: "Native instructions", lesson: "kp-native", group: "kp-intrinsic", q: "When a porting scan flags an AVX intrinsic, copying the same source unchanged is enough because AVX and NEON are identical interfaces.", answer: false, why: "AVX is x86-specific and NEON is an Arm vector extension with different interfaces. Rewrite portably or use an appropriate Arm implementation." },
  { id: "kp-tf-18", type: "tf", area: "Fortran and Rust", lesson: "kp-other-languages", group: "kp-rust-target", q: "`aarch64-unknown-linux-gnu` is a Rust target triple for 64-bit Arm Linux with the GNU environment.", answer: true, why: "The target identifies architecture, OS and ABI environment. Native dependencies and linker setup still need checking." },
  { id: "kp-tf-19", type: "tf", area: "Dependencies", lesson: "kp-other-languages", group: "kp-dependency", q: "A top-level application can be fully ported even if one shared library it loads is still an x86_64 binary.", answer: false, why: "Every loaded native library must be compatible with the target architecture. A mismatched shared object can prevent startup or linking." },
  { id: "kp-tf-20", type: "tf", area: "Porting Advisor", lesson: "kp-devkit", group: "kp-advisor", q: "Porting Advisor can assess software, analyze source code and support rebuilding software packages for Kunpeng.", answer: true, why: "Those are its documented broad functions: software porting assessment, source-code porting and package rebuild." },
  { id: "kp-tf-21", type: "tf", area: "DevKit tools", lesson: "kp-devkit", group: "kp-java-prof", q: "Java Profiler is the most directly relevant DevKit tool for examining JVM heap and garbage-collection behavior.", answer: true, why: "Java Profiler analyzes Java runtime behavior including heap and GC. System Profiler is for broader system performance." },
  { id: "kp-tf-22", type: "tf", area: "DevKit tools", lesson: "kp-devkit", group: "kp-system-prof", q: "System Profiler helps analyze system performance and locate hotspot functions.", answer: true, why: "It collects and analyzes system and function performance information to help locate bottlenecks and hotspots." },
  { id: "kp-tf-23", type: "tf", area: "DevKit tools", lesson: "kp-devkit", group: "kp-tools", q: "Tuning Assistant is mainly a source-code scanner for x86 assembly portability issues.", answer: false, why: "Source compatibility checks belong to porting workflows. Tuning Assistant organizes performance metrics and guidance for bottleneck analysis." },
  { id: "kp-tf-24", type: "tf", area: "BoostKit", lesson: "kp-boostkit", group: "kp-kits", q: "BoostKit and DevKit mean the same thing: both are only code-porting scanners.", answer: false, why: "DevKit provides development, porting, profiling and diagnosis tools. BoostKit provides application enablement libraries and solutions." },
  { id: "kp-tf-25", type: "tf", area: "Performance testing", lesson: "kp-testing", group: "kp-loop", q: "The tuning loop ends after the first change; retesting would make the result less reliable.", answer: false, why: "Retest the same workload after a change. Tuning is iterative until the target is met and regressions are understood." },
  { id: "kp-tf-26", type: "tf", area: "Performance tools", lesson: "kp-testing", group: "kp-perf-tool", q: "`perf` can help identify CPU hotspots, while `iostat` is useful for examining storage I/O activity.", answer: true, why: "These tools provide different evidence: perf profiles CPU activity; iostat reports block-device I/O statistics." },
  { id: "kp-tf-27", type: "tf", area: "Performance tuning", lesson: "kp-tuning", group: "kp-numa", q: "NUMA binding, huge pages, interrupt binding and NIC queues should be changed blindly on every system because they always improve performance.", answer: false, why: "These are possible tuning methods, not universal wins. Measure the workload and validate each change." },
  { id: "kp-tf-28", type: "tf", area: "Java tuning", lesson: "kp-tuning", group: "kp-java-tune", q: "Changing the JVM heap or garbage collector should be guided by observed memory and GC behavior.", answer: true, why: "Heap and collector choices affect pauses and resource use. Measure the application and retest after changes." },
  { id: "kp-tf-29", type: "tf", area: "Kunpeng community", lesson: "kp-ecosystem", group: "kp-community", q: "Kunpeng community participation can include learning, contributing and releasing code.", answer: true, why: "The ecosystem includes learning and contribution as well as code sharing and release." },
  { id: "kp-tf-30", type: "tf", area: "Kunpeng solutions", lesson: "kp-ecosystem", group: "kp-hybrid", q: "A Kunpeng solution must replace every x86 server at once; a hybrid Kunpeng and x86 deployment is not possible.", answer: false, why: "Industry solutions may use hybrid deployment. Workloads can be placed according to compatibility and requirements." },

  // Single answer: 40
  { id: "kp-s-1", type: "single", area: "Program execution", lesson: "kp-computer", group: "kp-cycle", q: "Which sequence best describes a compiled C program becoming a running process?", options: ["Source → compile/assemble → link → load → execute", "Load → source → link → compile", "Execute source → assemble → load → link", "Link → load → source → compile"], answer: "A", why: "Build object code, link required objects/libraries, then load the executable. The CPU executes instructions after loading." },
  { id: "kp-s-2", type: "single", area: "Languages", lesson: "kp-computer", group: "kp-language", q: "A team moves a Python service from x86 to Kunpeng. Which component most clearly needs an architecture-specific rebuild?", options: ["A pure Python module", "A JSON configuration file", "A C extension `.so` built for x86_64", "A text template"], answer: "C", why: "The extension contains native machine code. Pure source and data files do not themselves encode x86 instructions." },
  { id: "kp-s-3", type: "single", area: "Processor architecture", lesson: "kp-computer", group: "kp-arch", q: "A C program builds on x86 but the Kunpeng build fails on the `-msse` option. Why?", options: ["`-msse` asks for x86 SSE instructions, which Arm doesn't have", "The Arm GCC needs `-O3` for every build", "C code must be converted to Java before it can run on Arm", "Kunpeng servers can only use the Clang compiler"], answer: "A", why: "SSE is an x86 instruction-set extension, so its options don't exist on Arm (checked: GCC on aarch64 rejects `-msse2`). Remove the option and replace SSE intrinsics with portable code or Arm NEON." },
  { id: "kp-s-4", type: "single", area: "Software stack", lesson: "kp-software", group: "kp-products", q: "Which product is the operating system in the Kunpeng software stack?", options: ["openGauss", "openEuler", "openLooKeng", "TaiShan"], answer: "B", why: "openEuler is the operating system. openGauss is a database, openLooKeng a query engine, and TaiShan a server family." },
  { id: "kp-s-5", type: "single", area: "Hardware", lesson: "kp-hardware", group: "kp-920", q: "Which Kunpeng 920 specification is documented?", options: ["Armv8.2 and up to 64 cores", "x86_64 and up to 8 cores", "RISC-V and 128 DDR5 channels", "32-bit Arm and PCIe 1.0 only"], answer: "A", why: "Kunpeng 920 is Armv8.2 and documented models reach up to 64 cores. The alternatives do not match its documented architecture/specification." },
  { id: "kp-s-6", type: "single", area: "Hardware", lesson: "kp-hardware", group: "kp-920-memory", q: "A hardware inventory asks for the documented Kunpeng 920 memory-channel count. Which answer matches the specification?", options: ["2 DDR3 channels", "4 DDR5 channels", "8 DDR4 channels", "16 LPDDR channels"], answer: "C", why: "The Kunpeng 920 specification lists eight DDR4 channels." },
  { id: "kp-s-7", type: "single", area: "Hardware", lesson: "kp-software", group: "kp-stack", q: "Which order moves from compute component to complete deployable system?", options: ["TaiShan server → CPU → motherboard", "Kunpeng processor → motherboard → TaiShan server", "Motherboard → operating system → processor", "openEuler → processor → server"], answer: "B", why: "The processor sits on a motherboard, which is part of a complete TaiShan server." },
  { id: "kp-s-8", type: "single", area: "Hardware", lesson: "kp-hardware", group: "kp-920-io", q: "Which pair is listed among Kunpeng 920 I/O capabilities?", options: ["PCIe 4.0 and CCIX", "AGP and ISA", "PCIe 1.0 and FireWire", "Thunderbolt 1 and IDE"], answer: "A", why: "The official specification lists PCIe 4.0 and CCIX among the I/O capabilities." },
  { id: "kp-s-9", type: "single", area: "Porting workflow", lesson: "kp-workflow", group: "kp-order", q: "A source build succeeds, but the team has not run its test suite on Kunpeng. Which workflow step is next?", options: ["Commercial use", "Functionality verification", "Performance tuning", "Technical analysis"], answer: "B", why: "After compilation and porting, verify correct behavior before tuning performance or commercial use." },
  { id: "kp-s-10", type: "single", area: "Porting workflow", lesson: "kp-workflow", group: "kp-order", q: "Which is the first step in the five-stage porting process?", options: ["Performance tuning", "Commercial use", "Technical analysis", "Functionality verification"], answer: "C", why: "Begin by analyzing architecture, code, dependencies and risks. Then compile/port, verify, tune and commercialize." },
  { id: "kp-s-11", type: "single", area: "Porting policy", lesson: "kp-workflow", group: "kp-policy", q: "A closed-source vendor application has no source code. What is the most practical first action for porting?", options: ["Rewrite it without consulting its vendor", "Check whether the vendor provides a supported aarch64 build", "Run its x86 executable as an RPM", "Rename its binary to `.arm`"], answer: "B", why: "Commercial applications may require a vendor-provided target build or vendor support. Renaming does not change machine code." },
  { id: "kp-s-12", type: "single", area: "Languages", lesson: "kp-packages", group: "kp-native", q: "Which application component must generally be rebuilt for aarch64?", options: ["Java bytecode", "Python source", "Rust native executable", "YAML configuration"], answer: "C", why: "A Rust executable is native machine code. Bytecode, interpreted source and configuration are not themselves target CPU instructions." },
  { id: "kp-s-13", type: "single", area: "Interpreted languages", lesson: "kp-packages", group: "kp-native", q: "A Java service starts on Kunpeng but fails with `wrong ELF class` while loading a JNI library. What is the likely cause?", options: ["The Java source uses tabs", "The native JNI library is incompatible with the target", "The service needs an RPM instead of a JAR", "Java bytecode cannot run on Arm"], answer: "B", why: "JNI loads native shared libraries. Replace or rebuild the library for the target architecture; Java bytecode itself can run on a compatible JVM." },
  { id: "kp-s-14", type: "single", area: "Packages", lesson: "kp-packages", group: "kp-archpkg", q: "The repository contains `tool-1.0-1.x86_64.rpm`. What is the key concern before installing it on Kunpeng?", options: ["RPM cannot be used on Linux", "The package architecture is x86_64, not aarch64", "The version number is too short", "RPM packages cannot contain libraries"], answer: "B", why: "RPM is a package format, but the architecture tag and native contents must match the target." },
  { id: "kp-s-15", type: "single", area: "Containers", lesson: "kp-packages", group: "kp-multiarch", q: "A container starts on x86 but fails on an Arm host with an executable-format error. What should the team check first?", options: ["Whether the image contains an aarch64 variant", "Whether the container has a larger name", "Whether the host uses a different shell prompt", "Whether the image has more layers"], answer: "A", why: "A container shares the host kernel and its binaries still target a CPU architecture. Use an Arm image or multi-arch manifest." },
  { id: "kp-s-16", type: "single", area: "C/C++ flags", lesson: "kp-native", group: "kp-flags", q: "An Arm compiler reports `unrecognized command-line option '-m64'` in a build script copied from x86. What is the best next step?", options: ["Add `-m64` to every compile command", "Remove or replace the x86-specific flags in the build script", "Install the x86 GCC package on the Kunpeng server", "Rename the `.c` files to `.cpp`"], answer: "B", why: "`-m64` is an x86 option (checked: rejected by GCC 12 on aarch64). Arm64 GCC builds 64-bit code by default, so remove or replace such x86-specific flags." },
  { id: "kp-s-17", type: "single", area: "C/C++ signedness", lesson: "kp-native", group: "kp-char", q: "This code prints \"negative\" on x86 but \"non-negative\" on Kunpeng. Which GCC option makes the Kunpeng build behave like x86 without editing the code?", code: "char c = 200;\nif (c < 0) printf(\"negative\\n\");\nelse       printf(\"non-negative\\n\");", options: ["-fsigned-char", "-funsigned-char", "-m64", "-msse2"], answer: "A", why: "On Arm64 a plain char is unsigned, so c holds 200. `-fsigned-char` makes it signed (c = -56), as on x86 (checked with GCC 12 on aarch64). `-m64` and `-msse2` are x86-only options that the Arm GCC rejects." },
  { id: "kp-s-18", type: "single", area: "Native instructions", lesson: "kp-native", group: "kp-intrinsic", q: "A scan flags an x86 AVX intrinsic in a hot loop. What is the sound next action?", options: ["Replace it with a NEON intrinsic without checking semantics", "Use a portable implementation or a verified Arm equivalent, then test", "Ignore the report because intrinsics are portable", "Change the source filename"], answer: "B", why: "AVX and NEON differ. Preserve behavior with portable code or a suitable Arm implementation and verify it." },
  { id: "kp-s-19", type: "single", area: "Memory ordering", lesson: "kp-native", group: "kp-memory-order", q: "A producer thread writes data and then sets a flag. On Kunpeng, the consumer sometimes sees the flag but old data, which never happened on x86. What should be reviewed?", options: ["Synchronization and memory ordering (atomics or barriers)", "The RPM compression setting", "Only the `-O` level, because Arm never reorders memory accesses", "The CPU clock frequency"], answer: "A", why: "Arm has a weaker memory-ordering model than x86, so code that relied on x86 ordering can break. Use proper atomics or memory barriers when publishing shared data." },
  { id: "kp-s-20", type: "single", area: "Fortran", lesson: "kp-other-languages", group: "kp-fortran", q: "A Fortran program is being moved to an Arm Linux server. Which action fits the porting workflow?", options: ["Rebuild with an available target compiler such as gfortran or flang and check flags", "Copy the x86 executable and rename it", "Convert every Fortran file to Java", "Assume all linked libraries are architecture-neutral"], answer: "A", why: "Fortran native code and linked libraries must target the platform. Check compiler options and dependencies during rebuild." },
  { id: "kp-s-21", type: "single", area: "Rust", lesson: "kp-other-languages", group: "kp-rust-target", q: "Which Rust target triple is appropriate for a 64-bit Arm Linux GNU environment?", options: ["x86_64-pc-windows-msvc", "aarch64-unknown-linux-gnu", "armv7-none-eabi", "wasm32-unknown-unknown"], answer: "B", why: "The triple specifies aarch64, Linux and GNU. The other choices target x86 Windows, 32-bit bare-metal Arm or WebAssembly." },
  { id: "kp-s-22", type: "single", area: "Dependencies", lesson: "kp-other-languages", group: "kp-dependency", q: "A build reaches the linker and reports that `libfoo.so` is for x86-64. What should you do?", options: ["Rebuild libfoo for aarch64 or install an aarch64 version of it", "Rename `libfoo.so` to `libfoo-aarch64.so`", "Ignore the warning and ship", "Copy the x86 `libfoo.so` from another server"], answer: "A", why: "A shared library contains machine code for one architecture. Rebuild it from source for aarch64 or install an aarch64 version; renaming or copying the x86 file doesn't help." },
  { id: "kp-s-23", type: "single", area: "Porting Advisor", lesson: "kp-devkit", group: "kp-advisor", q: "Before source code is available, which Porting Advisor function can help assess feasibility from an existing software package?", options: ["Software porting assessment", "Java heap dump", "NIC queue binding", "SQL query planning"], answer: "A", why: "Software porting assessment analyzes packages or installed software to assess porting feasibility." },
  { id: "kp-s-24", type: "single", area: "Porting Advisor", lesson: "kp-devkit", group: "kp-advisor", q: "A source scan identifies a portability issue in C code and offers a suggestion. Which tool is designed for this workflow?", options: ["Porting Advisor", "JMeter", "Sysbench", "openGauss"], answer: "A", why: "Porting Advisor analyzes source and provides porting suggestions. The other choices are testing tools or a database." },
  { id: "kp-s-25", type: "single", area: "DevKit tools", lesson: "kp-devkit", group: "kp-java-prof", q: "A Java service shows long GC pauses and heap pressure. Which DevKit tool is the best match?", options: ["Java Profiler", "Porting Advisor only", "System Diagnosis only", "Package manager"], answer: "A", why: "Java Profiler is intended for Java runtime analysis, including heap and garbage collection behavior." },
  { id: "kp-s-26", type: "single", area: "DevKit tools", lesson: "kp-devkit", group: "kp-system-prof", q: "Which tool should you choose to analyze system performance data and locate hotspot functions?", options: ["System Profiler", "Java compiler", "BoostKit Database", "RPM"], answer: "A", why: "System Profiler analyzes performance data and helps identify system bottlenecks and hot functions." },
  { id: "kp-s-27", type: "single", area: "DevKit tools", lesson: "kp-devkit", group: "kp-tuning-assist", q: "An engineer wants organized performance metrics and guided tuning paths. Which DevKit tool best fits?", options: ["Tuning Assistant", "Porting Advisor source scan", "openLooKeng", "JNA"], answer: "A", why: "Tuning Assistant organizes and analyzes metrics to guide bottleneck analysis and tuning actions." },
  { id: "kp-s-28", type: "single", area: "DevKit tools", lesson: "kp-devkit", group: "kp-diagnosis", q: "Which DevKit tool name most directly matches diagnosing system resource usage and faults?", options: ["System Diagnosis", "Java Profiler", "BoostKit HPC", "JMeter"], answer: "A", why: "System Diagnosis is the DevKit tool focused on system diagnosis. Java Profiler targets Java performance." },
  { id: "kp-s-29", type: "single", area: "BoostKit", lesson: "kp-boostkit", group: "kp-kits", q: "Which statement best distinguishes BoostKit from DevKit?", options: ["BoostKit provides application enablement; DevKit provides developer tools", "BoostKit is a CPU; DevKit is a motherboard", "Both are Linux package formats", "DevKit is only for databases"], answer: "A", why: "BoostKit supplies acceleration libraries and scenario solutions; DevKit supports development, porting and performance analysis." },
  { id: "kp-s-30", type: "single", area: "BoostKit", lesson: "kp-boostkit", group: "kp-solution-name", q: "Which of these is one of the Kunpeng general solutions named in the course?", options: ["HPC (high-performance computing)", "Porting Advisor", "Sysbench", "openLooKeng"], answer: "A", why: "The course's general solutions include HPC, BigData Pro, BoostKit for SDS and enterprise critical applications. Porting Advisor is a DevKit tool, Sysbench a test tool, and openLooKeng a software product." },
  { id: "kp-s-31", type: "single", area: "Performance tools", lesson: "kp-testing", group: "kp-tool-choice", q: "A C service is slow, and you need to identify which functions consume the most CPU. Which tool is the best fit?", options: ["perf", "iostat", "lsblk", "rpm"], answer: "A", why: "perf can profile CPU activity and attribute samples to functions. iostat focuses on storage I/O." },
  { id: "kp-s-32", type: "single", area: "Performance tools", lesson: "kp-testing", group: "kp-tool-choice", q: "A database benchmark is being run to measure database workload performance. Which listed tool is most directly intended for that kind of benchmark?", options: ["Sysbench", "top", "nmcli", "Porting Advisor"], answer: "A", why: "Sysbench is commonly used for database and system benchmarking. top monitors live processes; it does not generate the benchmark workload." },
  { id: "kp-s-33", type: "single", area: "Performance tools", lesson: "kp-testing", group: "kp-tool-choice", q: "A team needs to load-test a web application with many simulated users. Which tool fits best?", options: ["JMeter", "Sysbench", "perf", "Porting Advisor"], answer: "A", why: "JMeter (like LoadRunner) simulates many users against web applications and services. Sysbench benchmarks databases, CPU, memory and file I/O; perf profiles hot spots; Porting Advisor is for porting." },
  { id: "kp-s-34", type: "single", area: "Performance methodology", lesson: "kp-testing", group: "kp-loop", q: "After a test shows high disk latency, what is the best next step in the tuning loop?", options: ["Analyze storage I/O evidence, make a targeted change, then retest", "Change JVM GC without checking the workload", "Replace the CPU immediately", "Declare success because throughput was measured once"], answer: "A", why: "Tune the observed bottleneck with evidence and repeat the same test to see whether the change helped." },
  { id: "kp-s-35", type: "single", area: "Performance models", lesson: "kp-testing", group: "kp-model", q: "What is the appropriate HCIA-level use of PTGM and GAME(A) in performance work?", options: ["Models for structuring performance testing", "Package formats for Arm binaries", "CPU instruction sets", "Java garbage collectors"], answer: "A", why: "The course presents PTGM and GAME(A) as performance testing models, not software packaging or runtime components." },
  { id: "kp-s-36", type: "single", area: "Performance tuning", lesson: "kp-tuning", group: "kp-io", q: "A server's workload is waiting on disk reads. Which tool gives direct block-device I/O statistics?", options: ["iostat", "perf only", "javac", "JMeter"], answer: "A", why: "iostat reports CPU and device I/O statistics, helping inspect storage activity. Use it alongside workload-specific measurements." },
  { id: "kp-s-37", type: "single", area: "Performance tuning", lesson: "kp-tuning", group: "kp-numa", q: "A memory-intensive process keeps accessing memory attached to another NUMA node. Which tuning idea may reduce this remote access?", options: ["NUMA binding (for example with numactl)", "Changing the package format from RPM to DEB", "Turning on x86 AVX instructions", "Making the swap partition bigger"], answer: "A", why: "Binding the process and its memory to one NUMA node (for example with numactl) keeps the computation next to its memory. Measure before and after, because the effect depends on the workload." },
  { id: "kp-s-38", type: "single", area: "Java tuning", lesson: "kp-tuning", group: "kp-java-tune", q: "A Java application has frequent GC pauses. What should guide a change to the heap size or garbage collector?", options: ["Measured heap usage and the GC logs", "The CPU's maximum clock frequency only", "The size of the application's log files", "The number of installed RPM packages"], answer: "A", why: "Tune from evidence: look at measured heap usage and the GC logs, change one setting, then retest." },
  { id: "kp-s-39", type: "single", area: "Kunpeng community", lesson: "kp-ecosystem", group: "kp-community", q: "Which site is the Kunpeng community portal for learning resources and ecosystem participation?", options: ["hikunpeng.com", "openeuler.org", "opengauss.org", "kernel.org"], answer: "A", why: "hikunpeng.com is the Kunpeng community. openeuler.org and opengauss.org are the openEuler and openGauss communities." },
  { id: "kp-s-40", type: "single", area: "Kunpeng solutions", lesson: "kp-ecosystem", group: "kp-hybrid", q: "An organization wants to adopt Kunpeng but one application is still certified only on x86. Which deployment approach fits?", options: ["A hybrid deployment of Kunpeng and x86", "Rename the x86 binary so it is treated as aarch64", "Run the x86 binary on Kunpeng with no changes", "Skip compatibility testing to save time"], answer: "A", why: "The course's industry solutions use the Kunpeng architecture alone or a hybrid deployment of Kunpeng and x86. The x86-only application keeps running on x86 while the rest moves." },

  // Multiple answer: 20
  { id: "kp-m-1", type: "multi", area: "Program execution", lesson: "kp-computer", group: "kp-cycle", q: "Which statements about program execution are correct?", options: ["A linker can combine object files and libraries", "The OS loads an executable into a process", "The CPU fetches, decodes and executes instructions", "Source code is always executed directly by the CPU"], answer: "ABC", why: "The usual native path includes compilation/assembly, linking and loading before instruction execution. The CPU does not directly execute high-level source text." },
  { id: "kp-m-2", type: "multi", area: "Languages", lesson: "kp-computer", group: "kp-language", q: "Which facts help explain why porting effort differs by language and component?", options: ["C/C++ native binaries generally target an architecture", "Java bytecode can run with a compatible JVM", "Python extensions can contain native code", "All interpreted-language dependencies are architecture-neutral"], answer: "ABC", why: "Native binaries and extensions need target builds; bytecode/source may be portable with a suitable runtime. Interpreted applications can still load native dependencies." },
  { id: "kp-m-3", type: "multi", area: "Hardware", lesson: "kp-hardware", group: "kp-920", q: "Which are characteristics of the Kunpeng 920 processor?", options: ["Armv8.2 architecture", "7 nm process", "Up to 64 cores", "x86-64 instruction set"], answer: "ABC", why: "Kunpeng 920 is an Armv8.2 processor made on a 7 nm process with up to 64 cores. It is Arm-based, so it doesn't run the x86-64 instruction set." },
  { id: "kp-m-4", type: "multi", area: "Hardware", lesson: "kp-hardware", group: "kp-920-io", q: "Which interfaces/capabilities are listed for Kunpeng 920?", options: ["PCIe 4.0", "CCIX", "100G network capability", "Only ISA bus"], answer: "ABC", why: "Kunpeng 920 documentation lists PCIe 4.0, CCIX and 100G capability. ISA is not part of the listed platform I/O." },
  { id: "kp-m-5", type: "multi", area: "Software stack", lesson: "kp-software", group: "kp-products", q: "Which role-to-product matches are correct?", options: ["openEuler — operating system", "openGauss — database", "openLooKeng — query engine", "TaiShan — interpreted language"], answer: "ABC", why: "The first three map to their software roles. TaiShan is a server family, not a language." },
  { id: "kp-m-6", type: "multi", area: "Porting workflow", lesson: "kp-workflow", group: "kp-order", q: "Which are stages of the five-step software porting process?", options: ["Technical analysis", "Functionality verification", "Performance tuning", "Rewriting the program in Java"], answer: "ABC", why: "The five steps: technical analysis → compilation and porting → functionality verification → performance tuning → commercial use. Rewriting in another language isn't a step." },
  { id: "kp-m-7", type: "multi", area: "Porting policy", lesson: "kp-workflow", group: "kp-policy", q: "Which practices fit responsible porting policy?", options: ["Check open-source license obligations", "Check commercial vendor support", "Verify behavior on the target", "Treat a successful compile as proof of readiness"], answer: "ABC", why: "License, vendor support and target verification are important. Compilation alone does not demonstrate correctness or performance." },
  { id: "kp-m-8", type: "multi", area: "Packages", lesson: "kp-packages", group: "kp-archpkg", q: "Which checks are relevant when preparing application packages for Kunpeng?", options: ["Choose a package built for aarch64", "Inspect native executables and libraries inside the package", "Assume RPM and DEB erase architecture differences", "Test installation and execution on the target"], answer: "ABD", why: "Package format does not remove architecture requirements. Check contents and validate on the target." },
  { id: "kp-m-9", type: "multi", area: "Containers", lesson: "kp-packages", group: "kp-multiarch", q: "Which statements about containers on mixed x86 and Arm fleets are correct?", options: ["Images may need separate architecture builds", "A multi-arch manifest can point to matching variants", "An x86 binary becomes Arm code when put in a container", "Native libraries inside the image must match its target"], answer: "ABD", why: "Container packaging does not translate machine code. Build or publish target-compatible variants and native dependencies." },
  { id: "kp-m-10", type: "multi", area: "C/C++ porting", lesson: "kp-native", group: "kp-native-fix", q: "A Kunpeng build flags `-msse` and an x86 inline assembly block. Which responses are reasonable?", options: ["Remove/replace the x86-only flag", "Rewrite assembly using portable code or Arm assembly", "Use a verified NEON implementation when appropriate", "Ignore the diagnostics because the code compiled elsewhere"], answer: "ABC", why: "The build must use target-supported options and instructions. Preserve semantics and test the adapted implementation." },
  { id: "kp-m-11", type: "multi", area: "C/C++ porting", lesson: "kp-native", group: "kp-char", q: "Which actions prevent a char-signedness bug when porting C code from x86 to Kunpeng?", options: ["Use `signed char` where negative values are intended", "Use `unsigned char` for byte values 0–255", "Assume plain `char` is signed on every architecture", "Build with `-fsigned-char` when the x86 behaviour must be kept"], answer: "ABD", why: "Say what you mean with an explicit `signed char` / `unsigned char`, or build with `-fsigned-char` to keep x86 behaviour. Plain char is unsigned on Arm64, so assuming it's signed is exactly the bug." },
  { id: "kp-m-12", type: "multi", area: "Memory ordering", lesson: "kp-native", group: "kp-memory-order", q: "Which changes can correctly address a shared-data ordering bug on Arm?", options: ["Use appropriate atomic operations", "Add the required synchronization/barrier", "Rely on a longer sleep", "Test concurrent behavior on the target"], answer: "ABD", why: "Ordering must be expressed by synchronization primitives and then tested. Sleep does not establish a memory-order guarantee." },
  { id: "kp-m-13", type: "multi", area: "Fortran and Rust", lesson: "kp-other-languages", group: "kp-compiler", q: "Which checks belong in Fortran or Rust porting?", options: ["Use a suitable target compiler/toolchain", "Check architecture-specific compiler flags", "Rebuild native libraries and modules", "Assume an x86 executable is portable because source is available"], answer: "ABC", why: "The target build, flags and native dependencies all matter. Source availability does not make an old executable portable." },
  { id: "kp-m-14", type: "multi", area: "Dependencies", lesson: "kp-other-languages", group: "kp-dependency", q: "A program fails at startup after porting. Which findings point to a native dependency problem?", options: ["A shared library reports the x86-64 machine type", "The loader can't find an aarch64 version of a library", "A dependency exists only as an x86 package", "The application's log level is set to DEBUG"], answer: "ABC", why: "The machine type of a library, a missing aarch64 library and an x86-only package are real dependency clues. The log level has nothing to do with it." },
  { id: "kp-m-15", type: "multi", area: "DevKit tools", lesson: "kp-devkit", group: "kp-advisor", q: "Which are Porting Advisor functions described in the official documentation?", options: ["Software porting assessment", "Source-code porting analysis and suggestions", "Software package rebuild support", "JVM garbage-collection control"], answer: "ABC", why: "Porting Advisor assesses software, analyzes source and supports package rebuild. JVM profiling belongs to Java Profiler." },
  { id: "kp-m-16", type: "multi", area: "DevKit tools", lesson: "kp-devkit", group: "kp-tool-map", q: "Which DevKit tool-to-task matches are correct?", options: ["Java Profiler — Java heap/GC and hotspot analysis", "System Profiler — system performance and hotspot analysis", "Tuning Assistant — organized tuning metrics and guidance", "Porting Advisor — database query execution plans"], answer: "ABC", why: "The first three pairings match the tools' roles. Database query execution plans are not Porting Advisor's purpose." },
  { id: "kp-m-17", type: "multi", area: "BoostKit", lesson: "kp-boostkit", group: "kp-solution-name", q: "Which are BoostKit application-enablement areas?", options: ["Big Data", "Database", "HPC", "Porting Advisor"], answer: "ABC", why: "BoostKit covers areas such as big data, databases, virtualization and HPC. Porting Advisor belongs to DevKit, not BoostKit." },
  { id: "kp-m-18", type: "multi", area: "Performance testing", lesson: "kp-testing", group: "kp-tool-choice", q: "Which tool-to-use matches are reasonable?", options: ["LoadRunner — load testing", "JMeter — application/service load testing", "Sysbench — database/system benchmarking", "iostat — source-code compiler"], answer: "ABC", why: "LoadRunner, JMeter and Sysbench are performance test tools with these broad uses. iostat monitors I/O; it does not compile code." },
  { id: "kp-m-19", type: "multi", area: "Performance tuning", lesson: "kp-tuning", group: "kp-tune", q: "Which subsystem-level tuning ideas are within the HCIA scope?", options: ["NUMA placement and huge pages for memory workloads", "I/O scheduler checks for drive I/O", "NIC queues/offload and interrupt placement for network", "Apply every option without measuring"], answer: "ABC", why: "These are possible subsystem methods, chosen based on evidence. Measure and retest rather than assuming every change helps." },
  { id: "kp-m-20", type: "multi", area: "Kunpeng ecosystem", lesson: "kp-ecosystem", group: "kp-community", q: "Which statements about Kunpeng community and solutions are correct?", options: ["hikunpeng.com offers ecosystem and learning resources", "Community work can include contribution and code release", "HPC and BigData Pro are solution names", "Hybrid Kunpeng and x86 deployment is impossible"], answer: "ABC", why: "The portal supports ecosystem learning; contribution and code release are community activities. HPC and BigData Pro are solution names, and hybrid deployment is possible." }
];

// More HCIA questions (computer basics, TaiShan, packaging, tools, tuning). add(lesson, area, items):
// ["tf", q, answer, why, extra?] or ["s"|"m", q, options, answer, why, extra?]. Ids: lesson + type + n.
(function () {
  var bank = window.BANK.kunpeng, count = {};
  function add(lesson, area, items) {
    items.forEach(function (it) {
      var t = it[0], key = lesson + "-" + t;
      count[key] = (count[key] || 0) + 1;
      var q = { id: key + count[key], type: t === "s" ? "single" : t === "m" ? "multi" : "tf", area: area, lesson: lesson, q: it[1] };
      var extra;
      if (t === "tf") { q.answer = it[2]; q.why = it[3]; extra = it[4]; }
      else { q.options = it[2]; q.answer = it[3]; q.why = it[4]; extra = it[5]; }
      if (extra) Object.keys(extra).forEach(function (k) { q[k] = extra[k]; });
      bank.push(q);
    });
  }

  add("kp-computer", "Computer basics", [
    ["tf", "x86 is a CISC architecture, while Arm (used by Kunpeng) is a RISC architecture.", true, "CISC = complex instruction set; RISC = reduced instruction set."],
    ["tf", "Arm uses a load/store design: arithmetic works on registers, and only load and store instructions access memory.", true, "x86 instructions can operate on memory directly; Arm's can't."],
    ["s", "Which program usually runs on Kunpeng without recompiling, as long as it contains no native code?", ["A Java application (bytecode on an Arm JVM)", "A C program", "A C++ program", "A Go program"], "A",
      "Bytecode is run by the JVM, so only the JVM must be Arm-native. C, C++ and Go compile to machine code."],
    ["s", "A Go service is moved from x86 to Kunpeng. What is needed?", ["Rebuild it for arm64 (GOARCH=arm64)", "Nothing: Go binaries run on any CPU", "Rewrite it in Python", "Run it inside a JVM"], "A",
      "Go produces native binaries for one architecture."],
    ["m", "Which are basic parts of a computer in the von Neumann model?", ["CPU (control unit and arithmetic/logic unit)", "Memory", "Input/output devices", "Porting Advisor"], "ABC",
      "Porting Advisor is a software tool, not computer hardware."]
  ]);

  add("kp-hardware", "Hardware", [
    ["tf", "TaiShan servers are powered by Kunpeng processors.", true, "TaiShan is Huawei's Kunpeng-based server family."],
    ["s", "Which TaiShan 200 model is the storage type, with many drives?", ["5280", "2280", "1280", "X6000"], "A",
      "2280 = balanced, 5280 = storage, 1280 and X6000 = high-density.", { group: "kp-taishan" }],
    ["s", "Which TaiShan 200 model is the balanced 2U two-socket server?", ["2280", "5280", "X6000", "2480"], "A",
      "2480 is the four-socket high-performance model.", { group: "kp-taishan" }]
  ]);

  add("kp-packages", "Packaging", [
    ["s", "You run this on a Kunpeng server. What does it tell you?", ["The binary is built for x86-64 and must be rebuilt or replaced for aarch64", "It's ready to run on Kunpeng", "It's a Java program", "It's a shell script"], "A",
      "On Kunpeng, `file` shows \"ARM aarch64\" for native binaries (checked on openEuler).", { code: "$ file -L ./app\n./app: ELF 64-bit LSB executable, x86-64, version 1 (SYSV), dynamically linked" }],
    ["s", "Which command prints aarch64 on a Kunpeng server?", ["uname -m", "df -h", "whoami", "rpm -qa | wc -l"], "A", "x86 servers print x86_64 (checked: aarch64 on openEuler Arm)."],
    ["tf", "A Python wheel whose file name ends in `manylinux…_x86_64.whl` contains compiled code for x86 and needs an aarch64 build for Kunpeng.", true,
      "Pure-Python wheels end in `none-any.whl`; platform tags mean native code."],
    ["s", "Which file tells rpmbuild how to build an RPM package?", ["The .spec file", "pg_hba.conf", "/etc/fstab", "a .whl file"], "A", "`rpmbuild -ba app.spec` builds the source and binary RPMs."],
    ["m", "Which are valid ways to deliver software for Kunpeng?", ["An RPM package built for aarch64", "Source code built on the target", "A container image for arm64", "An x86_64 Windows .exe file"], "ABC",
      "An x86 Windows executable doesn't run on Kunpeng Linux."]
  ]);

  add("kp-other-languages", "Fortran and Rust", [
    ["s", "Which command adds the 64-bit Arm Linux target to a Rust toolchain?", ["rustup target add aarch64-unknown-linux-gnu", "cargo add arm64", "rustc --arm", "pip install rust-arm"], "A",
      "Then build with `cargo build --target aarch64-unknown-linux-gnu`, or build natively on the Kunpeng server."],
    ["s", "Which compiler is commonly used to build Fortran code on Kunpeng with openEuler?", ["gfortran (from GCC)", "javac", "rustc", "node"], "A", "gfortran is part of GCC."]
  ]);

  add("kp-workflow", "Porting workflow", [
    ["tf", "Technical analysis comes before compilation and porting.", true, "Analyze → compile and port → verify functions → tune performance → commercial use."],
    ["s", "In which porting stage do you check that the ported software behaves the same as on x86?", ["Functionality verification", "Technical analysis", "Commercial use", "Performance tuning"], "A",
      "Correct behaviour first, then performance."]
  ]);

  add("kp-devkit", "DevKit", [
    ["tf", "Porting Advisor's software assessment scans an existing software package and reports the native .so files that need an Arm version.", true,
      "That works even without source code."],
    ["s", "What does Porting Advisor's source-code porting function do?",
      ["Scans C/C++/Fortran/assembly source and points out code to change, with suggestions", "Profiles JVM garbage collection", "Load-tests web services", "Installs openEuler"], "A",
      "Java Profiler profiles the JVM; JMeter load-tests."],
    ["m", "Which are tools in the Kunpeng DevKit?", ["Porting Advisor", "System Profiler", "Java Profiler", "JMeter"], "ABC", "JMeter is an Apache load-testing tool."]
  ]);

  add("kp-boostkit", "BoostKit", [
    ["s", "Which toolkit provides acceleration libraries and optimized solutions for scenarios such as big data and databases?", ["BoostKit", "DevKit", "Porting Advisor", "JMeter"], "A",
      "DevKit = develop, port and profile; BoostKit = application enablement and acceleration."]
  ]);

  add("kp-testing", "Performance testing", [
    ["tf", "Sysbench is commonly used to benchmark database (OLTP), CPU, memory and file I/O performance.", true, "JMeter and LoadRunner are for application load testing."],
    ["tf", "When tuning, change one thing at a time and retest against the baseline.", true, "Otherwise you can't tell which change helped."],
    ["s", "Which command shows memory, swap, CPU and run-queue activity every second?", ["vmstat 1", "iostat -x", "perf top", "ethtool eth0"], "A", "iostat = disks, perf = CPU hotspots, ethtool = NIC settings."],
    ["s", "Which command shows live per-function CPU hotspots?", ["perf top", "free -m", "df -h", "uname -a"], "A", "perf samples where the CPU spends its time."]
  ]);

  add("kp-tuning", "Performance tuning", [
    ["s", "Network throughput is limited because one CPU core handles all the NIC interrupts. Which tuning helps?",
      ["Enable NIC multi-queue and spread the interrupts across cores", "Make the swap partition bigger", "Change the disk I/O scheduler", "Rebuild with -fsigned-char"], "A",
      "Spreading queues and interrupts uses more cores for networking."],
    ["s", "Which command binds a process to particular CPU cores?", ["taskset", "iostat", "free", "sar"], "A", "e.g. `taskset -c 0-3 ./app`."],
    ["s", "Which command runs a program with its CPUs and memory on one NUMA node?",
      ["numactl --cpunodebind=0 --membind=0 ./app", "taskset -m 0 ./app", "nice -n 0 ./app", "iostat -N 0 ./app"], "A", "Local memory is faster than memory on another NUMA node."],
    ["s", "For a Java service, which common setting avoids heap resizing while it runs?", ["Set -Xms equal to -Xmx", "Set -Xmx to 1 MB", "Turn garbage collection off", "Build with -fsigned-char"], "A",
      "A fixed heap size avoids the cost of growing and shrinking it."],
    ["m", "Which tool–subsystem pairs are right?", ["iostat – drive I/O", "sar -n DEV – network traffic", "vmstat – memory and CPU activity", "ethtool – Java heap"], "ABC", "ethtool shows and sets NIC options."]
  ]);

  add("kp-ecosystem", "Kunpeng community", [
    ["tf", "The Kunpeng ecosystem combines Kunpeng processors, TaiShan servers, openEuler and openGauss with partner applications.", true, "That's the course's definition of the ecosystem."],
    ["s", "Which is one of the Kunpeng industry-solution sectors named in the course?", ["Finance", "Smartwatches", "Home routers", "Printers"], "A",
      "The sectors include carriers, government, finance, gaming, media and entertainment, and intelligent security."],
    ["m", "Which are Kunpeng general solutions named in the course?", ["HPC", "BigData Pro", "Kunpeng BoostKit for SDS", "Sysbench"], "ABC", "Sysbench is a benchmark tool.", { group: "kp-solution-name" }]
  ]);

  // Outline check (2026-12-23): Porting Advisor installation and deployment, System Diagnosis, memory tuning.
  add("kp-devkit", "Porting Advisor", [
    ["s", "On which servers can you install the Kunpeng DevKit Porting Advisor?",
      ["Only on a Kunpeng server", "Only on an x86 server", "On an x86 server or a Kunpeng server (a Kunpeng server is preferred)", "Only on a Windows desktop"], "C",
      "The installation guide allows one x86 or one Kunpeng server. Scanning x86 code on an x86 machine before moving it is common."],
    ["m", "Which working modes does Porting Advisor offer?", ["WebUI in a browser", "A smartphone app", "Command line (CLI)", "IDE plug-in for VS Code"], "ACD",
      "All three use the same analysis engine on the server."],
    ["s", "You unpacked the DevKit package on the server. How do you start the installation?",
      ["Run ./install.sh", "Double-click setup.exe", "Run make install in /usr/src", "Copy the files to /etc/init.d"], "A",
      "The script asks for the mode and, for Web mode, the install directory (default /opt), the server IP and the HTTPS port. Web mode needs root."],
    ["tf", "In Web mode you use Porting Advisor from a browser over HTTPS, connected to the server where it is installed.", true,
      "Recent DevKit versions use HTTPS port 8086 by default; the installer lets you change it."],
    ["s", "You only need porting assessment and source scanning, not the profilers. What does the guide suggest installing?",
      ["The full DevKit plus BoostKit", "The Porting Advisor-only package", "Nothing: Porting Advisor is built into GCC", "openGauss"], "B",
      "Installing only the tool you need keeps unused parts from taking resources."]
  ]);
  add("kp-devkit", "DevKit tools", [
    ["s", "A C service's memory use grows for days until it is killed. Which DevKit tool finds the leak points and links them to the call stack and source line?",
      ["Porting Advisor", "Java Profiler", "Tuning Assistant", "System Diagnosis"], "D",
      "System Diagnosis looks for memory that is never freed or freed wrongly. Java Profiler is for JVM heaps."],
    ["m", "Which can System Diagnosis do?",
      ["Find memory leaks", "Rewrite x86 assembly into Arm assembly", "Diagnose network packet loss", "Pressure-test storage I/O (throughput, IOPS, latency)"], "ACD",
      "Rewriting code isn't its job: Porting Advisor points out code to change, and you change it."]
  ]);
  add("kp-tuning", "Performance tuning", [
    ["s", "Why can huge pages speed up a database that uses a lot of memory?",
      ["They compress memory so more fits in RAM", "Each TLB entry covers much more memory, so there are fewer TLB misses", "They turn swapping off completely", "They raise the CPU clock speed"], "B",
      "With 4 KB pages a 64 GB buffer needs about 16 million page mappings; with 2 MB pages, 512 times fewer."],
    ["tf", "Lowering vm.swappiness (60 by default) makes the kernel less eager to swap application memory out to disk.", true,
      "See it with `cat /proc/sys/vm/swappiness`, change it with `sysctl vm.swappiness=10`. Measure before and after."]

  ]);
})();

// Balance pass (2026-12-23): more "false" true/false questions, more "which is NOT / false" questions, and
// multiple-answer questions with 2 of 4, 4 of 4 or 2 to 4 of 5 right options. Ids: kp-bal-<lesson>-<type><n>.
(function () {
  var bank = window.BANK.kunpeng, count = {}, area = {};
  bank.forEach(function (q) { if (q.lesson && !area[q.lesson]) area[q.lesson] = q.area; });
  function add(lesson, items) {
    if (!area[lesson]) throw new Error("kunpeng: no area for lesson " + lesson);
    items.forEach(function (it) {
      var t = it[0], key = "kp-bal-" + lesson.replace(/^kp-/, "") + "-" + t;
      count[key] = (count[key] || 0) + 1;
      var q = { id: key + count[key], type: t === "s" ? "single" : t === "m" ? "multi" : "tf", area: area[lesson], lesson: lesson, q: it[1] };
      if (t === "tf") { q.answer = it[2]; q.why = it[3]; }
      else { q.options = it[2]; q.answer = it[3]; q.why = it[4]; }
      bank.push(q);
    });
  }

  add("kp-computer", [
    ["tf", "The Kunpeng 920 is a CISC processor, like x86.", false,
      "Kunpeng is Arm-based, which is RISC: fixed-length instructions and a load/store design. x86 is CISC."],
    ["s", "Which of these is NOT one of the main parts of the von Neumann computer model?",
      ["The processor (arithmetic/logic unit and control unit)", "Memory", "Input and output devices", "The compiler"], "D",
      "A compiler is software that turns source code into machine code before the program runs."],
    ["s", "Which of these languages is NOT normally compiled to machine code before it runs?",
      ["C", "C++", "Fortran", "Python"], "D",
      "Python source is run by an interpreter, so the script itself usually needs no porting; its native extensions do."],
    ["m", "Which of these are RISC architectures?",
      ["Arm (as in Kunpeng)", "RISC-V", "x86-64", "IA-32", "The Intel 8086"], "AB",
      "x86-64, IA-32 and the 8086 are all CISC x86 designs."]
  ]);
  add("kp-hardware", [
    ["tf", "TaiShan servers use Intel Xeon processors.", false,
      "TaiShan servers are built on Kunpeng (Arm) processors."],
    ["s", "Which statement about TaiShan 200 models is false?",
      ["2280 is the balanced 2U, 2-socket model", "5280 is the storage model with many drives", "X6000 is high-density, with 4 nodes in 2U", "1280 is the 4-socket high-performance model"], "D",
      "The 4-socket high-performance model is the 2480. The 1280 is a 1U high-density server."],
    ["m", "Which belong to the Kunpeng computing stack described in the course?",
      ["Kunpeng processors", "TaiShan servers", "openEuler", "openGauss"], "ABCD",
      "Processors and servers at the bottom, openEuler as the operating system and openGauss as the database, with partner applications on top."]
  ]);
  add("kp-software", [
    ["tf", "openLooKeng is the operating system of the Kunpeng software stack.", false,
      "openLooKeng is a data query engine. The operating system is openEuler; the database is openGauss."]
  ]);
  add("kp-workflow", [
    ["tf", "Once the code compiles on Kunpeng, the port is finished.", false,
      "Compiling is only stage 2. After it come function verification, performance tuning and then commercial use."],
    ["s", "Which of these is NOT one of the five porting stages?",
      ["Technical analysis", "Compile and port", "Verify function", "Rewrite the application in Java"], "D",
      "The five stages: technical analysis → compile and port → verify function → tune performance → commercial use."]
  ]);
  add("kp-packages", [
    ["tf", "A Python wheel that contains a C extension built for x86_64 can be installed and run on aarch64.", false,
      "The compiled .so inside is x86 machine code. Get an aarch64 wheel or build the extension on Arm."],
    ["tf", "A Java program made only of Java code must be rewritten before it can run on Kunpeng.", false,
      "Bytecode runs on any compatible JVM, so an Arm JDK runs it. Only bundled native parts (JNI .so files) need Arm builds."],
    ["s", "Which statement about Java on Kunpeng is false?",
      ["Pure Java bytecode runs on an Arm JDK unchanged", "JNI native libraries (.so) need Arm builds", "Setting -Xms equal to -Xmx avoids resizing the heap", "The .class files must be recompiled specially for Arm"], "D",
      "Bytecode is architecture-independent. The JVM underneath is what's built for Arm."],
    ["m", "Which of these can usually run on Kunpeng without being recompiled?",
      ["A pure Python script", "A .jar file with only Java code", "A shell script", "An x86_64 ELF binary", "A Python wheel with an x86_64 .so inside"], "ABC",
      "Anything containing x86 machine code must be rebuilt for aarch64."],
    ["m", "Which describe an RPM package built for Kunpeng?",
      ["Its file name ends in .aarch64.rpm", "`rpm -qp --qf '%{ARCH}' pkg.rpm` prints aarch64", "It installs on x86_64 openEuler", "Its file name ends in .noarch.rpm"], "AB",
      "noarch packages hold no machine code (scripts, data) and install anywhere; an aarch64 package won't install on x86_64."],
    ["m", "Which commands tell you the architecture of the system or of a program?",
      ["uname -m", "file -L /bin/ls", "free -h", "df -h"], "AB",
      "On Kunpeng: aarch64, and \"ELF 64-bit LSB pie executable, ARM aarch64\" (checked)."]
  ]);
  add("kp-native", [
    ["tf", "With GCC on Kunpeng (aarch64), a plain char is signed by default, just like on x86.", false,
      "On aarch64 char is unsigned by default: (char)200 stays 200 (checked). Build with -fsigned-char to match x86."],
    ["tf", "x86 SSE intrinsics from immintrin.h compile unchanged on Kunpeng.", false,
      "immintrin.h doesn't exist on aarch64 (checked). Rewrite with NEON (arm_neon.h) or portable code."],
    ["tf", "GCC on aarch64 accepts the -m64 option, as on x86.", false,
      "It rejects it: \"unrecognized command-line option\" (checked). Remove x86-only flags such as -m64 and -msse2."],
    ["tf", "On aarch64 openEuler, `sizeof(long)` is 4 bytes.", false,
      "aarch64 Linux uses LP64: long and pointers are 8 bytes (checked)."],
    ["s", "Which statement about porting C/C++ to Kunpeng is false?",
      ["char is unsigned by default on aarch64", "x86 inline assembly must be rewritten", "SSE/AVX intrinsics need NEON or portable replacements", "Code with no assembly and no intrinsics runs without being recompiled"], "D",
      "All C/C++ code must be recompiled for aarch64: the x86 binary contains x86 machine code."],
    ["m", "On Kunpeng, `char c = 200; printf(\"%d\", c);` is compiled with GCC. Which are true?",
      ["It prints 200 with the default options", "It prints -56 when built with -fsigned-char", "It prints -56 with the default options", "It fails to compile"], "AB",
      "Checked with GCC 12 on openEuler aarch64."],
    ["m", "Which GCC options does GCC on aarch64 reject?",
      ["-m64", "-msse2", "-O2", "-march=armv8.2-a"], "AB",
      "-O2 is an optimization level for every target; -march=armv8.2-a selects the Kunpeng 920's architecture (checked)."],
    ["m", "Which are true on aarch64 openEuler?",
      ["long is 8 bytes", "Pointers are 8 bytes", "long double is 16 bytes", "int is 4 bytes", "char is signed by default"], "ABCD",
      "Checked with GCC 12. char is unsigned by default on aarch64."]
  ]);
  add("kp-other-languages", [
    ["tf", "Rust programs can't be built for aarch64 Linux.", false,
      "Rust supports it: the target is aarch64-unknown-linux-gnu, and cargo builds natively on a Kunpeng server."]
  ]);
  add("kp-devkit", [
    ["tf", "System Profiler is the DevKit tool that scans source code for x86 assembly to rewrite.", false,
      "That's Porting Advisor. System Profiler collects performance data and finds hotspot functions."],
    ["m", "What can Java Profiler show about a running Java program?",
      ["Heap memory use", "Garbage collection (GC) activity", "Threads", "x86 assembly that must be rewritten", "The disk partition table"], "ABC",
      "It also finds hot methods. Porting Advisor handles source porting; disk layout isn't a profiler's job."]
  ]);
  add("kp-testing", [
    ["tf", "To save time when tuning, change several parameters at once and measure only at the end.", false,
      "Change one thing at a time and re-run the same test. Otherwise you can't tell which change helped or hurt."]
  ]);
  add("kp-tuning", [
    ["s", "Which tool and job are wrongly paired?",
      ["taskset: bind a process to CPU cores", "numactl: control NUMA placement", "ethtool: view and set NIC settings", "iostat: count network packets"], "D",
      "iostat reports disk (block device) I/O. For network traffic use sar -n DEV or ip -s link."],
    ["m", "All of a NIC's interrupts land on one CPU core, which becomes the bottleneck. Which actions help?",
      ["Enable NIC multi-queue", "Spread or bind the interrupts across several cores", "Make the swap partition bigger", "Change the disk I/O scheduler"], "AB",
      "Swap and the disk scheduler are memory and storage settings; they don't touch network interrupts."]
  ]);
  add("kp-computer", [
    ["s", "Which is NOT an advantage of the Arm (RISC) design for servers?",
      ["Fixed-length instructions are simple to decode", "Low power per core", "Many cores fit on one chip", "It runs x86 binaries natively"], "D",
      "Arm processors run Arm code; x86 software must be ported."]
  ]);
})();
