// Visual lessons for openEuler (HCIA level, Preliminary Stage), chapters 1–5 of the course.
// Every fact comes from the course slides and notes (openEulerv1.pdf, openEulerv2.pdf).
// A question links to a lesson with lesson: "id". The block types are described in js/visual.js.
window.CHAPTERS = (window.CHAPTERS || []).concat([
  { id: "oe1", dir: "openEuler", title: "1 · OS for the AI era" },
  { id: "oe2", dir: "openEuler", title: "2 · Getting started with openEuler" },
  { id: "oe3", dir: "openEuler", title: "3 · The command line" },
  { id: "oe4", dir: "openEuler", title: "4 · System configuration" },
  { id: "oe5", dir: "openEuler", title: "5 · Storage and network" }
]);
window.LESSONS = window.LESSONS || {};
[
  // ================================================================ 1 · OS for the AI era
  {
    id: "ai-os", ch: "oe1", title: "AI for OS vs OS for AI, and openEuler Intelligence",
    blocks: [
      { t: "split", cols: [
        { h: "AI for OS", c: 1, blocks: [{ t: "p", text: "**AI makes the OS smarter.** openEuler Intelligence uses foundation models trained on openEuler code and data." },
          { t: "cards", cols: 1, items: [["Q&A", "Domain knowledge Q&A", "", 1], ["Tune", "Scenario-specific optimization", "", 1], ["O&M", "Efficient, intelligent O&M", "", 1]] }] },
        { h: "OS for AI", c: 3, blocks: [{ t: "p", text: "**The OS makes AI run better** on diverse compute." },
          { t: "cards", cols: 1, items: [["Mem", "Converged heterogeneous memory", "GPU and XPU memory sharing", 3], ["Chips", "Heterogeneous compute collaboration", "NVIDIA, Ascend, …", 3], ["LLM", "vLLM inference engine optimization", "", 3]] }] }
      ] },
      { t: "stack", layers: [
        ["Entries", "**Web** entry and **intelligent shell** entry (talk to the OS in plain language)", 1],
        ["Agent framework + knowledge base", "orchestration engine, history · RAG, document parsing", 4],
        ["Services", "intelligent optimization, intelligent O&M, CVE hotfix", 2],
        ["openEuler", "Arm · x86 · RISC-V · Power · SW-64 · LoongArch", 7]
      ], caption: "openEuler Intelligence (EulerCopilot) from top to bottom." },
      { t: "cards", cols: 4, items: [
        ["1", "Workflow scheduling", "steps run as one atomic workflow; asks you when the prompt is vague", 2],
        ["2", "Task recommendation", "understands intent, suggests the next step", 2],
        ["3", "RAG", "retrieves knowledge before answering", 2],
        ["4", "Corpus governance", "prepares documents for the knowledge base", 2]] }
    ],
    key: ["Two entries: **web** and **intelligent shell**.",
      "Intelligent Q&A functions: workflow scheduling, task recommendation, RAG, corpus governance.",
      "Vague prompt → **intelligent interaction**: it asks you for more information, then continues the workflow.",
      "\"AI\" was coined by **John McCarthy in 1956**."]
  },
  {
    id: "rag", ch: "oe1", title: "RAG and corpus governance",
    blocks: [
      { t: "flow", label: "Answering a question", steps: [
        ["Your question", "", 7], ["Pre-processing", "rewrite & route compound queries", 1],
        ["Multi-channel retrieval", "vector · keyword · Chat2DB", 1], ["Re-rank, filter, fuse", "", 1], ["LLM answers", "with the retrieved text", 2]] },
      { t: "flow", label: "Filling the knowledge base", steps: [
        ["Documents", "text, images", 7], ["Corpus governance", "see the three tricks below", 4], ["Index", "keywords + vectors", 4], ["Knowledge base", "", 2]] },
      { t: "cards", items: [
        ["Keep context", "Fragment relationship extraction", "keeps links between neighbouring fragments", 4],
        ["Summaries", "Fragment derivative construction", "a digest of a complicated fragment lets a search hit it", 4],
        ["Images", "OCR", "reads text out of images in mixed image-and-text documents", 4]] },
      { t: "tip", text: "Think of RAG as an **open-book exam** for the LLM: it looks things up at question time instead of being retrained. That strengthens its long-term memory and lowers training cost." }
    ],
    key: ["RAG = retrieval-augmented generation: retrieve, then generate.", "Three retrieval channels: vectorized, keyword, Chat2DB.",
      "Digest of a fragment = **fragment derivative construction**."]
  },
  {
    id: "diagnosis", ch: "oe1", title: "Intelligent diagnosis: three agents",
    blocks: [
      { t: "flow", steps: [
        ["\"Check this node\"", "your request", 7],
        ["Inspection Agent", "finds abnormalities → abnormality list (container IDs, CPU/memory metrics)", 1],
        ["Demarcation Agent", "takes one abnormality → **top 3 root-cause metrics**", 3],
        ["Detection Agent", "**profiling location** → stack, system time, hotspots", 2]],
        arrows: ["", "pick one", "check them"] },
      { t: "tip", text: "Order to remember: **Inspect → Demarcate → Locate**. Wide net first, then narrow down, then pinpoint." }
    ],
    key: ["Inspection = list of abnormalities.", "Demarcation = top 3 root-cause metrics.", "Location (Detection Agent) = profiling report."]
  },
  {
    id: "ai-containers", ch: "oe1", title: "AI container images: three types",
    blocks: [
      { t: "stack", layers: [
        ["3 · SDK + frameworks + LLMs", "adds models such as llama2-7b and chatglm2", 4],
        ["2 · SDK + training/inference frameworks", "adds TensorFlow, PyTorch, …", 1],
        ["1 · SDK layer", "only the libraries that drive AI hardware: **CUDA, CANN**", 2],
        ["openEuler", "base image, released on Docker Hub", 7]], caption: "Each type builds on the one below it." },
      { t: "p", text: "openEuler Intelligence can pull a matching image for your compute devices and set up a debugging environment, using plain language." }
    ],
    key: ["SDK layer = only hardware enablement (CUDA/CANN).", "Type 2 adds frameworks, type 3 adds large models."]
  },

  // ================================================================ 2 · Getting started
  {
    id: "unix-timeline", ch: "oe2", title: "From Multics to Linux to openEuler",
    blocks: [
      { t: "timeline", items: [
        ["1965", "Bell Labs, MIT and GE start **Multics**, a time-sharing system (many users at once). Bell Labs leaves in 1969.", 7],
        ["1969–70", "**Ken Thompson** writes a small OS: **Unix** = *Uniplexed* Information and Computing Service, a pun on *Multiplexed*. 1970 = the **Unix epoch**: computer time counts from 1970.", 1],
        ["1974", "Bell Labs releases Unix; universities use it widely.", 1],
        ["1982", "AT&T breakup → Unix is charged for. Vendors make their own: AIX, HP-UX, Digital Unix.", 1],
        ["1983–84", "**Richard Stallman**: GNU Project, Free Software Foundation, the **GPL**.", 2],
        ["1987", "**Andrew Tanenbaum** writes **Minix** for teaching only (refuses outside improvements).", 3],
        ["1991", "**Linus Torvalds** releases Linux, free of charge. Full name: **GNU/Linux**.", 4],
        ["1994", "Linux kernel 1.0.", 4],
        ["Today", "openEuler: led by Huawei, donated to the **OpenAtom Open Source Foundation**.", 5]] }
    ],
    key: ["Unix ← pun on Multics.", "Minix = teaching OS (1987); Linux = Torvalds (1991).", "Linux distribution = Linux kernel + utility software."]
  },
  {
    id: "licenses", ch: "oe2", title: "Open source licenses: strict to permissive",
    blocks: [
      { t: "bar", segs: [{ x: "GPL", l: "derived code must be GPL too", w: 3, c: 6 }, { x: "LGPL", l: "link freely; changes to the library stay LGPL", w: 3, c: 3 },
        { x: "BSD · Mulan", l: "permissive", w: 3, c: 2 }], ends: ["← strict (copyleft)", "permissive →"] },
      { t: "compare", cols: ["", "GPL", "LGPL", "BSD", "Mulan"], rows: [
        ["Use inside a closed-source product", "no", "yes (link only)", "yes", "yes"],
        ["Changes you make must be open", "yes", "yes (to the library)", "no", "no"],
        ["Special rule", "may charge for copies", "made for class libraries", "keep the license text; **don't use the author's name to market**", "China's first OSS license; permanent, global, free, non-exclusive, irrevocable"]] },
      { t: "cards", cols: 4, items: [["1", "Run", "for any purpose", 2], ["2", "Study & modify", "the source code", 2], ["3", "Redistribute", "copies", 2], ["4", "Create derivatives", "", 2]] },
      { t: "p", text: "The four freedoms of free software (FSF)." }
    ],
    key: ["GPL is \"contagious\": anything built from GPL code is GPL.", "LGPL allows linking from commercial software.", "BSD: no marketing with the original author's name."]
  },
  {
    id: "distro", ch: "oe2", title: "Distributions and openEuler releases",
    blocks: [
      { t: "anatomy", parts: [["Linux kernel", "the core", 1], [" + ", "", 7], ["utility software", "shell, tools, package manager, desktop", 2], [" = ", "", 7], ["distribution", "Red Hat, openSUSE, Ubuntu, Deepin, openEuler", 4]] },
      { t: "split", cols: [
        { h: "LTS release", c: 1, blocks: [{ t: "p", text: "Stable, long-term support. Example: **openEuler 20.03 LTS** (kernel 4.19.90). About **every 2 years**." }] },
        { h: "Innovation release", c: 3, blocks: [{ t: "p", text: "New technology for enthusiasts. Example: **openEuler 20.09**. About **every 6 months**." }] }] },
      { t: "anatomy", parts: [["20", "year 2020", 1], [".", "", 7], ["03", "March", 1], [" LTS", "long-term support", 2]], caption: "Version numbers are year.month." },
      { t: "compare", cols: ["Portal", "Where", "For"], rows: [
        ["Official website", "openeuler.org", "the main portal"], ["Code hosting", "**gitee.com/openeuler**", "repositories, issues, pull requests"],
        ["Document center", "docs.openeuler.org", "user and developer guides"], ["Forum", "forum.openeuler.org", "questions and tutorials"],
        ["QuickIssue", "quickissue.openeuler.org", "search and submit issues"], ["Mailing lists", "openeuler.org/…/mailing-list", "talk with SIG members"]] },
      { t: "flow", label: "Contributing", steps: [["Sign CLA"], ["Join a SIG"], ["Prepare dev environment"], ["Submit code"], ["Review code"]] }
    ],
    key: ["Commercial distros charge for services; community distros are free.", "openEuler: free, Linux-based, led by Huawei, donated to OpenAtom."]
  },
  {
    id: "install", ch: "oe2", title: "Installing openEuler",
    blocks: [
      { t: "flow", steps: [
        ["Check", "chip architecture + scenario (server, cloud, edge, embedded)", 1], ["Choose a mode", "USB / CD-ROM / virtual drive; **Kickstart** for many machines", 1],
        ["Download", "the ISO for **your** architecture (they're incompatible)", 1], ["Install", "language, location, software, hostname, network, root", 1], ["Restart", "", 2]] },
      { t: "bar", segs: [{ x: "/boot/efi", l: "UEFI boot files", w: 1, c: 4 }, { x: "/boot", l: "booting", w: 1, c: 3 },
        { x: "swap", l: "≈ 2 × RAM if RAM is small", w: 2, c: 5 }, { x: "/", l: "root: everything starts here", w: 5, c: 1 }], caption: "Advised partitions for starting openEuler." },
      { t: "cards", items: [["Minimal", "Minimum installation", "most software not installed; for learning the architecture", 2], ["Server", "Server", "server software", 1], ["Hypervisor", "Virtualization host", "virtualization software", 4]] },
      { t: "tip", text: "After installing, openEuler uses the **CLI** by default. Install a desktop only if you need one: GNOME, UKUI (Kylin), DDE (UnionTech), Kiran (Hunan Kylin), XFCE. In the 24.03 LTS SP1 installer the root account can be left **disabled**, and the password can be encrypted with **SM3**." }
    ],
    key: ["Kickstart = automatic install, semi- or fully automatic.", "/boot/efi holds UEFI boot files.", "Download the ISO that matches the CPU architecture."]
  },
  {
    id: "shell", ch: "oe2", title: "The shell, the prompt and shortcuts",
    blocks: [
      { t: "anatomy", parts: [["[", "", 7], ["root", "current user", 1], ["@", "", 7], ["openEuler", "host name", 2], [" ", "", 7], ["~", "current directory (~ = home)", 3], ["]", "", 7], ["#", "# = root · $ = common user", 6]] },
      { t: "stack", layers: [["You", "type commands", 7], ["Shell (bash by default)", "a C program; the bridge between you and Linux", 1], ["Kernel", "", 4], ["Hardware", "", 7]] },
      { t: "cards", cols: 4, items: [["Tab", "Complete", "twice: list matches", 1], ["↑ ↓", "History", "`history`, `history n`", 1], ["Ctrl+A / Home", "Line start", "", 2], ["Ctrl+E / End", "Line end", "", 2],
        ["Ctrl+L", "Clear screen", "same as `clear`", 3], ["Ctrl+C", "Stop program", "", 6], ["`su - user`", "Switch user", "", 4], ["`id`", "Who am I", "UID, GID, groups", 4]] }
    ],
    key: ["Other shells: sh, csh, ksh.", "Root is all-powerful: use it only when needed."]
  },
  {
    id: "login", ch: "oe2", title: "Logging in, out and the login history",
    blocks: [
      { t: "split", cols: [
        { h: "Local login", c: 1, blocks: [{ t: "p", text: "Monitor and keyboard on the machine. **Six virtual consoles**: switch with **Ctrl+Alt+F1 … F6** (Alt+F1…F6 from a text console). Handy when a program locks one console." }] },
        { h: "Remote login", c: 2, blocks: [{ t: "p", text: "On by default. Use **PuTTY** or **Xshell** (SSH)." }] }] },
      { t: "cards", items: [["`login`", "Log in", "first command in command-line mode", 1], ["`last`", "Who logged in", "reads **/var/log/wtmp**; `-n` records, `-x` shutdowns too", 3], ["`exit`", "Log out", "no options", 2]] },
      { t: "tip", text: "Linux is multi-user: many users at once, and one user many times." }
    ],
    key: ["/var/log/wtmp: binary file of logins and login durations.", "Password characters don't show while you type them."]
  },

  // ================================================================ 3 · Command line
  {
    id: "cmd-syntax", ch: "oe3", title: "Reading a command",
    blocks: [
      { t: "anatomy", parts: [["ls", "command", 1], [" ", "", 7], ["-la", "options: -l and -a combined", 3], [" ", "", 7], ["/etc", "parameter (what to work on)", 2]] },
      { t: "compare", cols: ["", "Short option", "Long option"], rows: [["Looks like", "`-a`", "`--all`"], ["Hyphens", "one", "two"], ["Combine several", "yes: `-la`", "no"]] },
      { t: "cards", cols: 4, items: [["-l", "Long listing", "type, permissions, owner, size", 1], ["-a", "All", "hidden files, including . and ..", 1], ["-A", "Almost all", "hidden files, without . and ..", 1], ["-d", "The directory itself", "not its contents", 1],
        ["-h", "Human sizes", "with -l: 4.0K", 2], ["-R", "Recursive", "", 2], ["-S", "Sort by size", "", 2], ["-r", "Reverse", "", 2]] }
    ],
    key: ["Syntax: `command [-option] [parameter]`.", "`ls -a` = `ls --all`."]
  },
  {
    id: "man", ch: "oe3", title: "Getting help: man, whatis, help",
    blocks: [
      { t: "cards", cols: 3, items: [["1", "User commands", "`man 1 passwd`: the command", 1], ["2", "System calls", "kernel functions", 7], ["3", "Library functions", "`man 3 sleep`", 4],
        ["4", "Devices", "usually in /dev", 7], ["5", "File formats", "`man 5 passwd`: the file", 2], ["6", "Games", "", 7], ["7", "Miscellaneous", "macros, conventions", 7], ["8", "Admin commands", "for root", 3], ["9", "Kernel routines", "non-standard", 7]] },
      { t: "compare", cols: ["Command", "Gives you"], rows: [["`man ls`", "the full manual page"], ["`whatis ls`", "one line: the NAME section"], ["`help pwd`", "help for a shell built-in (`-d` short description, `-s` syntax)"], ["`man -k word`", "search manual pages by keyword"]] },
      { t: "tip", text: "openEuler ships documentation separately to keep the system small. `man date` says \"No manual entry\"? Install **coreutils-help**." }
    ],
    key: ["Same name in two sections: give the number, e.g. `man 5 passwd`.", "man pages are .gz files under /usr/share/man (package man-db)."]
  },
  {
    id: "fhs", ch: "oe3", title: "The directory tree",
    blocks: [
      { t: "tree", items: [
        [0, "/", "root directory: everything starts here", 1],
        [1, "bin", "frequently used commands"], [1, "sbin", "admin commands for the superuser"], [1, "boot", "files to start Linux (kernel, boot loader)", 3],
        [1, "dev", "device files: disks, terminals (devices are files)", 4], [1, "etc", "**configuration files**", 2], [1, "home", "one directory per user: /home/alice"],
        [1, "root", "the superuser's home"], [1, "lib", "basic shared libraries (like DLLs)"], [1, "media", "removable devices found automatically (USB, CD)", 5],
        [1, "mnt", "temporary mount point you use yourself", 5], [1, "opt", "extra software you install (empty by default)"], [1, "proc", "virtual: a map of system memory; live system info", 4],
        [1, "sys", "sysfs (Linux 2.6 kernel)"], [1, "run", "temporary runtime info, cleared at reboot"], [1, "srv", "data for services"],
        [1, "tmp", "temporary files"], [1, "usr", "user applications (like Program Files)"], [1, "var", "data that keeps growing: **logs**", 3]] }
    ],
    key: ["Everything is a file, including devices.", "/etc = settings, /var = logs, /dev = devices, /proc = live info."]
  },
  {
    id: "paths", ch: "oe3", title: "Paths and moving around",
    blocks: [
      { t: "tree", items: [[0, "/"], [1, "root", "~ for root", 2], [1, "var"], [2, "log", "you are here", 3], [1, "tmp"], [2, "d1", "a real directory", 1], [2, "link1 -> d1", "a soft link to d1", 4]] },
      { t: "compare", cols: ["You type (in /var/log)", "You end up in", "Why"], rows: [
        ["`cd ..`", "/var", "`..` = parent"], ["`cd .`", "/var/log", "`.` = current"], ["`cd` or `cd ~`", "your home", "no argument = home"],
        ["`cd -`", "the previous directory", "toggles between two"], ["`cd /tmp`", "/tmp", "starts with / → **absolute**"], ["`cd ../../tmp`", "/tmp", "no leading / → **relative**"]] },
      { t: "code", term: true, lines: [["$ cd /tmp/link1"], ["$ pwd", "-L is the default"], ["/tmp/link1", "the path you followed (logical)", 3], ["$ pwd -P"], ["/tmp/d1", "the real place (physical)", 2]] }
    ],
    key: ["A path starting with / is absolute.", "`pwd -P` resolves links; `pwd -L` keeps them."]
  },
  {
    id: "file-ops", ch: "oe3", title: "Creating, copying, moving, deleting",
    blocks: [
      { t: "cards", cols: 3, items: [
        ["`mkdir -p a/b/c`", "Make parents too", "no error if they exist; plain `mkdir a/b` fails when a is missing", 1],
        ["`touch f`", "Empty file / new timestamp", "`-a` access time, `-m` modification time, `-t`/`-d` set a time", 1],
        ["`cp f1 f2 f3 dir/`", "Several sources", "the destination must be a directory", 2],
        ["`cp -r d1 d2`", "Copy a directory", "`-a` keeps attributes and links, `-p` keeps time and permissions", 2],
        ["`mv old new`", "Rename", "same parent directory = rename; `-b` backup, `-u` only if newer", 3],
        ["`rm -rf d1`", "Delete for good", "**no recycle bin**; `-r` recursive, `-i` ask, `-v` show", 6]] },
      { t: "code", term: true, lines: [["alias rm='rm -i'", "the shell adds -i, because rm doesn't ask by default", 7], ["$ rm -f file   →   rm -i -f file", "", 7], ["-f is on the right, so -f wins: deleted without asking", "", 2]] },
      { t: "tip", text: "For **rm** and **mv**: when both -i and -f are given, the **rightmost** one wins. For **cp**, -f does **not** mean \"force overwrite\": it removes a target that can't be opened and tries again." }
    ],
    key: ["`cp -s` makes a symbolic link instead of copying.", "Copy several files → the destination must be a directory."]
  },
  {
    id: "links", ch: "oe3", title: "Hard links vs soft links",
    blocks: [
      { t: "flow", label: "Soft (symbolic) link: `ln -s passwd s_link`", steps: [["s_link", "stores a **path**", 4], ["\"passwd\"", "a file name", 7], ["inode 8061", "", 1], ["data", "", 2]], arrows: ["points to", "", ""] },
      { t: "flow", label: "Hard link: `ln passwd h_link`", steps: [["h_link", "another name", 3], ["inode 8061", "same inode as passwd", 1], ["data", "", 2]] },
      { t: "flow", label: "After `rm passwd`: the soft link breaks, the hard link still works", steps: [["s_link", "", 4], ["\"passwd\"", "gone", 6], ["…", "", 7]], broken: 1 },
      { t: "compare", cols: ["", "Soft link", "Hard link"], rows: [
        ["Like", "a Windows shortcut", "a second name for the same file"], ["Survives deleting the source", "no", "yes"],
        ["Link to a directory", "yes", "no"], ["Across file systems", "yes", "no"], ["`ls -l` shows", "`l` type and `-> target`", "link count goes up: `2`"], ["Default for `ln`", "no (needs -s)", "yes"]] },
      { t: "code", term: true, lines: [["$ ls -l"], ["-rw-------. 2 root root 2546 h_link", "2 = two names share this inode", 3], ["lrwxrwxrwx. 1 root root    6 s_link -> passwd", "l = link, points at a name", 4], ["-rw-------. 2 root root 2546 passwd"]] }
    ],
    key: ["`ln` alone = hard link; `ln -s` = soft link.", "Soft link = path; hard link = same inode."]
  },
  {
    id: "viewers", ch: "oe3", title: "Looking inside files",
    blocks: [
      { t: "ranges", total: 20, rows: [["head", 1, 10, 1], ["head -n 3", 1, 3, 1], ["head -n -3", 1, 17, 1], ["tail", 11, 20, 3], ["tail -n 3", 18, 20, 3], ["tail -n +3", 3, 20, 3]],
        caption: "A 20-line file. `-n 3` = 3 lines; `head -n -3` = all but the last 3; `tail -n +3` = from line 3 on. `-c` counts bytes instead." },
      { t: "compare", cols: ["", "`cat`", "`more`", "`less`"], rows: [
        ["Shows", "the whole file at once", "page by page", "page by page"], ["Scroll back up", "—", "only `b` / Ctrl+B", "yes, freely"],
        ["Loads the whole file first", "yes", "yes", "no"], ["Search", "—", "`/pattern`", "`/` down, `?` up, `n` / `N` repeat"], ["Quit", "—", "`q`", "`q`"]] },
      { t: "cards", cols: 4, items: [["`cat -n`", "Number every line", "", 1], ["`cat -b`", "Number non-blank lines", "", 1], ["`cat -E`", "$ at each line end", "", 1], ["`cat -A`", "Show non-printing chars", "= -vET", 1],
        ["`cat -s`", "Squeeze blank lines", "", 1], ["`cat a b > c`", "Join files", "", 2], ["`tail -f`", "Follow a growing log", "", 3], ["`wc -l`", "Count lines", "", 7]] }
    ],
    key: ["head and tail show 10 lines by default.", "`tail -f` follows a log live."]
  },
  {
    id: "find-locate", ch: "oe3", title: "Finding files: find, locate, which",
    blocks: [
      { t: "split", cols: [
        { h: "`find`: walks the tree now", c: 1, blocks: [{ t: "p", text: "Slower, always current, many conditions." },
          { t: "code", lines: [["find /etc -name passwd", "by name"], ["find -user mysql", "by owner"], ["find -size 0", "by size"], ["find -perm 644", "by permission"], ["find /var/log -type f -mtime +7", "files changed **more than** 7 days ago"], ["find -empty -delete", "find and delete empty files"]] }] },
        { h: "`locate`: asks a database", c: 3, blocks: [{ t: "flow", steps: [["`updatedb`", "usually a scheduled task", 3], ["mlocate.db", "names + paths", 3], ["`locate name`", "fast", 3]] },
          { t: "p", text: "Fast, but **misses files made after the last updatedb**. No database? \"can not open mlocate.db\" → run `updatedb`." }] }] },
      { t: "cards", cols: 6, items: [["f", "regular file", "", 1], ["d", "directory", "", 2], ["l", "symbolic link", "", 4], ["b", "block device", "", 3], ["c", "character device", "", 3], ["p", "named pipe", "", 7]] },
      { t: "tip", text: "`which ls` looks only in the directories listed in **PATH** and prints where the command lives." }
    ],
    key: ["`-mtime +7` = older than 7 days; `-mtime -7` = within 7 days.", "locate is only as fresh as its last updatedb."]
  },
  {
    id: "tar-gzip", ch: "oe3", title: "Packing and compressing",
    blocks: [
      { t: "flow", steps: [["many files", "dir1/", 7], ["`tar -cf`", "pack into one file", 1], ["log.tar", "not compressed", 1], ["+ gzip (`-z`)", "compress", 2], ["log.tar.gz", "", 2]] },
      { t: "anatomy", parts: [["tar", "", 7], [" -c", "create", 1], ["z", "gzip", 2], ["v", "show progress", 7], ["f", "file name comes next", 3], [" logs.tar.gz", "archive", 3], [" dir1", "what to pack", 4]] },
      { t: "cards", cols: 4, items: [["-c", "create", "", 1], ["-x", "extract", "", 1], ["-t", "list contents", "", 1], ["-C dir", "extract into dir", "", 1],
        ["-z", "gzip → .tar.gz", "", 2], ["-j", "bzip2 → .tar.bz2", "", 2], ["-J", "xz → .tar.xz", "", 2], ["-v", "verbose", "", 7]] },
      { t: "code", term: true, lines: [["$ gzip test01.log", "replaces it with test01.log.gz", 2], ["$ gzip -l test01.log.gz", "list compression info"], ["$ gzip -d test01.log.gz", "decompress (back to test01.log)", 3]] }
    ],
    key: ["tar packs; -z/-j/-J add compression.", "`tar czf a.tar.gz d` = `tar cf - d | gzip > a.tar.gz`.", "gzip text compression ratio: 60–70%."]
  },
  {
    id: "vim-modes", ch: "oe3", title: "Vim modes", tricky: true,
    blocks: [
      { t: "hub", center: ["Normal mode", "where Vim **starts**", 1], spokes: [
        { to: ["Insert", "typing text", 2], go: "`i` `a`", back: "Esc" },
        { to: ["Command-line", "`:w` `:q` `/word`", 3], go: "`:` `/` `?`", back: "Enter (runs) / Esc" },
        { to: ["Visual", "highlight text", 4], go: "`v`", back: "Esc" },
        { to: ["Replace", "type over text", 6], go: "`R`", back: "Esc" }] },
      { t: "compare", cols: ["Basic modes", "Derivative modes", "Others"], rows: [["Normal, Insert, Visual, Select, Command-line, Ex", "Operator-pending, Insert Normal, Insert Visual, Insert Select, Replace", "eVim (`evim` or `vim -y`): always in Insert"]] },
      { t: "compare", cols: ["Open with", "Effect"], rows: [["`vim file`", "opens it; a missing file shows **[New File]** and is created on first save"], ["`vim -R file`", "read-only, but `:w!` can still force a save"], ["`vim -M file`", "read-only, **no** forced save"], ["`vim -r file`", "recover a crashed session"], ["`vim +5 file`", "start at line 5"]] },
      { t: "tip", text: "Classic Vi has three modes: Command, Insert and Visual. Vim (\"Vi IMproved\", Bram Moolenaar, 1991) adds more. openEuler 20.03 LTS needs Vim installed by hand." }
    ],
    key: ["Vim opens in **Normal** mode, not Insert.", "Esc always takes you back to Normal."]
  },
  {
    id: "vim-keys", ch: "oe3", title: "Vim keys you need",
    blocks: [
      { t: "anatomy", parts: [["h", "←", 1], ["j", "↓", 1], ["k", "↑", 1], ["l", "→", 1], [" ", "", 7], ["0", "line start", 2], ["gg", "first line", 3], ["G", "last line", 3], ["5G", "line 5", 3]] },
      { t: "cards", cols: 3, items: [
        ["`yy` / `Y`", "Copy a line", "`yw` copy a word", 1], ["`p` / `P`", "Paste", "p = below / after cursor; P = above / before", 1], ["`dd` · `2dd`", "Cut 1 · 2 lines", "`2dd` = `dj`; `dw` cuts a word", 6],
        ["`u`", "Undo", "`U` undoes the whole line", 4], ["Ctrl+R", "Redo", "", 4], ["`/word` · `?word`", "Search down · up", "`n` next, `N` previous", 5],
        ["`:1,5s/a/b/g`", "Replace in lines 1–5", "without g: first match per line only", 3], ["`:%s/a/b/gi`", "Replace everywhere", "i = ignore case", 3], ["`:set nu`", "Line numbers", "`:set nonu` hides; `:set hlsearch` highlights", 2]] },
      { t: "compare", cols: ["Command", "Saves", "Quits", "Forces"], rows: [["`:w`", "yes", "no", "no"], ["`:q`", "no", "yes", "no"], ["`:wq`", "yes", "yes", "no"], ["`:q!`", "no (discards)", "yes", "yes"], ["`:wq!`", "yes", "yes", "yes"]] }
    ],
    key: ["Number before a command repeats it: `3dd`.", "Don't save with `:wq` if you didn't mean to change a file."]
  },
  {
    id: "text-tools", ch: "oe3", title: "Text tools: which slice of the text each one handles",
    blocks: [
      { t: "anatomy", parts: [["root", "field 1", 1], [":", "", 7], ["x", "field 2", 2], [":", "", 7], ["0", "field 3", 3], [":", "", 7], ["0", "4", 4], [":", "", 7], ["root", "5", 5], [":", "", 7], ["/root", "6", 6], [":", "", 7], ["/bin/bash", "7", 7]],
        caption: "`cut -d: -f1 /etc/passwd` → `root`. -d sets the separator (default TAB), -f picks fields, -c characters, -b bytes." },
      { t: "compare", cols: ["Tool", "Works on", "Example"], rows: [
        ["`cut`", "columns / fields by a separator", "`cut -d: -f1 /etc/passwd`"], ["`awk`", "fields split by spaces", "`last -n 5 | awk '{print $1}'`"],
        ["`grep`", "whole lines that match", "`-c` count, `-i` ignore case, `-w` whole word, `-x` whole line"], ["`sort`", "orders lines", "`-n` numbers, `-r` reverse, `-u` unique, `-o file`"],
        ["`wc`", "counts", "`-l` lines, `-w` words, `-c` bytes"], ["`diff`", "two files, line by line", "`-i` case, `-w` spaces, `-B` blank lines, `-r` subdirs"],
        ["`tr`", "single **characters**", "`tr a-z A-Z`, `-d` delete, `-s` squeeze"], ["`sed`", "**strings**, a stream editor", "prints the result; `-i` edits the file itself"]] }
    ],
    key: ["tr = characters, sed = strings.", "sed leaves the file alone unless you add -i."]
  },
  {
    id: "power", ch: "oe3", title: "Shutting down and restarting",
    blocks: [
      { t: "compare", cols: ["Command", "Who", "What it does"], rows: [
        ["`shutdown -h`", "superuser", "shut down and power off"], ["`shutdown -r`", "superuser", "shut down and restart"], ["`shutdown -k`", "superuser", "**only warns** users; doesn't shut down"],
        ["`halt`", "superuser", "stop the system (`-f` without calling shutdown, `-w` only write wtmp)"], ["`reboot`", "administrator", "restart (`-w` only write wtmp)"],
        ["`sync`", "any", "write buffered data to disk now"], ["`exit`", "all users", "log out"]] },
      { t: "tip", text: "Why not just pull the plug? Linux runs many processes in the background, so a forced power-off can lose data or damage the system. `shutdown` warns logged-in users and blocks new logins." }
    ],
    key: ["shutdown, halt: superuser only.", "`-k` = warning only."]
  },

  // ================================================================ 4 · System configuration
  {
    id: "users", ch: "oe4", title: "Users: files, UIDs and commands",
    blocks: [
      { t: "anatomy", parts: [["alice", "1 user name", 1], [":", "", 7], ["x", "2 password placeholder (real hash in /etc/shadow)", 6], [":", "", 7], ["1001", "3 UID", 2], [":", "", 7], ["1001", "4 GID", 2], [":", "", 7], ["", "5 description", 7], [":", "", 7], ["/home/alice", "6 home directory", 3], [":", "", 7], ["/bin/bash", "7 login shell", 4]],
        caption: "One line of /etc/passwd. A login shell of `/sbin/nologin` means the user can't log in to a shell." },
      { t: "bar", segs: [{ x: "0", l: "root (superuser)", w: 1, c: 6 }, { x: "1 – 999", l: "system (virtual) users", w: 2, c: 7 }, { x: "1000 – 60000", l: "common users", w: 4, c: 1 }], caption: "The system identifies users by **UID**, not by name." },
      { t: "cards", cols: 4, items: [["/etc/passwd", "Accounts", "7 fields", 1], ["/etc/shadow", "Password hashes", "", 6], ["/etc/group", "Groups", "name:x:GID:members", 2], ["/etc/gshadow", "Group passwords", "", 6]] },
      { t: "compare", cols: ["Command", "Key options"], rows: [
        ["`useradd`", "`-u` UID, `-g` primary group, `-d` home, `-s` shell, `-D` defaults"], ["`usermod`", "`-u`, `-g`, `-l` new name, `-d`, `-s`, `-G` groups (replaces!)"],
        ["`userdel`", "`-r` also delete home and files, `-f` even if logged in. No option: files stay."],
        ["`passwd`", "`-l` lock, `-u` unlock, `-d` delete password, `-S` status, `-n/-x/-w/-i` ages. Root: anyone; users: only themselves."],
        ["`chage`", "`-l` list expiry info, `-M` max days, `-m` min days, `-W` warn, `-I` inactive, `-d` last change"]] }
    ],
    key: ["Root UID 0; system users 1–999; common users 1000–60000.", "Field 2 of /etc/passwd is just `x`."]
  },
  {
    id: "groups", ch: "oe4", title: "Groups, and adding a user to one", tricky: true,
    blocks: [
      { t: "split", cols: [
        { h: "Private (primary) group", c: 1, blocks: [{ t: "p", text: "**Exactly one** per user, created with the same name when the user is added. New files belong to it." }] },
        { h: "Supplementary (additional) groups", c: 2, blocks: [{ t: "p", text: "A user can be in **many**. Listed in field 4 of /etc/group." }] }] },
      { t: "anatomy", parts: [["dev", "group name", 1], [":", "", 7], ["x", "password placeholder", 7], [":", "", 7], ["1005", "GID", 2], [":", "", 7], ["alice,bob", "supplementary members", 3]] },
      { t: "split", cols: [
        { h: "`usermod -G dev bob`", c: 6, blocks: [{ t: "flow", steps: [["bob in: wheel, docker", "", 7], ["bob in: **dev** only", "old groups removed", 6]] }] },
        { h: "`gpasswd -a bob dev`", c: 2, blocks: [{ t: "flow", steps: [["bob in: wheel, docker", "", 7], ["bob in: wheel, docker, **dev**", "kept + added", 2]] }] }] },
      { t: "cards", cols: 4, items: [["`gpasswd -a`", "add user", "", 2], ["`gpasswd -d`", "remove user", "", 6], ["`gpasswd -M`", "set member list", "", 1], ["`gpasswd -A`", "set group admins", "", 1]] },
      { t: "tip", text: "Delete a group that still has users? Remove the users first. `groupadd -g` sets a GID, `groupmod -n` renames, `groupdel` deletes." }
    ],
    key: ["`usermod -G` replaces the supplementary groups.", "To add and keep the old groups: `gpasswd -a user group`."]
  },
  {
    id: "perm-bits", ch: "oe4", title: "Reading and setting permissions",
    blocks: [
      { t: "anatomy", parts: [["d", "type", 7, "d dir, - file, l link"], ["rwx", "owner (u)", 1, "4+2+1 = 7"], ["r-x", "group (g)", 2, "4+0+1 = 5"], ["r--", "others (o)", 3, "4+0+0 = 4"], [".", "", 7], [" 2", "links", 7], [" alice", "owner", 1], [" dev", "group", 2], [" 4096", "size", 7], [" Jun 1 14:00", "modified", 7], [" shili", "name", 7]],
        caption: "`ls -l` output: this one is **754**." },
      { t: "cards", cols: 3, items: [["r = 4", "read", "", 1], ["w = 2", "write", "", 3], ["x = 1", "execute", "", 2]] },
      { t: "cards", cols: 7, items: [["-", "file", "", 7], ["d", "directory", "", 1], ["l", "symbolic link", "", 4], ["b", "block device", "random access", 3], ["c", "character device", "keyboard, mouse", 3], ["p", "named pipe", "", 5], ["s", "socket", "", 5]] },
      { t: "compare", cols: ["Command", "Example", "Who may run it"], rows: [
        ["`chmod`", "`chmod 644 f` · `chmod u+x f` · `chmod g-w f` · `chmod a=r f`", "the file's owner (and root)"],
        ["`chown`", "`chown user:group f` · `chown -R user dir`", "root"], ["`chgrp`", "`chgrp group f`", "root"], ["`umask`", "`umask 022`", "everyone"]] },
      { t: "tip", text: "chmod letters: **u** owner, **g** group, **o** others, **a** all; **+** add, **-** remove, **=** set exactly." }
    ],
    key: ["rwxr-x--- = 750; rw-r--r-- = 644; rwxr-xr-x = 755.", "`chown user:group file` changes both at once."]
  },
  {
    id: "perm-dir", ch: "oe4", title: "Permissions on a file vs a directory", tricky: true,
    blocks: [
      { t: "compare", cols: ["", "On a file", "On a directory"], rows: [
        ["r (4)", "read its content", "**list** the names inside (`ls`)"], ["w (2)", "change its content", "**create, delete, rename** files inside"], ["x (1)", "run it as a program", "**enter** it (`cd`) and reach files inside"]] },
      { t: "code", lines: [["drwxr-x---. 2 alice dev 4096 project"], ["owner alice: rwx", "list, enter, create and delete", 1], ["group dev:   r-x", "list and enter, but **not** create or delete", 2], ["others:      ---", "nothing, not even cd", 3]] }
    ],
    key: ["Deleting a file needs w on its **directory**.", "cd needs x on the directory."]
  },
  {
    id: "umask", ch: "oe4", title: "umask: the permissions new files don't get", tricky: true,
    blocks: [
      { t: "split", cols: [
        { h: "New file", c: 1, blocks: [{ t: "code", lines: [["starts at   666   rw-rw-rw-", "files never start with x"], ["umask       022   ----w--w-", "bits to take away", 6], ["result      644   rw-r--r--", "", 2]] }] },
        { h: "New directory", c: 2, blocks: [{ t: "code", lines: [["starts at   777   rwxrwxrwx"], ["umask       022   ----w--w-", "", 6], ["result      755   rwxr-xr-x", "", 2]] }] }] },
      { t: "compare", cols: ["umask", "New file", "New directory"], rows: [["022", "644", "755"], ["027", "640", "750"], ["002", "664", "775"], ["006", "660", "771"], ["007", "660", "770"]] },
      { t: "tip", text: "Think **remove bits**, not subtract: umask 007 on a file: 666 → 660 (there was no x to remove). Check with `umask`; set with `umask 022`; `umask -S` shows letters." }
    ],
    key: ["umask 022 → files 644, directories 755.", "umask 027 → files 640, directories 750."]
  },
  {
    id: "sticky-acl", ch: "oe4", title: "Sticky bit and ACLs",
    blocks: [
      { t: "anatomy", parts: [["d", "", 7], ["rwx", "", 1], ["rwx", "", 2], ["rwt", "t = sticky bit", 6]],
        caption: "On a shared directory (like /tmp): everyone can write, but only the **file's owner, the directory's owner or root** can delete or rename a file. user1 can't `rm` user2's file." },
      { t: "anatomy", parts: [["-", "", 7], ["rw-", "", 1], ["rw-", "", 2], ["r--", "", 3], ["+", "+ = this file has an ACL", 4]] },
      { t: "p", text: "rwx only knows owner, group and others. An **ACL** adds rights for extra named users and groups." },
      { t: "cards", items: [["`setfacl -m u:tom:rw f`", "Set", "`-m` modify, `-x` remove an entry, `-b` remove all, `-R` recursive, `-d` default", 4], ["`getfacl f`", "Show", "", 4], ["`chacl`", "Change", "like chmod, but per user", 4]] }
    ],
    key: ["t in the others' x spot = sticky bit.", "+ after the permissions = ACL."]
  },
  {
    id: "su-sudo", ch: "oe4", title: "su vs sudo",
    blocks: [
      { t: "compare", cols: ["", "`su` (substitute user)", "`sudo` (superuser do)"], hi: 2, rows: [
        ["Does", "switches to another user", "runs **one command** as another user (usually root)"], ["Password asked", "the **target** user's (root's)", "**your own**"],
        ["Control", "anyone who knows root's password", "only what /etc/sudoers allows"], ["Logs each command", "no", "yes"], ["Security", "low", "higher"], ["New shell", "yes", "no: ends after the command"]] },
      { t: "anatomy", parts: [["test", "who (%name = a group)", 1], [" openeuler.com", "on which host", 2], ["=(root)", "as which user", 3], [" NOPASSWD:", "no password", 6], ["/usr/bin/touch", "which commands (comma-separated)", 4]],
        caption: "A line in /etc/sudoers. `%wheel ALL=(ALL) ALL` lets the wheel **group** run anything." },
      { t: "tip", text: "Best practice: add a file **/etc/sudoers.d/username** (e.g. `test ALL=(ALL) NOPASSWD:ALL`) instead of editing /etc/sudoers; delete the file to undo. `visudo` checks the syntax. `sudo -l` lists your rights; `sudo -k` asks for the password next time." }
    ],
    key: ["su: target's password. sudo: your password.", "`su` keeps the environment; `su -` starts a login shell."]
  },
  {
    id: "rpm-dnf", ch: "oe4", title: "Software: RPM and DNF",
    blocks: [
      { t: "anatomy", parts: [["httpd", "name", 1], ["-", "", 7], ["2.4.58", "version", 2], ["-", "", 7], ["9.oe2403sp1", "release", 3], [".", "", 7], ["x86_64", "architecture", 4], [".rpm", "", 7]] },
      { t: "compare", cols: ["", "`rpm`", "`dnf` (next-generation YUM)"], hi: 2, rows: [
        ["Resolves dependencies", "no", "yes, automatically (libsolv)"], ["Gets packages from", "a file you give it", "repositories"], ["Install", "`rpm -ivh pkg.rpm`", "`dnf install pkg`"], ["Remove", "`rpm -e pkg`", "`dnf remove pkg`"]] },
      { t: "cards", cols: 4, items: [["-qa", "all installed", "", 1], ["-qf file", "which package owns a file", "", 1], ["-ql", "files in a package", "", 1], ["-qi", "package details", "", 1],
        ["-qc / -qd", "config / doc files", "", 1], ["-qp", "a package file not installed", "", 1], ["-Uvh", "upgrade **or install**", "", 2], ["-Fvh", "upgrade **only if installed**", "", 2]] },
      { t: "code", title: "/etc/yum.repos.d/openEuler.repo", lines: [["[OS]", "repository ID", 1], ["name=OS", "description"], ["baseurl=https://repo.openeuler.org/…/OS/$basearch/", "http://, ftp:// or file:///", 2], ["metadata_expire=1h"], ["enabled=1", "1 on, 0 off", 3], ["gpgcheck=1", "verify signatures", 6], ["gpgkey=http://repo.openeuler.org/…/RPM-GPG-KEY-openEuler"]] },
      { t: "compare", cols: ["Task", "Command"], rows: [["Search", "`dnf search term`"], ["Details", "`dnf info pkg`"], ["Download only", "`dnf download pkg` (`--resolve` with dependencies)"], ["Add a repo", "`dnf config-manager --add-repo URL` (root)"], ["Enable / disable", "`dnf config-manager --set-enable` / `--set-disable ID`"], ["Local repo", "`createrepo --database /mnt/local_repo`"], ["Package groups", "`dnf group list` · `dnf group install \"Development Tools\"`"]] },
      { t: "tip", text: "Main settings: **/etc/dnf/dnf.conf** (cachedir; best=True; installonly_limit=3; clean_requirements_on_remove=True). Repo files: **/etc/yum.repos.d/**." }
    ],
    key: ["rpm doesn't resolve dependencies; DNF does.", "`--nodeps` forces past dependencies: not advised."]
  },
  {
    id: "systemd", ch: "oe4", title: "systemd and services", tricky: true,
    blocks: [
      { t: "stack", layers: [["systemd (PID 1)", "the first program the kernel starts; parent of everything", 1], ["Units", "service · target · socket · mount · automount · timer · device · path · scope · slice · swap · snapshot", 2], ["Kernel features it uses", "cgroups (resources) · autofs (automount) · kdbus (messages)", 7]] },
      { t: "compare", cols: ["Command", "Now", "At next boot"], rows: [["`systemctl start x.service`", "yes: starts it", "—"], ["`systemctl stop x.service`", "yes: stops it", "—"], ["`systemctl enable x.service`", "no", "yes: starts at boot"], ["`systemctl disable x.service`", "no", "yes: won't start at boot"], ["`systemctl restart x.service`", "yes: stop + start", "—"]] },
      { t: "code", title: "/usr/lib/systemd/system/demo.service", lines: [
        ["[Unit]", "metadata and ordering", 1], ["Description=Demo service", "shown by systemctl status"], ["After=network.target", "start after this"], ["Requires=x.service", "hard dependency: fails without it"], ["Wants=y.service", "soft dependency: starts anyway"],
        ["[Service]", "only service units have this", 2], ["ExecStart=/usr/bin/demo", "mandatory"], ["ExecStop=…  Restart=on-failure  User=root"],
        ["[Install]", "used by systemctl enable", 3], ["WantedBy=multi-user.target", "which target pulls it in"]] },
      { t: "cards", items: [["`systemctl status x`", "Status", "Loaded, Active, Main PID, CGroup + a few log lines", 1], ["`journalctl -u x`", "Full log", "journald records every service's logs", 2], ["`systemctl list-units --type service`", "Running services", "add `--all` for all", 1]] },
      { t: "tip", text: "Advantages over SysVinit: fast and on-demand activation, process tracking with cgroups, mount and automount management, transactional dependencies, SysVinit script compatibility, snapshots." }
    ],
    key: ["enable = at boot; start = now.", "A **target** unit groups other units, e.g. multi-user.target."]
  },
  {
    id: "processes", ch: "oe4", title: "Processes: life cycle and states", tricky: true,
    blocks: [
      { t: "flow", steps: [["Parent", "has a PID", 1], ["Child", "copy made by `fork()`; records the PPID", 2], ["New program", "`exec()` loads it", 2], ["Zombie", "`exit()`: finished, but its PCB is still there", 6], ["Gone", "parent's `wait()` collects it", 7]], arrows: ["fork()", "exec()", "exit()", "wait()"] },
      { t: "hub", center: ["Running / Ready (R)", "TASK_RUNNING: running or ready to run", 2], spokes: [
        { to: ["Interruptible sleep (S)", "waiting; a signal can wake it", 1], go: "sleep", back: "resource ready **or signal**" },
        { to: ["Stopped (T)", "e.g. being debugged", 3], go: "stop", back: "continue" },
        { to: ["Uninterruptible sleep (D)", "only the resource can wake it", 4], go: "sleep", back: "resource ready only" },
        { to: ["Zombie (Z)", "ended, PCB not yet freed", 6], go: "exit()", back: "" }] },
      { t: "compare", cols: ["", "`ps` (`ps aux`, `ps -ef`)", "`top`"], rows: [["Shows", "a snapshot at one moment", "live, keeps refreshing"], ["Use it to", "list processes and their details", "watch resource use; press `r` to renice"]] },
      { t: "code", term: true, lines: [["$ ps -l"], ["F S UID    PID   PPID C PRI NI … CMD"], ["0 S   0 686217 686110 0  80  0 … bash", "S = sleeping; parent is PID 686110", 3]] }
    ],
    key: ["The first process is systemd; all others descend from it.", "Copy-on-write: the child shares memory until it writes."]
  },
  {
    id: "priority", ch: "oe4", title: "Priority and nice values", tricky: true,
    blocks: [
      { t: "bar", segs: [{ x: "0 – 99", l: "real-time processes", w: 5, c: 6 }, { x: "100 – 139", l: "normal processes (nice −20 … 19)", w: 2, c: 1 }], ends: ["← smaller = higher priority", "lower priority →"], caption: "The kernel's internal priority scale, 0 to 139." },
      { t: "bar", segs: [{ x: "−20", l: "highest; root only", w: 2, c: 6 }, { x: "… −1", l: "root only", w: 2, c: 6 }, { x: "0", l: "default", w: 1, c: 2 }, { x: "1 … 19", l: "any user may set these", w: 4, c: 1 }], ends: ["more CPU time", "nicer to others (\"concession\")"], caption: "The nice value range." },
      { t: "code", lines: [["PRI(new) = PRI(old) + nice", "", 1], ["80 + 5  = 85", "lower priority", 3], ["80 + (−5) = 75", "higher priority, root only", 2]] },
      { t: "cards", items: [["`nice -n -18 vi &`", "Start with a nice value", "", 1], ["`renice -n 12 -p 9700`", "Change a running process", "also `-g` group, `-u` user", 1], ["`top` → `r`", "Renice from top", "", 1]] }
    ],
    key: ["Smaller PRI = higher priority.", "Only root can set a negative nice value."]
  },
  {
    id: "jobs-signals", ch: "oe4", title: "Foreground, background and signals",
    blocks: [
      { t: "flow", steps: [["Running in foreground", "you wait for it", 1], ["Stopped in background", "", 3], ["Running in background", "", 2], ["Running in foreground", "", 1]], arrows: ["Ctrl+Z", "`bg`", "`fg`"] },
      { t: "cards", cols: 4, items: [["`cmd &`", "Start in background", "", 2], ["Ctrl+C", "Interrupt (end) it", "", 6], ["`jobs`", "List background jobs", "", 7], ["daemon", "Background, no terminal", "e.g. crond, httpd", 4]] },
      { t: "cards", cols: 5, items: [["1 HUP", "Hangup", "", 7], ["2 INT", "Interrupt", "what Ctrl+C sends", 3], ["3 QUIT", "Quit", "", 7], ["9 KILL", "Kill now", "**can't be caught or ignored**", 6], ["15 TERM", "Terminate", "**default** of `kill`", 1]] },
      { t: "code", term: true, lines: [["# kill 3389", "sends TERM (15)", 1], ["# kill -s HUP 3389", "sends another signal", 7], ["# killall httpd", "by **name**; wildcards allowed", 4]] },
      { t: "tip", text: "To signal a process you must **own** it or be **root**." }
    ],
    key: ["Ctrl+Z suspends; bg resumes in background; fg brings it back.", "kill without options = TERM, not KILL."]
  },
  {
    id: "at-cron", ch: "oe4", title: "Scheduled tasks: at and cron", tricky: true,
    blocks: [
      { t: "compare", cols: ["", "`at`", "`cron`"], rows: [["Runs", "**once**", "**repeatedly**"], ["Daemon", "atd (jobs in /var/spool/at)", "crond (checks every minute)"], ["Add", "`at 16:30` then Ctrl+D · `at -f job.sh 15:00`", "`crontab -e`"], ["List / remove", "`atq` / `atrm ID`", "`crontab -l` / `crontab -r`"], ["Who may use it", "/etc/at.allow, /etc/at.deny", "each user has a crontab"]] },
      { t: "anatomy", parts: [["00", "minute 0–59", 1], [" 08", "hour 0–23", 2], [" *", "day of month 1–31", 3], [" *", "month 1–12", 4], [" 1", "day of week 0–6 (0 = Sunday)", 5], [" /usr/bin/backup.sh", "command (absolute path)", 7]],
        caption: "This line runs **every Monday at 08:00**. All five time fields must be filled." },
      { t: "cards", cols: 4, items: [["*", "every value", "", 1], ["*/5", "every 5 (step)", "", 2], ["1-5", "a range", "", 3], ["1,3,5", "a list", "", 4]] },
      { t: "compare", cols: ["Time format for at", "Means (now 12:30, 7 June)"], rows: [["`at 16:30` · `at 4:30pm` · `at 16:30 today`", "today 16:30"], ["`at now+4 hours` · `at now+240 minutes`", "today 16:30"], ["`at 4:30`", "**04:30 tomorrow** (4:30 am has passed)"], ["`at noon` · `at midnight` · `at teatime`", "12:00 · 00:00 · 16:00"]] },
      { t: "code", title: "Where cron looks", lines: [["/var/spool/cron/<user>", "each user's crontab (edit with crontab -e)", 1], ["/etc/crontab", "system-wide; has a user field", 2], ["02 4 * * * root run-parts /etc/cron.daily", "run every script in that directory daily", 2], ["MAILTO=root", "output is mailed here", 7]] },
      { t: "tip", text: "No restart needed after `crontab -e`: cron rereads crontabs every minute." }
    ],
    key: ["at = once, cron = repeating.", "Crontab fields: minute hour day month weekday."]
  },

  // ================================================================ 5 · Storage and network
  {
    id: "storage-layers", ch: "oe5", title: "Disk, partition, file system",
    blocks: [
      { t: "stack", layers: [["Files and directories", "what users and programs see", 2], ["File system", "how files are organized: ext4 (openEuler default), XFS, VFAT, NFS, ISO 9660", 1, "`lsblk -f` · `blkid` · `df -T`"], ["Partitions", "a disk cut into logical sections: /dev/sdb1", 3, "`fdisk -l`"], ["Physical disk", "HDD · SSD · NVMe", 7, "`df -h` for usage"]] },
      { t: "compare", cols: ["File system", "Remember it as"], rows: [["ext4", "made for Linux; the openEuler default"], ["XFS", "SGI, 1993 (IRIX); great with large files"], ["VFAT", "Linux's name for FAT16/FAT32"], ["NFS", "share files over the network"], ["ISO 9660", "optical discs and ISO images"]] },
      { t: "compare", cols: ["Interface", "Notes"], rows: [["IDE (PATA)", "oldest standard; parallel"], ["SATA", "serial ATA"], ["SCSI / SAS", "servers: fast, stable, **hot swap**; small, loud, expensive. SAS = serial SCSI"], ["FC", "Fibre Channel: disks over optical fibre"]] },
      { t: "cards", items: [["Limit", "Restrict space per app or user", "", 2], ["Multi-boot", "Several OSs on one disk", "", 2], ["Separate", "OS files apart from user files; a swap area", "", 2]] }
    ],
    key: ["Layers: disk → partition → file system → files.", "openEuler's default file system (per the course): ext4."]
  },
  {
    id: "disk-naming", ch: "oe5", title: "Reading a disk name", tricky: true,
    blocks: [
      { t: "anatomy", parts: [["/dev/", "device directory", 7], ["sd", "type: sd = SCSI/SATA/SAS/SSD · hd = IDE · vd = virtio · fd = floppy", 1], ["b", "2nd disk (a = 1st)", 2], ["6", "partition 6", 3]] },
      { t: "bar", segs: [{ x: "sdb1", l: "primary", w: 2, c: 1 }, { x: "sdb2", l: "primary", w: 2, c: 1 }, { x: "sdb3", l: "primary", w: 2, c: 1 },
        { x: "sdb4 · extended", w: 6, c: 3, kids: [{ x: "sdb5", l: "logical #1", c: 4 }, { x: "sdb6", l: "logical #2", c: 4 }, { x: "sdb7", l: "logical #3", c: 4 }] }], caption: "Numbers 1–4 are for primary or extended partitions. Logical partitions **start at 5**." },
      { t: "tip", text: "So **/dev/sdb6** = the **second logical** partition on the **second** SCSI-type disk. /dev/hda3 = the third primary or extended partition on the first IDE disk. There are no drive letters like C: in Linux." }
    ],
    key: ["Logical partitions start at number 5.", "SAS, SATA and SSD disks are all sd."]
  },
  {
    id: "partitions", ch: "oe5", title: "MBR vs GPT, fdisk vs parted", tricky: true,
    blocks: [
      { t: "compare", cols: ["", "MBR", "GPT"], rows: [["Firmware", "BIOS", "UEFI"], ["Size values", "32-bit", "64-bit"], ["Biggest disk or partition", "**2 TB**", "**18 EB**"],
        ["Partitions", "4 primary, or 3 primary + 1 extended (holding logical ones). SCSI disk: 15 max", "up to **128**; no primary or logical"], ["Tool", "`fdisk` (not > 2 TB)", "`parted` (> 2 TB, can resize)"]] },
      { t: "split", cols: [
        { h: "Primary", c: 1, blocks: [{ t: "p", text: "Can't be split further; each acts like a logical disk." }] },
        { h: "Extended", c: 3, blocks: [{ t: "p", text: "**Only one** per disk. **Can't be used directly**: create logical partitions in it. Put it in the last cylinders." }] },
        { h: "Logical", c: 4, blocks: [{ t: "p", text: "Live inside the extended partition. Extended size = sum of logical ones." }] }] },
      { t: "flow", label: "fdisk /dev/sdb, new primary partition", steps: [["`n`", "new"], ["`p`", "primary"], ["`1`", "number 1–4"], ["Enter", "start: default"], ["`+5G`", "end or size"], ["`p`", "print, check"], ["`w`", "**write** and exit", 2]] },
      { t: "cards", cols: 4, items: [["`d`", "delete", "", 6], ["`t`", "change type ID", "83 Linux · 82 swap · 8e LVM", 3], ["`l`", "list type IDs", "", 7], ["`q`", "quit **without** saving", "", 7]] },
      { t: "code", term: true, lines: [["# parted /dev/sdb mklabel gpt", "make it GPT", 1], ["# parted /dev/sdb mkpart primary 0 1000", "make a partition", 1], ["# mkfs -t ext4 /dev/sdb1", "format it", 2]] }
    ],
    key: ["> 2 TB → GPT + parted.", "fdisk: nothing is written until `w`."]
  },
  {
    id: "format-mount", ch: "oe5", title: "Format, mount, and mount at every boot", tricky: true,
    blocks: [
      { t: "flow", steps: [["Partition", "fdisk / parted", 7], ["Format", "`mkfs -t ext4 /dev/sdb1` or `mkfs.ext4` (erases data)", 1], ["Mount now", "`mount /dev/sdb1 /data` (**lost at reboot**)", 3], ["Mount at boot", "a line in **/etc/fstab**", 2]] },
      { t: "anatomy", parts: [["/dev/sdb1", "file system (device)", 1], [" /data", "mount point (dir)", 2], [" ext4", "type", 3], [" defaults", "options", 4], [" 0", "dump: back up? 0 = no", 7], [" 2", "pass: fsck order", 6]],
        caption: "pass: **1** for the root file system, **2** for others to check, **0** = never check." },
      { t: "compare", cols: ["Option", "Meaning"], rows: [["defaults", "the file system's default options"], ["auto", "mount at boot or with `mount -a`"], ["ro / rw", "read-only / read-write"], ["user / nouser", "any user / only root may mount"], ["noatime", "don't record access times: faster"], ["nosuid", "ignore SUID/SGID bits"], ["nodev", "don't treat device files as devices"]] },
      { t: "tip", text: "Why mount? Everything is a file: a disk becomes usable only when linked to a directory (the mount point). /media and /mnt are ready-made mount points. `mkfs -t` defaults to ext2 if you leave out the type." }
    ],
    key: ["mount = temporary; /etc/fstab = permanent.", "fstab pass: 1 root, 2 others, 0 skip."]
  },
  {
    id: "lvm", ch: "oe5", title: "LVM: building logical volumes", tricky: true,
    blocks: [
      { t: "stack", layers: [
        ["Logical volume (LV)", "what you format and mount: /dev/vg1000/lv01", 2, "`lvcreate -L 200M -n lv01 vg1000`"],
        ["Volume group (VG)", "a pool made of one or more PVs, cut into PEs", 1, "`vgcreate vg1000 /dev/sdb1 /dev/sdb2`"],
        ["Physical volume (PV)", "a whole disk or a partition (type **8e**)", 3, "`pvcreate /dev/sdb1`"],
        ["Partitions / disks", "made with fdisk", 7, "`fdisk` → type 8e"]], caption: "Build it **bottom-up**: PV → VG → LV, then mkfs and mount." },
      { t: "bar", segs: [{ x: "PE", l: "lv01", c: 2 }, { x: "PE", l: "lv01", c: 2 }, { x: "PE", l: "lv01", c: 2 }, { x: "PE", l: "lv02", c: 4 }, { x: "PE", l: "lv02", c: 4 }, { x: "PE", l: "free", c: 7 }, { x: "PE", l: "free", c: 7 }],
        caption: "A VG is a row of **physical extents** (PE, 4 MB by default; fixed once set; same size for every PV in the VG). Each LE of an LV maps to one PE." },
      { t: "compare", cols: ["Layer", "Show", "Other commands"], rows: [["PV", "`pvs` `pvdisplay` `pvscan`", "`pvremove` `pvmove` `pvresize` `pvck`"], ["VG", "`vgs` `vgdisplay` `vgscan`", "`vgextend` add a PV · `vgreduce` remove a PV · `vgremove` `vgrename`"], ["LV", "`lvs` `lvdisplay` `lvscan`", "`lvextend` `lvreduce` `lvresize` `lvremove` · `lvcreate -s` snapshot"]] },
      { t: "cards", cols: 3, items: [["Flexible", "Resize capacity", "", 2], ["Pool", "Add disks to grow", "", 2], ["Snapshots", "Plus mirroring, striping, online data moves", "", 2]] }
    ],
    key: ["`lvcreate -L` = size (K/M/G/T); `-l` = number of LEs.", "New partition type for LVM: 8e (default is 83)."]
  },
  {
    id: "lvm-resize", ch: "oe5", title: "Growing and shrinking an LV", tricky: true,
    blocks: [
      { t: "flow", label: "Grow: online, no unmount", steps: [["`vgs`", "enough free space?", 7], ["`lvextend -L +5G /dev/vg1000/lv01`", "LV gets bigger", 2], ["`resize2fs /dev/vg1000/lv01`", "file system fills it", 2]] },
      { t: "flow", label: "Shrink: risky, offline", steps: [["Check", "target size holds all data", 7], ["`umount`", "", 6], ["`e2fsck -f`", "forced check", 6], ["`resize2fs`", "shrink the **file system first**", 6], ["`lvreduce`", "then the LV", 6], ["`mount`", "", 2]] },
      { t: "tip", text: "Order matters: when **growing**, the LV grows first, then the file system. When **shrinking**, the file system shrinks first, then the LV. Otherwise data is cut off. `lvresize` can do either direction; `lvextend --resizefs` grows both in one go." }
    ],
    key: ["Growing an LV: online.", "Shrinking: umount → e2fsck -f → resize2fs → lvreduce → mount."]
  },
  {
    id: "net-basics", ch: "oe5", title: "Network basics and where to see them",
    blocks: [
      { t: "flow", steps: [["Your host", "IP 10.0.2.15 · mask /24 = 255.255.255.0", 1], ["Gateway", "10.0.2.2: default route out", 3], ["Internet", "", 7]] },
      { t: "flow", steps: [["www.openeuler.org ?", "", 7], ["DNS server", "10.0.2.3 in /etc/resolv.conf", 2], ["119.13.92.81", "", 1]], arrows: ["ask", "answer"] },
      { t: "compare", cols: ["To see", "Command or file"], rows: [["IP addresses and masks", "`ip addr` · `ifconfig`"], ["Gateway (routes)", "`ip route show` · `route -n`"], ["DNS servers", "`cat /etc/resolv.conf`"], ["Hostname", "`hostname`"]] },
      { t: "code", title: "/etc/sysconfig/network-scripts/ifcfg-enp0s3", lines: [["TYPE=Ethernet", "interface type"], ["BOOTPROTO=static", "boot-time protocol: static or dhcp", 1], ["ONBOOT=yes", "**activate at boot**", 2], ["IPADDR=192.168.1.100"], ["NETMASK=255.255.255.0"], ["GATEWAY=192.168.1.1"], ["DNS1=114.114.114.114"]] },
      { t: "tip", text: "Editing ifcfg files is **not recommended** on kernel 3.x and later: use **nmcli** or **nmtui**. A MAC address is the NIC's physical address." }
    ],
    key: ["Gateway = where packets leave the host by default.", "DNS turns names into IP addresses."]
  },
  {
    id: "nic-names", ch: "oe5", title: "Network interface names",
    blocks: [
      { t: "anatomy", parts: [["en", "Ethernet", 1], ["p0", "PCI bus 0", 2], ["s3", "slot 3", 3]], caption: "**enp0s3**: an Ethernet card in PCI bus 0, slot 3." },
      { t: "cards", cols: 3, items: [["en", "Ethernet", "enp0s3", 1], ["wl", "Wireless LAN", "wlp3s0", 2], ["ww", "WWAN (mobile broadband)", "wwp0s20u4", 3]] },
      { t: "cards", cols: 4, items: [["o", "onboard", "eno1", 4], ["s", "PCIe slot", "ens33", 4], ["x", "from the MAC address", "enx78e7d1…", 4], ["u", "USB port", "…u2", 4]] },
      { t: "tip", text: "Predictable names (systemd/udev) stay the same whatever order the NICs start in, unlike eth0/eth1. If no rule applies, the old **eth0** is used." }
    ],
    key: ["Prefix: en Ethernet, wl wireless, ww WWAN."]
  },
  {
    id: "nmcli", ch: "oe5", title: "NetworkManager: nmcli and nmtui", tricky: true,
    blocks: [
      { t: "split", cols: [
        { h: "Device", c: 1, blocks: [{ t: "p", text: "A network interface: **enp4s0**." }] },
        { h: "Connections", c: 2, blocks: [{ t: "p", text: "Saved configurations for a device: **Demo**, **office**, **home**. A device can have many, but **only one is active** at a time." }] }] },
      { t: "flow", steps: [["`nmcli con add`", "con-name Demo type ethernet ifname enp4s0", 1], ["`nmcli con mod`", "Demo ipv4.dns 192.168.100.250", 3], ["`nmcli con up`", "Demo: **apply it**", 2]] },
      { t: "compare", cols: ["Modify", "Effect"], rows: [["`ipv4.dns 1.1.1.1`", "**replaces** the DNS list"], ["`+ipv4.dns 114.114.114.114`", "**adds** a DNS server"], ["`-ipv4.dns 114.114.114.114`", "removes one"], ["`ipv4.method manual`", "static (auto = DHCP)"], ["`+ipv4.routes \"192.168.122.0/24 10.10.10.1\"`", "adds a static route"]] },
      { t: "compare", cols: ["Set the hostname", "Survives reboot"], rows: [["`hostname new`", "no"], ["`hostnamectl set-hostname new`", "yes"], ["write new into /etc/hostname", "yes"], ["nmtui → Set system hostname", "yes"]] },
      { t: "tip", text: "**nmtui** = text menus (Edit a connection · Activate a connection · Set system hostname) for people who don't want to memorize nmcli." }
    ],
    key: ["After `nmcli con mod`, run `nmcli con up` to apply.", "`hostname x` is temporary."]
  },
  {
    id: "net-diag", ch: "oe5", title: "Network troubleshooting commands",
    blocks: [
      { t: "cards", cols: 4, items: [
        ["`ping`", "Can I reach it?", "ICMP echo request → reply", 1], ["`tracepath`", "Which way does it go?", "each hop, round-trip time, path MTU", 2],
        ["`ss -tlnp`", "What is listening?", "sockets; faster than netstat (reads the kernel directly)", 3], ["`ip route` / `route -n`", "Where do packets go?", "routes added with `route` are **not permanent**", 4]] },
      { t: "code", term: true, lines: [["$ ping www.openeuler.org", ""], ["64 bytes from 119.13.92.81: icmp_seq=1 ttl=42 time=42.3 ms", "replies = reachable", 2], ["$ tracepath www.openeuler.org"], [" 1?: [LOCALHOST]  pmtu 1432", "path MTU", 3], [" 1:  vbox.mshome.net  0.296ms", "hop 1 and its time", 3]] }
    ],
    key: ["Permanent routes: set them with nmcli, not route."]
  }
].forEach(function (l) { window.LESSONS[l.id] = l; });
