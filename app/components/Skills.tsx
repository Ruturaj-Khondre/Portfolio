"use client";

import React from "react";
import Link from "next/link";
import {
  IconArrowRight,
  IconCloudLock,
  IconNetwork,
  IconServerCog,
  IconShieldCheck,
} from "@tabler/icons-react";

const pillars = [
  {
    code: "01",
    title: "Networking & SDN",
    subtitle: "Enterprise Routing, Switching & Control Planes",
    icon: IconNetwork,
    skills: ["VLSM / CIDR", "OSPF & EIGRP", "eBGP IPv4", "VLAN & STP", "TACACS+ / RADIUS", "SDN / Mininet"],
  },
  {
    code: "02",
    title: "OS & Identity",
    subtitle: "Active Directory & Hardened Linux Administration",
    icon: IconServerCog,
    skills: ["Active Directory", "FSMO & GPO", "PowerShell", "Linux LVM", "OpenSSH / ACLs", "LDAP & Bash"],
  },
  {
    code: "03",
    title: "Defense & SOC",
    subtitle: "Perimeter Filtering, IPS & Event Correlation",
    icon: IconShieldCheck,
    skills: ["pfSense & DMZ", "iptables SPI", "OpenVPN / IPsec", "Suricata / Snort", "Wazuh SIEM", "ELK Stack"],
  },
  {
    code: "04",
    title: "Cloud & DevSecOps",
    subtitle: "Containers, CI/CD & Infrastructure as Code",
    icon: IconCloudLock,
    skills: ["AWS VPC / EC2", "Docker", "Kubernetes", "Jenkins CI/CD", "Terraform + S3", "Ansible Roles"],
  },
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="relative py-24 bg-[#08080b] border-t border-zinc-900 overflow-hidden font-editorial"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-6 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 border-b border-zinc-900 pb-8">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="h-[2px] w-8 bg-[#e11d2e]" />
              <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#ff1e2e]">
                Capabilities Matrix
              </span>
            </div>
            <h2 className="font-display uppercase text-4xl sm:text-5xl md:text-6xl text-[#f5f2eb] leading-none">
              Technical Arsenal
            </h2>
            <p className="text-[#8b8d98] text-base sm:text-lg mt-4">
              Core infrastructure, defensive security, and cloud automation stack.
            </p>
          </div>

          <Link
            href="/skills"
            className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-[0.16em] text-[#f5f2eb] hover:text-[#ff1e2e] transition-colors shrink-0"
          >
            Full Breakdown <IconArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* 4-Pillar Obsidian & Crimson Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.code}
                className="group relative bg-[#0c0c10] border border-zinc-800 hover:border-[#e11d2e]/70 transition-colors p-6 flex flex-col justify-between"
              >
                <span className="pointer-events-none absolute top-0 left-0 w-2.5 h-2.5 border-t-2 border-l-2 border-[#e11d2e]" />

                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-11 h-11 bg-[#060608] border border-zinc-800 group-hover:border-[#e11d2e] flex items-center justify-center transition-colors">
                      <Icon className="w-5 h-5 text-[#ff1e2e]" />
                    </div>
                    <span className="font-display text-3xl text-white/15 group-hover:text-[#e11d2e]/40 transition-colors">
                      {pillar.code}
                    </span>
                  </div>

                  <h3 className="font-display uppercase text-2xl text-[#f5f2eb] leading-tight">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-[#8b8d98] mt-2 leading-relaxed">
                    {pillar.subtitle}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 mt-6 pt-5 border-t border-zinc-900">
                  {pillar.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-[10px] font-mono uppercase tracking-wider text-[#f5f2eb]/85 bg-[#060608] border border-zinc-800 px-2 py-1"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
