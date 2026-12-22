// Visual lessons for openGauss (Preliminary Stage = HCIA items of the 2026-2027 outline).
// The block types are described at the top of js/visual.js.
// SQL results shown here were run on openGauss 7.0 (default A = Oracle-style compatibility).
window.CHAPTERS = (window.CHAPTERS || []).concat([
  { id: "og1", dir: "openGauss", title: "1 · What openGauss is" },
  { id: "og2", dir: "openGauss", title: "2 · Installation and deployment" },
  { id: "og3", dir: "openGauss", title: "3 · Connecting and access control" },
  { id: "og4", dir: "openGauss", title: "4 · Databases and objects" },
  { id: "og5", dir: "openGauss", title: "5 · Import and export" },
  { id: "og6", dir: "openGauss", title: "6 · SQL basics" },
  { id: "og7", dir: "openGauss", title: "7 · Users, privileges and community" }
]);
window.LESSONS = window.LESSONS || {};
[
  // ================================================================ 1 · What openGauss is
  { id: "og-overview", ch: "og1", title: "openGauss in one picture", blocks: [
    { t: "p", text: "**openGauss** is an open source **relational** database (RDBMS) led by Huawei. It was open sourced on **30 June 2020**, its code is on **Gitee**, and its license is **Mulan PSL v2**. The kernel started from PostgreSQL 9.2.4 and was heavily reworked." },
    { t: "cards", cols: 4, items: [
      ["Fast", "High performance", "multi-core concurrency, NUMA-aware, SQL bypass, Kunpeng optimization", 1],
      ["Always on", "High availability", "primary/standby with WAL replication", 2],
      ["Safe", "High security", "access control, encryption, audit", 6],
      ["Smart", "Easy O&M", "AI tuning and diagnosis: WDR, index advisor", 4]] },
    { t: "compare", cols: ["", "openGauss", "PostgreSQL"], rows: [
      ["How it runs", "one process, **many threads** (+ thread pool)", "one process per connection"],
      ["Default SQL style", "**A** = Oracle-like (`''` is NULL, DATE has a time)", "PostgreSQL"],
      ["Who leads it", "openGauss community (Huawei started it)", "PostgreSQL community"]] },
    { t: "tip", text: "Exam keywords for openGauss features: **multi-core concurrency control**, **Kunpeng hardware optimization**, **SQL bypass** fast engine, primary/standby HA, AI-based O&M." }
  ], key: ["Open source relational DB, open sourced 30 June 2020, Mulan PSL v2, code on Gitee.", "Multi-threaded (not one process per connection).", "Default compatibility A (Oracle-like)."] },

  { id: "og-concepts", ch: "og1", title: "Basic concepts: instance, database, schema, transaction", blocks: [
    { t: "stack", layers: [
      ["Instance", "the running server: its threads + shared memory", 7],
      ["Database", "an isolated set of objects; a session connects to ONE database", 1],
      ["Schema", "a namespace inside a database (public, jack, …)", 2],
      ["Objects", "tables · indexes · views · sequences · functions", 3]], caption: "Logical order: instance → database → schema → object. A table's full name is schema.table." },
    { t: "cards", cols: 4, items: [
      ["A", "Atomicity", "all of a transaction or none of it", 1],
      ["C", "Consistency", "from one valid state to another", 2],
      ["I", "Isolation", "concurrent transactions don't see each other's half-done work", 3],
      ["D", "Durability", "once committed, it survives a crash", 4]] },
    { t: "compare", cols: ["Term", "Meaning"], rows: [
      ["Tablespace", "a **directory** on disk where object files are stored"],
      ["Data block (page)", "**8 KB**, the basic unit the database reads and writes"],
      ["WAL (xlog)", "write-ahead log: changes are logged **before** data files change; used for crash recovery and replication"],
      ["Storage page", "physical storage, **not** a database object"]] }
  ], key: ["Instance → database → schema → object.", "ACID = Atomicity, Consistency, Isolation, Durability.", "Indexes, tables, views, functions are objects; a storage page is not."] },

  { id: "og-architecture", ch: "og1", title: "Physical architecture: the parts of a deployment", tricky: true, blocks: [
    { t: "stack", layers: [
      ["Applications and clients", "gsql, Data Studio, JDBC / ODBC drivers", 7],
      ["OM (Operation Manager)", "install, start/stop, status, upgrade (gs_om …)", 4],
      ["CM (Cluster Manager)", "watches instances, handles switchover (optional)", 5],
      ["openGauss server: primary + standby DNs", "stores data, runs SQL, returns results", 1],
      ["Storage", "local disks: data files, WAL", 3]], caption: "openGauss itself is centralized: every node holds a full copy; the standbys replay the primary's WAL." },
    { t: "split", cols: [
      { h: "Centralized openGauss", c: 1, blocks: [{ t: "p", text: "One **primary** (read/write) and one or more **standbys** (replay WAL, can serve reads). No CN or GTM." }] },
      { h: "Distributed cluster (asked in the mock)", c: 4, blocks: [{ t: "cards", cols: 2, items: [
        ["CN", "Coordinator", "takes client requests, splits the task, sends pieces to DNs", 1],
        ["DN", "Data node", "stores data, runs the pieces, returns results to the CN", 2],
        ["GTM", "Global transaction manager", "global transaction IDs, snapshots, timestamps, sequences", 3],
        ["OM / CM", "Management", "tools for O&M and configuration", 7]] }] }] },
    { t: "tip", text: "Mock trap: \"stores service data, executes query tasks and returns results to CNs\" = **DN**. \"Receives requests and distributes task fragments\" = **CN**." }
  ], key: ["DN stores data and executes queries; CN coordinates; GTM keeps global transaction info.", "OM = operation management tools; CM = cluster monitoring.", "openGauss is multi-threaded and centralized (primary/standby)."] },

  { id: "og-logical", ch: "og1", title: "Logical storage: from tablespace down to a row", tricky: true, blocks: [
    { t: "tree", items: [
      [0, "Tablespace", "a directory; can hold files of several databases", 7],
      [1, "Database", "its objects can be spread over several tablespaces", 1],
      [2, "Data file segment", "normally one file per table; a new file every 1 GB", 2],
      [3, "Table", "belongs to ONE database and ONE tablespace", 3],
      [4, "Block (page)", "8 KB, the basic unit of storage", 4],
      [5, "Row", "a record inside a block", 5]] },
    { t: "compare", cols: ["Rule", "True?"], rows: [
      ["A table belongs to exactly one database", "yes"],
      ["A table's data files are in one tablespace", "yes"],
      ["One tablespace can serve several databases", "yes"],
      ["A table bigger than 1 GB stays in one data file", "no"],
      ["The default block size is 8 KB", "yes"]] }
  ], key: ["Tablespace ⊃ database objects ⊃ data files (1 GB pieces) ⊃ 8 KB blocks ⊃ rows.", "A table lives in one database and one tablespace."] },

  // ================================================================ 2 · Installation and deployment
  { id: "og-install", ch: "og2", title: "Enterprise installation, step by step", tricky: true, blocks: [
    { t: "flow", label: "Install order", steps: [
      ["Prepare the OS", "openEuler / CentOS, x86 or Arm; firewall, SELinux, time zone, locale", 7],
      ["Upload + unpack", "the openGauss package", 7],
      ["Write the XML", "cluster name, hosts, IPs, data dirs, ports", 3],
      ["gs_preinstall", "as **root**: creates omm + dbgrp, sets env and OS parameters, SSH trust", 1],
      ["gs_install", "as **omm**: installs, initializes, starts", 2],
      ["Check", "gs_om -t status · gsql -d postgres -p PORT -r", 5]], arrows: ["", "", "", "", ""] },
    { t: "compare", cols: ["Tool", "Run as", "Job"], rows: [
      ["gs_checkos", "root", "check OS parameters before installing"],
      ["gs_preinstall", "root", "prepare the environment"],
      ["gs_install", "omm", "install and initialize"],
      ["gs_uninstall", "omm", "remove the database"],
      ["gs_postuninstall", "root", "clean up what gs_preinstall set up"]], hi: 1 },
    { t: "cards", cols: 3, items: [
      ["Enterprise", "XML + gs_preinstall + gs_install", "single node or primary/standby", 1],
      ["Simplified (lite)", "install.sh", "one package, quick single node for learning", 2],
      ["Docker image", "docker run …", "quick test; listens on 5432", 3]] },
    { t: "tip", text: "The install creates the **initial user**: same name as the OS install user (e.g. `omm`), all privileges, and it is **not allowed to log in remotely**." }
  ], key: ["gs_preinstall (root) before gs_install (omm).", "gs_uninstall (omm) before gs_postuninstall (root).", "Initial user = OS install user's name, superuser, no remote login."] },

  { id: "og-ha", ch: "og2", title: "Primary/standby high availability", blocks: [
    { t: "flow", label: "How a standby keeps up", steps: [
      ["Client writes", "INSERT / UPDATE …", 7],
      ["Primary", "writes WAL first", 1],
      ["WAL stream", "sent over the network", 3],
      ["Standby", "replays WAL; read-only", 2]], arrows: ["", "", ""] },
    { t: "compare", cols: ["", "Synchronous", "Asynchronous"], rows: [
      ["Commit returns when", "the standby has the WAL too", "the primary alone has it"],
      ["Data loss if the primary dies", "none", "the newest transactions may be lost"],
      ["Speed", "a little slower", "faster"]] },
    { t: "cards", cols: 4, items: [
      ["Primary", "read + write", "one per cluster", 1],
      ["Standby", "replays WAL", "can take over", 2],
      ["Cascaded standby", "gets WAL from a standby", "eases load on the primary", 3],
      ["Switchover / failover", "planned swap / primary failed", "gs_ctl switchover · failover", 6]] },
    { t: "code", title: "Check HA state", term: true, lines: [["gs_om -t status --detail", "whole cluster", 1], ["gs_ctl query -D /opengauss/data", "one instance: role, sync state, WAL position", 2]] }
  ], key: ["Primary sends WAL; standbys replay it.", "Synchronous = no loss but slower; asynchronous = faster but may lose the latest commits.", "Switchover is planned; failover happens after the primary fails."] },

  { id: "og-lifecycle", ch: "og2", title: "Upgrade and uninstall", blocks: [
    { t: "compare", cols: ["", "In-place upgrade", "Gray (rolling) upgrade"], rows: [
      ["Service during upgrade", "stopped", "stays online"],
      ["How", "all nodes at once", "node by node"],
      ["Tool", "gs_upgradectl", "gs_upgradectl"]] },
    { t: "flow", label: "Upgrade", steps: [["gs_upgradectl -t auto-upgrade", "do the upgrade", 1], ["check the service", "", 7], ["-t commit-upgrade", "make it final", 2]], arrows: ["", ""] },
    { t: "tip", text: "Not happy before committing? `gs_upgradectl -t auto-rollback` goes back. After **commit-upgrade** there's no rollback." },
    { t: "flow", label: "Uninstall", steps: [["Back up data you need", "", 7], ["gs_uninstall --delete-data", "as omm: stop + remove DB (and data)", 6], ["gs_postuninstall", "as root: remove omm user, env, preinstall settings", 3]], arrows: ["", ""] }
  ], key: ["In-place = downtime; gray = rolling, online.", "Rollback only before commit-upgrade.", "gs_uninstall, then gs_postuninstall."] },

  { id: "og-tools", ch: "og2", title: "Server tools vs client tools", tricky: true, blocks: [
    { t: "compare", cols: ["Tool", "What it's for"], rows: [
      ["gs_om", "cluster O&M: start, stop, status, query static config, replace SSL certs (`-t cert`)"],
      ["gs_ctl", "one instance: start, stop, restart, reload, query, switchover, failover, build"],
      ["gs_guc", "**change configuration parameters** (set / reload / check)"],
      ["gs_check", "all-round health check of the database and its environment"],
      ["gs_checkos", "check the OS before installing"],
      ["gs_checkperf", "performance: host, node (CPU, memory, I/O), session/process"],
      ["gs_collector", "collect logs and diagnostic info after a fault"],
      ["gs_dump · gs_dumpall · gs_restore", "logical export / import"],
      ["gs_basebackup · gs_probackup", "physical backup"]] },
    { t: "split", cols: [
      { h: "Client tools", c: 2, blocks: [{ t: "p", text: "`gsql` (command line), **Data Studio** (GUI), JDBC / ODBC drivers." }] },
      { h: "Server tools", c: 1, blocks: [{ t: "p", text: "Everything named `gs_…` in the table, run on the database host." }] }] },
    { t: "tip", text: "Mock traps: `gsql` is **not** a server tool; changing the config file is **gs_guc**, not gs_om; **transaction statistics** are not a node-level item of gs_checkperf." }
  ], key: ["gsql = client; gs_* = server tools.", "gs_guc changes parameters; gs_om runs the cluster; gs_ctl runs one instance.", "gs_checkos = OS check; gs_collector = collect logs."] },

  // ================================================================ 3 · Connecting and access control
  { id: "og-gsql", ch: "og3", title: "gsql: connect and move around", blocks: [
    { t: "anatomy", parts: [
      ["gsql", "client", 7],
      [" -d postgres", "database", 1],
      [" -h 10.0.0.5", "host", 2],
      [" -p 5432", "port", 3],
      [" -U jack", "user", 4],
      [" -W Pass@123", "password", 6],
      [" -r", "line editing + history", 5]] },
    { t: "compare", cols: ["Option", "Does"], rows: [
      ["-c 'SQL'", "run one command, then exit"],
      ["-f file.sql", "run a file, then exit"],
      ["-l", "list databases, then exit"],
      ["-q", "quiet: only query output"],
      ["-V", "show version"],
      ["(no -h)", "connect through the local socket on this host"]] },
    { t: "cards", cols: 4, items: [
      ["\\l", "databases", "", 1], ["\\c db", "switch database", "", 1], ["\\dt", "tables", "", 2], ["\\d t", "describe t", "", 2],
      ["\\dn", "schemas", "", 3], ["\\du", "users / roles", "", 3], ["\\db", "tablespaces", "", 4], ["\\di · \\dv · \\ds", "indexes · views · sequences", "", 4],
      ["\\x", "expanded rows", "", 5], ["\\timing", "show run time", "", 5], ["\\i file", "run a file", "", 7], ["\\q", "quit", "", 6]] },
    { t: "tip", text: "Meta-commands start with `\\`, are run by gsql itself and need no `;`. SQL statements end with `;`." }
  ], key: ["-d db, -h host, -p port, -U user, -W password, -r history.", "\\l databases, \\dn schemas, \\du users, \\db tablespaces, \\q quit."] },

  { id: "og-hba", ch: "og3", title: "pg_hba.conf: who may connect, and how", tricky: true, blocks: [
    { t: "anatomy", parts: [["host", "TYPE", 1], ["  all", "DATABASE", 2], ["  jack", "USER", 3], ["  192.168.0.0/24", "ADDRESS", 4], ["  sha256", "METHOD", 6]] },
    { t: "compare", cols: ["Field", "Possible values"], rows: [
      ["TYPE", "`local` (Unix socket) · `host` (TCP, with or without SSL) · `hostssl` (SSL only) · `hostnossl` (no SSL)"],
      ["DATABASE", "`all` · a database name · `sameuser`"],
      ["USER", "`all` · a user name · `+group` (members of a role)"],
      ["ADDRESS", "client IP range such as `192.168.0.0/24` (not used for local)"],
      ["METHOD", "how the client proves who it is (table below)"]] },
    { t: "flow", label: "Matching", steps: [["Read top → bottom", "", 7], ["First line matching type + db + user + address", "", 1], ["Use its METHOD", "the lines below are ignored", 2], ["No line matches", "connection refused", 6]], arrows: ["", "", ""] },
    { t: "compare", cols: ["METHOD", "Meaning"], rows: [
      ["trust", "no password at all — avoid"],
      ["reject", "always refuse"],
      ["md5", "old hash, not recommended"],
      ["sha256", "openGauss default, recommended"],
      ["sm3", "Chinese national standard hash"],
      ["cert", "client SSL certificate"]] },
    { t: "tip", text: "Changes to pg_hba.conf take effect on **reload**; no restart. Typical command: `gs_guc set -N all -I all -h \"host all jack 192.168.0.0/24 sha256\"`." }
  ], key: ["Five fields: TYPE DATABASE USER ADDRESS METHOD.", "First matching line wins.", "hostssl = only over SSL; sha256 is the default method."] },

  { id: "og-remote-ssl", ch: "og3", title: "Remote access and SSL", tricky: true, blocks: [
    { t: "flow", label: "A remote login gets through only if…", steps: [
      ["Server listens", "listen_addresses = '*' or its IP", 1],
      ["pg_hba.conf allows", "a host / hostssl line matches", 2],
      ["Not the initial user", "initial user can't log in remotely", 3],
      ["Right password, not locked", "", 4]], arrows: ["", "", ""] },
    { t: "compare", cols: ["", "gs_guc set", "gs_guc reload"], rows: [
      ["Writes the config file", "yes", "yes"],
      ["Tells the running server now", "no", "yes"],
      ["Enough for port / max_connections / ssl", "restart still needed", "restart still needed"]] },
    { t: "cards", cols: 3, items: [
      ["ssl = on", "turn SSL on", "server restart needed", 1],
      ["server.crt + server.key", "server certificate and key", "ssl_cert_file · ssl_key_file", 2],
      ["cacert.pem", "CA certificate", "ssl_ca_file", 3],
      ["hostssl line", "this client MUST use SSL", "in pg_hba.conf", 4],
      ["sslmode", "client side", "disable · allow · prefer · require · verify-ca · verify-full", 5],
      ["gs_om -t cert", "replace the certificates", "whole cluster", 6]] }
  ], key: ["Remote = listen_addresses + a pg_hba host line + not the initial user.", "set only writes the file; reload also applies it; some parameters need a restart.", "SSL: ssl=on, server.crt/server.key/cacert.pem, hostssl."] },

  { id: "og-password", ch: "og3", title: "Password and account security policy", tricky: true, blocks: [
    { t: "compare", cols: ["Parameter", "Default", "Meaning"], rows: [
      ["password_policy", "1", "complexity check on"],
      ["password_min_length / max_length", "8 / 32", "allowed length"],
      ["(rule)", "3 of 4 kinds", "upper, lower, digit, special character"],
      ["failed_login_attempts", "10", "wrong passwords before the account locks"],
      ["password_lock_time", "1 day", "auto-unlock after this"],
      ["password_effect_time", "90 days", "password validity"],
      ["password_notify_time", "7 days", "warn before it expires"],
      ["password_reuse_time", "60 days", "can't reuse an old password within this"],
      ["password_encryption_type", "2", "SHA-256 storage"]], hi: 1 },
    { t: "code", title: "Checked on openGauss 7.0", lines: [
      ["CREATE USER u1 PASSWORD 'abc12345';", "only 2 kinds", 6],
      ["ERROR: Password must contain at least three kinds of characters.", "", 6],
      ["CREATE USER u1 PASSWORD 'Gauss@123';", "upper, lower, digit, special", 2],
      ["CREATE ROLE", "", 2]] },
    { t: "flow", label: "Lockout", steps: [["10 wrong passwords", "", 6], ["\"The account has been locked.\"", "", 3], ["After 1 day, or ALTER USER u ACCOUNT UNLOCK", "unlocked", 2]], arrows: ["", ""] }
  ], key: ["At least 8 characters and 3 of 4 kinds.", "10 failures → locked for 1 day.", "Password valid 90 days; reuse blocked for 60 days."] },

  { id: "og-access", ch: "og3", title: "Access control: the gates every connection passes", tricky: true, blocks: [
    { t: "flow", label: "Getting in", steps: [
      ["1 · Listening?", "the address and port the server listens on", 1],
      ["2 · pg_hba.conf", "a line for this type, database, user and address", 2],
      ["3 · Authentication", "sha256 password or certificate, in time (authentication timeout, 60 s)", 3]] },
    { t: "flow", label: "Staying in", steps: [
      ["4 · Account OK?", "can log in, not locked, password not expired", 4],
      ["5 · Room left?", "server, database and user connection limits", 5],
      ["6 · Session", "closed after the idle time in session timeout", 2]] },
    { t: "compare", cols: ["Limit on", "Set with", "Seen in", "When it's full"], rows: [
      ["the whole server", "max_connections (restart needed)", "SHOW max_connections;", "new logins refused, but the sysadmin reserved slots stay free for admins"],
      ["one database", "CONNECTION LIMIT in CREATE or ALTER DATABASE", "pg_database, column datconnlimit", "too many connections for database"],
      ["one user", "CONNECTION LIMIT in CREATE or ALTER USER", "pg_roles, column rolconnlimit", "too many connections for role"]] },
    { t: "code", title: "Checked on openGauss 7.0", lines: [
      ["CREATE USER u1 PASSWORD 'Test@1234' CONNECTION LIMIT 1;", "", 1],
      ["-- u1 opens a second session:", "", 7],
      ["FATAL:  too many connections for role \"u1\"", "", 6],
      ["ALTER USER u1 CONNECTION LIMIT -1;", "-1 = no limit (the default)", 2]] },
    { t: "compare", cols: ["Parameter", "Controls", "Takes effect"], rows: [
      ["authentication_timeout", "time allowed to finish logging in (60 s)", "reload"],
      ["session_timeout", "idle time before a session is closed; 0 = never", "per session or reload"],
      ["max_connections", "total sessions", "restart"],
      ["sysadmin_reserved_connections", "slots kept for admins (3)", "restart"]] },
    { t: "compare", cols: ["Connect with", "What it is"], rows: [
      ["gsql", "the command-line terminal (CLI)"], ["Data Studio", "graphical client (GUI)"],
      ["JDBC", "driver for **Java** applications"], ["ODBC · libpq", "drivers for C/C++ and many other tools"], ["psycopg2", "**Python** driver"]] }
  ], key: ["Limits: server = max_connections; database and user = CONNECTION LIMIT (-1 = none).", "authentication_timeout = time to log in; session_timeout = idle time before disconnect.", "Java → JDBC; C → ODBC/libpq; Python → psycopg2; humans → gsql or Data Studio."] },

  // ================================================================ 4 · Databases and objects
  { id: "og-db-ts", ch: "og4", title: "Databases and tablespaces", tricky: true, blocks: [
    { t: "cards", cols: 3, items: [
      ["postgres", "default database", "connect here first", 1],
      ["template0", "template for new databases", "the ONLY template openGauss accepts", 2],
      ["template1", "exists, but…", "TEMPLATE template1 → error", 6],
      ["pg_default", "default tablespace", "user data ($PGDATA/base)", 3],
      ["pg_global", "shared tablespace", "shared system catalogs ($PGDATA/global)", 4]] },
    { t: "code", title: "Checked on openGauss 7.0", lines: [
      ["CREATE DATABASE db1 TEMPLATE template1;", "", 6],
      ["ERROR: template1 is not supported for using here, just support template0", "", 6],
      ["CREATE DATABASE db1 OWNER jack ENCODING 'UTF8';", "copies template0", 2],
      ["CREATE TABLESPACE ts1 RELATIVE LOCATION 'tablespace/ts1';", "under the data directory", 1],
      ["CREATE TABLE t(a int) TABLESPACE ts1;", "", 1],
      ["DROP TABLESPACE ts1;", "", 6],
      ["ERROR: tablespace \"ts1\" is not empty", "move or drop its objects first", 6]] },
    { t: "compare", cols: ["LOCATION", "Path"], rows: [
      ["LOCATION '/data/ts1'", "absolute; the directory must be empty and owned by the DB user"],
      ["RELATIVE LOCATION 'tablespace/ts1'", "relative to pg_location in the data directory"]] },
    { t: "tip", text: "You can't drop the database you're connected to: switch with `\\c postgres` first." }
  ], key: ["New databases copy template0 (template1 is refused).", "pg_default = user data; pg_global = shared catalogs.", "A tablespace must be empty to drop it."] },

  { id: "og-schema", ch: "og4", title: "Schemas, search_path and the USAGE trap", tricky: true, blocks: [
    { t: "flow", label: "SELECT * FROM t  (no schema given)", steps: [["search_path", "\"$user\", public", 7], ["schema named like you", "e.g. jack.t", 1], ["then public", "public.t", 2], ["not found", "ERROR", 6]], arrows: ["", "", ""] },
    { t: "cards", cols: 2, items: [
      ["CREATE USER jack", "also makes schema jack", "owned by jack", 1],
      ["public schema", "in every database", "ordinary users can't CREATE in it (checked)", 6],
      ["CREATE SCHEMA s AUTHORIZATION jack", "a schema owned by jack", "", 2],
      ["DROP SCHEMA s CASCADE", "drops everything inside too", "", 3]] },
    { t: "code", title: "Checked: ub was granted SELECT on ua.t only", lines: [
      ["SELECT * FROM ua.t;", "as ub", 7],
      ["ERROR: permission denied for schema ua", "no USAGE yet", 6],
      ["GRANT USAGE ON SCHEMA ua TO ub;", "as ua", 2],
      ["SELECT * FROM ua.t;", "now works", 2]] },
    { t: "tip", text: "To read another user's table you need **both** USAGE on the schema **and** SELECT on the table." }
  ], key: ["search_path is \"$user\", public.", "CREATE USER creates a same-name schema.", "Schema USAGE + table SELECT are both needed."] },

  { id: "og-tables", ch: "og4", title: "Tables, constraints, indexes, views, sequences", blocks: [
    { t: "compare", cols: ["Constraint", "Rule"], rows: [
      ["NOT NULL", "a value is required"],
      ["UNIQUE", "no two rows share the value"],
      ["PRIMARY KEY", "UNIQUE + NOT NULL; one per table; creates an index"],
      ["FOREIGN KEY", "must match a key in another table"],
      ["CHECK (c > 0)", "the condition must hold"],
      ["DEFAULT 5", "used when the column is left out"]] },
    { t: "cards", cols: 3, items: [
      ["Index", "faster lookups", "B-tree by default", 1],
      ["View", "a stored query", "holds no data itself", 2],
      ["Sequence", "number generator", "START 10 INCREMENT 5 → 10, 15", 3],
      ["SERIAL", "auto-number column", "creates a sequence for you", 4],
      ["Temporary table", "private to the session", "gone when it ends", 5]] },
    { t: "split", cols: [
      { h: "Row store (default)", c: 1, blocks: [{ t: "p", text: "Whole rows together. Best for OLTP: many small inserts, updates and point reads." }] },
      { h: "Column store", c: 3, blocks: [{ t: "p", text: "`WITH (ORIENTATION = COLUMN)`. Best for analytics scanning a few columns of many rows. UPDATE … RETURNING is **not** supported." }] }] }
  ], key: ["PRIMARY KEY = UNIQUE + NOT NULL.", "A view stores a query, not data.", "Row store for OLTP, column store for analytics."] },

  { id: "og-catalogs", ch: "og4", title: "Data dictionary: system catalogs and views", tricky: true, blocks: [
    { t: "compare", cols: ["Name", "Kind", "Tells you"], rows: [
      ["PG_DATABASE", "catalog", "databases"],
      ["PG_NAMESPACE", "catalog", "schemas"],
      ["PG_CLASS", "catalog", "tables, indexes, views, sequences"],
      ["PG_ATTRIBUTE", "catalog", "columns"],
      ["PG_AUTHID", "catalog", "roles (with password hashes)"],
      ["PG_TABLESPACE", "catalog", "tablespaces"],
      ["PG_OBJECT", "catalog", "**create / last-modify time** of tables, indexes, sequences, views, procedures"],
      ["PG_ROLES · PG_USER", "view", "roles · users"],
      ["PG_TABLES · PG_INDEXES · PG_VIEWS", "view", "lists of those objects"],
      ["PG_STAT_ACTIVITY", "view", "**sessions and the query each is running**"],
      ["PG_SETTINGS", "view", "configuration parameters"],
      ["PG_LOCKS", "view", "locks held and awaited"],
      ["PG_CURSORS", "view", "**available cursors**"],
      ["PG_STATS", "view", "column statistics for the optimizer"]] },
    { t: "tip", text: "Catalogs store the metadata; system views present it. They live in schema `pg_catalog`. **Never** INSERT, UPDATE or DELETE a system catalog directly: use DDL." }
  ], key: ["PG_STAT_ACTIVITY = current queries; PG_OBJECT = create/modify time; PG_CURSORS = cursors.", "Don't modify system catalogs by hand."] },

  { id: "og-partition", ch: "og4", title: "Partitioned tables and openGauss's enhancements", tricky: true, blocks: [
    { t: "cards", cols: 3, items: [
      ["Range", "VALUES LESS THAN (…)", "ordered bounds, e.g. dates", 1],
      ["Interval", "INTERVAL ('1 month')", "range that creates new partitions itself", 2],
      ["List", "VALUES ('east')", "fixed lists of values", 3],
      ["Hash", "hash of the key", "spreads rows evenly", 4],
      ["Level-2", "SUBPARTITION BY …", "e.g. range then hash (newer versions)", 5]] },
    { t: "code", title: "Checked on openGauss 7.0", lines: [
      ["CREATE TABLE r1(id int) PARTITION BY RANGE (id)", "", 1],
      ["  (PARTITION p1 VALUES LESS THAN (100), PARTITION p2 VALUES LESS THAN (200));", "", 1],
      ["INSERT INTO r1 VALUES (100);", "goes to p2: the bound is exclusive", 2],
      ["INSERT INTO r1 VALUES (250);", "", 6],
      ["ERROR: inserted partition key does not map to any table partition", "", 6],
      ["ALTER TABLE r1 ADD PARTITION p3 VALUES LESS THAN (300);", "now 250 fits", 2]] },
    { t: "code", title: "Interval partitioning", lines: [
      ["… PARTITION BY RANGE (d) INTERVAL ('1 month')", "", 2],
      ["  (PARTITION p1 VALUES LESS THAN ('2024-02-01'));", "", 2],
      ["INSERT … '2024-03-20'", "partition sys_p1 is created automatically", 2]] },
    { t: "compare", cols: ["Why partition?", ""], rows: [
      ["Partition pruning", "a query scans only the partitions it needs"],
      ["Easy maintenance", "DROP / TRUNCATE one partition instead of a big DELETE"],
      ["Availability", "a problem in one partition doesn't hit the others"]] }
  ], key: ["Range, interval, list, hash (+ level-2 in newer versions).", "VALUES LESS THAN is exclusive; no matching partition → error.", "Interval partitions are created automatically (sys_p1 …)."] },

  { id: "og-highrisk", ch: "og4", title: "High-risk operations: think before Enter", blocks: [
    { t: "compare", cols: ["Operation", "What happens"], rows: [
      ["DELETE FROM t;  (no WHERE)", "every row deleted"],
      ["UPDATE t SET …;  (no WHERE)", "every row changed"],
      ["TRUNCATE t;", "table emptied in one go"],
      ["DROP TABLE / DROP DATABASE", "object and its data gone"],
      ["Editing system catalogs by hand", "can corrupt metadata; openGauss may stop working"],
      ["Deleting or moving files in the data directory", "database may not start again"],
      ["pg_hba.conf METHOD trust for everyone", "anyone can log in without a password"]] },
    { t: "flow", label: "Safe routine", steps: [["Back up", "gs_dump / physical backup", 2], ["SELECT with the same WHERE", "see what will be hit", 1], ["BEGIN … then COMMIT or ROLLBACK", "", 3]], arrows: ["", ""] }
  ], key: ["DELETE/UPDATE without WHERE hit every row.", "Never edit catalogs or data-directory files by hand.", "Back up and preview before destructive SQL."] },

  { id: "og-maint", ch: "og4", title: "Mock-exam extras: VACUUM, MOT, WDR, hints", blocks: [
    { t: "cards", cols: 2, items: [
      ["VACUUM", "reclaims space from dead row versions", "left behind by UPDATE / DELETE", 1],
      ["autovacuum", "runs VACUUM and ANALYZE automatically", "on by default", 2],
      ["ANALYZE", "collects statistics", "the optimizer reads them (PG_STATS)", 3],
      ["MOT", "Memory-Optimized Table engine", "tables held in memory, very high throughput", 4],
      ["WDR", "Workload Diagnosis Report", "built from snapshots; needs enable_wdr_snapshot = on (off by default)", 5],
      ["Plan hint", "/*+ … */ steers the plan", "several hints allowed; a hint in a view applies each time it's used", 6],
      ["Index advisor", "recommends indexes for one query", "from its semantics + statistics", 7]] },
    { t: "code", title: "Examples", lines: [
      ["SELECT /*+ indexscan(t idx_t) */ * FROM t WHERE id = 5;", "a plan hint", 6],
      ["SELECT * FROM gs_index_advise('SELECT * FROM t WHERE id = 5');", "single-query index advice", 7]] },
    { t: "tip", text: "These go past the HCIA outline. Know them only at the mock's level: what they're for, not how they work inside." }
  ], key: ["VACUUM reclaims dead rows; autovacuum does it automatically.", "MOT = Memory-Optimized Tables.", "WDR needs enable_wdr_snapshot = on."] },

  // ================================================================ 5 · Import and export
  { id: "og-copy", ch: "og5", title: "COPY vs \\copy", tricky: true, blocks: [
    { t: "compare", cols: ["", "COPY", "\\copy"], rows: [
      ["What it is", "SQL statement", "gsql meta-command"],
      ["Where the file is", "on the **database server**", "on the **client** machine"],
      ["Who may use files", "admin rights normally needed", "any user with rights on the table"]] },
    { t: "compare", cols: ["Format", "Delimiter", "NULL written as"], rows: [
      ["text (default)", "**tab**", "\\N"],
      ["csv", "**comma**", "empty"],
      ["binary", "—", "—"]] },
    { t: "code", title: "Checked on openGauss 7.0", lines: [
      ["\\copy cp TO '/tmp/cp.txt'", "text format", 1],
      ["1<TAB>a", "", 1],
      ["2<TAB>\\N", "NULL", 1],
      ["\\copy cp TO '/tmp/cp.csv' WITH CSV HEADER", "csv format", 2],
      ["id,name", "header line", 2],
      ["1,a", "", 2],
      ["2,", "NULL = empty", 2]] },
    { t: "tip", text: "Mock trap: the default separator for **text** is **tab**, not comma. Comma is the CSV default." }
  ], key: ["COPY = server file; \\copy = client file.", "text: tab and \\N; csv: comma and empty."] },

  { id: "og-dump", ch: "og5", title: "gs_dump, gs_dumpall, gs_restore", tricky: true, blocks: [
    { t: "compare", cols: ["Tool", "Exports", "Formats", "Load it back with"], rows: [
      ["gs_dump", "ONE database (or -n schema, -t table)", "p plain SQL (default) · c custom · d directory · t tar", "plain → gsql -f · c/d/t → gs_restore"],
      ["gs_dumpall", "ALL databases + global objects (roles, tablespaces)", "plain SQL only", "gsql -f"],
      ["gs_restore", "—", "reads c / d / t", "imports into -d database"]] },
    { t: "cards", cols: 4, items: [
      ["-f", "output file", "", 1], ["-F", "format", "p c d t", 1], ["-a", "data only", "", 2], ["-s", "schema only", "", 2],
      ["-n / -t", "one schema / table", "", 3], ["--role", "act as a role with rights", "", 4], ["-g", "gs_dumpall: globals only", "", 5], ["-j", "parallel jobs", "", 6]] },
    { t: "code", title: "Typical commands (as omm)", term: true, lines: [
      ["gs_dump -p 5432 postgres -F c -f /backup/pg.dmp", "custom archive", 1],
      ["gs_restore -p 5432 -d db2 /backup/pg.dmp", "archive → gs_restore", 2],
      ["gs_dumpall -p 5432 -f /backup/all.sql", "everything, plain SQL", 3],
      ["gsql -d postgres -p 5432 -f /backup/all.sql", "plain SQL → gsql", 4]] },
    { t: "compare", cols: ["", "Logical (gs_dump…)", "Physical (gs_basebackup…)"], rows: [
      ["Copies", "SQL / objects and data", "the data files"],
      ["Scope", "a table, schema, database or all", "the whole instance"],
      ["Good for", "moving data, partial restore", "fast full backup"]] },
    { t: "tip", text: "gs_dump works while the database is in use and doesn't block other users' reads or writes. Parallel restore with gs_restore still needs the connection password." }
  ], key: ["gs_dump = one DB; gs_dumpall = all + globals, plain only.", "Plain SQL → gsql; custom/directory/tar → gs_restore.", "--role switches to a role that has the needed rights."] },

  // ================================================================ 6 · SQL basics
  { id: "og-sql-classes", ch: "og6", title: "DDL, DML, DCL: the statement families", blocks: [
    { t: "cards", cols: 3, items: [
      ["DDL", "Define objects", "CREATE · ALTER · DROP (tables, indexes, views, sequences, databases, tablespaces…)", 1],
      ["DML", "Work with rows", "INSERT · UPDATE · DELETE · SELECT (also MERGE, COPY)", 2],
      ["DCL", "Control", "GRANT · REVOKE (the openGauss docs also put transactions and LOCK here)", 4]] },
    { t: "compare", cols: ["Statement", "Family"], rows: [
      ["CREATE TABLE t (id int);", "DDL"],
      ["ALTER TABLE t ADD COLUMN c int;", "DDL"],
      ["DROP VIEW v;", "DDL"],
      ["INSERT INTO t VALUES (1);", "DML"],
      ["UPDATE t SET id = 2;", "DML"],
      ["DELETE FROM t WHERE id = 2;", "DML"],
      ["GRANT SELECT ON t TO jack;", "DCL"],
      ["REVOKE SELECT ON t FROM jack;", "DCL"]] },
    { t: "tip", text: "The outline uses three families: DDL, DML, DCL. openGauss lists SELECT under DML (some books call it DQL). DROP removes the **object**; DELETE removes **rows**." }
  ], key: ["DDL = structure (CREATE/ALTER/DROP).", "DML = data (INSERT/UPDATE/DELETE/SELECT).", "DCL = permissions (GRANT/REVOKE)."] },

  { id: "og-types", ch: "og6", title: "Data types and openGauss's Oracle-style surprises", tricky: true, blocks: [
    { t: "compare", cols: ["Type", "Size / range", "Note"], rows: [
      ["TINYINT", "1 byte, **0 to 255**", "no negatives"],
      ["SMALLINT · INTEGER · BIGINT", "2 · 4 · 8 bytes", "whole numbers"],
      ["NUMERIC(p,s) / DECIMAL", "exact", "p = all digits, s = after the point: NUMERIC(5,2) max 999.99"],
      ["REAL · DOUBLE PRECISION", "4 · 8 bytes", "approximate"],
      ["SERIAL · BIGSERIAL", "auto-numbering", "uses a sequence"],
      ["CHAR(n)", "fixed length", "padded with spaces"],
      ["VARCHAR(n) · VARCHAR2(n)", "variable length", "n counts **bytes** in A mode"],
      ["TEXT · CLOB", "long text", ""],
      ["BYTEA · BLOB · RAW", "binary", ""],
      ["BOOLEAN", "true / false / NULL", ""],
      ["DATE", "**date + time** in A mode", ""],
      ["TIMESTAMP · TIMESTAMPTZ · INTERVAL", "date-time · with time zone · a length of time", ""]] },
    { t: "code", title: "Checked on openGauss 7.0", lines: [
      ["SELECT 256::tinyint;", "ERROR: tinyint out of range", 6],
      ["INSERT INTO vc VALUES ('中');", "varchar(3): 3 bytes, OK", 2],
      ["INSERT INTO vc VALUES ('中文');", "6 bytes → ERROR: value too long", 6],
      ["SELECT '' IS NULL;", "t  (empty string = NULL)", 3],
      ["SELECT cast('2024-05-06 13:45:10' AS date);", "2024-05-06 13:45:10", 3]] }
  ], key: ["TINYINT is 0–255.", "In A mode: '' is NULL, DATE keeps a time, VARCHAR(n) counts bytes.", "NUMERIC(p,s) is exact; REAL/DOUBLE are approximate."] },

  { id: "og-operators", ch: "og6", title: "Operators: arithmetic, comparison, logic, bits", tricky: true, blocks: [
    { t: "code", title: "Arithmetic (checked)", lines: [
      ["SELECT 7/2;", "3.5  (division keeps the fraction)", 3],
      ["SELECT 7 % 3,  mod(-7,3);", "1,  -1", 1],
      ["SELECT 2^3,  |/ 25,  ||/ 27,  @ -5,  5!;", "8, 5 (square root), 3 (cube root), 5 (abs), 120", 1]] },
    { t: "compare", cols: ["Comparison", "Meaning"], rows: [
      ["=  <>  !=  <  >  <=  >=", "binary operators; both sides the same or convertible type"],
      ["BETWEEN 1 AND 5", "inclusive: 5 BETWEEN 1 AND 5 is true"],
      ["IN (…)", "in a list"],
      ["LIKE 'a_c' · LIKE 'a%'", "_ = one character, % = any; case-sensitive"],
      ["IS NULL · IS NOT NULL", "the only right way to test NULL"]] },
    { t: "compare", cols: ["Logic with NULL", "Result"], rows: [
      ["TRUE AND NULL", "NULL"], ["FALSE AND NULL", "FALSE"], ["TRUE OR NULL", "TRUE"], ["FALSE OR NULL", "NULL"], ["NULL = NULL", "NULL (not true!)"]] },
    { t: "anatomy", parts: [["NOT", "first", 1], ["  >  ", "", 7], ["AND", "second", 2], ["  >  ", "", 7], ["OR", "last", 3]], caption: "Precedence. Use brackets to be clear." },
    { t: "cards", cols: 5, items: [
      ["B'101' || B'011'", "101011", "concatenate", 1], ["B'101' & B'011'", "001", "AND", 2], ["B'101' | B'011'", "111", "OR", 3], ["B'101' # B'011'", "110", "XOR", 4], ["~ B'101'", "010", "NOT", 5]] }
  ], key: ["7/2 = 3.5 in openGauss.", "NOT > AND > OR; NULL = NULL is NULL.", "|| concatenates (strings and bit strings); | is bitwise OR."] },

  { id: "og-functions", ch: "og6", title: "Common functions you must recognise", tricky: true, blocks: [
    { t: "compare", cols: ["String function", "Result (checked)"], rows: [
      ["length('中文') · lengthb('中文')", "2 characters · 6 bytes"],
      ["substr('openGauss', 5, 3) · substr('openGauss', 5)", "Gau · Gauss"],
      ["instr('corporate floor', 'or', 3, 2)", "14: from position 3, the 2nd 'or'"],
      ["initcap('open gauss') · upper · lower", "Open Gauss"],
      ["lpad('7', 3, '0') · trim('  a ')", "007 · a"],
      ["replace('aXbX', 'X', '-') · reverse('abc')", "a-b- · cba"]] },
    { t: "compare", cols: ["Number function", "Result"], rows: [
      ["round(2.5) · round(-2.5) · round(2.567, 2)", "3 · -3 · 2.57"],
      ["trunc(2.567, 2)", "2.56 (cut, no rounding)"],
      ["ceil(2.1) · floor(-2.1) · floor(-2.5)", "3 · -3 · -3"]] },
    { t: "compare", cols: ["Date function", "Result"], rows: [
      ["sysdate · now()", "current date and time"],
      ["date '2021-05-01' - integer '7'", "2021-04-24 00:00:00"],
      ["21 * interval '1 day' · numtoday(2)", "21 days · 2 days"],
      ["add_months(date '2024-01-31', 1)", "2024-02-29"],
      ["last_day(date '2024-02-10')", "2024-02-29 (LAST day of the month)"],
      ["next_day(date '2024-01-01', 'monday')", "2024-01-08 (the NEXT Monday)"]] },
    { t: "compare", cols: ["Conversion / NULL / aggregate", "Does"], rows: [
      ["to_char(x, fmt) · to_date · to_timestamp(text, fmt) · to_number", "to text · date · timestamp · number"],
      ["to_bigint(varchar) · cast(x AS int) · x::int", "to bigint · any type"],
      ["hextoraw", "hex string → RAW binary"],
      ["nvl(NULL, 0) · coalesce(NULL, NULL, 3) · nullif(1, 1)", "0 · 3 · NULL"],
      ["decode(2, 1, 'one', 2, 'two', 'other')", "two"],
      ["count(*) vs count(col) · avg(col)", "all rows vs non-NULL values · ignores NULLs"],
      ["height(box) · center(box)", "geometric: height · centre point"]] }
  ], key: ["instr(s1, s2, start, nth) searches s1 for s2.", "floor goes down, ceil goes up; trunc cuts.", "count(col) and avg skip NULLs; count(*) doesn't."] },

  // ================================================================ 7 · Users, privileges and community
  { id: "og-users", ch: "og7", title: "Users, roles and account management", tricky: true, blocks: [
    { t: "compare", cols: ["", "CREATE USER", "CREATE ROLE"], rows: [
      ["Can log in", "yes (LOGIN)", "no by default"],
      ["Same-name schema created", "yes", "no"],
      ["Typical use", "a person or an app", "a bundle of privileges to grant"]] },
    { t: "code", title: "Account commands (checked)", lines: [
      ["CREATE USER jack PASSWORD 'Gauss@123';", "or IDENTIFIED BY", 1],
      ["ALTER USER jack IDENTIFIED BY 'New@12345' REPLACE 'Gauss@123';", "own password: old one required", 2],
      ["ALTER USER jack ACCOUNT LOCK;  /  ACCOUNT UNLOCK;", "block / allow login", 6],
      ["ALTER USER jack VALID BEGIN '2026-01-01' VALID UNTIL '2026-12-31';", "time window; leave out = no limit", 3],
      ["ALTER USER jack CONNECTION LIMIT 10;", "", 4],
      ["DROP USER jack CASCADE;", "CASCADE needed if jack owns objects", 6]] },
    { t: "cards", cols: 4, items: [
      ["SYSADMIN", "system administrator", "", 1], ["CREATEROLE", "may create roles", "", 2], ["CREATEDB", "may create databases", "", 3], ["AUDITADMIN", "audit administrator", "", 4]] },
    { t: "tip", text: "Errors you may see: \"role … is not permitted to login\" (a ROLE without LOGIN) and \"The account has been locked.\"" }
  ], key: ["USER = ROLE + LOGIN (+ a same-name schema).", "Changing your own password needs REPLACE 'old'.", "DROP USER … CASCADE when the user owns objects."] },

  { id: "og-privileges", ch: "og7", title: "GRANT, REVOKE, PUBLIC and roles", blocks: [
    { t: "flow", label: "Object privileges", steps: [["Owner", "has every privilege on its object", 7], ["GRANT SELECT ON t TO jack", "jack may read", 2], ["… WITH GRANT OPTION", "jack may pass it on", 3], ["REVOKE SELECT ON t FROM jack", "taken back", 6]], arrows: ["", "", ""] },
    { t: "code", title: "Roles simplify privilege management", lines: [
      ["CREATE ROLE reader PASSWORD 'Gauss@123';", "a privilege bundle", 1],
      ["GRANT SELECT ON sales TO reader;", "give it to the role once", 2],
      ["GRANT reader TO jack, rose;", "users inherit it", 3]] },
    { t: "cards", cols: 3, items: [
      ["PUBLIC", "means every role", "a grant to PUBLIC reaches everybody", 6],
      ["Schema USAGE", "needed to reach objects in a schema", "", 3],
      ["Privileges", "SELECT INSERT UPDATE DELETE TRUNCATE REFERENCES ALTER DROP …", "", 1]] }
  ], key: ["GRANT gives, REVOKE takes away; WITH GRANT OPTION lets the grantee pass it on.", "Grant to a role, then the role to users.", "PUBLIC = all users."] },

  { id: "og-community", ch: "og7", title: "The openGauss community", blocks: [
    { t: "timeline", items: [["Sept 2019", "Huawei announces it will open source its database as openGauss", 7], ["30 June 2020", "openGauss is open sourced; code on Gitee", 1], ["Since then", "regular releases, including long-term support (LTS) versions", 2]] },
    { t: "cards", cols: 3, items: [
      ["Technical Committee", "technical direction", "approves SIGs", 1],
      ["SIGs", "Special Interest Groups", "each owns an area and its repositories", 2],
      ["Maintainers / committers", "review and merge code", "", 3],
      ["Contributors", "anyone", "code, docs, tests, issues, translation", 4]] },
    { t: "flow", label: "Contributing code", steps: [["Gitee account", "", 7], ["Sign the CLA", "", 6], ["Pick a SIG / issue", "", 3], ["Fork + Pull Request", "", 1], ["CI + review", "by committers", 4], ["Merged → released", "", 2]], arrows: ["", "", "", "", ""] },
    { t: "tip", text: "Learn from opengauss.org (docs, courses, blogs), the Gitee repositories, the forum and meetups. **Mulan PSL v2** is permissive: you may use, change and redistribute, also commercially." }
  ], key: ["Open sourced 30 June 2020, hosted on Gitee, Mulan PSL v2.", "SIGs organize the technical work; sign the CLA before contributing.", "Contribution = code, docs, tests, issues, reviews."] }
].forEach(function (l) { window.LESSONS[l.id] = l; });
