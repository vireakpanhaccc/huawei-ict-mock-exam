// Cloud Track · Cloud direction (60% of the exam). Covers only the scope rows ticked for the
// Preliminary Stage: cloud computing basics and basic operations of cloud services (cloud computing
// basics, Huawei Cloud, compute, networking, storage, database services) and cloud native application
// building (architecture overview, infrastructure). Huawei Cloud facts follow Huawei Cloud's own
// documentation; details that differ between versions or regions are left out. Questions are original.
//
// Compact format, expanded into the usual question objects (see the top of bank/openeuler.js):
//   ["tf", statement, true|false, why]
//   ["s",  question, [options], "B", why]       one right option
//   ["m",  question, [options], "ACD", why]     two or more right options
// An optional last element { group: "x" } keeps questions that give each other away out of one set.
// Options are shuffled when a set is built, so the letters here don't matter to you.
window.BANK = window.BANK || {};
window.BANK.cloud = [];
(function () {
  var bank = window.BANK.cloud, n = {};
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
  var BASICS = "Cloud computing basics", HC = "Huawei Cloud", COMPUTE = "Compute services", NET = "Networking services",
    STORAGE = "Cloud storage services", DB = "Database services", CNA = "Cloud native architecture", CNI = "Cloud native infrastructure";

  // ------------------------------------------------------------ cloud computing basics
  add("cl-it-evolution", BASICS, [
    ["tf", "Virtualization alone is a cloud: once your servers run as VMs, you have cloud computing.", false,
      "Virtualization is the **foundation**, but a cloud also needs on-demand self-service, resource pooling, rapid elasticity, broad network access and measured (pay-per-use) service."],
    ["s", "Which order matches the IT evolution described in the exam outline?",
      ["Physical environment → virtualization → private/public cloud", "Private cloud → virtualization → physical environment", "Virtualization → physical environment → public cloud", "Public cloud → private cloud → virtualization"], "A",
      "The outline's own wording: physical environment → virtualization environment → private cloud / public cloud."],
    ["s", "Which problem of the one-application-per-physical-server model did virtualization mainly solve?",
      ["Low hardware utilization: most servers sat mostly idle", "Applications couldn't use the network", "Servers couldn't run an operating system", "Data couldn't be stored on disks"], "A",
      "Running many VMs on one server consolidates workloads, so expensive hardware isn't left idle."],
    ["tf", "Moving from buying servers (CapEx) to paying for cloud resources as you use them (OpEx) is a benefit of cloud computing.", true,
      "Cloud turns a large upfront purchase into an operating expense that follows actual use."],
    ["m", "Compared with a traditional server room, which are advantages of cloud computing? (Choose all that apply)",
      ["Resources in minutes through self-service", "Elastic scaling up and down with demand", "No need to think about security at all", "Paying only for what you use"], "ABD",
      "Speed, elasticity and pay-per-use are core benefits. Security is shared: the provider secures the cloud, you still secure your data, accounts and settings."],
    ["tf", "In the virtualization stage, one physical server can run several isolated virtual machines, each with its own operating system.", true,
      "That's what a hypervisor does: many isolated VMs, each with its own guest OS, on one physical machine."]
  ]);

  add("cl-virtualization", BASICS, [
    ["s", "Which hypervisor type runs directly on the physical hardware, without a host operating system?",
      ["Type 1 (bare-metal)", "Type 2 (hosted)", "A container engine", "A paravirtual driver"], "A",
      "Type 1 hypervisors (KVM, Xen, ESXi, Hyper-V) sit on the hardware. Type 2 runs as an application on a host OS."],
    ["tf", "VMware Workstation and VirtualBox, which run as applications on a desktop operating system, are type 1 hypervisors.", false,
      "They run on top of a host OS, so they're **type 2** (hosted) hypervisors."],
    ["s", "How does paravirtualization differ from full virtualization?",
      ["The guest OS is modified to call the hypervisor directly", "The guest OS runs unmodified while the hypervisor translates its instructions", "No hypervisor is used at all", "Each VM gets its own physical CPU"], "A",
      "Paravirtualized guests are changed to make hypercalls (as in Xen PV). Full virtualization keeps the guest unmodified."],
    ["m", "Which are properties of virtual machines? (Choose all that apply)",
      ["Partitioning: several VMs share one physical server", "Isolation: a crash in one VM doesn't affect the others", "Encapsulation: a VM is saved as a set of files", "Hardware independence: a VM can move to another host"], "ABCD",
      "All four are the classic properties of virtualization."],
    ["tf", "Intel VT-x and AMD-V are CPU extensions that support hardware-assisted virtualization.", true,
      "They let unmodified guest operating systems run efficiently with help from the CPU."],
    ["s", "Which open-source hypervisor is built into the Linux kernel?",
      ["KVM", "Hyper-V", "VMware ESXi", "VMware Workstation"], "A",
      "KVM (Kernel-based Virtual Machine) is a Linux kernel module. Hyper-V and ESXi are proprietary; Workstation is a type 2 product."],
    ["tf", "In virtualization terms, the host is the virtual machine and the guest is the physical server.", false,
      "The other way round: the **host** is the physical machine, the **guest** is the VM running on it."]
  ]);

  add("cl-cloud-def", BASICS, [
    ["m", "Which are essential characteristics of cloud computing in the NIST definition? (Choose all that apply)",
      ["On-demand self-service", "Rapid elasticity", "Measured service", "Mandatory on-premises hardware", "Resource pooling"], "ABCE",
      "The five are on-demand self-service, broad network access, resource pooling, rapid elasticity and measured service."],
    ["s", "A user creates a server from the web console at midnight without contacting anyone. Which characteristic is this?",
      ["On-demand self-service", "Measured service", "Broad network access", "Resource pooling"], "A",
      "Getting resources yourself, whenever you need them, is on-demand self-service."],
    ["s", "Servers are added quickly for a sales event and released afterwards. Which characteristic is this?",
      ["Rapid elasticity", "Resource pooling", "Measured service", "Broad network access"], "A",
      "Scaling out and back in quickly with demand is rapid elasticity."],
    ["tf", "Measured service means resource usage is monitored and reported, so you can be billed for what you actually use.", true,
      "Metering is what makes pay-per-use possible."],
    ["tf", "Resource pooling means each customer gets dedicated physical servers that are never shared.", false,
      "Pooling means many tenants share a pool of resources that is assigned dynamically. Dedicated hardware is the exception (for example BMS)."],
    ["s", "How many essential characteristics of cloud computing does the NIST definition list?",
      ["5", "3", "4", "7"], "A",
      "NIST SP 800-145: **5** essential characteristics, 3 service models and 4 deployment models."],
    ["s", "Which is NOT a benefit of cloud computing?",
      ["Customers never need to back up or protect their own data", "Lower upfront investment", "Faster delivery of resources", "Global reach through many regions"], "A",
      "Responsibility is shared: the customer still protects and backs up their own data."]
  ]);

  add("cl-deploy", BASICS, [
    ["s", "A bank keeps customer data in its own data center but sends extra web traffic to a public cloud at peak times. Which deployment model is this?",
      ["Hybrid cloud", "Public cloud", "Private cloud", "Community cloud"], "A",
      "A private environment connected to a public cloud, with workloads moving between them, is a hybrid cloud."],
    ["tf", "A private cloud can only run in the organization's own building.", false,
      "Private means **dedicated to one organization**. It can run on-premises or be hosted by a provider for that organization."],
    ["s", "Which deployment model is shared by several organizations with common concerns, such as government agencies?",
      ["Community cloud", "Hybrid cloud", "Public cloud", "Private cloud"], "A",
      "A community cloud serves a group of organizations with shared requirements."],
    ["m", "Which statements about public clouds are correct? (Choose all that apply)",
      ["Many customers (tenants) share the provider's infrastructure", "Resources are rented on demand without buying hardware", "The customer must own the data center", "Huawei Cloud is an example of a public cloud"], "ABD",
      "In a public cloud the provider owns the data centers; customers share them and rent resources on demand."],
    ["tf", "A hybrid cloud connects a private environment with a public cloud so that workloads and data can move between them.", true,
      "That connection (for example over VPN or Direct Connect) is what makes it hybrid."],
    ["s", "What is a typical reason to choose a private cloud rather than a public cloud?",
      ["Strict control and compliance requirements for sensitive data", "No upfront hardware cost", "Instant access to many global regions", "Paying only per second of use"], "A",
      "Control and compliance push toward private cloud; the other three are strengths of public cloud."]
  ]);

  add("cl-service-models", BASICS, [
    ["s", "In IaaS, which layers does the customer still manage?",
      ["The operating system, runtime, applications and data", "The physical servers", "The data center network cabling", "The virtualization layer"], "A",
      "The provider manages hardware and virtualization; the customer manages the OS, runtime, applications and data."],
    ["s", "A company deploys its own code to a managed platform and never touches the OS or runtime. Which service model is this?",
      ["PaaS", "IaaS", "SaaS", "On-premises"], "A",
      "In PaaS you bring the application and data; the provider runs the OS, runtime and middleware."],
    ["s", "Employees use a web email and office suite; the provider runs everything behind it. Which service model is this?",
      ["SaaS", "PaaS", "IaaS", "On-premises"], "A",
      "Using finished software over the internet is SaaS."],
    ["tf", "ECS (Elastic Cloud Server) is an example of IaaS.", true,
      "ECS rents you virtual servers: compute infrastructure on which you install and manage the OS and apps."],
    ["tf", "In SaaS, the customer is responsible for patching the application's operating system.", false,
      "In SaaS the provider manages everything up to and including the application."],
    ["m", "Which are IaaS services on Huawei Cloud? (Choose all that apply)",
      ["ECS", "EVS", "VPC", "A ready-to-use online meeting application"], "ABC",
      "Servers, disks and networks are infrastructure. A finished meeting app is SaaS."],
    ["s", "Going from IaaS to PaaS to SaaS, what happens to the customer's management work?",
      ["It decreases: the provider manages more layers", "It increases: the customer manages more layers", "It stays exactly the same", "It moves to the network carrier"], "A",
      "Each step up hands more layers to the provider."],
    ["m", "In PaaS, which does the provider manage? (Choose all that apply)",
      ["The operating system", "Runtime and middleware", "Physical servers and storage", "The customer's application code", "The customer's data"], "ABC",
      "The customer keeps the application and its data; the provider handles everything underneath."]
  ]);

  // ------------------------------------------------------------ Huawei Cloud
  add("cl-hc-overview", HC, [
    ["s", "Where on Huawei Cloud do partners offer images, SaaS applications and services to customers?",
      ["KooGallery", "Cloud Eye", "IAM", "VPC"], "A",
      "KooGallery is Huawei Cloud's marketplace for partner products."],
    ["m", "Which are ways to use Huawei Cloud services? (Choose all that apply)",
      ["The management console (web)", "APIs", "SDKs", "The KooCLI command-line tool"], "ABCD",
      "The same services can be used from the console, through REST APIs, with SDKs or from the command line."],
    ["s", "Which service category does OBS belong to?",
      ["Storage", "Compute", "Networking", "Database"], "A",
      "OBS (Object Storage Service) is a storage service."],
    ["tf", "Huawei Cloud Stack brings Huawei Cloud services into a customer's own data center for a private or hybrid cloud.", true,
      "Huawei Cloud is the public cloud; Huawei Cloud Stack is deployed on-premises."],
    ["s", "A company wants to monitor its ECSs' CPU usage and receive alarms. Which service does this?",
      ["Cloud Eye", "KooGallery", "IMS", "SWR"], "A",
      "Cloud Eye monitors cloud resources and raises alarms (Auto Scaling's alarm policies use it too)."],
    ["m", "Which are Huawei Cloud database services? (Choose all that apply)",
      ["RDS", "GeminiDB", "GaussDB", "ELB"], "ABC",
      "ELB (Elastic Load Balance) is a networking service."]
  ]);

  add("cl-region-az", HC, [
    ["s", "What is an AZ (availability zone) on Huawei Cloud?",
      ["One or more physical data centers in a region, with independent power, cooling and fire protection", "A country where Huawei Cloud sells services", "A group of IAM users", "A single server rack"], "A",
      "Each AZ has independent cooling, fire extinguishing, moisture-proof and electricity facilities."],
    ["tf", "AZs in the same region are connected by high-speed, low-latency links, so an application can run across AZs for high availability.", true,
      "AZs in a region are linked by high-speed optical fiber; spreading an app across AZs survives a data center failure."],
    ["tf", "An EVS disk in AZ 1 can be attached to an ECS in AZ 2 of the same region.", false,
      "EVS disks can only be attached to servers in the **same AZ**.", { group: "cl-evs-az" }],
    ["s", "Most of your users are in Singapore. What is the main reason to choose a region close to them?",
      ["Lower network latency", "IAM works only in nearby regions", "Closer regions are free", "Images exist only in nearby regions"], "A",
      "Distance adds delay, so a nearby region gives users faster responses."],
    ["m", "Which factors should you weigh when choosing a region? (Choose all that apply)",
      ["Distance to your users (latency)", "Data residency and compliance rules", "Services available in that region", "Price differences between regions"], "ABCD",
      "Latency, compliance, service availability and price all differ between regions."],
    ["tf", "Resources in different regions share the same private network by default.", false,
      "Regions are isolated from each other; you need services such as Cloud Connect to link them privately."],
    ["s", "Which statement about regions is correct?",
      ["Regions are separated geographically and isolated from each other", "Every region contains exactly one data center", "A region is the same thing as an AZ", "You can create resources only in the region closest to you"], "A",
      "A region is a geographic area that usually contains several AZs."],
    ["tf", "A region usually contains several AZs.", true,
      "Huawei Cloud divides a region into multiple independent AZs."]
  ]);

  add("cl-billing", HC, [
    ["s", "A web server must run 24/7 for the next year. Which ECS billing mode is usually the cheapest safe choice?",
      ["Yearly/monthly", "Pay-per-use", "Spot pricing", "Per-request billing"], "A",
      "Yearly/monthly is prepaid and cheaper than pay-per-use for long use. Spot is cheaper still but can be reclaimed at any time, which doesn't suit a 24/7 server."],
    ["tf", "Pay-per-use ECSs are prepaid: you pay before using them.", false,
      "Pay-per-use is **postpaid**: billed by the second and settled by the hour. Yearly/monthly is the prepaid mode."],
    ["s", "How is a pay-per-use ECS metered and settled?",
      ["Metered by the second, settled by the hour", "Metered by the year, settled monthly", "Metered by the day, settled weekly", "Metered by the number of requests"], "A",
      "Huawei Cloud bills pay-per-use ECSs by the second and settles the charges hourly."],
    ["s", "Which workload suits spot ECSs best?",
      ["A stateless, fault-tolerant batch job that can be interrupted", "A core production database that must never stop", "A single-node payment system", "A domain controller for the whole company"], "A",
      "Spot ECSs are discounted but can be reclaimed at any time, so only interruption-tolerant work fits."],
    ["tf", "Huawei Cloud can reclaim a spot ECS at any time.", true,
      "That's the trade-off for the discounted market price."],
    ["m", "Which statements about ECS billing modes are correct? (Choose all that apply)",
      ["Yearly/monthly is prepaid", "Pay-per-use is postpaid", "Spot pricing is postpaid, at a discounted market price", "A spot ECS can be switched to yearly/monthly at any time"], "ABC",
      "Yearly/monthly and pay-per-use can be switched between each other, but a spot ECS can't be converted to either."],
    ["s", "A test environment is needed for 3 days and then deleted. Which billing mode fits?",
      ["Pay-per-use", "Yearly/monthly", "A 3-year commitment", "None: test environments are free"], "A",
      "Short, temporary use is what pay-per-use is for."]
  ]);

  add("cl-iam", HC, [
    ["tf", "A newly created IAM user has full permissions on all resources until you restrict it.", false,
      "New IAM users have **no** permissions until you add them to a group or grant permissions."],
    ["s", "Which identity owns the resources and pays for them?",
      ["The account (created at sign-up)", "An IAM user", "A user group", "An agency"], "A",
      "The account owns resources and is billed. IAM users don't own resources and can't pay."],
    ["s", "What is the recommended way to give 20 developers the same permissions?",
      ["Add them to a user group and grant the permissions to the group", "Grant each user the permissions one by one", "Share the account's password", "Create 20 separate accounts"], "A",
      "Users inherit their groups' permissions, so one change to the group covers everyone."],
    ["tf", "IAM users can own resources and pay for them.", false,
      "Only the account owns resources and pays. IAM users use resources within their permissions."],
    ["s", "You want an O&M company to manage some of your resources using its own account. Which IAM feature do you use?",
      ["Agency", "User group", "Project", "MFA"], "A",
      "An agency delegates access to another account or to a cloud service, and can be changed or revoked at any time."],
    ["m", "Which are basic IAM concepts? (Choose all that apply)",
      ["IAM user", "User group", "Permission (policy or role)", "Project", "Security group"], "ABCD",
      "A security group is a VPC firewall feature, not an IAM concept."],
    ["tf", "IAM is free of charge; you pay only for the resources in your account.", true,
      "Huawei Cloud doesn't charge for IAM."],
    ["s", "What does a project do in IAM?",
      ["Groups and isolates resources in a region", "Stores objects", "Balances network traffic", "Encrypts disks"], "A",
      "Each region has a default project; projects let you group and isolate resources and grant permissions on them."],
    ["s", "Which practice follows the principle of least privilege?",
      ["Grant each user only the permissions their job needs", "Put every user in the admin group", "Let everyone log in with the account itself", "Give permissions to all users in all regions"], "A",
      "Least privilege limits the damage a mistake or a stolen password can do."]
  ]);

  // ------------------------------------------------------------ compute
  add("cl-ecs", COMPUTE, [
    ["s", "What does the ECS flavor name s6.large.2 mean?",
      ["General computing, 6th generation, 2 vCPUs, 2 GiB per vCPU (4 GiB)", "Storage-optimized, 6 disks, large memory, 2 GPUs", "6 vCPUs, a large disk and 2 GiB of memory in total", "Spot instance, 6 hours, 2 regions"], "A",
      "Flavors are named AB.C.D: **s** = general computing, **6** = generation, **large** = 2 vCPUs, **.2** = 2 GiB of memory per vCPU."],
    ["tf", "In an ECS flavor name, the last number (as in .2 or .4) is the memory in GiB per vCPU.", true,
      "s6.large.2 has 2 vCPUs × 2 GiB = 4 GiB; a .4 flavor would have 4 GiB per vCPU."],
    ["s", "Which ECS series letter means memory-optimized?",
      ["m", "s", "c", "p"], "A",
      "**m** = memory-optimized, **s** = general computing, **c** = general computing-plus, **p** = GPU-accelerated."],
    ["m", "Which make up a running ECS? (Choose all that apply)",
      ["vCPUs and memory (the flavor)", "An image with the OS", "A system disk (EVS)", "A VPC subnet and a security group"], "ABCD",
      "An ECS combines a flavor, an image, EVS disks and a network connection. An EIP is optional."],
    ["tf", "An ECS must always have an EIP, otherwise it can't run.", false,
      "An EIP only gives direct internet access. ECSs run fine with private IPs, or reach the internet through a NAT gateway."],
    ["s", "How do you usually log in to a Linux ECS created with a key pair?",
      ["SSH with the private key", "RDP with the public key", "FTP with the account password", "Through an IAM user group"], "A",
      "Linux ECSs are reached with SSH using the key pair's private key; Windows ECSs use remote desktop (RDP)."],
    ["tf", "Kunpeng ECSs use Arm-based Kunpeng processors, so binaries built only for x86 won't run on them unmodified.", true,
      "Arm and x86 have different instruction sets; native code must be rebuilt for Arm."],
    ["s", "Which ECS type suits a large in-memory database best?",
      ["Memory-optimized", "General computing", "GPU-accelerated", "The smallest flavor available"], "A",
      "Memory-optimized ECSs give a high ratio of memory to vCPUs."]
  ]);

  add("cl-bms", COMPUTE, [
    ["s", "What is the main difference between BMS and ECS?",
      ["A BMS is a whole physical server with no virtualization layer; an ECS is a VM", "A BMS is a VM; an ECS is a physical server", "A BMS can't use a VPC", "A BMS is only for storage"], "A",
      "BMS gives you a dedicated physical server; ECS gives you a virtual machine on a shared host."],
    ["tf", "Because there is no virtualization layer, applications on a BMS access the physical CPU and memory directly.", true,
      "No virtualization overhead: the resources are dedicated to the BMS's workload."],
    ["m", "Which workloads are typical for BMS? (Choose all that apply)",
      ["Core databases needing dedicated, isolated resources", "High-performance computing", "Big data", "A small personal blog with little traffic"], "ABC",
      "BMS is for performance, isolation and compliance. A small blog fits a small ECS."],
    ["tf", "BMS users share the physical server's resources with other tenants.", false,
      "A BMS's resources are exclusive to its user; sharing is how ECSs work."],
    ["s", "You need to run your own hypervisor and many VMs on dedicated hardware. What fits?",
      ["A BMS with your own virtualization software installed", "A spot ECS", "An OBS bucket", "CCI"], "A",
      "A BMS doesn't come with a virtualization platform, but you can install one yourself."],
    ["tf", "A BMS can be provisioned on demand from the console and used with cloud services such as VPC.", true,
      "BMS combines physical-server performance with cloud convenience."]
  ]);

  add("cl-ims", COMPUTE, [
    ["m", "Which are image types in IMS? (Choose all that apply)",
      ["Public image", "Private image", "Shared image", "KooGallery image", "Security group image"], "ABCD",
      "The four types are public, private, shared and KooGallery images."],
    ["s", "A private image contains the system disk and all the data disks of a server. Which type is it?",
      ["Full-ECS image", "System disk image", "Data disk image", "ISO image"], "A",
      "A full-ECS image captures the whole server: system disk plus all attached data disks."],
    ["tf", "A public image is created by you and only your account can see it.", false,
      "Public images are provided by Huawei Cloud for everyone. Images you create are **private** images."],
    ["s", "What is a shared image?",
      ["A private image that another account has shared with you", "A public image that anyone can edit", "An image stored on a shared EVS disk", "An image Huawei publishes on KooGallery"], "A",
      "Sharing lets another account use your private image."],
    ["tf", "You can create a private image from an existing ECS, then use it to create many ECSs with the same software.", true,
      "This is the usual way to deploy identical servers quickly."],
    ["s", "What is a data disk image used for?",
      ["Creating EVS data disks that contain the same service data", "Booting a new ECS", "Installing an OS from a CD", "Sharing an IAM policy"], "A",
      "A data disk image holds only service data, for creating data disks."],
    ["s", "Which images come from third-party providers with software pre-installed?",
      ["KooGallery images", "Public images", "Data disk images", "Full-ECS images"], "A",
      "KooGallery images are provided by service providers experienced in configuring cloud servers."]
  ]);

  add("cl-as", COMPUTE, [
    ["m", "Which are AS policy types? (Choose all that apply)",
      ["Alarm-based", "Scheduled", "Periodic", "Random"], "ABC",
      "Alarm-based (a metric crosses a threshold), scheduled (once at a set time) and periodic (daily, weekly, monthly)."],
    ["s", "What does an AS configuration define?",
      ["The template for new instances: flavor, image, disks, key pair", "The minimum and maximum number of instances", "When scaling happens", "Which ELB listener to delete"], "A",
      "The configuration is the template; the group sets the numbers; the policy decides when."],
    ["s", "What does an AS group define?",
      ["The set of instances, with minimum, expected and maximum counts, the network and the load balancer", "Only the ECS flavor", "The billing account", "The OBS bucket for logs"], "A",
      "An AS group holds the instances and the limits AS must respect."],
    ["tf", "During the cooldown period after an alarm-triggered scaling action, AS ignores further alarm-based triggers.", true,
      "The cooldown stops AS from reacting again before the new instances take effect.", { group: "cl-as-cooldown" }],
    ["tf", "The cooldown period also blocks scheduled and periodic policies.", false,
      "The cooldown applies only to **alarm-based** policies. Scheduled, periodic and manual scaling still run.", { group: "cl-as-cooldown" }],
    ["s", "By default, which instance does AS remove first when scaling in?",
      ["The oldest instance created from the oldest AS configuration", "The newest instance", "A random instance", "An ECS you added to the group by hand"], "A",
      "That's the default removal policy. ECSs added manually are removed last."],
    ["tf", "ECSs added to an AS group by hand are removed before the instances AS created.", false,
      "Manually added ECSs are the **last** to be removed."],
    ["s", "CPU usage stays above 80% for 5 minutes and AS adds 2 ECSs. Which kind of policy triggered this?",
      ["Alarm-based policy", "Scheduled policy", "Periodic policy", "Manual scaling"], "A",
      "A metric crossing a threshold is an alarm (Cloud Eye) triggering an alarm-based policy."]
  ]);

  // ------------------------------------------------------------ networking
  add("cl-net-basics", NET, [
    ["tf", "In a cloud network, routers, firewalls and load balancers are delivered as software services you can set up in minutes.", true,
      "VPCs, security groups, ELB and NAT gateways replace boxes you would otherwise buy and cable."],
    ["s", "What isolates one tenant's network from another's on Huawei Cloud?",
      ["VPC", "EIP", "OBS", "IMS"], "A",
      "Each VPC is a logically isolated private network."],
    ["m", "Which are differences between traditional and cloud networks? (Choose all that apply)",
      ["Cloud networks are created through a console or API instead of by cabling devices", "Cloud networks scale elastically and are paid for by use", "Cloud networks don't use IP addresses", "Traditional networks rely on physical devices bought in advance"], "ABD",
      "Cloud networks still use IP addresses, subnets and routing; what changes is how they're delivered."],
    ["s", "Which networking idea is the same in traditional and cloud networks?",
      ["IP addressing, subnets and routing", "Buying switches before you use them", "Cabling each server by hand", "Planning rack space yourself"], "A",
      "The concepts carry over; only the delivery is software-defined."],
    ["tf", "Cloud networking removes the need for firewalls or any access control.", false,
      "You still control access, with security groups and network ACLs."],
    ["s", "Which service gives an ECS a public IP address for internet access?",
      ["EIP", "VPC peering", "IMS", "SFS"], "A",
      "An EIP (elastic IP) is a public IP address you bind to a resource."]
  ]);

  add("cl-vpc", NET, [
    ["s", "How many IP addresses does a /24 CIDR block contain?",
      ["256", "24", "65,536", "1,024"], "A",
      "32 − 24 = 8 host bits, and 2^8 = 256. A /16 has 65,536."],
    ["tf", "By default, ECSs in different subnets of the same VPC can communicate with each other, if security rules allow it.", true,
      "Subnets in one VPC are routed to each other by default."],
    ["tf", "Two different VPCs can communicate over private IPs by default.", false,
      "VPCs are isolated from each other. Connect them with a VPC peering connection, for example."],
    ["s", "Which CIDR block is a private range suitable for a VPC?",
      ["192.168.0.0/16", "8.8.8.0/24", "1.1.1.0/24", "203.0.113.0/24"], "A",
      "VPCs use private ranges: 10.0.0.0/8, 172.16.0.0/12 and 192.168.0.0/16 (or smaller blocks inside them)."],
    ["s", "Two VPCs in the same region must exchange traffic over private IPs. What do you create?",
      ["A VPC peering connection", "An EIP for each ECS", "A new IAM user group", "An OBS bucket policy"], "A",
      "VPC peering connects two VPCs in the same region privately."],
    ["m", "Which statements about subnets are correct? (Choose all that apply)",
      ["A subnet's CIDR must be inside the VPC's CIDR", "ECSs get private IP addresses from their subnet", "Two subnets in the same VPC may overlap", "Route tables decide where subnet traffic goes"], "ABD",
      "Subnets in a VPC must not overlap."],
    ["s", "What is a route table used for in a VPC?",
      ["Deciding where network traffic is sent", "Storing VM images", "Assigning IAM permissions", "Balancing traffic across servers"], "A",
      "Routes direct traffic from subnets to its next hop."]
  ]);

  add("cl-sg-acl", NET, [
    ["s", "What does a security group protect?",
      ["The instances (such as ECSs) associated with it", "A whole region", "OBS buckets", "IAM users"], "A",
      "Security groups work at the instance level."],
    ["s", "What does a network ACL protect?",
      ["A subnet and all the instances in it", "A single process", "An IAM project", "A KooGallery image"], "A",
      "Network ACLs work at the subnet level."],
    ["tf", "Security groups are stateful: if a request is allowed in, the response is allowed back out automatically.", true,
      "You don't need a separate outbound rule for replies to allowed traffic."],
    ["tf", "Every instance must belong to at least one security group, while network ACLs are optional.", true,
      "Security groups are mandatory; you add a network ACL only if you want subnet-level rules."],
    ["s", "Traffic enters a subnet that has a network ACL, and the ECS has security groups. Which rules are matched first?",
      ["The network ACL's, then the security group's", "The security group's, then the network ACL's", "Only the security group's", "Only the network ACL's"], "A",
      "Traffic meets the subnet's network ACL first; if the two conflict, the network ACL rule wins."],
    ["tf", "A subnet can be associated with several network ACLs at the same time.", false,
      "A subnet can have only **one** network ACL. (An instance can have several security groups.)"],
    ["m", "Which statements are correct? (Choose all that apply)",
      ["An ECS can be associated with more than one security group", "A network ACL applies to a whole subnet", "Network ACL rules are matched by rule number, lowest first", "One security group filters traffic for an entire region at once"], "ABC",
      "Security groups protect the instances associated with them, not a whole region."],
    ["s", "A web ECS must accept HTTPS from the internet. Which inbound rule do you add to its security group?",
      ["Allow TCP 443 from 0.0.0.0/0", "Allow UDP 53 from 0.0.0.0/0", "Allow TCP 3389 from 0.0.0.0/0", "Allow TCP 22 from 0.0.0.0/0"], "A",
      "HTTPS is TCP port 443. 53 is DNS, 3389 is RDP and 22 is SSH."],
    ["s", "Which port must a security group allow for SSH to a Linux ECS?",
      ["TCP 22", "TCP 3389", "TCP 80", "UDP 161"], "A",
      "SSH listens on TCP 22; RDP (Windows) uses 3389."]
  ]);

  add("cl-eip-nat", NET, [
    ["s", "Twenty ECSs without EIPs need to download updates from the internet without being reachable from it. What do you set up?",
      ["A NAT gateway SNAT rule with one EIP", "A DNAT rule for each ECS", "VPC peering", "An EIP on every ECS"], "A",
      "SNAT lets many private servers share one EIP for outbound access while their private IPs stay hidden."],
    ["s", "Internet users must reach port 80 of a private ECS through the NAT gateway's EIP. Which rule?",
      ["DNAT (port mapping)", "SNAT", "A network ACL deny rule", "VPC peering"], "A",
      "DNAT maps a port (or IP) of the EIP to a private server, for inbound access."],
    ["tf", "An EIP can be unbound from one ECS and bound to another.", true,
      "That's what makes it \"elastic\": the public IP moves with your needs."],
    ["tf", "SNAT exposes each ECS's private IP address to the internet.", false,
      "SNAT hides the private IPs: the internet only sees the shared EIP."],
    ["m", "Which resources can an EIP be bound to? (Choose all that apply)",
      ["ECS", "BMS", "NAT gateway", "Load balancer", "IAM user group"], "ABCD",
      "EIPs bind to network-facing resources; an IAM user group is an identity concept."],
    ["s", "Which bandwidth option lets several EIPs draw from one pool of bandwidth?",
      ["Shared bandwidth", "Billing by traffic", "Dynamic BGP", "Yearly/monthly"], "A",
      "Shared bandwidth is bought once and used by many EIPs."],
    ["tf", "A private NAT gateway lets servers in a VPC reach other VPCs or on-premises networks through transit IP addresses, even when CIDR blocks overlap.", true,
      "Private NAT maps private IPs to transit IPs; a common use is connecting networks with overlapping CIDRs."],
    ["s", "What does the dynamic BGP line type give an EIP?",
      ["Automatic failover and choice of the best path when a link fails", "Free bandwidth", "Encryption of all traffic", "A fixed private IP"], "A",
      "Dynamic BGP connects to several carriers and reroutes automatically."]
  ]);

  add("cl-elb", NET, [
    ["s", "What is ELB's default load balancing algorithm?",
      ["Weighted round robin", "Weighted least connections", "Source IP hash", "Connection ID"], "A",
      "Weighted round robin is the default."],
    ["s", "Requests from the same client should keep going to the same backend server. Which algorithm does that?",
      ["Source IP hash", "Weighted round robin", "Weighted least connections", "Connection ID"], "A",
      "Source IP hash sends the same client IP to the same server."],
    ["s", "Backends hold long-lived connections. Which algorithm is suggested?",
      ["Weighted least connections", "Weighted round robin", "Source IP hash", "Connection ID"], "A",
      "Least connections balances by current load, which suits long connections."],
    ["tf", "The connection ID algorithm is available only on dedicated load balancers.", true,
      "Connection ID hashes the QUIC connection ID; shared load balancers have the other three algorithms."],
    ["tf", "ELB keeps sending traffic to a backend server after it fails its health check.", false,
      "Health checks take failed servers out of rotation until they recover."],
    ["m", "Which are parts of an ELB setup? (Choose all that apply)",
      ["Load balancer", "Listener (protocol and port)", "Backend server group", "Health check", "Private image"], "ABCD",
      "Images belong to IMS, not to ELB."],
    ["m", "Which are Layer 7 (application layer) listener protocols? (Choose all that apply)",
      ["HTTP", "HTTPS", "TCP", "UDP"], "AB",
      "HTTP and HTTPS are Layer 7; TCP and UDP are Layer 4."]
  ]);

  add("cl-vpn", NET, [
    ["m", "Which components make up a Huawei Cloud site-to-cloud (S2C) VPN? (Choose all that apply)",
      ["VPN gateway (cloud side)", "Customer gateway (the on-premises device)", "VPN connection (the IPsec tunnel)", "A NAT gateway DNAT rule"], "ABC",
      "A VPN = VPN gateway + customer gateway + VPN connections between them."],
    ["tf", "VPN connections use IKE and IPsec to encrypt data sent over the internet.", true,
      "IKE negotiates the keys; IPsec encrypts the traffic."],
    ["s", "A company needs a stable, low-latency, high-bandwidth private line from its data center to Huawei Cloud. Which service?",
      ["Direct Connect", "VPN", "EIP", "VPC peering"], "A",
      "Direct Connect uses a dedicated line instead of the internet."],
    ["s", "What is VPN's main advantage over Direct Connect?",
      ["Quick and cheap to set up, over the existing internet connection", "Guaranteed latency on a dedicated line", "No encryption is needed", "Unlimited bandwidth"], "A",
      "VPN rides the internet: fast to deploy and low cost, but latency varies."],
    ["tf", "VPC peering connects an on-premises data center to a VPC over the internet.", false,
      "VPC peering connects two **VPCs**. On-premises networks use VPN or Direct Connect."],
    ["s", "Remote employees need to connect their laptops to a VPC. Which VPN type fits?",
      ["Point-to-cloud (P2C) VPN", "Site-to-cloud (S2C) VPN", "VPC peering", "Shared bandwidth"], "A",
      "**P2C** (point-to-cloud) VPN connects individual devices such as laptops and phones; **S2C** (site-to-cloud) VPN connects a whole on-premises network or data center.",
      { group: "cl-vpn-types" }],
    ["tf", "On Huawei Cloud, S2C (site-to-cloud) VPN uses IPsec, while P2C (point-to-cloud) VPN uses SSL.", true,
      "S2C joins a whole network over an **IPsec** tunnel; P2C connects single devices with an **SSL** client.",
      { group: "cl-vpn-types" }]
  ]);

  // ------------------------------------------------------------ storage
  add("cl-storage-basics", STORAGE, [
    ["s", "Which storage type is used through HTTP(S) REST APIs, as buckets and objects?",
      ["Object storage", "Block storage", "File storage", "Tape storage"], "A",
      "Object storage (OBS on Huawei Cloud) is accessed over HTTP(S)."],
    ["s", "Which Huawei Cloud service provides block storage?",
      ["EVS", "OBS", "SFS", "SWR"], "A",
      "EVS (Elastic Volume Service) provides disks for servers.", { group: "cl-storage-map" }],
    ["s", "Which Huawei Cloud service provides shared file storage over NFS or CIFS?",
      ["SFS", "EVS", "OBS", "IMS"], "A",
      "SFS (Scalable File Service) is shared file storage.", { group: "cl-storage-map" }],
    ["tf", "NAS provides file-level storage over a network, while SAN provides block-level storage over a dedicated network.", true,
      "NAS shares files; SAN shares blocks (over FC or IP/iSCSI)."],
    ["tf", "DAS (direct-attached storage) is designed to be shared by many servers over the network.", false,
      "DAS is attached directly to **one** server."],
    ["m", "Which are typical uses of object storage? (Choose all that apply)",
      ["Backups and archives", "Images and videos for websites", "Big data and AI datasets", "An ECS's boot (system) disk"], "ABC",
      "System disks are block storage (EVS)."],
    ["s", "Which storage suits a database's data files on one server best?",
      ["Block storage (EVS)", "Object storage (OBS)", "Archive storage", "A KooGallery image"], "A",
      "Databases need a low-latency disk attached to the server."],
    ["m", "Which are features of file storage? (Choose all that apply)",
      ["Data is organized as directories and files", "Many servers can mount and share it at once", "It's accessed with protocols such as NFS or CIFS/SMB", "Files are addressed by paths such as /data/report.txt", "Only one server can ever access it"], "ABCD",
      "Sharing between many servers is the whole point of file storage."]
  ]);

  add("cl-evs", STORAGE, [
    ["tf", "An EVS disk can only be attached to servers in the same AZ.", true,
      "Disks and servers must be in the same region **and** AZ.", { group: "cl-evs-az" }],
    ["s", "What is the default EVS device type?",
      ["VBD", "SCSI", "NVMe over Fabrics", "Fibre Channel"], "A",
      "VBD (virtual block device) is the default; SCSI is the other device type."],
    ["s", "A Windows MSCS cluster needs SCSI reservations on a shared disk. Which device type do you choose?",
      ["SCSI", "VBD", "Either, reservations always work", "Neither, use OBS"], "A",
      "Shared VBD disks don't support SCSI reservations; shared SCSI disks do."],
    ["s", "Up to how many servers can one shared EVS disk be attached to?",
      ["16", "2", "64", "1"], "A",
      "A shared disk can be attached to up to 16 servers."],
    ["tf", "You can change a disk's device type from VBD to SCSI after buying it.", false,
      "The device type is fixed once the disk is bought (so is the sharing attribute)."],
    ["tf", "You can expand an EVS disk's capacity, and you can also shrink it later to save money.", false,
      "Capacity can be expanded but never reduced."],
    ["m", "Which statements about snapshots and backups are correct? (Choose all that apply)",
      ["A snapshot quickly captures a disk's data at a point in time", "A backup (CBR) is stored separately, so it survives losing the disk", "A snapshot is a full, disaster-proof copy in another region", "You can roll a disk back to one of its snapshots"], "ABD",
      "Snapshots are quick and live with the disk; for disaster recovery you need backups."],
    ["m", "Which statements about shared EVS disks are true? (Choose all that apply)",
      ["Several servers can attach the same disk", "Cluster software or a cluster file system is needed to avoid corrupting data", "Sharing can be turned on later for any existing disk", "The servers must be in the same AZ as the disk"], "ABD",
      "The sharing attribute is chosen when the disk is created and can't be changed."]
  ]);

  add("cl-obs", STORAGE, [
    ["s", "Which OBS storage class has a 30-day minimum storage duration?",
      ["Infrequent Access", "Standard", "Archive", "Deep Archive"], "A",
      "Infrequent Access 30 days, Archive 90, Deep Archive 180; Standard has no minimum."],
    ["s", "An Archive object is deleted after 80 days. How many days of storage are billed?",
      ["90", "80", "30", "180"], "A",
      "Archive has a 90-day minimum: deleting early still bills the full 90 days."],
    ["tf", "Archive objects must be restored before you can download them.", true,
      "Archive and Deep Archive data has to be restored first; that's why they're so cheap."],
    ["tf", "A bucket name only needs to be unique within your own account.", false,
      "Bucket names must be unique across **all** of Huawei Cloud, because they're part of the URL."],
    ["tf", "OBS has a flat structure: a \"folder\" is just a prefix in object names.", true,
      "Objects live directly in a bucket; \"photos/cat.jpg\" is one object key."],
    ["s", "Which OBS feature automatically moves objects to cheaper classes, or deletes them, after a number of days?",
      ["Lifecycle management", "Versioning", "Static website hosting", "Cross-region replication"], "A",
      "Lifecycle rules transition or expire objects by age."],
    ["m", "Which tools can access OBS? (Choose all that apply)",
      ["OBS Console", "OBS Browser+", "obsutil", "SDKs and REST APIs", "kubectl"], "ABCD",
      "kubectl manages Kubernetes clusters, not OBS."],
    ["s", "Logs are read daily for a week, then almost never, but must be kept for years at the lowest cost. Which plan fits?",
      ["Upload as Standard, then use a lifecycle rule to move them to Archive or Deep Archive", "Keep everything in Standard forever", "Store the logs on an EVS system disk", "Put logs in Deep Archive from day one and read them daily"], "A",
      "Hot data stays Standard; a lifecycle rule moves it to cold classes once reads stop."],
    ["tf", "A bucket's region can be changed after the bucket is created.", false,
      "The region is chosen when you create the bucket and can't be changed."]
  ]);

  add("cl-sfs", STORAGE, [
    ["s", "Ten Linux ECSs must read and write the same files at the same time. Which service fits?",
      ["SFS, mounted over NFS", "One EVS disk without sharing", "IMS", "OBS Archive"], "A",
      "SFS is shared file storage that many servers mount at once."],
    ["tf", "Linux servers usually mount SFS over NFS, while Windows servers use CIFS/SMB.", true,
      "NFS is the Linux file-sharing protocol; CIFS/SMB is Windows'."],
    ["tf", "A CIFS file system can be mounted on Linux servers.", false,
      "Huawei Cloud's docs say CIFS file systems can't be mounted on Linux; use NFS for Linux."],
    ["s", "What is SFS Turbo?",
      ["A high-performance SFS file system type", "An EVS disk type", "An OBS storage class", "An ELB algorithm"], "A",
      "SFS Turbo is the high-performance family of SFS file systems."],
    ["m", "Which statements about choosing storage are correct? (Choose all that apply)",
      ["EVS: a disk for one server's OS or database", "SFS: files shared by many servers", "OBS: huge amounts of unstructured data over HTTP(S)", "SFS: where an ECS boots its OS from"], "ABC",
      "ECSs boot from EVS system disks, not from SFS."],
    ["s", "Which is NOT a typical SFS scenario?",
      ["Booting an ECS's operating system", "Media processing shared by many servers", "Shared home directories", "HPC jobs reading the same data"], "A",
      "Booting needs a block device (an EVS system disk)."]
  ]);

  // ------------------------------------------------------------ databases
  add("cl-db-basics", DB, [
    ["m", "What do the letters in ACID stand for? (Choose all that apply)",
      ["Atomicity", "Consistency", "Isolation", "Durability", "Availability"], "ABCD",
      "Availability is part of CAP, not ACID."],
    ["s", "Which is a key-value NoSQL database?",
      ["Redis", "MySQL", "PostgreSQL", "SQL Server"], "A",
      "Redis stores key-value pairs; the others are relational databases."],
    ["tf", "Relational databases store data in tables with a defined schema and are queried with SQL.", true,
      "Tables, schemas and SQL are what make a database relational."],
    ["tf", "NoSQL databases always support multi-table joins and strict schemas, just like relational databases.", false,
      "NoSQL databases usually trade joins and fixed schemas for flexibility and scale-out."],
    ["s", "Which kind of NoSQL database fits sensor readings indexed by time?",
      ["A time-series database such as InfluxDB", "A graph database", "A spreadsheet", "A relational database without indexes"], "A",
      "Time-series databases are built for timestamped measurements."],
    ["m", "Compared with installing a database on your own ECS, what does a cloud database service handle for you? (Choose all that apply)",
      ["Installation and patching", "Automated backups", "High availability setup", "Writing your application's SQL queries"], "ABC",
      "The service runs the database; your queries and data design remain your job."],
    ["s", "Who proposed the relational model of data in 1970?",
      ["E. F. Codd", "Alan Turing", "John McCarthy", "Linus Torvalds"], "A",
      "Edgar F. Codd's 1970 paper introduced the relational model."]
  ]);

  add("cl-rds", DB, [
    ["m", "Which DB engines does Huawei Cloud RDS support? (Choose all that apply)",
      ["MySQL", "PostgreSQL", "Microsoft SQL Server", "MariaDB", "MongoDB"], "ABCD",
      "MongoDB is a document (NoSQL) database: on Huawei Cloud it's served by DDS or GeminiDB Mongo, not RDS."],
    ["s", "What is the main purpose of an RDS primary/standby instance?",
      ["High availability: the standby takes over if the primary fails", "Doubling read capacity", "Storing backups in OBS", "Running two different engines"], "A",
      "Primary/standby is about availability, not read scaling."],
    ["s", "Heavy SELECT queries for reports slow down the primary. What do you add?",
      ["Read replicas", "A larger EIP", "A second security group", "A second IAM user"], "A",
      "Read replicas take read-only load off the primary (up to 10 for RDS for MySQL)."],
    ["tf", "In RDS for MySQL, applications can read directly from the standby node of a primary/standby instance.", false,
      "The standby is hidden and can't be accessed; add a read replica for reads."],
    ["s", "What is the default retention period of RDS for MySQL automated backups?",
      ["7 days", "1 day", "30 days", "732 days"], "A",
      "The default is 7 days; you can set 1 to 732 days."],
    ["tf", "Point-in-time recovery restores data to a moment between backups, using a backup plus logs.", true,
      "PITR replays logs on top of a backup to reach the chosen moment."],
    ["tf", "Putting the standby in a different AZ from the primary protects the database against the failure of one AZ.", true,
      "A cross-AZ standby survives a data center failure."],
    ["s", "How should applications in the same VPC normally connect to an RDS instance?",
      ["Through its private IP address, with access controlled by security groups", "Through OBS", "Only over the public internet with no access control", "Through SWR"], "A",
      "Use the private IP inside the VPC; security groups decide who may connect."]
  ]);

  add("cl-geminidb", DB, [
    ["m", "Which APIs is GeminiDB compatible with? (Choose all that apply)",
      ["Redis", "Cassandra", "MongoDB", "InfluxDB", "Oracle PL/SQL"], "ABCD",
      "GeminiDB also offers HBase and DynamoDB-compatible APIs. It's NoSQL, so not Oracle PL/SQL."],
    ["tf", "GeminiDB decouples compute from storage, so compute nodes and storage can be scaled separately.", true,
      "Compute nodes share a distributed storage pool; each side scales on its own."],
    ["tf", "GeminiDB is a relational database that supports only SQL.", false,
      "GeminiDB is a multi-model **NoSQL** database."],
    ["s", "A game needs a fast leaderboard and a session cache. Which GeminiDB API fits?",
      ["Redis API", "Influx API", "Cassandra API", "HBase API"], "A",
      "Redis is the classic in-memory key-value store for caches and leaderboards."],
    ["s", "IoT devices write huge volumes of timestamped metrics. Which GeminiDB API fits?",
      ["Influx API", "Redis API", "Mongo API", "DynamoDB-compatible API"], "A",
      "InfluxDB is a time-series database."],
    ["s", "Why can apps written for open-source NoSQL databases move to GeminiDB with few changes?",
      ["GeminiDB is compatible with their APIs", "GeminiDB converts all data to SQL tables", "GeminiDB runs only on-premises", "GeminiDB needs no network"], "A",
      "API compatibility means existing drivers and code keep working."]
  ]);

  // ------------------------------------------------------------ cloud native
  add("cl-cn-overview", CNA, [
    ["m", "Which technologies does the CNCF definition give as examples of the cloud native approach? (Choose all that apply)",
      ["Containers", "Service meshes", "Microservices", "Immutable infrastructure", "Declarative APIs", "Manual server configuration"], "ABCDE",
      "The CNCF definition names exactly these five. Manual configuration is the opposite of cloud native."],
    ["s", "Which architecture splits an application into small, independently deployable services that talk over APIs?",
      ["Microservices", "Monolith", "Mainframe batch processing", "A desktop client–server app"], "A",
      "Microservices can be developed, deployed and scaled separately."],
    ["tf", "Cloud native is only about where an app runs: any app moved onto a cloud VM is cloud native.", false,
      "Cloud native is about **how** apps are built and run (containers, microservices, automation), not just where."],
    ["s", "Which order matches the usual evolution of application architecture?",
      ["Monolith → SOA → microservices → service mesh / serverless", "Microservices → SOA → monolith", "Serverless → monolith → SOA", "SOA → monolith → mainframe"], "A",
      "Each step breaks applications into smaller, more independently managed pieces."],
    ["tf", "DevOps and continuous delivery are part of the cloud native way of building and releasing software.", true,
      "Cloud native combines containers and microservices with DevOps and continuous delivery."],
    ["m", "Which CNCF projects were started by Huawei? (Choose all that apply)",
      ["KubeEdge", "Volcano", "Karmada", "Prometheus"], "ABC",
      "Prometheus came from SoundCloud."],
    ["s", "Which project extends Kubernetes to edge devices?",
      ["KubeEdge", "Karmada", "Volcano", "etcd"], "A",
      "KubeEdge brings Kubernetes to the edge; Karmada manages multiple clusters; Volcano schedules batch and AI jobs."],
    ["s", "Which is a key trend in cloud native?",
      ["Serverless: running code without managing servers", "Going back to one physical server per application", "Removing automation from deployments", "Replacing APIs with manual tickets"], "A",
      "Serverless, cloud native AI, edge and multi-cloud are the main trends."]
  ]);

  add("cl-containers", CNI, [
    ["tf", "Containers on one host share the host's operating system kernel.", true,
      "That's why containers are lighter and start faster than VMs."],
    ["tf", "Each container needs its own full guest operating system, like a VM.", false,
      "Containers share the host kernel; only VMs need a guest OS each."],
    ["s", "Which Linux features give containers isolation and resource limits?",
      ["Namespaces and cgroups", "RAID and LVM", "SNAT and DNAT", "IAM and agencies"], "A",
      "Namespaces isolate what a container sees; cgroups limit how much CPU and memory it uses."],
    ["s", "What is a container image?",
      ["A read-only, layered template used to create containers", "A running process with a writable layer", "A virtual disk attached to a VM", "A screenshot of a desktop"], "A",
      "A container is a running image plus a thin writable layer."],
    ["s", "Where are container images stored and shared?",
      ["In an image registry such as SWR", "In etcd", "In a security group", "In an EIP"], "A",
      "Registries (SWR, Docker Hub) store and distribute images."],
    ["m", "Which are container engines or runtimes? (Choose all that apply)",
      ["Docker", "containerd", "iSula", "CRI-O", "Istio"], "ABCD",
      "Istio is a service mesh, not a container engine. iSula is Huawei's lightweight engine."],
    ["m", "Compared with VMs, which are advantages of containers? (Choose all that apply)",
      ["They start in seconds", "Smaller images and less overhead", "Higher density: more containers fit on one host", "Stronger isolation than a VM"], "ABC",
      "VMs isolate more strongly, because each has its own kernel."],
    ["s", "What does `docker run -d -p 8080:80 nginx` do?",
      ["Starts an nginx container in the background, mapping host port 8080 to container port 80", "Builds an image named 8080", "Pushes nginx to a registry", "Deletes the nginx image"], "A",
      "`-d` = detached (background), `-p host:container` = port mapping."]
  ]);

  add("cl-k8s-arch", CNI, [
    ["s", "Which control plane component stores the cluster's state?",
      ["etcd", "kubelet", "kube-proxy", "kube-scheduler"], "A",
      "etcd is the key-value store behind the API server."],
    ["s", "Which component decides which node a new Pod runs on?",
      ["kube-scheduler", "kube-apiserver", "kubelet", "etcd"], "A",
      "The scheduler assigns Pods to nodes."],
    ["s", "Which agent on each node makes sure a Pod's containers are running?",
      ["kubelet", "kube-controller-manager", "etcd", "kubectl"], "A",
      "kubelet starts and watches the containers through the container runtime."],
    ["tf", "kube-apiserver is the front end of the control plane: kubectl and the other components all talk to it.", true,
      "Every read and change goes through the API server."],
    ["tf", "kube-proxy runs only on the control plane and schedules Pods.", false,
      "kube-proxy runs on every node and maintains network rules for Services. Scheduling is kube-scheduler's job."],
    ["m", "Which components run on worker nodes? (Choose all that apply)",
      ["kubelet", "kube-proxy", "A container runtime", "etcd"], "ABC",
      "etcd belongs to the control plane.", { group: "cl-k8s-components" }],
    ["m", "Which are control plane components? (Choose all that apply)",
      ["kube-apiserver", "etcd", "kube-scheduler", "kube-controller-manager", "kubelet"], "ABCD",
      "kubelet is the node agent.", { group: "cl-k8s-components" }],
    ["tf", "Kubernetes is declarative: you describe the desired state, and controllers keep the actual state matching it.", true,
      "That reconciliation is why failed Pods are replaced automatically."],
    ["s", "Kubernetes grew out of which Google system?",
      ["Borg", "MapReduce", "Bigtable", "Spanner"], "A",
      "Google built Kubernetes on lessons from Borg and open-sourced it in 2014."]
  ]);

  add("cl-k8s-objects", CNI, [
    ["s", "What is the smallest deployable unit in Kubernetes?",
      ["Pod", "Container image", "Node", "Namespace"], "A",
      "A Pod holds one or more containers that are scheduled together."],
    ["s", "Which object runs stateless replicas and supports rolling updates and rollback?",
      ["Deployment", "DaemonSet", "Job", "ConfigMap"], "A",
      "Deployments manage stateless replicas through ReplicaSets."],
    ["s", "A log-collection agent must run on every node. Which object?",
      ["DaemonSet", "Deployment", "StatefulSet", "CronJob"], "A",
      "A DaemonSet runs one Pod on each node.", { group: "cl-k8s-workloads" }],
    ["s", "A database cluster needs stable Pod names and its own persistent storage per Pod. Which object?",
      ["StatefulSet", "Deployment", "DaemonSet", "Job"], "A",
      "StatefulSets give each Pod a stable identity and storage.", { group: "cl-k8s-workloads" }],
    ["s", "Which Service type is the default and is reachable only inside the cluster?",
      ["ClusterIP", "NodePort", "LoadBalancer", "Ingress"], "A",
      "NodePort opens a port on every node; LoadBalancer uses a cloud load balancer."],
    ["tf", "A Service gives a set of Pods a stable virtual IP and DNS name, even when the Pods are replaced.", true,
      "Pods come and go; the Service stays the same."],
    ["tf", "Containers in the same Pod each get a different IP address.", false,
      "Containers in a Pod share one network namespace, so one IP; they talk over localhost."],
    ["m", "Which statements about Pods are correct? (Choose all that apply)",
      ["A Pod can contain more than one container", "Containers in a Pod share the network and can share volumes", "Pods are usually created and replaced by controllers such as Deployments", "A Pod always runs on every node"], "ABC",
      "Running on every node is a DaemonSet's behavior, not a Pod's."],
    ["s", "How do a Deployment and a Service find their Pods?",
      ["Labels and selectors", "Pod IP addresses typed in by hand", "Node names", "Image tags only"], "A",
      "Selectors match the labels on Pods."],
    ["m", "Which objects run tasks to completion, once or on a schedule? (Choose all that apply)",
      ["Job", "CronJob", "DaemonSet", "Service"], "AB",
      "Jobs run to completion; CronJobs create Jobs on a schedule."]
  ]);

  add("cl-istio", CNI, [
    ["s", "In Istio, what intercepts each service's traffic?",
      ["An Envoy sidecar proxy running next to the service", "etcd", "kube-scheduler", "An ELB listener"], "A",
      "The data plane is made of Envoy sidecars."],
    ["tf", "A service mesh moves traffic management, security and observability out of the application code and into the infrastructure.", true,
      "The proxies do the work, so services don't need code changes."],
    ["tf", "To use Istio's traffic management, every service must be rewritten with a special SDK.", false,
      "Sidecars intercept traffic transparently; no code changes are needed."],
    ["m", "Which are Istio capabilities? (Choose all that apply)",
      ["Canary (gray) releases by traffic weight", "Mutual TLS between services", "Metrics, logs and tracing", "Creating ECS flavors", "Retries, timeouts and circuit breaking"], "ABCE",
      "ECS flavors have nothing to do with a service mesh."],
    ["s", "Which part of Istio is the control plane that distributes configuration and certificates?",
      ["istiod", "Envoy", "kubelet", "CoreDNS"], "A",
      "istiod is the control plane; Envoy proxies are the data plane."],
    ["s", "Version 2 of a service should first receive 10% of the traffic. Which mesh feature does this?",
      ["Weighted traffic splitting for a canary (gray) release", "A network ACL", "The Auto Scaling cooldown", "An OBS lifecycle rule"], "A",
      "Routing rules can split traffic by weight between versions."]
  ]);

  add("cl-hc-containers", CNI, [
    ["s", "Which Huawei Cloud service runs containers without any clusters or nodes for you to create or manage?",
      ["CCI", "CCE", "SWR", "ASM"], "A",
      "CCI (Cloud Container Instance) is serverless.", { group: "cl-hc-roles" }],
    ["s", "Which service stores and manages container images?",
      ["SWR", "CCI", "ASM", "IMS"], "A",
      "SWR (SoftWare Repository for Container) is the image registry. IMS manages server images, not container images."],
    ["s", "Which service is a managed, Istio-based service mesh?",
      ["ASM", "SWR", "CCE Turbo", "Cloud Eye"], "A",
      "ASM (Application Service Mesh) provides gray releases, traffic governance and monitoring without code changes."],
    ["s", "Which service gives you managed Kubernetes clusters whose worker nodes are ECSs or BMSs?",
      ["CCE", "CCI", "SWR", "OBS"], "A",
      "CCE (Cloud Container Engine) runs Kubernetes clusters for you; you choose the nodes."],
    ["tf", "A CCE standard cluster can be converted into a CCE Turbo cluster after it's created.", false,
      "A cluster's type can't be changed after creation."],
    ["tf", "CCI suits short-lived or bursty workloads, because containers start quickly and are billed per second.", true,
      "No nodes to keep running means no idle capacity to pay for."],
    ["m", "Which pairs of service and role are correct? (Choose all that apply)",
      ["CCE: managed Kubernetes clusters", "CCI: serverless containers", "SWR: container image registry", "ASM: object storage for images"], "ABC",
      "ASM is the service mesh; object storage is OBS.", { group: "cl-hc-roles" }],
    ["s", "A CCE cluster runs out of capacity during a traffic spike. What can take the extra Pods without adding nodes?",
      ["Bursting the workloads into CCI with a CCE add-on", "An OBS lifecycle rule", "An IAM agency", "VPC peering"], "A",
      "A CCE add-on can schedule Deployments, StatefulSets and Jobs into CCI during peaks."]
  ]);

  // ------------------------------------------------------------ more "NOT" and two-answer questions
  add("cl-ecs", COMPUTE, [
    ["s", "Which is NOT part of an ECS flavor name such as s6.large.2?",
      ["The region the ECS runs in", "The series", "The generation", "The memory-to-vCPU ratio"], "A",
      "AB.C.D = series + generation, size, memory per vCPU. The region isn't in the name."]
  ]);
  add("cl-vpc", NET, [
    ["m", "Which CIDR blocks are private ranges you can use for a VPC? (Choose all that apply)",
      ["10.0.0.0/16", "172.16.0.0/16", "8.8.0.0/16", "1.0.0.0/16", "203.0.113.0/24"], "AB",
      "Private ranges: 10.0.0.0/8, 172.16.0.0/12 and 192.168.0.0/16. The others are public or reserved addresses."]
  ]);
  add("cl-obs", STORAGE, [
    ["s", "Which is NOT an OBS storage class?",
      ["Ultra-high I/O", "Standard", "Infrequent Access", "Archive"], "A",
      "Ultra-high I/O is an EVS disk type. OBS classes: Standard, Infrequent Access, Archive, Deep Archive."]
  ]);
  add("cl-iam", HC, [
    ["s", "Which is NOT true of an IAM user?",
      ["It owns the resources it creates and pays for them", "It is created by the account", "It logs in with the account name, its username and its password", "It gets permissions from user groups or direct grants"], "A",
      "Only the account owns resources and pays."]
  ]);
  add("cl-billing", HC, [
    ["s", "Which is NOT an ECS billing mode?",
      ["Billing by number of requests", "Yearly/monthly", "Pay-per-use", "Spot pricing"], "A",
      "ECSs are billed yearly/monthly, pay-per-use or at spot prices."]
  ]);
  add("cl-k8s-objects", CNI, [
    ["s", "Which is NOT a Kubernetes Service type?",
      ["DaemonSet", "ClusterIP", "NodePort", "LoadBalancer"], "A",
      "A DaemonSet is a workload that runs one Pod per node."]
  ]);
  add("cl-deploy", BASICS, [
    ["m", "Which are cloud deployment models, not service models? (Choose all that apply)",
      ["Hybrid cloud", "Community cloud", "PaaS", "SaaS", "IaaS"], "AB",
      "Deployment models: public, private, hybrid, community. Service models: IaaS, PaaS, SaaS."]
  ]);
  add("cl-storage-basics", STORAGE, [
    ["m", "Which can several servers use at the same time? (Choose all that apply)",
      ["An SFS file system", "An OBS bucket", "A non-shared EVS disk", "An ECS's system disk"], "AB",
      "File and object storage are shared by design. A normal EVS disk attaches to one server."]
  ]);
  add("cl-hc-containers", CNI, [
    ["s", "Which is NOT a Huawei Cloud container service?",
      ["GeminiDB", "CCE", "CCI", "SWR"], "A",
      "GeminiDB is a NoSQL database."]
  ]);
  add("cl-region-az", HC, [
    ["m", "Which resources belong to a single AZ? (Choose all that apply)",
      ["An ECS", "An EVS disk", "An IAM user", "An OBS bucket"], "AB",
      "ECSs and EVS disks live in one AZ. OBS buckets belong to a region; IAM users are global."]
  ]);
})();
