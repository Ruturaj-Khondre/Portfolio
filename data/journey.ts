export interface JourneyChapter {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  module: string;
  pillar: "Networking" | "Systems" | "Defense" | "Cloud & DevOps";
  hours: string;
  image: string;
  summary: string;
  interviewerImpact: string;
  topics: string[];
  tools: string[];
  labBlueprint: {
    title: string;
    filename: string;
    language: string;
    code: string;
    caption: string;
  };
}

export interface ProgramStat {
  label: string;
  value: string;
  detail: string;
}

export const programStats: ProgramStat[] = [
  { label: "Training Intensity", value: "540+", detail: "Theory, Lab & Self-Learning Hours" },
  { label: "Syllabus Pillars", value: "04", detail: "Core Infrastructure & Sec Modules" },
  { label: "Curated Chapters", value: "06", detail: "High-Signal Interview Tracks" },
  { label: "Enterprise Tools", value: "30+", detail: "Production Security & DevOps Stack" },
];

export const journeyChapters: JourneyChapter[] = [
  {
    id: "enterprise-networks",
    number: "01",
    title: "Enterprise Network Architecture & SDN",
    shortTitle: "Networks & SDN",
    module: "Fundamentals of Computer Networks",
    pillar: "Networking",
    hours: "120 HRS",
    image: "/darknet/project-network-scanner.jpg",
    summary:
      "Designed multi-site enterprise topologies from the packet layer up—moving beyond textbook OSI theory into VLSM engineering, dynamic routing convergence, Layer-2 loop prevention, AAA access hardening, and software-defined control planes.",
    interviewerImpact:
      "Can architect segmented enterprise topologies, calculate VLSM on the fly, troubleshoot OSPF/BGP peering, and harden switch/router access layers using ACLs and TACACS+/RADIUS.",
    topics: [
      "VLSM & CIDR subnet engineering across multi-branch IPv4/IPv6 plans",
      "Dynamic routing convergence with Static Routes, RIP, EIGRP, OSPF & eBGP IPv4",
      "Layer-2 switching: VLAN/Inter-VLAN routing & STP Root Bridge priority tuning",
      "Infrastructure hardening: Port Security, Extended IPv4/IPv6 ACLs & APIC-EM verification",
      "Enterprise AAA authentication workflows using TACACS+ & RADIUS",
      "WAN encapsulation (PPP, MLPPP, PPPoE), NAT & GRE tunneling",
      "SDN Control Plane vs Data Plane separation & Mininet topology simulations",
    ],
    tools: [
      "Cisco IOS",
      "OSPF",
      "EIGRP",
      "eBGP",
      "STP",
      "VLAN",
      "ACL",
      "TACACS+",
      "RADIUS",
      "NAT/GRE",
      "SDN",
      "Mininet",
    ],
    labBlueprint: {
      title: "OSPF Routing + Extended ACL Hardening",
      filename: "core-router-hardening.ios",
      language: "ios",
      caption:
        "Segmented inter-VLAN gateway configured with OSPF area peering, encrypted enable secret, and an inbound ACL permitting only HTTPS/SSH to the DMZ subnet.",
      code: `R1(config)# router ospf 1
R1(config-router)# router-id 1.1.1.1
R1(config-router)# network 192.168.10.0 0.0.0.255 area 0
R1(config-router)# network 10.128.240.48 0.0.0.3 area 0
R1(config-router)# passive-interface GigabitEthernet0/1.20

R1(config)# ip access-list extended DMZ_POLICY
R1(config-ext-nacl)# permit tcp any 192.168.50.0 0.0.0.255 eq 443
R1(config-ext-nacl)# permit tcp 192.168.10.0 0.0.0.255 192.168.50.0 0.0.0.255 eq 22
R1(config-ext-nacl)# deny ip any any log

R1(config)# aaa new-model
R1(config)# aaa authentication login default group tacacs+ local`,
    },
  },
  {
    id: "os-identity-hardening",
    number: "02",
    title: "Windows Enterprise Identity & Linux Hardening",
    shortTitle: "OS & AD",
    module: "Operating Systems & Administration",
    pillar: "Systems",
    hours: "210 HRS",
    image: "/darknet/journey-02-os-admin.jpg",
    summary:
      "Built resilient dual-stack enterprise server environments combining Windows Active Directory identity infrastructure with hardened Linux services, LVM storage management, clustering, and real-world post-update incident recovery.",
    interviewerImpact:
      "Bridges Windows Active Directory domain architecture with Linux server hardening, log forensics, Bash/PowerShell automation, and live multi-service outage recovery.",
    topics: [
      "Active Directory Domain Services (ADDS), FSMO Roles, DC/ADC replication & backups",
      "Enterprise identity hardening via Group Policy Objects (GPO), DNS, DHCP & IPAM",
      "Hyper-V virtualization, DFS branch solutions, NPS & Network Load Balancing (NLB)",
      "Windows PowerShell automation for remote administration & background jobs",
      "Linux LVM disk management, POSIX ACLs, OpenSSH hardening & patch workflows",
      "LDAP centralized authentication, BIND DNS security, NTP & Apache clustering",
      "Scenario-based outage triage: restoring web, SSH, ACL & failing Bash backup jobs",
    ],
    tools: [
      "Windows Server",
      "Active Directory",
      "FSMO / GPO",
      "IPAM",
      "Hyper-V",
      "PowerShell",
      "Linux LVM",
      "OpenSSH",
      "LDAP",
      "BIND DNS",
      "Apache",
      "Bash",
    ],
    labBlueprint: {
      title: "Production Linux Outage Recovery & ACL Audit",
      filename: "incident-triage.sh",
      language: "bash",
      caption:
        "Structured triage pass modeled on the XYZ Technologies post-update outage scenario: validating web, SSH, shared ACLs, and recent journal logs.",
      code: `#!/usr/bin/env bash
set -euo pipefail

echo "[1/4] Checking Apache & SSH daemon health..."
systemctl status httpd --no-pager | grep -E "Active:|Main PID"
sshd -t && systemctl reload sshd

echo "[2/4] Auditing recent authentication & service failures..."
journalctl -u httpd -u sshd --since "1 hour ago" -p err --no-pager

echo "[3/4] Verifying shared directory POSIX ACLs..."
getfacl /srv/shared_ops
setfacl -m g:secops:rwx /srv/shared_ops

echo "[4/4] Syntax-checking & re-running backup automation..."
bash -n /opt/scripts/nightly_backup.sh && /opt/scripts/nightly_backup.sh --dry-run`,
    },
  },
  {
    id: "perimeter-defense",
    number: "03",
    title: "Perimeter Defense, Firewalls & Encrypted Tunnels",
    shortTitle: "Perimeter",
    module: "Network Defense & Countermeasures",
    pillar: "Defense",
    hours: "90 HRS",
    image: "/darknet/blog-zero-trust.jpg",
    summary:
      "Hardened enterprise network edges using defense-in-depth zoning—combining stateful packet filtering, isolated DMZs, reverse proxies, encrypted site-to-site VPN tunnels, and raw packet inspection to neutralize perimeter threats.",
    interviewerImpact:
      "Designs layered network perimeters combining stateful iptables/pfSense filtering, DMZ isolation, Geo-IP blocking, reverse proxies, and IPsec/OpenVPN site-to-site tunnels.",
    topics: [
      "pfSense firewall deployment with isolated DMZ hosting external web services",
      "Stateful iptables / netfilter rule chains (INPUT, OUTPUT, FORWARD) & IPv6 policies",
      "Geo-IP blocking with Xtables-Addons, port forwarding & Fail2ban brute-force defense",
      "Nginx & Squid reverse proxies with regex URL routing and backend load balancing",
      "Site-to-site OpenVPN (Linux/Windows) & IPsec Tunnel vs Transport modes",
      "Deep packet inspection & anomaly capture using Wireshark display filters & tcpdump",
    ],
    tools: [
      "pfSense",
      "DMZ",
      "iptables",
      "netfilter",
      "Xtables-Addons",
      "Fail2ban",
      "Nginx",
      "Squid",
      "OpenVPN",
      "IPsec",
      "Wireshark",
      "tcpdump",
    ],
    labBlueprint: {
      title: "Stateful iptables SPI + DMZ Policy",
      filename: "spi-firewall.sh",
      language: "bash",
      caption:
        "Default-drop stateful Linux firewall chain enforcing established connection tracking, SSH rate-limiting, and isolated DMZ forwarding.",
      code: `# Flush & enforce default-drop posture
iptables -F && iptables -P INPUT DROP && iptables -P FORWARD DROP
iptables -P OUTPUT ACCEPT

# Allow loopback & established stateful traffic
iptables -A INPUT -i lo -j ACCEPT
iptables -A INPUT -m conntrack --ctstate ESTABLISHED,RELATED -j ACCEPT

# Rate-limit SSH attempts (paired with Fail2ban)
iptables -A INPUT -p tcp --dport 22 -m conntrack --ctstate NEW \
  -m recent --set --name SSH_GUARD
iptables -A INPUT -p tcp --dport 22 -m conntrack --ctstate NEW \
  -m recent --update --seconds 60 --hitcount 5 --name SSH_GUARD -j DROP

# Forward HTTPS strictly to isolated DMZ web server
iptables -A FORWARD -i eth0 -o eth2 -p tcp -d 172.16.50.10 --dport 443 \
  -m conntrack --ctstate NEW,ESTABLISHED -j ACCEPT`,
    },
  },
  {
    id: "soc-siem-detection",
    number: "04",
    title: "Intrusion Detection, SIEM & SOC Operations",
    shortTitle: "SOC & SIEM",
    module: "Network Defense & Countermeasures",
    pillar: "Defense",
    hours: "90 HRS",
    image: "/darknet/blog-ai-security.jpg",
    summary:
      "Moved from passive defense to active blue-team detection—deploying hybrid NIDS/HIDS sensors, writing custom inline IPS rules, centralizing telemetry in Wazuh and the ELK stack, and modeling L1/L2/L3 SOC incident playbooks.",
    interviewerImpact:
      "Operates end-to-end blue-team detection pipelines—from packet-level Snort/Suricata IPS rules to Wazuh/ELK event correlation, threat hunting, and SOC escalation playbooks.",
    topics: [
      "Deploying & comparing Snort (NIDS), OSSEC (HIDS) & Suricata (inline IPS)",
      "Writing custom detection rules & understanding IDS evasion / DDoS mitigation",
      "Threat hunting & anomaly visualization across ELK Stack (Elasticsearch, Logstash, Kibana)",
      "Wazuh SIEM architecture: agent fleet, log forwarding, alert rules & event correlation",
      "Infrastructure availability & host telemetry monitoring with Nagios sensors",
      "SOC L1/L2/L3 workflow, Incident Response Lifecycle, IOC vs IOA & security playbooks",
    ],
    tools: [
      "Snort",
      "OSSEC",
      "Suricata IPS",
      "Wazuh SIEM",
      "Elasticsearch",
      "Logstash",
      "Kibana",
      "Nagios",
      "SOC Playbooks",
      "IOC / IOA",
    ],
    labBlueprint: {
      title: "Suricata Inline IPS Rule + Wazuh Correlation",
      filename: "local-threat.rules",
      language: "text",
      caption:
        "Custom Suricata inline rule dropping rapid SSH brute-force probes and forwarding structured alert events to Wazuh SIEM for L1/L2 correlation.",
      code: `# Suricata inline IPS rule: flag rapid external SSH SYN bursts
drop tcp $EXTERNAL_NET any -> $HOME_NET 22 (
  msg:"LOCAL-IDS Potential SSH Brute Force Burst";
  flags:S;
  threshold:type both, track by_src, count 10, seconds 30;
  classtype:attempted-recon;
  sid:1000042; rev:1;
)

# Wazuh correlation trigger (ossec local_rules.xml)
<rule id="100120" level="12" frequency="5" timeframe="120">
  <if_matched_sid>5710</if_matched_sid>
  <same_source_ip />
  <description>Multiple SSH auth failures correlated — escalate L2</description>
</rule>`,
    },
  },
  {
    id: "cloud-docker-k8s",
    number: "05",
    title: "Cloud Networking, Docker & Kubernetes",
    shortTitle: "Cloud & K8s",
    module: "IT Infrastructure & DevOps",
    pillar: "Cloud & DevOps",
    hours: "120 HRS",
    image: "/darknet/blog-threat-detection.jpg",
    summary:
      "Architected segmented AWS cloud VPCs and automated container delivery pipelines—shipping applications from GitHub through Jenkins and Docker into multi-node Kubernetes clusters monitored in real time by Prometheus.",
    interviewerImpact:
      "Ships containerized services from GitHub through Jenkins CI/CD onto multi-node Kubernetes clusters inside isolated AWS VPCs with live Prometheus observability.",
    topics: [
      "AWS VPC segmentation (172.20.0.0/16 public/private subnets), EC2, S3 & Lambda",
      "Cloud IAM, SPI service models (IaaS/PaaS/SaaS) & hybrid deployment security",
      "Dockerfiles, multi-container Compose stacks, volumes, networking & registry pushes",
      "End-to-end Jenkins CI/CD pipelines integrating GitHub triggers & Docker builds",
      "Container orchestration: Docker Swarm & multi-node Kubernetes (Master + Workers)",
      "Scaling replicas, rolling zero-downtime updates & Prometheus + Node/Windows Exporters",
    ],
    tools: [
      "AWS VPC",
      "EC2 / S3 / Lambda",
      "Docker",
      "Docker Compose",
      "Jenkins",
      "GitHub",
      "Kubernetes",
      "Docker Swarm",
      "Prometheus",
      "Node Exporter",
    ],
    labBlueprint: {
      title: "Kubernetes Rolling Deployment & Prometheus Scrape",
      filename: "k8s-edge-stack.yaml",
      language: "yaml",
      caption:
        "Production-style NGINX deployment scaled dynamically across worker nodes with a Prometheus scrape config capturing Linux node telemetry.",
      code: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: ditiss-web-edge
spec:
  replicas: 3
  strategy:
    type: RollingUpdate
    rollingUpdate: { maxSurge: 1, maxUnavailable: 0 }
  selector:
    matchLabels: { app: ditiss-web }
  template:
    metadata:
      labels: { app: ditiss-web }
    spec:
      containers:
        - name: nginx
          image: ruturajkhondre/ditiss-web:v2
          ports: [{ containerPort: 80 }]

# prometheus.yml target
scrape_configs:
  - job_name: "k8s-linux-nodes"
    static_configs:
      - targets: ["172.20.10.21:9100", "172.20.10.22:9100"]`,
    },
  },
  {
    id: "iac-automation",
    number: "06",
    title: "Infrastructure as Code & Config Automation",
    shortTitle: "IaC & DevOps",
    module: "IT Infrastructure & DevOps",
    pillar: "Cloud & DevOps",
    hours: "120 HRS",
    image: "/darknet/blog-packet-hunting.jpg",
    summary:
      "Eliminated manual configuration drift across hybrid infrastructure by codifying AWS networks with modular Terraform backed by remote S3 state, and automating server/database provisioning through idempotent Ansible roles.",
    interviewerImpact:
      "Codifies entire cloud networks and hardened host configurations using reusable Terraform modules with remote S3 state and passwordless Ansible role automation.",
    topics: [
      "Ansible control node setup, SSH key trust & static multi-host inventory management",
      "Idempotent YAML Playbooks & reusable Ansible Roles for web & database deployment",
      "Declarative IaC provisioning of AWS VPCs, subnets, security groups & EC2 via Terraform",
      "Terraform variables, outputs, reusable module composition & drift detection",
      "Collaborative remote Terraform state management stored securely on AWS S3",
      "Foundational exposure to Chef & Puppet configuration-management architectures",
    ],
    tools: [
      "Terraform",
      "AWS S3 Backend",
      "Ansible",
      "YAML Playbooks",
      "Ansible Roles",
      "Chef",
      "Puppet",
      "IaC",
    ],
    labBlueprint: {
      title: "Modular Terraform Remote State + Ansible Role",
      filename: "main.tf",
      language: "hcl",
      caption:
        "Reusable Terraform network/compute module backed by encrypted AWS S3 state for team collaboration, paired with Ansible post-boot configuration.",
      code: `terraform {
  backend "s3" {
    bucket  = "ditiss-tf-state-prod"
    key     = "network/vpc-lab/terraform.tfstate"
    region  = "ap-south-1"
    encrypt = true
  }
}

module "app_node_public" {
  source         = "./modules/ec2_hardened"
  subnet_id      = aws_subnet.public.id
  instance_type  = var.instance_type
  ingress_ports  = [22, 443]
  environment    = "itiss-lab"
}

output "public_endpoint" {
  value = module.app_node_public.public_ip
}`,
    },
  },
];

export const stackPipeline = [
  { step: "01", layer: "Network Core", detail: "VLSM, OSPF, eBGP, VLAN, AAA, SDN" },
  { step: "02", layer: "OS & Identity", detail: "ADDS, GPO, Linux LVM, OpenSSH, LDAP" },
  { step: "03", layer: "Perimeter", detail: "pfSense DMZ, iptables SPI, IPsec, Nginx" },
  { step: "04", layer: "SOC & SIEM", detail: "Suricata, Snort, Wazuh, ELK, Playbooks" },
  { step: "05", layer: "Cloud & K8s", detail: "AWS VPC, Docker, Jenkins, Kubernetes" },
  { step: "06", layer: "IaC & Auto", detail: "Terraform Modules, S3 State, Ansible" },
];
