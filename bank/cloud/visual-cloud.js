// Visual lessons for the Cloud direction of the Cloud Track (Preliminary Stage, HCIA level).
// Block types are described at the top of js/visual.js. Chapter ids start with "cl".
// Facts about Huawei Cloud follow Huawei Cloud's own documentation (support.huaweicloud.com).
window.CHAPTERS = (window.CHAPTERS || []).concat([
  { id: "cl1", dir: "cloud", title: "1 · Cloud computing basics" },
  { id: "cl2", dir: "cloud", title: "2 · Huawei Cloud: regions, billing and IAM" },
  { id: "cl3", dir: "cloud", title: "3 · Compute: ECS, BMS, IMS and AS" },
  { id: "cl4", dir: "cloud", title: "4 · Networking: from VPC to VPN" },
  { id: "cl5", dir: "cloud", title: "5 · Storage: EVS, OBS and SFS" },
  { id: "cl6", dir: "cloud", title: "6 · Databases: RDS and GeminiDB" },
  { id: "cl7", dir: "cloud", title: "7 · Cloud native and containers" }
]);
window.LESSONS = window.LESSONS || {};
[
  // ---------------------------------------------------------------- 1 · cloud computing basics
  { id: "cl-it-evolution", ch: "cl1", title: "From physical servers to the cloud", blocks: [
    { t: "flow", steps: [["Physical environment", "one OS and app per server, mostly idle", 7], ["Virtualization", "a hypervisor runs many VMs on one server", 1], ["Private / public cloud", "pooled resources, self-service, pay for use", 2]], arrows: ["share the hardware", "add self-service and metering"] },
    { t: "compare", cols: ["", "Physical", "Virtualized", "Cloud"], hi: 3, rows: [
      ["Getting a server", "buy, rack, install: weeks", "create a VM: minutes", "self-service console or API: minutes"],
      ["Hardware use", "low, servers sit idle", "higher, workloads consolidated", "high, one shared pool"],
      ["Growing", "buy more hardware", "add VMs on your own hosts", "elastic: scale out and back in"],
      ["Paying", "CapEx up front", "CapEx, fewer servers", "OpEx: pay for what you use"]] },
    { t: "tip", text: "Virtualization is the **foundation** of cloud computing, but it isn't a cloud by itself. A cloud adds on-demand self-service, resource pooling, rapid elasticity, network access and metered billing." }
  ], key: ["The outline's order: physical environment → virtualization → private/public cloud.", "Cloud moves spending from buying hardware (CapEx) to paying for use (OpEx)."] },

  { id: "cl-virtualization", ch: "cl1", title: "Virtualization: hypervisors and VMs", tricky: true, blocks: [
    { t: "split", cols: [
      { h: "Type 1: bare metal", c: 1, blocks: [{ t: "stack", layers: [["VM", "guest OS + app", 2], ["VM", "guest OS + app", 2], ["Hypervisor", "KVM, Xen, ESXi, Hyper-V", 1], ["Physical server", "", 7]] }] },
      { h: "Type 2: hosted", c: 3, blocks: [{ t: "stack", layers: [["VM", "guest OS + app", 2], ["Hypervisor app", "VirtualBox, VMware Workstation", 3], ["Host OS", "Windows, macOS, Linux", 4], ["Physical computer", "", 7]] }] }] },
    { t: "compare", cols: ["Technique", "Guest OS", "How"], rows: [
      ["Full virtualization", "unmodified", "the hypervisor traps and translates privileged instructions"],
      ["Paravirtualization", "modified", "the guest calls the hypervisor directly (hypercalls), as in Xen PV"],
      ["Hardware-assisted", "unmodified", "CPU extensions **Intel VT-x / AMD-V** do the heavy lifting"]] },
    { t: "cards", cols: 4, items: [["Partitioning", "many VMs, one server", "", 1], ["Isolation", "one VM's crash stays in that VM", "", 2], ["Encapsulation", "a VM is a set of files", "", 3], ["Hardware independence", "a VM can move to another host", "", 4]] },
    { t: "tip", text: "**Host** = the physical machine; **guest** = the VM. The hypervisor is also called the VMM (virtual machine monitor). **KVM** is the open-source hypervisor built into the Linux kernel." }
  ], key: ["Type 1 runs on the hardware; type 2 runs as an app on a host OS.", "Four VM properties: partitioning, isolation, encapsulation, hardware independence."] },

  { id: "cl-cloud-def", ch: "cl1", title: "What makes it a cloud: five characteristics", blocks: [
    { t: "cards", cols: 5, items: [
      ["Self-service", "On-demand self-service", "create resources yourself, any time", 1],
      ["Network", "Broad network access", "use them over the network from any device", 5],
      ["Pooling", "Resource pooling", "many tenants share one pool", 2],
      ["Elasticity", "Rapid elasticity", "scale out and in quickly", 3],
      ["Metering", "Measured service", "usage is measured: pay for what you use", 4]] },
    { t: "p", text: "The NIST definition (SP 800-145) has **5** essential characteristics, **3** service models (IaaS, PaaS, SaaS) and **4** deployment models (public, private, hybrid, community)." },
    { t: "cards", cols: 3, items: [["Cost", "no big upfront purchase", "CapEx → OpEx", 2], ["Speed", "resources in minutes", "faster projects", 1], ["Scale and reach", "elastic, many regions", "serve users worldwide", 5]] },
    { t: "tip", text: "Security is shared: the provider secures the cloud itself, **you** still protect your data, accounts and configuration." }
  ], key: ["Five characteristics: self-service, network access, pooling, elasticity, metering.", "The cloud doesn't make backups and access control unnecessary."] },

  { id: "cl-deploy", ch: "cl1", title: "Public, private, hybrid and community cloud", blocks: [
    { t: "compare", cols: ["Model", "Who uses it", "Typical reason"], rows: [
      ["Public cloud", "many tenants share the provider's infrastructure", "no hardware to buy, elastic, pay per use (e.g. Huawei Cloud)"],
      ["Private cloud", "one organization only (on-premises or hosted for it)", "control, compliance, sensitive data"],
      ["Hybrid cloud", "private and public, connected", "keep sensitive data inside, burst or back up to the public cloud"],
      ["Community cloud", "several organizations with shared concerns", "e.g. government agencies sharing one platform"]] },
    { t: "flow", steps: [["Private cloud", "customer data stays here", 4], ["Connection", "VPN or Direct Connect", 7], ["Public cloud", "web tier bursts here at peak", 1]], arrows: ["", ""], label: "A hybrid cloud" },
    { t: "tip", text: "Huawei Cloud is a public cloud. **Huawei Cloud Stack** brings Huawei Cloud services into a customer's own data center for private or hybrid cloud." }
  ], key: ["Private ≠ \"in my building\": it means dedicated to one organization.", "Hybrid = private + public, connected, with workloads moving between them."] },

  { id: "cl-service-models", ch: "cl1", title: "IaaS, PaaS, SaaS: who manages what", tricky: true, blocks: [
    { t: "compare", cols: ["Layer", "On-premises", "IaaS", "PaaS", "SaaS"], rows: [
      ["Application", "you", "you", "you", "provider"],
      ["Data", "you", "you", "you", "you own it, provider hosts it"],
      ["Runtime and middleware", "you", "you", "provider", "provider"],
      ["Operating system", "you", "you", "provider", "provider"],
      ["Virtualization", "you", "provider", "provider", "provider"],
      ["Servers, storage, network", "you", "provider", "provider", "provider"]] },
    { t: "cards", cols: 3, items: [
      ["IaaS", "Rent infrastructure", "ECS, BMS, EVS, VPC", 1],
      ["PaaS", "Rent a platform, bring your code", "managed databases (RDS), app platforms", 2],
      ["SaaS", "Rent the finished software", "web email, online office, video meetings", 3]] },
    { t: "tip", text: "Moving IaaS → PaaS → SaaS, the provider manages **more** layers and you manage **fewer**." }
  ], key: ["IaaS: you manage the OS and everything above it.", "PaaS: you manage only your application and data. SaaS: you just use the software."] },

  // ---------------------------------------------------------------- 2 · Huawei Cloud
  { id: "cl-hc-overview", ch: "cl2", title: "Huawei Cloud: services, access and ecosystem", blocks: [
    { t: "cards", cols: 4, items: [
      ["Compute", "ECS · BMS · IMS · AS", "", 1], ["Networking", "VPC · EIP · ELB · NAT · VPN", "", 5],
      ["Storage", "EVS · OBS · SFS", "", 2], ["Databases", "RDS · GaussDB · GeminiDB", "", 4],
      ["Containers", "CCE · CCI · SWR · ASM", "", 3], ["AI", "ModelArts · Pangu", "", 6],
      ["Identity", "IAM", "users, groups, permissions", 7], ["Management", "Cloud Eye", "monitoring and alarms", 7]] },
    { t: "flow", steps: [["Console", "web UI", 1], ["APIs", "REST", 5], ["SDKs", "Java, Python, Go…", 2], ["KooCLI", "command line", 3]], arrows: ["", "", ""], label: "Ways to use the same services" },
    { t: "tip", text: "**KooGallery** is Huawei Cloud's marketplace: partners offer images, SaaS applications and services there." }
  ], key: ["Know which category each service belongs to.", "Cloud Eye monitors resources and raises alarms; KooGallery is the partner marketplace."] },

  { id: "cl-region-az", ch: "cl2", title: "Regions and AZs", tricky: true, blocks: [
    { t: "tree", items: [[0, "Huawei Cloud", "", 7], [1, "Region: e.g. AP-Singapore", "a geographic area; regions are isolated from each other", 1], [2, "AZ 1", "one or more data centers", 2], [2, "AZ 2", "own power, cooling, fire and moisture protection", 2], [2, "AZ 3", "AZs linked by high-speed, low-latency fiber", 2], [1, "Region: e.g. CN-Hong Kong", "", 1]] },
    { t: "compare", cols: ["Scope", "Examples"], rows: [["Global (whole account)", "IAM users and user groups"], ["Region", "VPC, OBS bucket (region fixed when created), private images"], ["AZ", "ECS, EVS disk (an EVS disk attaches only to servers in its own AZ)"]] },
    { t: "cards", cols: 4, items: [["Latency", "close to your users", "", 1], ["Compliance", "where data may be stored", "", 4], ["Services", "what that region offers", "", 2], ["Price", "can differ by region", "", 3]] },
    { t: "tip", text: "Run an app in **two AZs** to survive a data center failure; use **two regions** to survive a regional disaster." }
  ], key: ["Region = geographic area; AZ = data center(s) with independent power and cooling inside it.", "EVS disks attach only within their AZ; resources in different regions don't share a private network by default."] },

  { id: "cl-billing", ch: "cl2", title: "Billing modes", tricky: true, blocks: [
    { t: "compare", cols: ["", "Yearly/monthly", "Pay-per-use", "Spot pricing"], rows: [
      ["Pay", "prepaid", "postpaid", "postpaid"],
      ["Price", "lower than pay-per-use for long use", "metered by the second, settled by the hour", "discounted market price"],
      ["Best for", "steady, long-term workloads", "short-term, unpredictable or bursty use", "stateless, fault-tolerant jobs"],
      ["Watch out", "you pay for the term even if idle", "costs more per hour", "can be reclaimed at any time"]] },
    { t: "flow", steps: [["Yearly/monthly", "", 1], ["Pay-per-use", "", 2], ["Spot", "can't be converted", 6]], arrows: ["can switch both ways", ""] },
    { t: "tip", text: "A 24/7 server for a year → yearly/monthly. A 3-day test → pay-per-use. A batch job that can restart → spot." }
  ], key: ["Yearly/monthly is prepaid; pay-per-use and spot are postpaid.", "Spot is cheapest but can be taken back at any time."] },

  { id: "cl-iam", ch: "cl2", title: "IAM: accounts, users, groups and permissions", tricky: true, blocks: [
    { t: "stack", layers: [
      ["Account", "created at sign-up · owns resources · pays · full permissions", 6],
      ["IAM users", "created by the account · no resources · can't pay · no permissions at first", 1],
      ["User groups", "users inherit every permission of their groups (admin group = all)", 2],
      ["Permissions", "system-defined policies, custom policies, roles", 4]] },
    { t: "flow", steps: [["Create IAM user", "", 1], ["Add to a group", "", 2], ["Grant the group permissions", "", 4], ["User logs in", "account name + username + password", 5]] },
    { t: "cards", cols: 3, items: [["Project", "groups and isolates resources in a region", "", 5], ["Agency", "delegate access to another account or a cloud service", "", 3], ["MFA", "a second factor when logging in", "", 6]] },
    { t: "tip", text: "Grant the **least privilege**: only what each job needs, through groups. IAM is **free**; you pay only for resources." }
  ], key: ["New IAM users have no permissions until you grant them.", "Agency = let another account (e.g. an O&M company) or a cloud service act on your resources."] },

  // ---------------------------------------------------------------- 3 · compute
  { id: "cl-ecs", ch: "cl3", title: "ECS: types, flavors and what's inside", tricky: true, blocks: [
    { t: "anatomy", parts: [["s", "series: general computing", 1], ["6", "generation", 2], [".large", "size: 2 vCPUs", 3], [".2", "2 GiB memory per vCPU", 4, "2 × 2 = 4 GiB"]], caption: "Flavor name AB.C.D: s6.large.2 = 2 vCPUs, 4 GiB" },
    { t: "compare", cols: ["Size", "vCPUs"], rows: [["small / medium", "1"], ["large", "2"], ["xlarge", "4"], ["2xlarge", "8"]] },
    { t: "cards", cols: 4, items: [["s", "General computing", "balanced", 1], ["c", "General computing-plus", "dedicated, stable CPU", 2], ["m", "Memory-optimized", "big in-memory databases", 4], ["p", "GPU-accelerated", "AI, HPC", 3]] },
    { t: "stack", layers: [["Flavor", "vCPUs + memory", 1], ["Image", "the OS (and software)", 2], ["System disk + data disks", "EVS", 3], ["Network", "VPC subnet + security group (+ EIP if public)", 5]] },
    { t: "tip", text: "Log in to Linux with **SSH** (key pair or password), Windows with **RDP**, or use the console's remote login. Kunpeng (Arm) flavors exist too: x86-only binaries won't run on them unmodified." }
  ], key: ["s6.large.2: series s, generation 6, 2 vCPUs, 2 GiB per vCPU.", "An EIP is optional: only for direct internet access."] },

  { id: "cl-bms", ch: "cl3", title: "BMS vs ECS", blocks: [
    { t: "compare", cols: ["", "ECS", "BMS"], hi: 2, rows: [
      ["What you get", "a virtual machine", "a whole physical server"],
      ["Virtualization layer", "yes", "none: no virtualization overhead"],
      ["Resources", "shared physical host", "exclusive to you"],
      ["Run your own VMs on it", "no", "yes: install your own virtualization"],
      ["Typical use", "most workloads", "core databases, HPC, big data, containers"]] },
    { t: "tip", text: "BMS = physical-server performance and isolation, with cloud convenience: provisioned on demand and used with VPC, EVS and IMS." }
  ], key: ["BMS: dedicated physical server, direct access to CPU and memory.", "Pick BMS for performance, isolation or compliance; ECS for everything else."] },

  { id: "cl-ims", ch: "cl3", title: "IMS: image types", tricky: true, blocks: [
    { t: "cards", cols: 4, items: [
      ["Public", "from Huawei Cloud", "OS + common software, for everyone", 1],
      ["Private", "created by you", "only your account sees it", 2],
      ["Shared", "someone's private image", "shared with you", 3],
      ["KooGallery", "from third parties", "software pre-installed", 4]] },
    { t: "compare", cols: ["Private image type", "Contains", "Used to"], rows: [
      ["System disk image", "OS + installed software", "create ECSs"],
      ["Data disk image", "service data only", "create EVS data disks"],
      ["Full-ECS image", "system disk + all data disks", "copy a whole server"],
      ["ISO image", "an external ISO file", "install an OS on a temporary server"]] },
    { t: "flow", steps: [["Configured ECS", "", 2], ["Private image", "", 1], ["Many identical ECSs", "", 2]], arrows: ["create image", "create servers"] }
  ], key: ["Four image types: public, private, shared, KooGallery.", "Full-ECS image = system disk + all data disks."] },

  { id: "cl-as", ch: "cl3", title: "Auto Scaling", tricky: true, blocks: [
    { t: "flow", steps: [["AS configuration", "template: flavor, image, disks, key pair", 1], ["AS group", "min · expected · max, VPC, ELB", 2], ["AS policy", "alarm · scheduled · periodic", 4], ["Scaling action", "add or remove ECSs", 3]] },
    { t: "cards", cols: 3, items: [["Alarm-based", "e.g. CPU > 70% (Cloud Eye)", "", 6], ["Scheduled", "once, at a set time", "", 1], ["Periodic", "daily, weekly or monthly", "", 2]] },
    { t: "tip", text: "**Cooldown period**: after an alarm-triggered action, AS ignores further **alarm** triggers for a while so it doesn't over-react. Scheduled, periodic and manual actions aren't blocked." },
    { t: "p", text: "Scaling in, the default removal policy removes the **oldest instance created from the oldest AS configuration** first; ECSs you added by hand are removed **last**. New instances join the ELB backend group automatically." }
  ], key: ["Configuration = what to create; group = how many and where; policy = when.", "Cooldown applies only to alarm-based policies."] },

  // ---------------------------------------------------------------- 4 · networking
  { id: "cl-net-basics", ch: "cl4", title: "Traditional networks vs cloud networks", blocks: [
    { t: "compare", cols: ["", "Traditional network", "Cloud network"], hi: 2, rows: [
      ["Devices", "physical routers, switches, firewalls, load balancers", "virtual: VPC, security groups, ELB, NAT gateway"],
      ["Setting up", "buy, cable and configure: days to weeks", "console or API: minutes"],
      ["Isolation", "VLANs, separate hardware", "each tenant's VPC is logically isolated"],
      ["Growing", "buy bigger devices in advance", "elastic, pay for use"],
      ["Internet", "ISP line + public IPs", "EIP, NAT gateway, shared bandwidth"]] },
    { t: "flow", steps: [["Internet", "", 7], ["EIP / ELB", "public entry", 3], ["VPC subnet", "private IPs", 1], ["Security group", "instance firewall", 6], ["ECS", "", 2]] },
    { t: "tip", text: "The ideas are the same (IP addresses, subnets, routing, firewalls, NAT). The cloud delivers them as software you configure yourself." }
  ], key: ["Cloud networks are software-defined, self-service and elastic.", "You still need access control: security groups and network ACLs."] },

  { id: "cl-vpc", ch: "cl4", title: "VPC, subnets and routes", blocks: [
    { t: "anatomy", parts: [["192.168", "network part (16 bits)", 1], [".0.0", "host part", 2], ["/16", "prefix length", 3, "2^(32−16) = 65,536 addresses"]], caption: "A CIDR block: /24 = 256 addresses, /16 = 65,536" },
    { t: "cards", cols: 3, items: [["VPC", "your private, isolated network in a region", "you choose its CIDR", 1], ["Subnet", "a range inside the VPC's CIDR", "ECSs get private IPs here", 2], ["Route table", "decides where traffic goes", "default + custom routes", 4]] },
    { t: "compare", cols: ["Private ranges for a VPC", ""], rows: [["10.0.0.0/8–24", ""], ["172.16.0.0/12–24", ""], ["192.168.0.0/16–24", ""]] },
    { t: "tip", text: "Subnets in the same VPC can talk to each other by default (if security rules allow). **Different VPCs are isolated**: connect two VPCs in a region with a **VPC peering** connection." }
  ], key: ["/24 = 256 addresses; a subnet must sit inside its VPC's CIDR and not overlap other subnets.", "VPCs are isolated from each other unless you connect them."] },

  { id: "cl-sg-acl", ch: "cl4", title: "Security groups vs network ACLs", tricky: true, blocks: [
    { t: "flow", steps: [["Internet / other subnet", "", 7], ["Network ACL", "guards the subnet · checked first", 3], ["Security group", "guards the instance", 6], ["ECS", "", 2]] },
    { t: "compare", cols: ["", "Security group", "Network ACL"], rows: [
      ["Protects", "instances in the group (ECS, databases, containers)", "a whole subnet"],
      ["Required?", "yes: every instance is in at least one", "optional"],
      ["How many", "an instance can be in several", "one network ACL per subnet"],
      ["Order", "after the network ACL", "first; wins if the two conflict"],
      ["Rule matching", "by priority", "by rule number, lowest first"]] },
    { t: "tip", text: "Security groups are **stateful**: a reply to an allowed request is allowed back automatically. Common inbound rules: TCP **22** (SSH), **3389** (RDP), **80** (HTTP), **443** (HTTPS)." },
    { t: "p", text: "Careful with other clouds: AWS calls its network ACLs stateless, but Huawei Cloud's documentation describes Huawei network ACLs as stateful too." }
  ], key: ["Security group = instance level, mandatory; network ACL = subnet level, optional, checked first.", "One network ACL per subnet; an ECS can have several security groups."] },

  { id: "cl-eip-nat", ch: "cl4", title: "EIP and NAT Gateway", tricky: true, blocks: [
    { t: "cards", cols: 3, items: [["EIP", "a public IP you can bind and rebind", "ECS, BMS, NAT gateway, load balancer, virtual IP", 1], ["Billing", "by bandwidth or by traffic", "or one shared bandwidth for many EIPs", 3], ["Dynamic BGP", "several carriers", "automatic failover, best path", 5]] },
    { t: "split", cols: [
      { h: "SNAT: private servers go out", c: 2, blocks: [{ t: "flow", steps: [["ECSs, no EIP", "", 2], ["SNAT rule", "share one EIP", 3], ["Internet", "sees only the EIP", 7]] }] },
      { h: "DNAT: the internet comes in", c: 6, blocks: [{ t: "flow", steps: [["Internet user", "EIP:8080", 7], ["DNAT rule", "port mapping", 3], ["ECS", "192.168.1.10:80", 2]] }] }] },
    { t: "tip", text: "A **private NAT gateway** maps private IPs to transit IPs, so a VPC can reach other VPCs or an on-premises data center, even when CIDR blocks overlap. Only one SNAT rule per subnet." }
  ], key: ["SNAT = outbound sharing of an EIP (private IPs stay hidden).", "DNAT = inbound port or IP mapping to a private server."] },

  { id: "cl-elb", ch: "cl4", title: "Elastic Load Balance", blocks: [
    { t: "flow", steps: [["Clients", "", 7], ["Load balancer", "with an EIP", 1], ["Listener", "protocol + port, e.g. HTTP:80", 5], ["Backend server group", "algorithm + health check", 4], ["Backend servers", "ECS / BMS", 2]] },
    { t: "compare", cols: ["Algorithm", "How", "Good for"], rows: [
      ["Weighted round robin (default)", "take turns, by weight", "short connections such as HTTP"],
      ["Weighted least connections", "fewest connections per weight", "long-lived connections"],
      ["Source IP hash", "same client IP → same server", "keeping a client on one server"],
      ["Connection ID", "hash of the QUIC connection ID", "QUIC, dedicated load balancers only"]] },
    { t: "compare", cols: ["", "Shared", "Dedicated"], rows: [["Resources", "shared", "exclusive, higher performance"], ["Algorithms", "3", "4 (adds connection ID)"]] },
    { t: "tip", text: "Layer 4 listeners: **TCP, UDP**. Layer 7: **HTTP, HTTPS**. Health checks stop traffic to failed servers. ELB + AS = an elastic, highly available web tier." }
  ], key: ["Default algorithm: weighted round robin.", "A failed health check takes the server out of rotation."] },

  { id: "cl-vpn", ch: "cl4", title: "Getting into the cloud: VPN, Direct Connect, peering", blocks: [
    { t: "flow", steps: [["On-premises network", "", 7], ["Customer gateway", "your device", 3], ["VPN connection", "IPsec tunnel over the internet (IKE + IPsec)", 6], ["VPN gateway", "cloud side", 1], ["VPC", "", 2]] },
    { t: "compare", cols: ["Option", "Connects", "Trade-off"], rows: [
      ["VPN", "on-premises ↔ VPC over the internet", "quick and cheap, encrypted; latency varies"],
      ["Direct Connect", "on-premises ↔ VPC over a dedicated line", "stable, low latency, high bandwidth; costs more, takes longer"],
      ["VPC peering", "VPC ↔ VPC in the same region", "private IPs between two VPCs"],
      ["Cloud Connect", "VPCs across regions", "a global private network"]] },
    { t: "tip", text: "Huawei Cloud has two VPN types. **Site-to-cloud (S2C)** joins an on-premises network or data center to a VPC over **IPsec**. **Point-to-cloud (P2C)** lets single devices such as laptops and phones connect over **SSL**." }
  ], key: ["VPN = VPN gateway + customer gateway + VPN connection (IPsec).", "Need guaranteed latency? Direct Connect, not VPN."] },

  // ---------------------------------------------------------------- 5 · storage
  { id: "cl-storage-basics", ch: "cl5", title: "Block, file and object storage", tricky: true, blocks: [
    { t: "compare", cols: ["", "Block", "File", "Object"], rows: [
      ["You see", "a raw disk (volume)", "folders and files", "buckets and objects"],
      ["Access", "attached to a server", "NFS or CIFS/SMB over the network", "HTTP(S) REST APIs and URLs"],
      ["Sharing", "usually one server", "many servers at once", "anyone allowed, from anywhere"],
      ["Huawei Cloud", "EVS", "SFS / SFS Turbo", "OBS"],
      ["Good for", "OS disks, databases", "shared files, HPC, home directories", "backups, media, big data, archives"]] },
    { t: "compare", cols: ["Classic architecture", "What it is"], rows: [["DAS", "disks attached directly to one server"], ["NAS", "file storage over an IP network"], ["SAN", "block storage over a dedicated network (FC or IP/iSCSI)"]] },
    { t: "timeline", items: [["Then", "tape and single disks", 7], ["Next", "disk arrays and RAID", 4], ["Then", "networked storage: NAS and SAN", 1], ["Now", "distributed, software-defined cloud storage", 2]] }
  ], key: ["Block = EVS, file = SFS, object = OBS.", "NAS shares files; SAN shares blocks."] },

  { id: "cl-evs", ch: "cl5", title: "EVS: cloud disks", tricky: true, blocks: [
    { t: "cards", cols: 3, items: [["System disk", "holds the OS", "created with the ECS", 1], ["Data disk", "holds your data", "attach and detach", 2], ["Disk types", "performance tiers", "e.g. High I/O, General Purpose SSD, Ultra-high I/O, Extreme SSD", 4]] },
    { t: "compare", cols: ["", "VBD (default)", "SCSI"], rows: [["Commands", "basic read/write", "passes SCSI commands through"], ["Use", "most scenarios", "clusters needing SCSI reservations (e.g. Windows MSCS)"], ["Change later?", "no: fixed when bought", "no: fixed when bought"]] },
    { t: "cards", cols: 3, items: [["Shared disk", "up to 16 servers", "needs cluster software; can't turn sharing on later", 3], ["Same AZ", "disk and server", "must be in the same AZ", 6], ["Grow only", "expand capacity", "you can't shrink a disk", 5]] },
    { t: "compare", cols: ["", "Snapshot", "Backup (CBR)"], rows: [["Speed", "instant point-in-time copy", "slower, full copy"], ["Stored", "with the disk", "separately"], ["Survives losing the disk", "no", "yes"], ["Use", "quick rollback before a change", "disaster recovery"]] }
  ], key: ["EVS disks attach only to servers in their AZ; shared disks up to 16 servers.", "Device type and sharing are fixed at purchase; capacity can grow, never shrink."] },

  { id: "cl-obs", ch: "cl5", title: "OBS: buckets, objects and storage classes", tricky: true, blocks: [
    { t: "anatomy", parts: [["https://my-bucket", "bucket (name unique worldwide)", 1], [".obs.ap-southeast-1.myhuaweicloud.com", "endpoint: the region", 5], ["/photos/2026/cat.jpg", "object key", 2, "\"folders\" are just a prefix"]] },
    { t: "compare", cols: ["Class", "For", "Minimum billed storage"], rows: [
      ["Standard", "frequently read data", "none"],
      ["Infrequent Access", "read less than monthly", "30 days"],
      ["Archive", "rarely read; **restore before download**", "90 days"],
      ["Deep Archive", "almost never read", "180 days"]] },
    { t: "cards", cols: 3, items: [["Lifecycle rules", "move to cheaper classes, or delete, after N days", "", 2], ["Versioning", "keep old versions of objects", "", 1], ["Static website", "host a site from a bucket", "", 4], ["Cross-region replication", "copy to another region", "", 5], ["Access control", "bucket policies, ACLs, IAM", "", 6], ["Tools", "Console, OBS Browser+, obsutil, SDKs/APIs", "", 7]] },
    { t: "tip", text: "Delete an Archive object after 80 days and you still pay for **90**. A bucket's **region can't be changed** after it's created." }
  ], key: ["IA 30, Archive 90, Deep Archive 180 days minimum; Standard none.", "OBS is flat: bucket + objects; a bucket name must be unique across all of Huawei Cloud."] },

  { id: "cl-sfs", ch: "cl5", title: "SFS: shared file systems", blocks: [
    { t: "flow", steps: [["ECS 1", "", 2], ["ECS 2", "", 2], ["ECS 3", "", 2], ["SFS file system", "mounted by all of them", 1]], arrows: ["", "", "NFS / CIFS"] },
    { t: "compare", cols: ["Protocol", "Clients"], rows: [["NFS", "Linux"], ["CIFS / SMB", "Windows (a CIFS file system can't be mounted on Linux)"]] },
    { t: "compare", cols: ["Need", "Choose"], rows: [["a fast disk for one server's OS or database", "EVS"], ["files shared by many servers", "SFS (SFS Turbo for high performance)"], ["huge amounts of data over HTTP(S)", "OBS"]] }
  ], key: ["SFS = shared files over NFS (Linux) or CIFS/SMB (Windows).", "You can't boot an ECS from SFS: system disks are EVS."] },

  // ---------------------------------------------------------------- 6 · databases
  { id: "cl-db-basics", ch: "cl6", title: "Databases: relational vs NoSQL", blocks: [
    { t: "timeline", items: [["1960s", "hierarchical and network databases", 7], ["1970", "E. F. Codd proposes the relational model", 1], ["1980s", "SQL relational databases spread", 1], ["2000s", "NoSQL for web scale and big data", 2], ["Now", "distributed and cloud databases (DBaaS)", 4]] },
    { t: "compare", cols: ["", "Relational", "NoSQL"], rows: [
      ["Data", "tables, fixed schema", "key-value, document, wide-column, graph, time series"],
      ["Query", "SQL, joins", "API of each type; usually no joins"],
      ["Transactions", "ACID", "often relaxed for scale"],
      ["Scaling", "mostly scale up", "scale out across nodes"],
      ["Examples", "MySQL, PostgreSQL, SQL Server, GaussDB", "Redis, MongoDB, Cassandra, HBase, InfluxDB"]] },
    { t: "cards", cols: 4, items: [["A", "Atomicity", "all or nothing", 1], ["C", "Consistency", "rules always hold", 2], ["I", "Isolation", "transactions don't interfere", 3], ["D", "Durability", "committed data survives", 4]] },
    { t: "tip", text: "A cloud database service handles installation, patching, backups, HA and monitoring. **Your SQL and data design are still yours.**" }
  ], key: ["ACID = atomicity, consistency, isolation, durability.", "Pick NoSQL types by data shape: cache → key-value, metrics → time series."] },

  { id: "cl-rds", ch: "cl6", title: "RDS: managed relational databases", tricky: true, blocks: [
    { t: "cards", cols: 4, items: [["MySQL", "", "", 1], ["PostgreSQL", "", "", 5], ["SQL Server", "", "", 3], ["MariaDB", "", "", 4]] },
    { t: "compare", cols: ["Type", "What it gives you"], rows: [
      ["Single", "one node: dev and test"],
      ["Primary/standby", "**availability**: the standby takes over if the primary fails (put it in another AZ); in RDS for MySQL you can't read from the standby"],
      ["Read replica", "**read performance**: read-only copies take SELECT load (up to 10 for RDS for MySQL)"]] },
    { t: "cards", cols: 3, items: [["Automated backups", "kept 1–732 days, default 7 (RDS for MySQL)", "", 2], ["Manual backups", "kept until you delete them", "", 1], ["Point-in-time recovery", "backups + logs → any moment", "", 4]] },
    { t: "tip", text: "Apps in the same VPC connect through the instance's **private IP**; security groups control who can reach it." }
  ], key: ["Primary/standby = failover; read replica = more read capacity.", "RDS engines: MySQL, PostgreSQL, SQL Server, MariaDB."] },

  { id: "cl-geminidb", ch: "cl6", title: "GeminiDB: cloud-native NoSQL", blocks: [
    { t: "stack", layers: [["Compute nodes", "add in minutes, scale independently", 1], ["Shared distributed storage pool", "3 copies, scales in seconds", 2]], caption: "Compute and storage are decoupled" },
    { t: "compare", cols: ["GeminiDB API", "Compatible with", "Typical use"], rows: [
      ["Redis", "Redis", "caches, sessions, leaderboards"],
      ["Mongo", "MongoDB", "documents: apps, games"],
      ["Cassandra / HBase", "Cassandra (CQL), HBase", "huge write-heavy workloads, IoT, logs"],
      ["Influx", "InfluxDB", "time series: monitoring, IoT metrics"],
      ["DynamoDB-compatible", "DynamoDB", "moving DynamoDB apps"]] },
    { t: "tip", text: "Because GeminiDB speaks the open-source APIs, existing apps move over with few or no code changes." }
  ], key: ["GeminiDB = multi-model NoSQL with decoupled compute and storage.", "Match the API to the data: Redis cache, Influx time series, Mongo documents."] },

  // ---------------------------------------------------------------- 7 · cloud native
  { id: "cl-cn-overview", ch: "cl7", title: "Cloud native: what it means and how it evolved", blocks: [
    { t: "p", text: "CNCF definition: cloud native technologies help organizations build and run scalable applications in public, private and hybrid clouds. **Containers, service meshes, microservices, immutable infrastructure and declarative APIs** exemplify this approach." },
    { t: "flow", steps: [["Monolith", "one big deployable", 7], ["SOA", "services + enterprise bus", 4], ["Microservices", "small services, own deploys", 1], ["Service mesh / serverless", "infrastructure handles the rest", 2]] },
    { t: "cards", cols: 4, items: [["Containers", "package and run", "", 1], ["Microservices", "small, independent", "", 2], ["DevOps", "dev + ops together", "", 3], ["Continuous delivery", "release often, safely", "", 4]] },
    { t: "compare", cols: ["CNCF project started by Huawei", "What it does"], rows: [["KubeEdge", "extends Kubernetes to edge devices"], ["Volcano", "batch, AI and big data scheduling on Kubernetes"], ["Karmada", "manages many Kubernetes clusters (multi-cloud)"]] },
    { t: "tip", text: "Cloud native is about **how** an app is built and run to use the cloud, not just **where** it runs. Trends: serverless, cloud native AI, edge, multi-cloud." }
  ], key: ["Five CNCF examples: containers, service meshes, microservices, immutable infrastructure, declarative APIs.", "Architecture evolved monolith → SOA → microservices → mesh / serverless."] },

  { id: "cl-containers", ch: "cl7", title: "Containers, images and registries", tricky: true, blocks: [
    { t: "split", cols: [
      { h: "Virtual machines", c: 7, blocks: [{ t: "stack", layers: [["App", "", 2], ["Guest OS (each VM)", "", 3], ["Hypervisor", "", 1], ["Hardware", "", 7]] }] },
      { h: "Containers", c: 1, blocks: [{ t: "stack", layers: [["App · App · App", "share the host kernel", 2], ["Container engine", "Docker, containerd, iSula", 1], ["Host OS", "", 4], ["Hardware", "", 7]] }] }] },
    { t: "cards", cols: 3, items: [["Image", "read-only, layered template", "", 1], ["Container", "a running image + a writable layer", "", 2], ["Registry", "stores and shares images (SWR, Docker Hub)", "", 3], ["Namespaces", "isolation: PID, network, mount…", "", 4], ["cgroups", "limits CPU and memory", "", 5], ["Dockerfile", "the recipe to build an image", "", 6]] },
    { t: "code", term: true, lines: [["docker pull nginx", "download an image"], ["docker run -d -p 8080:80 nginx", "run it in the background; host 8080 → container 80"], ["docker ps", "list running containers"], ["docker build -t app:v1 .", "build an image from the Dockerfile here"], ["docker push swr.ap-southeast-1.myhuaweicloud.com/org/app:v1", "upload it to SWR"]] }
  ], key: ["Containers share the host kernel: start in seconds, small, dense, weaker isolation than VMs.", "Image (template) → container (running instance) → registry (where images live)."] },

  { id: "cl-k8s-arch", ch: "cl7", title: "Kubernetes architecture", tricky: true, blocks: [
    { t: "split", cols: [
      { h: "Control plane (master)", c: 1, blocks: [{ t: "cards", cols: 1, items: [["kube-apiserver", "the front door: everything talks to it", "", 1], ["etcd", "key-value store of the cluster state", "", 4], ["kube-scheduler", "picks a node for each new Pod", "", 3], ["kube-controller-manager", "controllers keep actual = desired", "", 2]] }] },
      { h: "Worker node", c: 2, blocks: [{ t: "cards", cols: 1, items: [["kubelet", "agent: runs and watches the Pods", "", 2], ["kube-proxy", "network rules for Services", "", 5], ["Container runtime", "containerd, iSula…", "", 7], ["Pods", "your containers", "", 3]] }] }] },
    { t: "flow", steps: [["kubectl apply", "desired state (YAML)", 7], ["API server", "", 1], ["etcd", "stored", 4], ["Scheduler", "chooses a node", 3], ["kubelet", "starts the containers", 2]] },
    { t: "tip", text: "Kubernetes is **declarative**: describe what you want; controllers keep reconciling, so failed Pods are replaced automatically. It grew out of Google's **Borg** and was the first CNCF graduated project." }
  ], key: ["Control plane: apiserver, etcd, scheduler, controller-manager.", "Every node: kubelet, kube-proxy, container runtime."] },

  { id: "cl-k8s-objects", ch: "cl7", title: "Kubernetes objects", tricky: true, blocks: [
    { t: "cards", cols: 3, items: [
      ["Pod", "smallest deployable unit", "1+ containers sharing one IP and volumes", 1],
      ["Deployment", "stateless replicas", "rolling update, rollback", 2],
      ["StatefulSet", "stateful apps", "stable names and own storage", 4],
      ["DaemonSet", "one Pod per node", "log and monitoring agents", 3],
      ["Job / CronJob", "run to completion", "once, or on a schedule", 5],
      ["Service", "stable IP + DNS name", "load-balances across Pods", 6],
      ["Ingress", "HTTP/HTTPS routing", "Layer 7 entry to Services", 7],
      ["Namespace", "virtual partition of a cluster", "", 7],
      ["ConfigMap / Secret", "configuration / sensitive data", "", 7]] },
    { t: "compare", cols: ["Service type", "Reachable from"], rows: [["ClusterIP (default)", "inside the cluster only"], ["NodePort", "every node's IP on a port (30000–32767)"], ["LoadBalancer", "a cloud load balancer (on Huawei Cloud: ELB)"]] },
    { t: "code", title: "deployment.yaml", lines: [["apiVersion: apps/v1", ""], ["kind: Deployment", "the object type", 1], ["spec:", ""], ["  replicas: 3", "keep 3 Pods running", 2], ["  selector: {matchLabels: {app: web}}", "find Pods by label", 4], ["  template: …image: nginx", "the Pod to create", 3]] }
  ], key: ["Pod < Deployment (stateless) / StatefulSet (stateful) / DaemonSet (every node).", "Services and Deployments find Pods through labels and selectors."] },

  { id: "cl-istio", ch: "cl7", title: "Service mesh and Istio", blocks: [
    { t: "split", cols: [
      { h: "Control plane", c: 4, blocks: [{ t: "cards", cols: 1, items: [["istiod", "pushes routing rules, certificates and service discovery to the proxies", "", 4]] }] },
      { h: "Data plane", c: 1, blocks: [{ t: "flow", steps: [["Service A", "", 2], ["Envoy sidecar", "", 1], ["Envoy sidecar", "", 1], ["Service B", "", 2]], arrows: ["", "mTLS", ""] }] }] },
    { t: "cards", cols: 3, items: [["Traffic management", "canary (gray) releases, retries, timeouts, circuit breaking", "", 1], ["Security", "mutual TLS, authorization", "", 6], ["Observability", "metrics, logs, traces", "", 2]] },
    { t: "tip", text: "A mesh moves communication logic **out of the code** into proxies, so services don't need changes. Huawei Cloud's managed mesh is **ASM**." }
  ], key: ["Data plane = Envoy sidecars; control plane = istiod.", "Canary release: send e.g. 10% of traffic to the new version first."] },

  { id: "cl-hc-containers", ch: "cl7", title: "Huawei Cloud containers: CCE, CCI, SWR, ASM", tricky: true, blocks: [
    { t: "compare", cols: ["Service", "What it is", "You manage"], rows: [
      ["CCE", "managed Kubernetes clusters; nodes are ECSs or BMSs (CCE Turbo: high-performance networking)", "nodes and workloads"],
      ["CCI", "serverless containers: no clusters or nodes; billed per second", "only your containers"],
      ["SWR", "container image registry: store, manage, distribute images", "your images"],
      ["ASM", "managed, Istio-based service mesh", "traffic rules"]] },
    { t: "flow", steps: [["Dockerfile", "", 7], ["Image", "docker build", 2], ["SWR", "docker push", 3], ["CCE or CCI", "deploy workloads", 1], ["ASM", "gray release, monitoring", 4]] },
    { t: "tip", text: "A cluster's type is fixed: a CCE standard cluster can't be turned into a Turbo cluster later. In a spike, a CCE add-on can **burst** Pods into CCI instead of adding nodes." }
  ], key: ["CCE = you get a cluster; CCI = just run containers.", "SWR stores images; ASM manages traffic between services."] }
].forEach(function (l) { window.LESSONS[l.id] = l; });
