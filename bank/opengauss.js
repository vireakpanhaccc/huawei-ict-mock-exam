// openGauss questions (30% of the exam). Format: see the top of bank/openeuler.js.
//
// Scope: Preliminary Stage = the openGauss items marked HCIA in the 2026-2027 outline
// (overview and architecture, installation, database and object management, import/export,
// connection and access, SQL basics, access control, user management, community), plus the
// HCIA-openGauss V2.0 mock exam (src: "mock", questions 1-42; 55-60 were fill-ins whose topics
// are covered by own questions). Mock keys that were wrong are fixed and say so in "why".
// SQL results quoted in "why" were run on openGauss 7.0 (default A compatibility).
window.BANK = window.BANK || {};
window.BANK.openGauss = [
  // ================================================================ HCIA-openGauss mock exam
  { id: "og-mock-01", src: "mock", type: "tf", area: "Mock extras", lesson: "og-maint", group: "og-hint-view",
    q: "If you specify a hint when defining a view, the hint is used each time the view is applied.",
    answer: true, why: "A hint written into a view's query is applied every time that view is used." },
  { id: "og-mock-02", src: "mock", type: "tf", area: "Mock extras", lesson: "og-maint",
    q: "When the Plan Hint statement is used, only one hint can be specified for an SQL statement and multiple hints cannot be specified at the same time.",
    answer: false, why: "Several plan hints can be written together in one `/*+ … */` comment." },
  { id: "og-mock-03", src: "mock", type: "tf", area: "Overview", lesson: "og-overview",
    q: "openGauss provides multi-core architecture-oriented concurrency control technology, Kunpeng hardware optimization, and SQL bypass intelligent fast engine technology.",
    answer: true, why: "These three are openGauss's headline high-performance features." },
  { id: "og-mock-04", src: "mock", type: "tf", area: "Mock extras", lesson: "og-maint", group: "og-wdr",
    q: "Before generating a workload diagnosis report (WDR) for the openGauss database, ensure that the enable_wdr_snapshot parameter is set to off.",
    answer: false, why: "WDR is built from performance snapshots, which are only taken when `enable_wdr_snapshot = on`. It's off by default (checked on openGauss 7.0), so you must turn it **on** first." },
  { id: "og-mock-05", src: "mock", type: "tf", area: "Mock extras", lesson: "og-maint",
    q: "The single-query index recommendation function allows users to directly perform operations in the database. This function generates recommended indexes for a single query statement entered by users based on the semantic information of the query statement and the statistics of the database.",
    answer: true, why: "That's the index advisor for one query, e.g. `SELECT * FROM gs_index_advise('SELECT …')`." },
  { id: "og-mock-06", src: "mock", type: "tf", area: "Partitioned tables", lesson: "og-partition",
    q: "The openGauss database supports combined partitioning, for example, hash partitioning based on range partitioning.",
    answer: false, why: "False is the mock's key (HCIA-openGauss V2.0, written for older openGauss). Newer versions added level-2 (sub)partitioning: a RANGE + HASH table was created fine on openGauss 7.0. If a question is clearly about a recent version, the answer would be True." },
  { id: "og-mock-07", src: "mock", type: "tf", area: "Data dictionary", lesson: "og-catalogs", group: "og-catalog-edit",
    q: "You should not add, delete, or modify system catalogs because this will result in exceptions or even openGauss unavailability.",
    answer: true, why: "Catalogs hold the metadata openGauss depends on. Change objects with DDL, never by editing catalogs." },
  { id: "og-mock-08", src: "mock", type: "tf", area: "Functions and operators", lesson: "og-functions",
    q: "The geometric function height(box) is used to calculate the center of a graph.",
    answer: false, why: "`height(box)` returns the box's height (`height(box '((0,0),(2,3))')` = 3). The centre is `center(box)` = (1,1.5)." },
  { id: "og-mock-09", src: "mock", type: "tf", area: "Functions and operators", lesson: "og-functions", group: "og-to-ts",
    q: "The type conversion function to_timestamp(text, text) converts a value of the string type to a timestamp in the specified format.",
    answer: true, why: "The second argument is the format that tells openGauss how to read the text." },
  { id: "og-mock-10", src: "mock", type: "tf", area: "Functions and operators", lesson: "og-functions",
    q: "The type conversion function numtoday(numeric) converts a hexadecimal string into a binary string.",
    answer: false, why: "`numtoday(2)` returns an interval of `2 days` (checked). Hex string → binary (RAW) is `hextoraw`." },
  { id: "og-mock-11", src: "mock", type: "tf", area: "Functions and operators", lesson: "og-functions",
    q: "The sysdate function is used to obtain the current date and time.",
    answer: true, why: "`sysdate` returns the current date and time." },
  { id: "og-mock-12", src: "mock", type: "tf", area: "Functions and operators", lesson: "og-functions", group: "og-last-day",
    q: "The function last_day(d) is used to calculate the time of the first day of the month at time point d.",
    answer: false, why: "`last_day(d)` gives the **last** day of d's month: `last_day(date '2024-02-10')` = 2024-02-29." },
  { id: "og-mock-13", src: "mock", type: "tf", area: "Functions and operators", lesson: "og-functions",
    q: "The output of the `SELECT date '2021-05-01' - integer '7' AS RESULT;` SQL statement is \"2021-04-24 00:00:00\".",
    answer: true, why: "date − integer subtracts days. In the default A (Oracle-style) mode a DATE also carries a time, so it prints 2021-04-24 00:00:00 (checked)." },
  { id: "og-mock-14", src: "mock", type: "tf", area: "Functions and operators", lesson: "og-functions",
    q: "The function of the numeric manipulation function floor(x) is to obtain the smallest integer that is not less than the parameter.",
    answer: false, why: "That's `ceil`. `floor(x)` is the largest integer **not greater** than x: floor(-2.5) = -3." },
  { id: "og-mock-15", src: "mock", type: "tf", area: "Functions and operators", lesson: "og-operators", group: "og-bit-ops",
    q: "The bit string operator `||` enables the OR operation between bit strings.",
    answer: false, why: "`||` concatenates: B'101' || B'011' = 101011. Bitwise OR is `|` (= 111)." },
  { id: "og-mock-16", src: "mock", type: "tf", area: "Functions and operators", lesson: "og-operators",
    q: "All comparison operators are binary operators. The two data types to be compared must be the same or can be implicitly converted.",
    answer: true, why: "Each comparison takes two operands of the same or implicitly convertible types." },
  { id: "og-mock-17", src: "mock", type: "tf", area: "User management", lesson: "og-privileges",
    q: "The view owner or a user with the DROP permission can run the DROP VIEW command. In addition, the system administrator has this permission by default.",
    answer: true, why: "The owner, a user granted DROP, or a system administrator can drop a view." },
  { id: "og-mock-18", src: "mock", type: "tf", area: "Mock extras",
    q: "CTS allows you to query operations audit logs from within the past three days on the management console.",
    answer: false, why: "CTS (Cloud Trace Service, Huawei Cloud) lets you query operation records from the last **7** days on the console, not 3." },
  { id: "og-mock-19", src: "mock", type: "tf", area: "Import and export", lesson: "og-dump",
    q: "Real-time synchronization is different from data migration. Migration means moving your overall database from one platform to another. Synchronization refers to the continuous flow of data between different services.",
    answer: true, why: "Migration = move the database once. Synchronization = keep changes flowing continuously." },
  { id: "og-mock-20", src: "mock", type: "tf", area: "Import and export", lesson: "og-dump",
    q: "The logical backup provided by GaussDB can only restore data from the user table in the homogeneous database.",
    answer: false, why: "A logical backup holds object definitions and data as SQL or archives: it isn't limited to user tables, and it can even be loaded into other databases." },
  { id: "og-mock-21", src: "mock", type: "single", area: "Basic concepts", lesson: "og-concepts", group: "og-objects",
    q: "SQL statements control access to a database and its objects. Which of the following is not a database object?",
    options: ["Index", "Storage page", "Table", "Function"], answer: "B",
    why: "Indexes, tables and functions are database objects. A storage page is a physical unit of storage." },
  { id: "og-mock-22", src: "mock", type: "single", area: "Connection", lesson: "og-gsql", group: "og-gsql-h",
    q: "Which of the following parameters can be used to specify the host name when using gsql to connect to the openGauss server?",
    options: ["-p", "-U", "-h", "-d"], answer: "C",
    why: "`-h` = host, `-p` = port, `-U` = user, `-d` = database. Note: the mock's key said D (-d), which is wrong." },
  { id: "og-mock-23", src: "mock", type: "single", area: "Tools", lesson: "og-tools", group: "og-server-tools",
    q: "Which of the following is not an openGauss server tool?",
    options: ["gsql", "gs_collector", "gs_check", "gs_guc"], answer: "A",
    why: "`gsql` is the client. gs_collector, gs_check and gs_guc run on the server." },
  { id: "og-mock-24", src: "mock", type: "single", area: "Tools", lesson: "og-tools", group: "og-gs-om",
    q: "The gs_om tool helps users maintain openGauss. Which of the following is not included?",
    options: ["Start and stop openGauss.", "Modify the configuration file.", "Query the static configurations.", "Replace SSL certificates."], answer: "B",
    why: "Changing configuration parameters is `gs_guc`'s job. gs_om starts/stops, shows status and static configuration, and replaces certificates (`gs_om -t cert`)." },
  { id: "og-mock-25", src: "mock", type: "single", area: "Tools", lesson: "og-tools",
    q: "Which of the following is not a node-level performance check item of gs_checkperf?",
    options: ["CPU usage", "Transaction statistics", "Memory usage", "I/O usage"], answer: "B",
    why: "Node level means the host's CPU, memory and I/O. Transaction statistics are database-level workload data." },
  { id: "og-mock-26", src: "mock", type: "single", area: "Import and export", lesson: "og-dump",
    q: "Which of the following statements about the gs_restore tool is false?",
    options: ["You do not need to specify a password for the connection during parallel import.", "gs_restore is executed by OS user omm.", "gs_restore, provided by openGauss, is used to import data that was exported using gs_dump.", "It can be used to import files exported by gs_dump."], answer: "A",
    why: "Parallel import (`-j`) still connects to the database, so the password is needed. The rest is true." },
  { id: "og-mock-27", src: "mock", type: "single", area: "User management", lesson: "og-privileges",
    q: "Which of the following statements about users and roles is true?",
    options: ["Users are behaviors and roles are entities.", "A user can be assigned only one role.", "A role is a set of permissions. It should have the permission to log in to the database and execute SQL statements.", "User permission management can be simplified to role permission management."], answer: "D",
    why: "Grant privileges to a role once, then grant the role to many users. A user can have several roles, and a role doesn't need LOGIN." },
  { id: "og-mock-28", src: "mock", type: "single", area: "User management", lesson: "og-users", group: "og-valid",
    q: "Which of the following statements about setting the validity period of a user account by role is false?",
    options: ["If VALID UNTIL is not specified in the ALTER ROLE syntax, the end time of the user operation is not limited.", "If VALID BEGIN and VALID UNTIL are not specified in the CREATE ROLE syntax, the user is always valid.", "If VALID BEGIN and VALID UNTIL are not specified in the CREATE ROLE syntax, the system default settings are used.", "If VALID BEGIN is not specified in the CREATE ROLE syntax, the start time of the user operation is not limited."], answer: "C",
    why: "Leaving the bounds out means **no limit**; there's no system default validity window." },
  { id: "og-mock-29", src: "mock", type: "single", area: "Data dictionary", lesson: "og-catalogs", group: "og-stat-activity",
    q: "Which of the following system views displays information related to the current user query?",
    options: ["PG_OS_THREADS", "PG_SETTINGS", "PG_STATS", "PG_STAT_ACTIVITY"], answer: "D",
    why: "PG_STAT_ACTIVITY shows each session and the query it's running. PG_SETTINGS = parameters, PG_STATS = column statistics." },
  { id: "og-mock-30", src: "mock", type: "single", area: "Data dictionary", lesson: "og-catalogs",
    q: "openGauss supports cursors in stored procedures. Which of the following system views can be used to view information about available cursors?",
    options: ["PG_SETTINGS", "PG_STATS", "PG_CURSORS", "PG_INDEXES"], answer: "C",
    why: "PG_CURSORS lists the available cursors." },
  { id: "og-mock-31", src: "mock", type: "single", area: "Data dictionary", lesson: "og-catalogs", group: "og-pg-object",
    q: "Which of the following system catalogs in openGauss stores the creation time and last modification time of common tables, indexes, sequences, views, and stored procedures?",
    options: ["PG_TABLE", "PG_TYPE", "PG_CLASS", "PG_OBJECT"], answer: "D",
    why: "PG_OBJECT records the creator, creation time and last-modification time (it has `ctime` and `mtime` columns)." },
  { id: "og-mock-32", src: "mock", type: "single", area: "Import and export", lesson: "og-dump", group: "og-dump-role",
    q: "gs_dump and gs_dumpall use -U to specify the user account for exporting data. If the current account does not have the required permission, data cannot be exported. In this case, which of the following parameters can be set in the export command to specify a role with permissions?",
    options: ["--user", "--role", "--object", "--privilege"], answer: "B",
    why: "`--role=NAME` does SET ROLE before dumping (shown in `gs_dump --help`), so the export runs with that role's rights." },
  { id: "og-mock-33", src: "mock", type: "single", area: "Import and export", lesson: "og-copy", group: "og-copy-delim",
    q: "The openGauss database allows you to use the \\copy metacommand to import and export data after logging in to the gsql client. Which of the following is the default separator for exporting data in text format?",
    options: [",", "\\r", "tab", "\\n"], answer: "C",
    why: "Text format separates columns with a **tab** (checked: `1<TAB>a`). Comma is the CSV default. Note: the mock's key said \",\", which is wrong." },
  { id: "og-mock-34", src: "mock", type: "single", area: "Functions and operators", lesson: "og-functions",
    q: "Which of the following type conversion functions is used to convert a character type to a bigint type?",
    options: ["hextoraw(char)", "pg_systimestamp()", "hextoraw(string)", "to_bigint(varchar)"], answer: "D",
    why: "`to_bigint(varchar)` converts text to bigint. `hextoraw` makes RAW binary; `pg_systimestamp()` returns the current time." },
  { id: "og-mock-35", src: "mock", type: "single", area: "Functions and operators", lesson: "og-functions",
    q: "Which of the following type conversion functions converts the specified parameter to a char type?",
    options: ["to_date(exp[,fmt])", "to_clob(str)", "to_char(int, text)", "to_number(n[,fmt])"], answer: "C",
    why: "`to_char` returns text. The others return a date, a CLOB and a number." },
  { id: "og-mock-36", src: "mock", type: "single", area: "Functions and operators", lesson: "og-functions",
    q: "Which of the following is the output result of the `SELECT 21 * interval '1 day' AS RESULT;` SQL statement?",
    options: ["21 days", "21 minutes", "20 days", "20 minutes"], answer: "A",
    why: "21 × one day = `21 days` (checked)." },
  { id: "og-mock-37", src: "mock", type: "single", area: "Functions and operators", lesson: "og-operators", group: "og-precedence",
    q: "Common logical operators include AND, OR, and NOT. Which of the following operation priorities is true?",
    options: ["NOT>AND>OR", "NOT=AND>OR", "NOT<=AND<OR", "NOT<AND<OR"], answer: "A",
    why: "NOT binds first, then AND, then OR." },
  { id: "og-mock-38", src: "mock", type: "single", area: "Database and objects", lesson: "og-tables", group: "og-colstore",
    q: "Which of the following statements about updating a column-store table is false?",
    options: ["If you update data in one row with multiple rows of data in a column-store table, an error will be reported.", "Column-store tables do not support updates with uncertain results.", "Column-store tables support the RETURNING clause.", "When column-store tables are updated, the old record space is not reclaimed."], answer: "C",
    why: "UPDATE … RETURNING on a column-store table fails with \"Un-support feature\" (checked on openGauss 7.0)." },
  { id: "og-mock-39", src: "mock", type: "single", area: "Architecture", lesson: "og-architecture",
    q: "Which of the following functions is provided by the DN module of a database cluster?",
    options: ["It stores service data, executes data query tasks, and returns execution results to CNs.", "It receives access requests from the application layer, and returns the execution result to the client. It breaks down tasks and distributes task fragments to different DNs for parallel processing.", "It generates and maintains globally unique information such as global transaction IDs, transaction snapshots, timestamps, and sequences.", "It provides management interfaces and tools for routine maintenance and configuration management of the cluster."], answer: "A",
    why: "A = DN. B = CN (coordinator). C = GTM (global transaction manager). D = OM (management tools)." },
  { id: "og-mock-40", src: "mock", type: "single", area: "Functions and operators", lesson: "og-functions", group: "og-instr",
    q: "Which of the following statements about the character operation function instr(string1, string2, int1, int2) is true?",
    options: ["It returns the matching position from int2 in string2 to the int1th string1.", "It returns the matching position starting from int1 in string2 to the int2th string1.", "It returns the matching position from int1 in string1 to the int2th string2.", "It returns the matching position starting from int2 in string1 to the int1th string2."], answer: "C",
    why: "Search **string1** for **string2**, start at int1, return the int2-th match: `instr('corporate floor','or',3,2)` = 14 (checked)." },
  { id: "og-mock-41", src: "mock", type: "multi", area: "Basic concepts", lesson: "og-concepts",
    q: "Which of the following options belong to the database ACID feature? (Multiple-Answer)",
    options: ["Durability", "Consistency", "Atomicity", "Isolation"], answer: "ABCD",
    why: "ACID = Atomicity, Consistency, Isolation, Durability." },
  { id: "og-mock-42", src: "mock", type: "multi", area: "Mock extras", lesson: "og-maint",
    q: "Which of the following statements about the SQL hint function are true? (Multiple-Answer)",
    options: ["The SQL query performance is improved.", "The execution plan generation is affected.", "The storage capacity of the database is expanded.", "The storage structure of historical data in the database is optimized."], answer: "AB",
    why: "Hints steer how the plan is built, which can speed the query up. They don't touch storage." }
];

// Own questions. add(lesson, area, items): ["tf", q, answer, why, extra?],
// ["s", q, options, answer, why, extra?] or ["m", …]. extra adds fields such as code or group.
// Ids are lesson + type + number, e.g. og-hba-s2.
(function () {
  var bank = window.BANK.openGauss, count = {};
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

  // ---------------------------------------------------------------- 1 · What openGauss is
  add("og-overview", "Overview", [
    ["tf", "Like PostgreSQL, openGauss starts a separate operating-system process for every client connection.", false,
      "openGauss is **multi-threaded**: one server process with many threads (and a thread pool). PostgreSQL is the one with a process per connection."],
    ["tf", "openGauss is released under the Mulan PSL v2 license.", true, "Mulan PSL v2 is a permissive open source license.", { group: "og-license" }],
    ["tf", "openGauss is a NoSQL key-value store designed mainly for caching.", false, "openGauss is a **relational** database (RDBMS) that uses SQL."],
    ["tf", "A new openGauss database uses Oracle-style (A) compatibility by default, so an empty string '' is treated as NULL.", true,
      "The default `dbcompatibility` is A. `SELECT '' IS NULL;` returns t (checked).", { group: "og-empty-null" }],
    ["s", "Which of the following is NOT one of openGauss's highlighted technical features?",
      ["Multi-core architecture-oriented concurrency control", "Kunpeng hardware optimization", "SQL bypass intelligent fast engine", "A built-in distributed file system that replaces the OS file system"], "D",
      "The first three are the headline performance features. openGauss stores its files on the normal OS file system."],
    ["s", "When was openGauss open sourced?", ["30 June 2020", "1 January 2019", "30 June 2022", "It is not open source"], "A",
      "Huawei announced it in September 2019 and open sourced it on 30 June 2020.", { group: "og-open-date" }],
    ["s", "Your team compares openGauss with PostgreSQL. Which statement is correct?",
      ["openGauss uses a multi-threaded architecture; PostgreSQL uses one process per connection", "Both use one process per connection", "openGauss can't run on Arm (Kunpeng) servers", "openGauss doesn't support SQL"], "A",
      "Threads are lighter than processes, which helps openGauss scale on many-core servers such as Kunpeng."],
    ["m", "Which of the following describe openGauss?",
      ["High performance through multi-core concurrency and Kunpeng optimization", "High availability through primary/standby replication", "Security features such as access control, encryption and audit", "Runs only on x86 servers"], "ABC",
      "openGauss runs on both x86 and Arm (Kunpeng) servers."]
  ]);

  add("og-concepts", "Basic concepts", [
    ["tf", "Two schemas in the same database may each contain a table named orders.", true, "A schema is a namespace, so `s1.orders` and `s2.orders` are different tables."],
    ["tf", "In one gsql session you can join tables from two different databases by writing database.schema.table.", false,
      "A session is connected to one database; openGauss doesn't do cross-database queries this way. Use schemas to separate data inside one database."],
    ["tf", "Durability means committed changes survive a crash; openGauss ensures this by writing the WAL before the data files.", true,
      "Write-ahead logging: the log reaches disk first, so a crash can be recovered by replaying it."],
    ["s", "A transfer debits account A, but the server crashes before account B is credited. After restart neither change is visible. Which ACID property is at work?",
      ["Atomicity", "Isolation", "Durability", "Consistency"], "A", "Atomicity: the whole transaction happens or none of it does."],
    ["s", "Two sessions work on the same rows at the same time, and neither sees the other's uncommitted changes. Which property is this?",
      ["Isolation", "Durability", "Atomicity", "Partitioning"], "A", "Isolation keeps concurrent transactions from seeing each other's unfinished work."],
    ["s", "What is the default size of an openGauss data block (page)?", ["8 KB", "4 KB", "1 MB", "1 GB"], "A",
      "8 KB is the basic unit of storage. 1 GB is the size at which a table's data file is split."],
    ["s", "Which statement about an instance and a database is correct?",
      ["An instance is the running server (threads and memory) and can manage several databases", "An instance is a namespace inside a database", "A database contains several instances", "Instance and schema mean the same thing"], "A",
      "Order: instance → database → schema → object."],
    ["m", "Which of the following are database objects?", ["Table", "Index", "Function", "Storage page"], "ABC",
      "A storage page is physical storage, not an object.", { group: "og-objects" }],
    ["m", "Which statements about the WAL (write-ahead log) are correct?",
      ["Changes are written to the WAL before the data files", "The WAL is used for crash recovery", "Standbys replay the WAL sent by the primary", "The WAL stores only SELECT statements"], "ABC",
      "The WAL records changes, not queries."]
  ]);

  add("og-architecture", "Architecture", [
    ["tf", "In a distributed cluster, the GTM generates globally unique information such as transaction IDs, snapshots and timestamps.", true, "GTM = Global Transaction Manager."],
    ["tf", "A centralized openGauss primary/standby deployment needs a CN to accept client connections.", false,
      "Centralized openGauss has no CN: clients connect to the primary (or a standby for reads). CNs belong to distributed clusters."],
    ["tf", "The CM (Cluster Manager) monitors the database instances and can drive a primary/standby switchover.", true, "CM watches instance health and manages role changes; it's optional."],
    ["s", "Which module receives application requests, splits the task and sends the pieces to DNs?", ["CN", "DN", "GTM", "OM"], "A",
      "The coordinator (CN) plans and distributes; DNs store data and execute."],
    ["s", "Which module provides the management tools to install, start, stop and upgrade openGauss?", ["OM", "DN", "GTM", "WAL"], "A", "OM = Operation Manager (gs_om and friends)."],
    ["s", "Which of the following is a client-side component?", ["JDBC driver", "DN", "CM", "WAL"], "A", "Applications use drivers (JDBC, ODBC) or gsql to reach the server."],
    ["m", "Which statements about centralized openGauss primary/standby are correct?",
      ["The primary handles reads and writes", "Standbys replay WAL from the primary", "Each standby holds a full copy of the data", "Each standby stores only a slice (shard) of each table"], "ABC",
      "Primary/standby copies everything; sharding is what a distributed cluster does with DNs."],
    ["m", "Which modules belong to a distributed (GaussDB-style) cluster as described in the mock exam?", ["CN", "DN", "GTM", "pg_hba"], "ABC",
      "pg_hba.conf is a configuration file, not a module."]
  ]);

  add("og-logical", "Architecture", [
    ["tf", "One tablespace can store the files of objects from several databases.", true, "A tablespace is just a directory that several databases can use."],
    ["tf", "A table can keep part of its data files in tablespace A and the rest in tablespace B.", false, "All of a table's data files are in one tablespace."],
    ["tf", "When a table grows past 1 GB, openGauss splits its data into several data files.", true, "Data file segments are 1 GB each."],
    ["s", "Which statement about blocks and rows is correct?",
      ["Rows are stored inside 8 KB blocks", "A block holds several tables", "A row is larger than a data file", "Blocks are 1 GB"], "A", "Rows live in blocks; blocks make up data files."],
    ["s", "How many databases does a table belong to?", ["Exactly one", "Two or more", "None: tables are global", "One per tablespace"], "A",
      "A table belongs to exactly one database (and one schema in it)."],
    ["m", "Which statements are correct?",
      ["A database's objects can be spread across several tablespaces", "A tablespace is a directory", "All of one table's data files are in one tablespace", "Data files are never split, whatever their size"], "ABC",
      "Data files are split every 1 GB."]
  ]);

  // ---------------------------------------------------------------- 2 · Installation and deployment
  add("og-install", "Installation", [
    ["tf", "gs_preinstall must be run as root, while gs_install is run as the database installation user such as omm.", true,
      "Preparing the OS needs root; installing the database runs as the install user."],
    ["tf", "gs_install is run before gs_preinstall, so that the software exists before the environment is prepared.", false, "Prepare first (gs_preinstall), then install (gs_install)."],
    ["tf", "The initial database user created during installation has the same name as the OS user that installed openGauss.", true, "Install as omm → the initial database user is omm."],
    ["tf", "The initial user may log in remotely from any host as long as pg_hba.conf allows it.", false,
      "For security, openGauss refuses remote logins by the initial user. Create a normal user for remote work.", { group: "og-initial-remote" }],
    ["s", "Which file describes the cluster (host names, IP addresses, data directories, ports) for an enterprise installation?",
      ["The XML configuration file", "pg_hba.conf", "postgresql.conf", "/etc/fstab"], "A", "gs_preinstall and gs_install read the cluster XML file."],
    ["s", "What does gs_preinstall do?",
      ["Prepares the hosts: creates the install user and group, sets OS parameters and environment variables, sets up SSH trust", "Creates the business tables", "Exports the data", "Starts gsql"], "A",
      "It readies the environment so gs_install can run as omm."],
    ["s", "After gs_install finishes, which command checks that the cluster is running normally?", ["gs_om -t status", "gs_dump -t status", "gs_postuninstall", "\\copy status"], "A",
      "`gs_om -t status` (add `--detail` for more)."],
    ["s", "Which tool checks the operating-system parameters before installation? (mock fill-in Q55)", ["gs_checkos", "gs_restore", "gs_dumpall", "gsql"], "A",
      "gs_checkos checks OS settings such as kernel parameters and disk configuration."],
    ["m", "Which tools are run as root?", ["gs_preinstall", "gs_postuninstall", "gs_install", "gs_uninstall"], "AB",
      "gs_install and gs_uninstall run as the install user (omm)."],
    ["m", "Which statements about the initial user are correct?",
      ["It is created during installation", "It has the same name as the OS install user", "It has system administrator privileges", "It can log in remotely without restriction"], "ABC",
      "The initial user can't log in remotely.", { group: "og-initial-remote" }]
  ]);

  add("og-ha", "Installation", [
    ["tf", "With synchronous replication, a commit waits until the standby has received the WAL.", true, "That's why synchronous replication loses no committed data."],
    ["tf", "With asynchronous replication, recently committed transactions can never be lost if the primary fails.", false,
      "The primary doesn't wait for the standby, so the newest commits may not have reached it."],
    ["tf", "A standby accepts write transactions just like the primary.", false, "Standbys replay WAL and are read-only; only the primary takes writes."],
    ["tf", "A cascaded standby receives its WAL from another standby instead of directly from the primary.", true, "This takes load off the primary."],
    ["s", "What does the primary send to a standby to keep it up to date?",
      ["WAL (write-ahead log) records", "pg_hba.conf every minute", "CSV exports of every table", "The SQL typed in gsql"], "A", "Streaming replication sends WAL; the standby replays it."],
    ["s", "The primary is healthy but needs hardware maintenance, so you swap roles with a standby in a planned way. What is this called?",
      ["Switchover", "Failover", "Rollback", "VACUUM"], "A", "Switchover = planned; failover = the primary has failed."],
    ["s", "Which command shows an instance's HA role and sync state?", ["gs_ctl query", "gs_dump", "gs_checkos", "\\dn"], "A",
      "`gs_ctl query -D <datadir>` shows role, sync state and WAL positions."],
    ["m", "Which statements about primary/standby deployment are correct?",
      ["A standby can take over when the primary fails", "Synchronous mode avoids data loss but is a little slower", "A standby replays WAL", "A standby needs no network connection to the primary"], "ABC",
      "WAL has to reach the standby over the network."]
  ]);

  add("og-lifecycle", "Installation", [
    ["tf", "A gray (rolling) upgrade keeps the database service available while the nodes are upgraded one by one.", true, "In-place upgrade stops the service; gray upgrade doesn't."],
    ["tf", "After commit-upgrade has run, gs_upgradectl can still roll the cluster back to the old version.", false, "Rollback (`-t auto-rollback`) is only possible before committing."],
    ["tf", "gs_postuninstall runs after gs_uninstall and cleans up what gs_preinstall set up.", true, "It removes the install user, environment variables and other preinstall settings."],
    ["s", "Which tool performs openGauss upgrades?", ["gs_upgradectl", "gs_dumpall", "gs_guc", "gs_collector"], "A", "`gs_upgradectl -t auto-upgrade`, then `-t commit-upgrade`."],
    ["s", "Which upgrade type stops the service and upgrades all nodes at once?", ["In-place upgrade", "Gray upgrade", "Switchover", "Logical backup"], "A", "Simple but needs downtime."],
    ["s", "What is the right order to remove openGauss completely?",
      ["gs_uninstall (as omm), then gs_postuninstall (as root)", "gs_postuninstall, then gs_uninstall", "rm -rf the data directory, then gs_install", "gs_preinstall, then gs_uninstall"], "A",
      "Remove the database first, then clean the environment."],
    ["m", "Which are sensible steps around an upgrade?",
      ["Back up first", "Check the service after auto-upgrade", "Commit only when everything works", "Delete the WAL to save space"], "ABC",
      "Never delete WAL by hand."]
  ]);

  add("og-tools", "Tools", [
    ["tf", "gs_guc is the tool for changing openGauss configuration parameters.", true, "`gs_guc set` / `reload` / `check`."],
    ["tf", "gs_collector collects logs and diagnostic information to help locate faults.", true, "Run it after a problem to gather what support needs."],
    ["tf", "gs_ctl manages the whole cluster across all hosts, while gs_om controls a single instance.", false, "It's the other way round: gs_om = cluster, gs_ctl = one instance."],
    ["s", "A DBA wants to check the CPU, memory and I/O usage of each node. Which tool?", ["gs_checkperf", "gs_restore", "gs_preinstall", "gs_dumpall"], "A",
      "gs_checkperf checks performance at host, node and session level."],
    ["s", "Which tool replaces the SSL certificates of the whole cluster?", ["gs_om (-t cert)", "gsql", "gs_dump", "gs_initdb"], "A", "`gs_om -t cert --cert-file=…`"],
    ["s", "Which is a graphical (GUI) client for openGauss?", ["Data Studio", "gs_ctl", "gs_checkos", "gs_guc"], "A", "Data Studio is the GUI; gsql is the command-line client."],
    ["s", "Which tool makes a physical backup by copying the data files?", ["gs_basebackup", "gs_dump", "\\copy", "gs_checkperf"], "A", "gs_dump is a logical backup."],
    ["m", "Which of the following are server-side tools?", ["gs_check", "gs_guc", "gs_collector", "gsql"], "ABC", "gsql is the client.", { group: "og-server-tools" }],
    ["m", "Which tasks can gs_om do?", ["Start and stop the cluster", "Show cluster status", "Replace SSL certificates", "Edit table data"], "ABC",
      "Table data is changed with SQL.", { group: "og-gs-om" }],
    ["m", "Which tools are for logical import and export?", ["gs_dump", "gs_dumpall", "gs_restore", "gs_checkos"], "ABC", "gs_checkos checks the OS."]
  ]);

  // ---------------------------------------------------------------- 3 · Connecting and access control
  add("og-gsql", "Connection", [
    ["tf", "In gsql, -p sets the port and -U sets the user name.", true, "-d database, -h host, -p port, -U user, -W password."],
    ["tf", "gsql meta-commands such as \\dt must end with a semicolon.", false, "Meta-commands end at the end of the line; only SQL needs `;`."],
    ["tf", "`gsql -l` lists the databases and then exits.", true, "From `gsql --help`: \"-l, --list  list available databases, then exit\"."],
    ["s", "In this command, which value is the database server's address?", ["10.0.0.5", "sales", "8000", "jack"], "A",
      "-h names the host. sales is the database, 8000 the port, jack the user.", { code: "gsql -d sales -h 10.0.0.5 -p 8000 -U jack -W 'Pass@123'", group: "og-gsql-h" }],
    ["s", "Which meta-command lists tablespaces?", ["\\db", "\\dt", "\\dn", "\\du"], "A", "\\db tablespaces, \\dt tables, \\dn schemas, \\du roles."],
    ["s", "You're connected to postgres and want to work in database sales without leaving gsql. Which command?", ["\\c sales", "\\l sales", "\\dn sales", "\\q sales"], "A", "\\c (\\connect) switches database."],
    ["s", "Which option runs one SQL statement given on the command line and exits?", ["-c", "-f", "-l", "-r"], "A", "`gsql -d postgres -c \"SELECT 1\"`. -f runs a file."],
    ["s", "Which option turns on line editing and command history (the up arrow) in gsql?", ["-r", "-q", "-V", "-E"], "A", "-q is quiet, -V version, -E shows hidden queries."],
    ["m", "Which pairs are correct?", ["\\du – users and roles", "\\dn – schemas", "\\l – databases", "\\dt – tablespaces"], "ABC", "\\dt lists tables; \\db lists tablespaces."],
    ["m", "Which ways run the SQL in file.sql?", ["gsql -d postgres -f file.sql", "\\i file.sql inside gsql", "\\o file.sql inside gsql", "gsql -l file.sql"], "AB",
      "\\o sends query output to a file; -l lists databases."]
  ]);

  add("og-hba", "Access control", [
    ["tf", "pg_hba.conf is read from top to bottom, and the first matching record decides the authentication method.", true, "Later records are not tried."],
    ["tf", "A hostssl record matches only connections made over SSL.", true, "hostnossl matches only non-SSL connections; host matches both."],
    ["tf", "The METHOD trust asks the user for a SHA-256 password.", false, "trust lets the user in with no password at all."],
    ["tf", "A change to pg_hba.conf only takes effect after a full database restart.", false, "A reload is enough."],
    ["s", "jack connects from 192.168.1.20 with the right password. What happens?",
      ["He is refused: the first line matches first", "He logs in: the more specific line wins", "He logs in without a password", "Both lines are combined"], "A",
      "Order matters. 192.168.1.20 is inside 0.0.0.0/0, so the reject line matches first.", { code: "host  all  all   0.0.0.0/0       reject\nhost  all  jack  192.168.1.0/24  sha256" }],
    ["s", "Which connection does this record match?", ["jack to database sales from 10.1.2.3", "jack to database postgres from 10.1.2.3", "rose to sales from 10.1.2.3", "jack to sales from 192.168.0.5"], "A",
      "All four fields must match: TYPE host, database sales, user jack, an address in 10.0.0.0/8.", { code: "host  sales  jack  10.0.0.0/8  sha256" }],
    ["s", "Which METHOD is openGauss's default and recommended for password authentication?", ["sha256", "trust", "md5", "reject"], "A", "md5 is older and not recommended."],
    ["s", "Which of these is NOT a field of a host record in pg_hba.conf?", ["PORT", "DATABASE", "USER", "METHOD"], "A", "Fields: TYPE DATABASE USER ADDRESS METHOD."],
    ["m", "Which are valid TYPE values?", ["local", "host", "hostssl", "remote"], "ABC", "Also hostnossl. There is no 'remote'."],
    ["m", "Which METHODs make the client prove its identity?", ["sha256", "md5", "cert", "trust"], "ABC", "trust checks nothing."]
  ]);

  add("og-remote-ssl", "Access control", [
    ["tf", "`gs_guc set` writes a parameter to the configuration file but doesn't tell the running server to reload it.", true, "`gs_guc reload` writes it and also signals the server."],
    ["tf", "A change to port takes effect after `gs_guc reload`, without a restart.", false, "port is a postmaster-level parameter (checked): a restart is needed."],
    ["tf", "Turning on SSL needs the server certificate, its private key and the CA certificate.", true, "server.crt, server.key and cacert.pem."],
    ["tf", "The initial user (for example omm) is not allowed to log in remotely.", true, "Use a normal user for remote connections.", { group: "og-initial-remote" }],
    ["s", "A remote client gets \"connection refused\" because the server isn't listening on its network IP. Which parameter should you check?",
      ["listen_addresses", "password_lock_time", "search_path", "enable_wdr_snapshot"], "A", "The server must listen on the address before pg_hba.conf even matters."],
    ["s", "Which pg_hba.conf TYPE forces matching clients to use SSL?", ["hostssl", "hostnossl", "local", "host"], "A", "host allows both SSL and non-SSL."],
    ["s", "Which client sslmode both encrypts AND checks that the server certificate matches the host name?", ["verify-full", "prefer", "allow", "disable"], "A",
      "verify-ca checks the certificate chain; verify-full also checks the host name."],
    ["s", "Which change needs a database restart?", ["port", "a new pg_hba.conf line", "failed_login_attempts", "password_lock_time"], "A",
      "Checked in pg_settings: port is postmaster; the two password parameters are sighup (reload)."],
    ["m", "What must be true for a normal user to log in from another host?",
      ["The server listens on a reachable address", "A matching host or hostssl line exists in pg_hba.conf", "The password is right and the account isn't locked", "The user must be the initial user"], "ABC",
      "The initial user is exactly the one who can't log in remotely."],
    ["m", "Which files are used for server-side SSL?", ["server.crt", "server.key", "cacert.pem", "pg_xlog"], "ABC", "pg_xlog is the WAL directory."]
  ]);

  add("og-password", "Account security", [
    ["tf", "By default, an account is locked after 10 consecutive failed login attempts.", true, "failed_login_attempts = 10 (checked)."],
    ["tf", "A locked account stays locked until an administrator unlocks it; it never unlocks by itself.", false,
      "It unlocks automatically after password_lock_time (default 1 day), or earlier with ACCOUNT UNLOCK."],
    ["tf", "By default a password is valid for 90 days.", true, "password_effect_time = 90 (checked)."],
    ["tf", "'abc12345' is accepted as a password because it is 8 characters long.", false,
      "Only 2 kinds of characters: \"Password must contain at least three kinds of characters.\" (checked)"],
    ["s", "Which password meets the default complexity policy?", ["Gauss@123", "gauss1234", "GAUSSDB12", "abcdefgh"], "A",
      "Gauss@123 has upper, lower, digits and a special character. The others have only 1 or 2 kinds."],
    ["s", "Which parameter sets how many wrong passwords lock an account?", ["failed_login_attempts", "password_lock_time", "password_effect_time", "password_reuse_time"], "A",
      "password_lock_time is how long the lock lasts."],
    ["s", "How long does a locked account stay locked by default before it unlocks itself?", ["1 day", "10 minutes", "7 days", "90 days"], "A", "password_lock_time = 1 day."],
    ["s", "Which parameter stops users from reusing an old password too soon (default 60 days)?", ["password_reuse_time", "password_notify_time", "password_effect_time", "password_min_length"], "A",
      "password_notify_time (7 days) is the warning before expiry."],
    ["s", "What is the default minimum password length?", ["8", "6", "10", "32"], "A", "32 is the default maximum."],
    ["m", "Which are part of the default password rules?",
      ["At least 8 characters", "At least three of: uppercase, lowercase, digits, special characters", "At most 32 characters", "Must contain the user name"], "ABC",
      "Containing the user name is a weakness, not a requirement."],
    ["m", "Which defaults are correct?",
      ["password_effect_time = 90 days", "password_notify_time = 7 days", "password_lock_time = 1 day", "failed_login_attempts = 3"], "ABC", "failed_login_attempts is 10."]
  ]);

  // ---------------------------------------------------------------- 4 · Databases and objects
  add("og-db-ts", "Database and objects", [
    ["tf", "openGauss creates a new database by copying template0 and refuses TEMPLATE template1.", true,
      "Checked: \"template1 is not supported for using here, just support template0\"."],
    ["tf", "pg_global is the default tablespace for user tables.", false, "pg_default holds user data; pg_global holds shared system catalogs.", { group: "og-pg-global" }],
    ["tf", "A tablespace that still contains tables can be dropped; its tables move to pg_default automatically.", false,
      "Checked: `ERROR: tablespace \"ts1\" is not empty`. Move or drop the objects first."],
    ["tf", "You can drop the database you're currently connected to.", false, "Connect to another database (e.g. postgres) first."],
    ["s", "What happens in openGauss?", ["An error: only template0 is supported", "db1 is created as a copy of template1", "db1 is created with no system catalogs", "template1 is renamed to db1"], "A",
      "openGauss only accepts template0 as the template.", { code: "CREATE DATABASE db1 TEMPLATE template1;" }],
    ["s", "Which built-in tablespace holds the shared system catalogs?", ["pg_global", "pg_default", "public", "template0"], "A",
      "public is a schema; template0 is a database.", { group: "og-pg-global" }],
    ["s", "What does RELATIVE LOCATION 'tablespace/ts1' mean in CREATE TABLESPACE?",
      ["The directory is under pg_location in the data directory", "It's relative to the user's home directory", "It's a schema name", "It's a remote URL"], "A",
      "Without RELATIVE you give an absolute, empty directory owned by the database user."],
    ["s", "What does a user need in order to run CREATE DATABASE?", ["The CREATEDB attribute or system administrator rights", "Only LOGIN", "USAGE on schema public", "Nothing: every user can"], "A",
      "`ALTER USER jack CREATEDB;` gives it."],
    ["s", "Which database do you usually connect to first after installation?", ["postgres", "template0", "pg_default", "omm_db"], "A", "`gsql -d postgres -p 5432`"],
    ["m", "Which statements are correct?",
      ["pg_default stores user data by default", "pg_global stores shared system catalogs", "\\db lists tablespaces", "template1 is the template for new databases in openGauss"], "ABC",
      "openGauss uses template0."]
  ]);

  add("og-schema", "Database and objects", [
    ["tf", "CREATE USER jack also creates a schema named jack.", true, "Checked: the new user gets a same-name schema."],
    ["tf", "To query ua.t, user ub needs only SELECT on the table; USAGE on schema ua isn't needed.", false,
      "Checked: without USAGE: `permission denied for schema ua`.", { group: "og-usage" }],
    ["tf", "By default an ordinary user can create tables in the public schema.", false, "Checked: `ERROR: permission denied for schema public`."],
    ["tf", "The default search_path is \"$user\", public.", true, "Checked with SHOW search_path."],
    ["s", "ua has already granted SELECT on ua.t to ub. What is still missing?",
      ["GRANT USAGE ON SCHEMA ua TO ub;", "GRANT SELECT ON ua.t TO ub WITH GRANT OPTION;", "ALTER USER ub LOGIN;", "GRANT CONNECT ON DATABASE postgres TO ub;"], "A",
      "Schema USAGE plus table SELECT are both needed.", { code: "-- logged in as ub\nSELECT * FROM ua.t;\nERROR:  permission denied for schema ua", group: "og-usage" }],
    ["s", "jack runs `SELECT * FROM orders;` with the default search_path. Both jack.orders and public.orders exist. Which table is read?",
      ["jack.orders", "public.orders", "Both, combined", "Neither: an ambiguity error"], "A", "\"$user\" comes before public in the search_path."],
    ["s", "Which command drops schema s together with everything inside it?", ["DROP SCHEMA s CASCADE;", "DROP SCHEMA s;", "DELETE SCHEMA s;", "TRUNCATE SCHEMA s;"], "A",
      "Without CASCADE a non-empty schema can't be dropped."],
    ["m", "Which statements about schemas are correct?",
      ["A schema belongs to one database", "Objects in different schemas can have the same name", "schema.table names a table exactly", "A schema is a directory on disk"], "ABC",
      "A tablespace is the directory; a schema is a namespace."]
  ]);

  add("og-tables", "Database and objects", [
    ["tf", "A PRIMARY KEY column can contain neither NULLs nor duplicates.", true, "PRIMARY KEY = UNIQUE + NOT NULL."],
    ["tf", "An ordinary view stores its own copy of its base tables' rows.", false, "A view stores only its query; the data stays in the tables."],
    ["tf", "Column-store tables support UPDATE … RETURNING.", false, "Checked: \"Un-support feature\".", { group: "og-colstore" }],
    ["s", "After this insert, what is stored in column d?", ["5", "NULL", "0", "The insert fails"], "A",
      "d was left out, so its DEFAULT 5 is used (checked).", { code: "CREATE TABLE pk(id int PRIMARY KEY, n int NOT NULL,\n  c int CHECK (c > 0), d int DEFAULT 5);\nINSERT INTO pk(id, n, c) VALUES (1, 1, 1);" }],
    ["s", "Table pk already holds row id = 1. Which insert fails?",
      ["INSERT INTO pk(id, n, c) VALUES (2, NULL, 1);", "INSERT INTO pk(id, n, c) VALUES (2, 1, 1);", "INSERT INTO pk(id, n, c, d) VALUES (3, 1, 2, 9);", "INSERT INTO pk(id, n, c) VALUES (4, 7, 3);"], "A",
      "n is NOT NULL: \"null value in column n violates not-null constraint\" (checked).", { code: "CREATE TABLE pk(id int PRIMARY KEY, n int NOT NULL,\n  c int CHECK (c > 0), d int DEFAULT 5);" }],
    ["s", "What does this show?", ["10, 15", "10, 11", "15, 20", "5, 10"], "A", "START 10, then +5 each call (checked).",
      { code: "CREATE SEQUENCE s START 10 INCREMENT 5;\nSELECT nextval('s'), nextval('s');" }],
    ["s", "Which workload suits a column-store table best?",
      ["Analytics that scan a few columns of millions of rows", "Many small single-row updates", "Session data that changes every second", "Frequent UPDATE … RETURNING"], "A", "Row store (the default) suits OLTP."],
    ["m", "Which statements are correct?",
      ["An index can speed up lookups", "A SERIAL column gets its values from a sequence", "A temporary table disappears when the session ends", "A view can't be queried with SELECT"], "ABC", "You query a view just like a table."]
  ]);

  add("og-catalogs", "Data dictionary", [
    ["tf", "PG_SETTINGS shows the current values of configuration parameters.", true, "e.g. `SELECT name, setting FROM pg_settings WHERE name = 'port';`"],
    ["tf", "PG_STATS holds the column statistics that the optimizer uses.", true, "ANALYZE fills them."],
    ["tf", "PG_CURSORS shows the configuration parameters.", false, "PG_CURSORS lists cursors; PG_SETTINGS shows parameters."],
    ["s", "Users say the database is slow right now. Which view shows each session and the SQL it's running?", ["PG_STAT_ACTIVITY", "PG_OBJECT", "PG_TABLESPACE", "PG_STATS"], "A",
      "PG_STAT_ACTIVITY: one row per session with its state and current query.", { group: "og-stat-activity" }],
    ["s", "Which catalog records when a table was created and last modified?", ["PG_OBJECT", "PG_SETTINGS", "PG_LOCKS", "PG_ROLES"], "A",
      "PG_OBJECT has ctime and mtime (checked).", { group: "og-pg-object" }],
    ["s", "Which view shows which sessions hold or are waiting for locks?", ["PG_LOCKS", "PG_CURSORS", "PG_INDEXES", "PG_USER"], "A", "PG_LOCKS lists granted and awaited locks."],
    ["s", "Which view lists the database users?", ["PG_USER", "PG_TABLES", "PG_STATS", "PG_PROC"], "A", "PG_USER (or PG_ROLES for all roles). PG_PROC lists functions."],
    ["s", "In which schema are the system catalogs?", ["pg_catalog", "public", "information", "sys_admin"], "A", "information_schema holds the SQL-standard views."],
    ["m", "Which of these are system views rather than base catalogs?", ["PG_STAT_ACTIVITY", "PG_SETTINGS", "PG_TABLES", "PG_CLASS"], "ABC", "PG_CLASS is a base catalog."]
  ]);

  add("og-partition", "Partitioned tables", [
    ["tf", "With `VALUES LESS THAN (100)`, the value 100 belongs to that partition.", false, "The bound is exclusive: 100 goes to the next partition."],
    ["tf", "An interval-partitioned table creates new partitions automatically when rows arrive beyond its last bound.", true, "Checked: inserting a later date created partition sys_p1."],
    ["tf", "Inserting a key that no partition covers in a range-partitioned table raises an error.", true, "\"inserted partition key does not map to any table partition\" (checked)."],
    ["tf", "Partition pruning lets a query skip partitions that can't hold matching rows.", true, "That's the main performance gain of partitioning."],
    ["s", "Where does the row go?", ["p2", "p1", "Error: no partition", "Both p1 and p2"], "A", "100 is not less than 100, so it goes to p2 (checked).",
      { code: "CREATE TABLE r1(id int) PARTITION BY RANGE (id)\n  (PARTITION p1 VALUES LESS THAN (100),\n   PARTITION p2 VALUES LESS THAN (200));\nINSERT INTO r1 VALUES (100);", group: "og-range-bound" }],
    ["s", "Using the same table r1 (p1 < 100, p2 < 200), what does `INSERT INTO r1 VALUES (250);` do?",
      ["ERROR: inserted partition key does not map to any table partition", "Creates a new partition automatically", "Puts the row in p2", "Silently drops the row"], "A",
      "Plain range partitioning doesn't create partitions. Add one first: `ALTER TABLE r1 ADD PARTITION p3 VALUES LESS THAN (300);`"],
    ["s", "Each row has a region code (east, west, north) and each region should get its own partition. Which method?", ["List", "Range", "Hash", "Interval"], "A", "List partitioning maps explicit values."],
    ["s", "You want rows spread evenly over 4 partitions and the key has no natural ranges. Which method?", ["Hash", "List", "Range", "Interval"], "A", "Hash spreads rows by the hash of the key."],
    ["s", "Sales are partitioned by month and old months must be removed quickly. Best way?",
      ["Drop or truncate the old month's partition", "DELETE … WHERE month < x on the whole table", "VACUUM FULL", "Rename the table"], "A", "Dropping a partition is instant compared with a big DELETE."],
    ["m", "Which are partitioning methods in openGauss?", ["Range", "Interval", "List", "Column"], "ABC", "Also Hash. Column is a storage format, not a partitioning method."],
    ["m", "Which are benefits of partitioning?",
      ["Queries can scan only the relevant partitions", "Old data can be removed by dropping a partition", "A problem in one partition affects less data", "It removes the need for backups"], "ABC", "You still need backups."]
  ]);

  add("og-highrisk", "High-risk operations", [
    ["tf", "`DELETE FROM orders;` without a WHERE clause deletes every row of orders.", true, "Always check the WHERE clause first."],
    ["tf", "Deleting files by hand in the data directory is a safe way to free disk space.", false, "It can corrupt the database or stop it from starting."],
    ["tf", "Before a big UPDATE, it's a good habit to run a SELECT with the same WHERE clause to see which rows will change.", true, "Preview first, and run it inside BEGIN … COMMIT if you can."],
    ["s", "Which is a high-risk operation?", ["Manually updating a system catalog", "SELECT * FROM pg_tables;", "\\dt", "SHOW port;"], "A", "The others only read.", { group: "og-catalog-edit" }],
    ["s", "What's the difference between DROP TABLE t and DELETE FROM t?",
      ["DROP removes the table itself; DELETE removes rows and keeps the table", "They do the same thing", "DELETE removes the table; DROP removes the rows", "DROP removes only the indexes"], "A", "DROP = object gone; DELETE = rows gone."],
    ["s", "Why is the record `host all all 0.0.0.0/0 trust` dangerous?",
      ["Anyone who can reach the server logs in without a password", "It only disables SSL", "It locks every account", "It only slows queries down"], "A", "trust skips authentication."],
    ["m", "Which of the following are high-risk?", ["TRUNCATE on a production table", "UPDATE without WHERE", "Removing files under the data directory", "SELECT count(*) FROM t"], "ABC", "A SELECT changes nothing."]
  ]);

  add("og-maint", "Mock extras", [
    ["s", "In openGauss, what does MOT stand for? (mock fill-in Q57)", ["Memory-Optimized Table", "Multi-Object Trigger", "Master Online Transaction", "Managed Output Table"], "A",
      "MOT is the memory-optimized storage engine for very high throughput."],
    ["s", "After many UPDATEs and DELETEs a table is full of dead row versions. Which command reclaims that space? (mock fill-in Q58)", ["VACUUM", "ANALYZE", "CHECKPOINT", "\\timing"], "A",
      "VACUUM cleans dead row versions; ANALYZE only gathers statistics."],
    ["tf", "The autovacuum process runs VACUUM and ANALYZE automatically, and it is on by default. (mock fill-in Q59)", true, "autovacuum = on (checked)."],
    ["tf", "ANALYZE collects statistics that the optimizer uses to choose execution plans.", true, "The results appear in PG_STATS."],
    ["tf", "On a fresh openGauss install, enable_wdr_snapshot is on by default.", false, "It's off (checked); turn it on before you need WDR reports.", { group: "og-wdr" }],
    ["s", "Which is a correctly written plan hint?",
      ["SELECT /*+ indexscan(t idx_t) */ * FROM t WHERE id = 5;", "SELECT * FROM t HINT indexscan WHERE id = 5;", "HINT SELECT * FROM t WHERE id = 5;", "SELECT * FROM t WHERE id = 5 /* indexscan */;"], "A",
      "Hints go in a `/*+ … */` comment right after the SELECT keyword."],
    ["s", "Which function recommends indexes for a single query?", ["gs_index_advise", "gs_dump", "pg_stat_activity", "to_char"], "A", "`SELECT * FROM gs_index_advise('SELECT …');`"],
    ["m", "Which statements are correct?",
      ["VACUUM FULL rewrites the table and returns space to the OS, but locks the table while it runs", "Plain VACUUM makes dead space reusable", "MOT keeps tables in memory", "VACUUM encrypts the table"], "ABC", "VACUUM has nothing to do with encryption."]
  ]);

  // ---------------------------------------------------------------- 5 · Import and export
  add("og-copy", "Import and export", [
    ["tf", "COPY reads and writes files on the database server, while \\copy uses files on the client machine running gsql.", true, "That's the key difference."],
    ["tf", "In text format, NULL is written as \\N by default.", true, "Checked: the NULL row came out as `2<TAB>\\N`."],
    ["tf", "CSV format uses a tab as its default delimiter.", false, "CSV uses a comma; text format uses a tab.", { group: "og-copy-delim" }],
    ["s", "gsql runs on your laptop and connects to a remote server. The CSV file is on your laptop. Which command loads it?",
      ["\\copy t FROM '/home/me/t.csv' WITH CSV", "COPY t FROM '/home/me/t.csv' WITH CSV", "gs_restore -f /home/me/t.csv", "gs_dump -t t"], "A",
      "COPY would look for /home/me/t.csv on the server."],
    ["s", "Table cp holds the rows (1, 'a') and (2, NULL). What is the last line of the file?", ["2,", "2,\\N", "2,NULL", "2;"], "A",
      "In CSV, NULL is written as an empty field (checked).", { code: "\\copy cp TO '/tmp/cp.csv' WITH CSV HEADER" }],
    ["s", "What format does COPY use when none is given?", ["text", "csv", "binary", "json"], "A", "text: tab-separated, NULL = \\N."],
    ["m", "Which statements are correct?",
      ["Text format: tab delimiter", "CSV format: comma delimiter", "CSV output can start with a header line", "\\copy is an SQL statement run by the server"], "ABC",
      "\\copy is a gsql meta-command run by the client."]
  ]);

  add("og-dump", "Import and export", [
    ["tf", "gs_dumpall can only produce plain-text SQL output.", true, "Load it back with gsql -f."],
    ["tf", "gs_restore can import a plain-text SQL file made by gs_dump.", false, "gs_restore reads custom, directory and tar archives. Plain SQL is run with gsql."],
    ["tf", "gs_dump blocks all other users' writes while it runs.", false, "gs_dump takes a consistent snapshot and doesn't block other users' reads or writes."],
    ["tf", "gs_dumpall also exports global objects such as roles and tablespaces.", true, "`-g` exports only those globals."],
    ["s", "Which gs_dump output format is the default?", ["Plain-text SQL (p)", "Custom (c)", "Directory (d)", "Tar (t)"], "A", "`gs_dump --help`: \"-F c|d|t|p … plain text (default)\"."],
    ["s", "You made /backup/db.dmp with `gs_dump -F c`. How do you load it?",
      ["gs_restore -d target /backup/db.dmp", "gsql -f /backup/db.dmp", "\\copy t FROM '/backup/db.dmp'", "gs_dumpall -r /backup/db.dmp"], "A", "Custom archives go through gs_restore."],
    ["s", "Which gs_dumpall option exports only the global objects (roles and tablespaces)?", ["-g", "-a", "-s", "-c"], "A", "-a data only, -s schema only, -c clean."],
    ["s", "Which gs_dump option exports only the definitions, without data?", ["-s", "-a", "-g", "-j"], "A", "-s = schema only; -a = data only."],
    ["s", "Which gs_dump option exports just one table?", ["-t", "-n", "-F", "-j"], "A", "-n exports one schema; -j sets parallel jobs."],
    ["s", "Which backup is best for a fast full copy of the whole instance?", ["A physical backup with gs_basebackup", "A logical backup with gs_dump -t", "\\copy of every table", "CREATE TABLE … AS"], "A",
      "Physical backup copies the data files directly."],
    ["m", "Which export → import pairs are right?", ["gs_dump -F p → gsql", "gs_dump -F c → gs_restore", "gs_dumpall → gsql", "gs_dump -F t → \\copy"], "ABC", "Tar archives also go through gs_restore."],
    ["m", "What can gs_dump export?", ["A whole database", "One schema (-n)", "One table (-t)", "All databases at once"], "ABC", "All databases at once = gs_dumpall."]
  ]);

  // ---------------------------------------------------------------- 6 · SQL basics
  add("og-sql-classes", "SQL basics", [
    ["tf", "GRANT and REVOKE are DCL statements.", true, "DCL controls access."],
    ["tf", "ALTER TABLE is a DML statement because it changes a table.", false, "It changes a table's **definition**, so it's DDL."],
    ["tf", "DROP TABLE removes the table's rows but keeps its definition.", false, "DROP removes the whole table. DELETE or TRUNCATE remove rows."],
    ["s", "Which statement is DDL?", ["CREATE INDEX idx ON t(id);", "INSERT INTO t VALUES (1);", "GRANT SELECT ON t TO u;", "UPDATE t SET a = 1;"], "A", "CREATE defines an object."],
    ["s", "Which statement is DCL?", ["REVOKE INSERT ON t FROM u;", "DELETE FROM t;", "CREATE VIEW v AS SELECT 1;", "ALTER TABLE t ADD c int;"], "A", "REVOKE takes a privilege back."],
    ["s", "Which statement is DML?", ["UPDATE t SET a = 1 WHERE id = 2;", "DROP TABLE t;", "CREATE SEQUENCE s;", "GRANT ALL ON t TO u;"], "A", "UPDATE changes rows."],
    ["m", "Which are DDL?", ["CREATE TABLE", "ALTER TABLE", "DROP VIEW", "INSERT"], "ABC", "INSERT is DML."],
    ["m", "Which are DML?", ["INSERT", "UPDATE", "DELETE", "GRANT"], "ABC", "GRANT is DCL."]
  ]);

  add("og-types", "Data types", [
    ["tf", "TINYINT in openGauss stores values from 0 to 255.", true, "Checked: 255 works; 256 and -1 give \"tinyint out of range\"."],
    ["tf", "NUMERIC(5,2) can store 1234.56.", false, "5 digits in total, 2 after the point: the largest value is 999.99."],
    ["tf", "In the default A compatibility, a DATE value also keeps the time of day.", true, "Checked: `cast('2024-05-06 13:45:10' AS date)` → 2024-05-06 13:45:10."],
    ["s", "What does this return?", ["ERROR: tinyint out of range", "0", "256", "-1"], "A", "TINYINT is 0–255.", { code: "SELECT 256::tinyint;" }],
    ["s", "In a UTF-8 database with default A compatibility, what happens?",
      ["ERROR: value too long: '中文' is 6 bytes", "It's stored: 2 characters fit in 3", "Only '中' is stored", "It's stored as NULL"], "A",
      "In A mode, VARCHAR(n) counts bytes. '中' (3 bytes) fits; '中文' doesn't (checked).", { code: "CREATE TABLE vc(c varchar(3));\nINSERT INTO vc VALUES ('中文');" }],
    ["s", "Which type stores an exact money amount such as 12345.67?", ["NUMERIC(10,2)", "REAL", "TINYINT", "BOOLEAN"], "A", "REAL is approximate; never use it for money."],
    ["s", "Which type stores fixed-length text padded with spaces?", ["CHAR(n)", "VARCHAR(n)", "TEXT", "CLOB"], "A", "VARCHAR and TEXT are variable length."],
    ["s", "Which type stores a length of time such as '21 days'?", ["INTERVAL", "DATE", "TIMESTAMP", "TINYINT"], "A", "`21 * interval '1 day'` = 21 days."],
    ["m", "Which are integer types?", ["SMALLINT", "INTEGER", "BIGINT", "REAL"], "ABC", "REAL is floating point."],
    ["m", "Which behaviours of the default A compatibility are correct?",
      ["'' IS NULL is true", "DATE keeps hours, minutes and seconds", "VARCHAR(n) limits bytes, not characters", "NULL = NULL is true"], "ABC",
      "NULL = NULL is NULL in every mode.", { group: "og-empty-null" }]
  ]);

  add("og-operators", "Functions and operators", [
    ["tf", "In openGauss, `SELECT 7/2;` returns 3.", false, "It returns 3.5: division keeps the fraction (checked)."],
    ["tf", "`5 BETWEEN 1 AND 5` is true.", true, "BETWEEN includes both ends."],
    ["tf", "In a LIKE pattern, _ matches exactly one character and % matches any number of characters.", true, "`'abc' LIKE 'a_c'` and `'abc' LIKE 'a%'` are both true."],
    ["s", "With NOT > AND > OR, how is `a OR b AND NOT c` evaluated?", ["(a OR b) AND (NOT c)", "NOT (a OR b AND c)", "a OR (b AND (NOT c))", "((NOT a) OR b) AND c"], "C",
      "NOT binds tightest, then AND, then OR.", { group: "og-precedence" }],
    ["s", "What does this return?", ["t", "f", "NULL", "An error"], "A", "AND first: false AND false = f; then true OR f = t (checked).",
      { code: "SELECT true OR false AND false;", group: "og-precedence" }],
    ["s", "What does this return?", ["111 and 101011", "101011 and 111", "001 and 110", "111 and 111"], "A", "`|` is bitwise OR; `||` concatenates (checked).",
      { code: "SELECT B'101' | B'011', B'101' || B'011';", group: "og-bit-ops" }],
    ["s", "What does this return?", ["1, 8, 5", "2, 6, 12.5", "1, 9, 5", "An error"], "A", "% is the remainder, ^ the power, |/ the square root (checked).",
      { code: "SELECT 7 % 3, 2^3, |/ 25;" }],
    ["s", "Which condition finds the rows whose email has no value? (mock fill-in Q60)", ["WHERE email IS NULL", "WHERE email = NULL", "WHERE email == NULL", "WHERE email <> NULL"], "A",
      "Comparing with = NULL gives NULL (unknown), so no row matches."],
    ["tf", "NULL = NULL returns true.", false, "It returns NULL (unknown). Use IS NULL."],
    ["m", "Which expressions evaluate to NULL?", ["TRUE AND NULL", "FALSE OR NULL", "NULL = NULL", "FALSE AND NULL"], "ABC", "FALSE AND anything is FALSE (checked)."],
    ["m", "Which are bit-string operators?", ["&", "|", "#", "%"], "ABC", "# is XOR. % is the numeric remainder."]
  ]);

  add("og-functions", "Functions and operators", [
    ["tf", "trunc(2.567, 2) returns 2.57.", false, "trunc cuts without rounding: 2.56. round(2.567, 2) is 2.57."],
    ["tf", "count(*) counts every row, while count(col) skips rows where col is NULL.", true, "With values 10, NULL, 20: count(*) = 3, count(x) = 2 (checked)."],
    ["tf", "In a UTF-8 database, lengthb('中文') returns 2.", false, "lengthb counts bytes: 6. length('中文') counts characters: 2."],
    ["s", "What does this return?", ["Gau", "Gauss", "nGa", "open"], "A", "Start at character 5 and take 3 characters (checked).", { code: "SELECT substr('openGauss', 5, 3);" }],
    ["s", "What does this return?", ["14", "5", "2", "3"], "A", "Start at position 3: the 1st 'or' is at 5 (corp-OR-ate), the 2nd at 14 (flo-OR) (checked).",
      { code: "SELECT instr('corporate floor', 'or', 3, 2);", group: "og-instr" }],
    ["s", "What does this return?", ["-3, -3, -2", "-2, -3, -2", "-3, -2, -3", "-2, -2, -2"], "A",
      "round goes away from zero at .5; floor goes down; ceil goes up (checked).", { code: "SELECT round(-2.5), floor(-2.5), ceil(-2.5);" }],
    ["s", "Column x holds 10, NULL and 20. What does this return?", ["3, 2, 15", "3, 3, 10", "2, 2, 15", "3, 2, 10"], "A",
      "avg ignores the NULL: (10 + 20) / 2 = 15 (checked).", { code: "SELECT count(*), count(x), avg(x) FROM agg;" }],
    ["s", "What does this return?", ["0, 3, two", "NULL, 3, other", "0, NULL, two", "0, 3, one"], "A",
      "nvl replaces NULL; coalesce takes the first non-NULL; decode maps 2 → 'two' (checked).", { code: "SELECT nvl(NULL, 0), coalesce(NULL, NULL, 3),\n       decode(2, 1, 'one', 2, 'two', 'other');" }],
    ["s", "What does this return?", ["2024-02-29 00:00:00", "2024-03-02 00:00:00", "2024-02-31", "An error"], "A",
      "add_months keeps you in the right month and uses its last day (checked).", { code: "SELECT add_months(date '2024-01-31', 1);" }],
    ["s", "2024-01-01 is a Monday. What does this return?", ["2024-01-08 00:00:00", "2024-01-01 00:00:00", "2024-01-02 00:00:00", "2024-01-07 00:00:00"], "A",
      "next_day returns the next Monday **after** the date (checked).", { code: "SELECT next_day(date '2024-01-01', 'monday');" }],
    ["s", "Which function converts a string to a timestamp using a format?", ["to_timestamp(text, text)", "to_char(int, text)", "numtoday(numeric)", "hextoraw(text)"], "A",
      "to_char goes the other way (to text).", { group: "og-to-ts" }],
    ["m", "Which functions return text?", ["to_char", "upper", "substr", "to_number"], "ABC", "to_number returns a number."],
    ["m", "Which statements are correct?",
      ["sysdate returns the current date and time", "last_day(d) returns the last day of d's month", "numtoday(2) returns an interval of 2 days", "floor(x) returns the smallest integer not less than x"], "ABC",
      "That's ceil. floor is the largest integer not greater than x.", { group: "og-last-day" }]
  ]);

  // ---------------------------------------------------------------- 7 · Users, privileges and community
  add("og-users", "User management", [
    ["tf", "A role created with CREATE ROLE can't log in unless it's given the LOGIN attribute.", true, "Checked: `role \"rr\" is not permitted to login`."],
    ["tf", "An ordinary user can change their own password without giving the old one.", false,
      "Checked: \"The old password can not be NULL, please input your old password with 'replace' grammar.\""],
    ["tf", "If VALID BEGIN and VALID UNTIL are both left out, the account has no time limit.", true, "No bounds = always valid.", { group: "og-valid" }],
    ["tf", "`DROP USER jack;` succeeds even when jack still owns tables.", false, "Checked: it fails until you use `DROP USER jack CASCADE;`."],
    ["s", "rose wants to change her own password. Which command works?",
      ["ALTER USER rose IDENTIFIED BY 'New@12345' REPLACE 'Old@12345';", "ALTER USER rose PASSWORD 'New@12345';", "SET PASSWORD rose = 'New@12345';", "UPDATE pg_authid SET rolpassword = 'New@12345';"], "A",
      "REPLACE gives the old password. Never edit pg_authid by hand."],
    ["s", "An employee will be away for 3 months but the account must stay. What's the best action?",
      ["ALTER USER jack ACCOUNT LOCK;", "DROP USER jack CASCADE;", "REVOKE ALL ON ALL TABLES FROM PUBLIC;", "Delete jack's files from the data directory"], "A",
      "Locking blocks login and keeps everything; `ACCOUNT UNLOCK` reverses it."],
    ["s", "How was rr most likely created?",
      ["CREATE ROLE rr PASSWORD 'Gauss@123';", "CREATE USER rr PASSWORD 'Gauss@123';", "CREATE USER rr SYSADMIN PASSWORD 'Gauss@123';", "ALTER USER rr ACCOUNT UNLOCK;"], "A",
      "CREATE ROLE gives NOLOGIN by default (checked).", { code: "$ gsql -d postgres -U rr -W 'Gauss@123'\ngsql: FATAL:  role \"rr\" is not permitted to login" }],
    ["s", "Which attribute lets a user create databases?", ["CREATEDB", "CREATEROLE", "AUDITADMIN", "INHERIT"], "A", "CREATEROLE lets a user create roles."],
    ["s", "How do you limit jack to at most 10 concurrent sessions?",
      ["ALTER USER jack CONNECTION LIMIT 10;", "ALTER USER jack VALID UNTIL 10;", "GRANT 10 TO jack;", "ALTER USER jack ACCOUNT LOCK 10;"], "A", "CONNECTION LIMIT caps the user's sessions."],
    ["m", "What does `CREATE USER jack PASSWORD 'Gauss@123';` do?",
      ["Creates a role that can log in", "Creates a schema named jack", "Checks the password against the complexity policy", "Makes jack a system administrator"], "ABC",
      "SYSADMIN must be given explicitly."],
    ["m", "Which are user-management commands?", ["CREATE USER", "ALTER USER … ACCOUNT LOCK", "DROP USER … CASCADE", "TRUNCATE USER"], "ABC", "TRUNCATE is for tables."]
  ]);

  add("og-privileges", "User management", [
    ["tf", "A privilege granted to PUBLIC is available to every role.", true, "PUBLIC means all roles, so be careful with it.", { group: "og-public" }],
    ["tf", "WITH GRANT OPTION lets the grantee grant the same privilege to others.", true, "e.g. `GRANT SELECT ON t TO jack WITH GRANT OPTION;`"],
    ["tf", "The owner of a table must be granted SELECT on it before reading it.", false, "The owner has all privileges on its own objects."],
    ["s", "Which keyword in GRANT and REVOKE means \"all roles\"? (mock fill-in Q56)", ["PUBLIC", "ALL", "EVERYONE", "DEFAULT"], "A",
      "`GRANT SELECT ON t TO PUBLIC;` (ALL means all privileges, not all roles).", { group: "og-public" }],
    ["s", "20 analysts need the same read access to 30 tables. What's the easiest way?",
      ["Create a role, grant SELECT to the role, then grant the role to the analysts", "Run 600 separate GRANTs", "Make every analyst a system administrator", "Grant SELECT to PUBLIC"], "A",
      "Roles turn user privilege management into role privilege management."],
    ["s", "Which command takes back jack's INSERT privilege on t?", ["REVOKE INSERT ON t FROM jack;", "GRANT INSERT ON t TO jack;", "DROP INSERT ON t;", "DELETE PRIVILEGE INSERT FROM jack;"], "A", "GRANT … TO / REVOKE … FROM."],
    ["m", "Which are privileges you can grant on a table?", ["SELECT", "INSERT", "UPDATE", "LOGIN"], "ABC", "LOGIN is a user attribute, not a table privilege."],
    ["m", "To read rose.sales, what does jack need?", ["USAGE on schema rose", "SELECT on rose.sales", "SYSADMIN", "CREATEROLE"], "AB", "Schema USAGE plus table SELECT; no admin rights.", { group: "og-usage" }]
  ]);

  add("og-community", "Community", [
    ["tf", "Work in the openGauss community is organized into SIGs (Special Interest Groups).", true, "Each SIG looks after a technical area and its repositories."],
    ["tf", "Only Huawei employees may submit code to openGauss.", false, "Anyone may contribute after signing the CLA."],
    ["tf", "Before contributing code to openGauss you sign the CLA (Contributor License Agreement).", true, "Then fork, change, and open a Pull Request on Gitee."],
    ["s", "What is the open source license of openGauss?", ["Mulan PSL v2", "GPL v3", "Apache 2.0", "Proprietary"], "A", "Mulan PSL v2 is permissive.", { group: "og-license" }],
    ["s", "Where is openGauss's source code hosted?", ["Gitee", "Only on a CD from Huawei", "SourceForge only", "It isn't published"], "A", "e.g. gitee.com/opengauss/openGauss-server."],
    ["s", "What is a SIG in the openGauss community?",
      ["A Special Interest Group responsible for a technical area", "A security inspection gateway", "A SQL index generator", "A signal sent to the server"], "A", "SIGs own technical areas; the Technical Committee oversees them."],
    ["s", "How do you submit a code change?",
      ["Fork the repository on Gitee and open a Pull Request for review", "Email a zip file to Huawei", "Edit the code on the release server", "Post it only in the forum"], "A", "CI checks and committer review come before merging."],
    ["m", "Which count as contributions?", ["Submitting code", "Improving documentation", "Reporting issues", "Only downloading the installer"], "ABC", "Using it is fine, but it isn't a contribution."],
    ["m", "Where can you learn about openGauss?", ["opengauss.org documentation and courses", "The Gitee repositories", "The community forum and meetups", "Editing system catalogs on a production server"], "ABC",
      "Never experiment on production catalogs."]
  ]);

  // Outline check (2026-12-23): "Access control" (connection control) and "development tools for connecting".
  add("og-access", "Access control", [
    ["s", "User u1 was created with `CONNECTION LIMIT 1` and already has a session open. What happens when u1 opens a second one?",
      ["It succeeds, and the first session is closed", "It waits until the first session ends", "It is refused: FATAL: too many connections for role \"u1\"", "It succeeds, because the limit only counts remote sessions"], "C",
      "Checked on openGauss 7.0. The limit counts the user's sessions at the same time."],
    ["s", "Which catalog column shows a user's connection limit?", ["datconnlimit in pg_database", "rolconnlimit in pg_roles", "max_connections in pg_settings", "rolcanlogin in pg_roles"], "B",
      "datconnlimit is the per-database limit, max_connections the server-wide total, rolcanlogin whether the role may log in at all."],
    ["tf", "A connection limit of -1 means there is no limit.", true,
      "-1 is the default for new users and databases (checked in pg_roles.rolconnlimit and pg_database.datconnlimit). `ALTER USER u1 CONNECTION LIMIT -1;` removes a limit."],
    ["s", "Which statement limits the database sales to 50 sessions at a time?",
      ["ALTER USER sales CONNECTION LIMIT 50;", "SET max_connections = 50;", "GRANT CONNECT ON DATABASE sales TO PUBLIC;", "ALTER DATABASE sales CONNECTION LIMIT 50;"], "D",
      "One more gives FATAL: too many connections for database \"sales\" (checked). `ALTER DATABASE sales WITH CONNECTION LIMIT 50;` works too."],
    ["s", "You raise max_connections with gs_guc. When does the new value take effect?",
      ["Immediately, for new sessions", "After the database is restarted", "After gs_guc reload", "When statistics are next collected"], "B",
      "max_connections is a postmaster parameter (checked in pg_settings.context), like port and ssl."],
    ["s", "What is sysadmin_reserved_connections for?",
      ["It keeps some connection slots for administrators, so they can still log in when the server is full", "It limits how many administrator accounts may exist", "It reserves memory for the system catalogs", "It sets how many failed logins lock an administrator"], "A",
      "It was 3 in the openGauss 7.0 image. Ordinary users share what's left of max_connections."],
    ["tf", "session_timeout closes a client session that has been idle longer than the set time; 0 turns this off.", true,
      "The documentation gives 10 min as the default; the Docker image used for checking had 0. It frees slots held by forgotten sessions."],
    ["s", "A client opens a connection but never finishes the password exchange. Which parameter decides how long the server waits before dropping it?",
      ["session_timeout", "password_lock_time", "authentication_timeout", "statement_timeout"], "C",
      "60 s by default (checked). session_timeout is for idle sessions after login; password_lock_time is how long a locked account stays locked."],
    ["m", "Which of the following limit how many sessions can be open?",
      ["max_connections", "CONNECTION LIMIT on a user", "password_lock_time", "CONNECTION LIMIT on a database"], "ABD",
      "password_lock_time is how long an account stays locked after too many wrong passwords."],
    ["s", "Which driver interface is made for Java applications that connect to openGauss?", ["ODBC", "JDBC", "psycopg2", "gs_dump"], "B",
      "ODBC and libpq serve C/C++ and many tools, psycopg2 serves Python; gs_dump is an export tool, not a driver."],
    ["m", "Which can you use to connect to an openGauss database and run SQL?",
      ["gsql (command-line terminal)", "Data Studio (graphical client)", "gs_checkos", "A JDBC or ODBC driver inside an application"], "ABD",
      "gs_checkos checks OS settings before installation; it doesn't connect to a database."]
  ]);
})();

// Balance pass (2026-12-23): more "false" true/false questions, more "which is NOT / false" questions, and
// multiple-answer questions with 2 of 4, 4 of 4 or 2 to 4 of 5 right options. Ids: og-bal-<lesson>-<type><n>.
(function () {
  var bank = window.BANK.openGauss, count = {}, area = {};
  bank.forEach(function (q) { if (q.lesson && !area[q.lesson]) area[q.lesson] = q.area; });
  function add(lesson, items) {
    if (!area[lesson]) throw new Error("openGauss: no area for lesson " + lesson);
    items.forEach(function (it) {
      var t = it[0], key = "og-bal-" + lesson.replace(/^og-/, "") + "-" + t;
      count[key] = (count[key] || 0) + 1;
      var q = { id: key + count[key], type: t === "s" ? "single" : t === "m" ? "multi" : "tf", area: area[lesson], lesson: lesson, q: it[1] };
      if (t === "tf") { q.answer = it[2]; q.why = it[3]; }
      else { q.options = it[2]; q.answer = it[3]; q.why = it[4]; }
      bank.push(q);
    });
  }

  add("og-architecture", [
    ["m", "Which statements about openGauss are true?",
      ["It is multi-threaded: one server process with many threads", "It starts a separate OS process for every client connection", "A standby keeps a copy of the data by replaying the primary's WAL", "It is a NoSQL key-value store"], "AC",
      "PostgreSQL is the one with a process per connection. openGauss is a relational (SQL) database."]
  ]);
  add("og-install", [
    ["m", "Which are used in an openGauss enterprise installation?",
      ["gs_preinstall", "gs_install", "An XML file describing the cluster", "gs_dump", "gs_restore"], "ABC",
      "gs_preinstall (as root) prepares the environment, gs_install (as omm) installs using the XML file. gs_dump and gs_restore are for logical backup."],
    ["tf", "gs_install is run as root, and gs_preinstall as the database user omm.", false,
      "The other way round: gs_preinstall runs as root (it creates omm and sets OS parameters), gs_install runs as omm."]
  ]);
  add("og-db-ts", [
    ["tf", "A tablespace that still contains objects can be dropped with DROP TABLESPACE.", false,
      "The tablespace must be empty first (checked): move or drop its tables and indexes."],
    ["tf", "In openGauss you can create a database from template1 with `CREATE DATABASE d TEMPLATE template1;`.", false,
      "openGauss only accepts template0 (checked: the error says it \"just support template0\")."],
    ["m", "Which statements about tablespaces are true?",
      ["pg_default and pg_global exist by default", "A tablespace that still holds objects can't be dropped", "One table can be stored in several tablespaces at the same time", "A tablespace belongs to a schema"], "AB",
      "A tablespace is a directory on disk shared by the whole instance, not part of a schema. A table (or a partition) lives in one tablespace."]
  ]);
  add("og-schema", [
    ["s", "Which statement about schemas is false?",
      ["CREATE USER also creates a schema with the same name", "search_path is \"$user\",public by default", "Two schemas can each contain a table with the same name", "One schema can belong to two databases at the same time"], "D",
      "A schema lives inside one database. The first three were checked on openGauss 7.0."],
    ["s", "Which object is NOT stored inside a schema?",
      ["A table", "A view", "A sequence", "A tablespace"], "D",
      "Tablespaces (like users and databases) belong to the whole instance."]
  ]);
  add("og-users", [
    ["tf", "CREATE ROLE makes an account that can log in, exactly like CREATE USER.", false,
      "A role made with CREATE ROLE has no LOGIN (checked: \"not permitted to login\"). CREATE USER = CREATE ROLE + LOGIN, plus a schema of the same name."],
    ["s", "Which statement about users and roles is false?",
      ["CREATE USER gives the new user the LOGIN attribute", "A role can be granted to a user", "DROP USER needs CASCADE if the user still owns objects", "Users change their own password with ALTER USER u PASSWORD 'new', without giving the old one"], "D",
      "Your own password needs `ALTER USER u IDENTIFIED BY 'new' REPLACE 'old'` (checked: the old one is required)."],
    ["m", "Which statements create a user who can log in?",
      ["CREATE USER u1 PASSWORD 'Gauss@123';", "CREATE ROLE u1 LOGIN PASSWORD 'Gauss@123';", "CREATE ROLE u1 PASSWORD 'Gauss@123';", "CREATE SCHEMA u1;"], "AB",
      "Without LOGIN, a role can't connect (checked)."],
    ["m", "Which are shared by the whole instance rather than stored in one database?",
      ["Users and roles", "Tablespaces", "Tables", "Schemas"], "AB",
      "That's why `gs_dumpall -g` exports these global objects separately from each database's contents."]
  ]);
  add("og-password", [
    ["tf", "After 10 wrong passwords, an openGauss account is locked for one hour by default.", false,
      "password_lock_time is 1 day by default (checked). failed_login_attempts is 10."],
    ["s", "Which statement about the default password policy is false?",
      ["A password needs at least 8 characters", "It needs at least 3 of the 4 kinds: upper case, lower case, digits, special characters", "A password is valid for 90 days", "You can reuse an old password right after changing it"], "D",
      "password_reuse_time is 60 days: an old password can't be reused within that time (checked)."]
  ]);
  add("og-access", [
    ["s", "Which statement about connection limits is false?",
      ["A change to max_connections needs a restart", "A limit of -1 means no limit", "CONNECTION LIMIT can be set for a single user", "A user's CONNECTION LIMIT can only be set when the user is created"], "D",
      "ALTER USER u1 CONNECTION LIMIT 5; changes it later (checked)."],
    ["m", "Which error messages tell you a connection limit was reached?",
      ["too many connections for role \"u1\"", "too many connections for database \"d1\"", "The account has been locked.", "permission denied for schema public"], "AB",
      "All four messages are real (checked), but the last two come from a locked account and a missing privilege."]
  ]);
  add("og-hba", [
    ["m", "Which METHODs in pg_hba.conf decide without checking any password?",
      ["trust", "reject", "sha256", "md5"], "AB",
      "trust lets the client in, reject always refuses. sha256 and md5 check a password."]
  ]);
  add("og-remote-ssl", [
    ["m", "Which parameters need a database restart after you change them?",
      ["port", "max_connections", "ssl", "failed_login_attempts", "password_lock_time"], "ABC",
      "port, max_connections and ssl are postmaster parameters (checked). The account-lock settings take effect with a reload."]
  ]);
  add("og-gsql", [
    ["s", "Which gsql meta-command is paired with the wrong job?",
      ["\\l: list databases", "\\du: list users and roles", "\\dt: list tables", "\\dn: list indexes"], "D",
      "\\dn lists schemas (namespaces). Indexes are \\di."]
  ]);
  add("og-copy", [
    ["s", "Which statement about exporting with \\copy is false?",
      ["Text format separates columns with a tab by default", "CSV format separates columns with a comma", "Text format writes NULL as \\N", "CSV format writes NULL as \\N"], "D",
      "CSV writes NULL as an empty field (checked)."],
    ["m", "Which statements about COPY and \\copy are true?",
      ["\\copy reads and writes files on the client machine", "COPY ... TO/FROM a file reads and writes files on the database server", "\\copy needs administrator rights", "COPY is a gsql meta-command"], "AB",
      "\\copy is the gsql meta-command and works for any user with privileges on the table. COPY to a server file is for administrators: an ordinary user is refused with the hint \"Anyone can COPY to stdout or from stdin. gsql's \\copy command also works for anyone.\" (checked)"]
  ]);
  add("og-dump", [
    ["tf", "gs_dump's default output format is the custom format (-F c).", false,
      "The default is plain SQL text (-F p), checked. Plain dumps are restored with gsql -f; the others with gs_restore."],
    ["s", "Which statement about logical backup is false?",
      ["gs_dump exports one database", "gs_dumpall exports all databases plus global objects such as users", "gs_restore restores custom, directory and tar dumps", "gs_restore restores a plain-text (.sql) dump"], "D",
      "A plain-text dump is just SQL: run it with `gsql -d db -f dump.sql`. gs_restore refuses it: \"input file appears to be a text format dump. Please use gsql.\" (checked)"],
    ["m", "Which gs_dump output formats can gs_restore read?",
      ["Custom (-F c)", "Directory (-F d)", "Tar (-F t)", "Plain text (-F p)", "A CSV file made with \\copy"], "ABC",
      "Plain text is SQL for gsql; a CSV file is loaded with COPY or \\copy."]
  ]);
  add("og-highrisk", [
    ["tf", "In openGauss, TRUNCATE can never be rolled back.", false,
      "Inside a transaction (BEGIN … ROLLBACK) a TRUNCATE is undone (checked). Once committed it's final, so treat it as high-risk."]
  ]);
  add("og-partition", [
    ["tf", "In an interval-partitioned table, inserting a value beyond the last partition fails.", false,
      "Interval partitioning creates the missing partition automatically (checked: sys_p1). A plain range table without interval does fail."],
    ["s", "Which statement about partitioned tables is false?",
      ["A range partition's VALUES LESS THAN bound is exclusive", "Interval partitioning creates new partitions automatically", "Without interval, a row beyond every range partition is rejected", "You must query each partition by name; a SELECT on the table itself fails"], "D",
      "You query the partitioned table as usual; openGauss reads only the partitions it needs (partition pruning)."]
  ]);
  add("og-sql-classes", [
    ["s", "Which statement is NOT DDL?",
      ["CREATE TABLE", "ALTER TABLE", "DROP INDEX", "SELECT"], "D",
      "SELECT works with rows; openGauss lists it under DML."],
    ["m", "Which are DCL statements?",
      ["GRANT", "REVOKE", "SELECT", "CREATE"], "AB",
      "DCL controls access. SELECT is DML; CREATE is DDL."]
  ]);
  add("og-types", [
    ["tf", "VARCHAR(3) counts characters, so the two Chinese characters '中文' fit in it.", false,
      "In openGauss's default mode VARCHAR(n) counts bytes; each of these characters takes 3 bytes in UTF-8, so '中文' is rejected (checked)."],
    ["s", "Which statement about openGauss data types is false?",
      ["TINYINT stores 0 to 255", "In the default (A) mode, DATE also keeps a time of day", "BOOLEAN stores true or false", "NUMERIC is an approximate floating-point type"], "D",
      "NUMERIC (DECIMAL) is exact: use it for money. REAL and DOUBLE PRECISION are approximate."],
    ["m", "Which values can a TINYINT column store?",
      ["0", "255", "-1", "256"], "AB",
      "openGauss TINYINT is unsigned, 0 to 255 (checked)."]
  ]);
  add("og-operators", [
    ["tf", "In openGauss, 7/2 returns 3 because both numbers are integers.", false,
      "The / operator returns 3.5 here; div(7, 2) returns 3 (both checked)."],
    ["m", "Which are true in openGauss's default (A) compatibility mode?",
      ["'' IS NULL is true", "'a' || NULL returns 'a'", "NULL = NULL is true", "count(*) skips rows that contain NULL"], "AB",
      "NULL = NULL is NULL (unknown), not true; use IS NULL. count(*) counts every row; count(column) skips NULLs (checked)."]
  ]);
  add("og-functions", [
    ["tf", "round(-2.5) returns -2 in openGauss.", false,
      "It rounds half away from zero: round(-2.5) = -3 and round(2.5) = 3 (checked)."],
    ["tf", "count(col) also counts the rows where col is NULL.", false,
      "count(col) counts non-NULL values only; count(*) counts every row (checked: 3 rows with one NULL → 2 and 3)."],
    ["m", "Which expressions return 3?",
      ["ceil(2.1)", "floor(3.9)", "round(2.5)", "trunc(3.9)", "round(2.4)"], "ABCD",
      "round(2.4) = 2. ceil goes up, floor goes down, trunc cuts the decimals off (checked)."],
    ["m", "Which of these functions exist in openGauss 7.0?",
      ["nvl", "coalesce", "nvl2", "months_between", "nullif"], "ABE",
      "Checked: nvl, coalesce and nullif work; nvl2 and months_between give \"function does not exist\"."]
  ]);
  add("og-tables", [
    ["m", "Which statements about sequences are true?",
      ["A sequence with START 10 INCREMENT 5 returns 10, then 15", "A serial column creates a sequence for you", "nextval returns the same number on every call", "A sequence can only count up by 1"], "AB",
      "Checked on openGauss 7.0. nextval moves the sequence on each call; INCREMENT can be any non-zero number, even negative."]
  ]);
  add("og-community", [
    ["m", "Which statements about the openGauss community are true?",
      ["openGauss uses the Mulan PSL v2 license", "Its source code is on Gitee", "SIGs (Special Interest Groups) own technical areas", "You sign the CLA before contributing code", "Only Huawei employees may submit code"], "ABCD",
      "Anyone who signs the CLA can contribute: code, documentation, issues, reviews."]
  ]);
})();
