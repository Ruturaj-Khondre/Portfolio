import React from "react";
import Link from "next/link";
import {
  IconCertificate,
  IconCloudLock,
  IconNetwork,
  IconServerCog,
  IconShieldLock,
  IconArrowRight,
} from "@tabler/icons-react";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import NoirPageHeader from "../components/NoirPageHeader";

export const metadata = {
  title: "Technical Arsenal | Ruturaj Khondre",
  description:
    "Detailed breakdown of technical skills, CDAC PGCP-ITISS training, and certifications in Networking, Security, Cloud, and DevSecOps.",
};

const skillCategories = [
  {
    code: "01",
    title: "Networking & Infrastructure",
    description: "Enterprise routing, Layer-2 switching, ACL hardening, and SDN",
    icon: IconNetwork,
    skills: [
      { name: "TCP/IP, VLSM & Subnetting", level: 95 },
      { name: "OSPF, EIGRP & eBGP Routing", level: 88 },
      { name: "VLAN, STP & Inter-VLAN", level: 90 },
      { name: "Cisco ACLs, AAA (TACACS+/RADIUS)", level: 85 },
      { name: "SDN & Mininet Simulation", level: 78 },
    ],
  },
  {
    code: "02",
    title: "Defense, SOC & SIEM",
    description: "Perimeter filtering, intrusion detection, monitoring & incident response",
    icon: IconShieldLock,
    skills: [
      { name: "pfSense, DMZ & iptables (SPI)", level: 90 },
      { name: "Wireshark & tcpdump Forensics", level: 92 },
      { name: "Snort, OSSEC & Suricata IPS", level: 85 },
      { name: "Wazuh SIEM & ELK Stack", level: 82 },
      { name: "OpenVPN, IPsec & SOC Playbooks", level: 84 },
    ],
  },
  {
    code: "03",
    title: "Windows AD & Linux Systems",
    description: "Identity services, hardening, storage & shell automation",
    icon: IconServerCog,
    skills: [
      { name: "Active Directory, FSMO & GPO", level: 86 },
      { name: "Linux LVM, OpenSSH & POSIX ACLs", level: 90 },
      { name: "DNS, DHCP, IPAM & LDAP", level: 84 },
      { name: "Bash & PowerShell Automation", level: 88 },
      { name: "Apache Clustering & Load Balancing", level: 80 },
    ],
  },
  {
    code: "04",
    title: "Cloud, Containers & IaC",
    description: "Automated delivery pipelines, Kubernetes & Terraform",
    icon: IconCloudLock,
    skills: [
      { name: "AWS (VPC, EC2, S3, Lambda)", level: 82 },
      { name: "Docker & Docker Compose", level: 88 },
      { name: "Kubernetes & Docker Swarm", level: 78 },
      { name: "Jenkins CI/CD & GitHub", level: 82 },
      { name: "Terraform (S3 State) & Ansible", level: 80 },
    ],
  },
];

const certifications = [
  {
    name: "PGCP-ITISS (CDAC ACTS Pune)",
    issuer: "Centre for Development of Advanced Computing",
    status: "In Progress • Aug 2026",
  },
  {
    name: "CompTIA Security+",
    issuer: "CompTIA",
    status: "Certified • 2023",
  },
  {
    name: "CCNA (Network Associate)",
    issuer: "Cisco",
    status: "Certified • 2023",
  },
  {
    name: "Certified Ethical Hacker (CEH)",
    issuer: "EC-Council",
    status: "In Progress",
  },
];

export default function SkillsPage() {
  return (
    <div className="min-h-screen bg-[#060608] text-[#f5f2eb] font-editorial">
      <Nav />

      <main>
        <NoirPageHeader
          kicker="Capabilities // Full Breakdown"
          title="Technical Arsenal"
          subtitle="Enterprise networking, dual-stack OS hardening, blue-team SOC detection, and cloud DevSecOps automation."
          image="/darknet/hero-projects.jpg"
        />

        <section className="max-w-[1280px] mx-auto px-5 sm:px-6 py-16 sm:py-20">
          {/* Certifications & Programs */}
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-8">
              <IconCertificate className="w-5 h-5 text-[#ff1e2e]" />
              <h2 className="font-display uppercase text-3xl text-[#f5f2eb]">
                Programs & Certifications
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {certifications.map((cert) => (
                <div
                  key={cert.name}
                  className="bg-[#0c0c10] border border-zinc-800 border-t-2 border-t-[#e11d2e] p-6 flex flex-col justify-between"
                >
                  <div>
                    <h3 className="font-display uppercase text-xl text-[#f5f2eb] leading-snug">
                      {cert.name}
                    </h3>
                    <p className="text-xs text-[#8b8d98] mt-2">{cert.issuer}</p>
                  </div>
                  <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#ff1e2e] mt-5 pt-3 border-t border-zinc-900">
                    {cert.status}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Skills Categories */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {skillCategories.map((category) => {
              const Icon = category.icon;
              return (
                <div
                  key={category.title}
                  className="relative bg-[#0c0c10] border border-zinc-800 p-7 sm:p-8"
                >
                  <span className="pointer-events-none absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-[#e11d2e]" />

                  <div className="flex items-start justify-between gap-4 mb-8">
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-[#060608] border border-zinc-800">
                        <Icon className="w-5 h-5 text-[#ff1e2e]" />
                      </div>
                      <div>
                        <h3 className="font-display uppercase text-2xl text-[#f5f2eb]">
                          {category.title}
                        </h3>
                        <p className="text-xs text-[#8b8d98] mt-1">
                          {category.description}
                        </p>
                      </div>
                    </div>
                    <span className="font-display text-3xl text-white/10">
                      {category.code}
                    </span>
                  </div>

                  <div className="space-y-5">
                    {category.skills.map((skill) => (
                      <div key={skill.name}>
                        <div className="flex justify-between text-xs font-mono mb-2">
                          <span className="text-[#f5f2eb]/90 uppercase tracking-wide">
                            {skill.name}
                          </span>
                          <span className="text-[#8b8d98]">{skill.level}%</span>
                        </div>
                        <div className="h-1.5 w-full bg-zinc-900 overflow-hidden">
                          <div
                            className="h-full bg-[#e11d2e]"
                            style={{ width: `${skill.level}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-14 text-center">
            <Link
              href="/journey"
              className="inline-flex items-center gap-2 bg-[#e11d2e] hover:bg-[#ff1e2e] text-white px-7 py-3.5 text-xs font-mono font-bold uppercase tracking-[0.16em] transition-colors"
            >
              See Full CDAC ITISS Curriculum Journey
              <IconArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
