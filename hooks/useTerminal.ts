import { useState, useCallback } from "react";

export interface TerminalLine {
  type: "command" | "output" | "error";
  content: string;
}

export const useTerminal = (onNavigate?: (section: string) => void) => {
  const [lines, setLines] = useState<TerminalLine[]>([
    { type: "output", content: "ITISS Security Shell v3.0 — Ready." },
    {
      type: "output",
      content: "Type 'help' for commands or 'cat cdac-itiss.txt' for curriculum summary.",
    },
    { type: "output", content: "" },
  ]);
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  const fileSystem: Record<string, string> = {
    "about.txt":
      "Ruturaj Khondre — CDAC PGCP-ITISS scholar focused on Enterprise Networking, OS Hardening, SOC/SIEM & Cloud DevSecOps.",
    "cdac-itiss.txt":
      "CDAC ACTS Pune | PGCP-ITISS (Aug 2026) | 540+ Hours\n[01] Networking & SDN (OSPF, eBGP, VLAN, AAA, Mininet)\n[02] OS & Identity (ADDS, FSMO, GPO, Linux LVM, OpenSSH, Bash)\n[03] Perimeter Defense (pfSense DMZ, iptables SPI, OpenVPN, IPsec)\n[04] SOC & SIEM (Snort, Suricata IPS, Wazuh, ELK, Playbooks)\n[05] Cloud & K8s (AWS VPC, Docker, Jenkins, Kubernetes, Prometheus)\n[06] IaC Automation (Terraform S3 State, Ansible Roles)",
    "contact.md":
      "Email: contact@ruturaj.dev\nGitHub: github.com/RuturajKhondre\nLinkedIn: linkedin.com/in/ruturaj-khondre",
    "skills.json":
      '["Cisco IOS","Active Directory","Linux","pfSense","Wazuh","ELK","AWS","Kubernetes","Terraform","Ansible"]',
  };

  const sections: Record<string, string> = {
    home: "hero",
    journey: "journey",
    projects: "projects",
    updates: "daily-updates",
    skills: "skills",
    labs: "labs",
    contact: "contact",
  };

  const addOutput = useCallback((content: string[]) => {
    setLines((prev) => [
      ...prev,
      ...content.map((c) => ({ type: "output" as const, content: c })),
    ]);
  }, []);

  const addError = useCallback((content: string) => {
    setLines((prev) => [...prev, { type: "error" as const, content }]);
  }, []);

  const clearLines = useCallback(() => {
    setLines([]);
  }, []);

  const commands: Record<string, (args: string[]) => void> = {
    help: () => {
      addOutput([
        "Available commands:",
        "  cd <section>  - Jump to home, journey, projects, updates, skills, labs, contact",
        "  ls            - List sections and dossier files",
        "  cat <file>    - Read file content (try: cat cdac-itiss.txt)",
        "  whoami        - Show active session identity",
        "  date          - Show system timestamp",
        "  clear         - Clear terminal buffer",
        "  sudo          - Request elevated access",
      ]);
    },
    ls: () => {
      addOutput([
        "Sections:",
        "  " + Object.keys(sections).map((s) => `${s}/`).join("  "),
        "Files:",
        "  " + Object.keys(fileSystem).join("  "),
      ]);
    },
    cd: (args: string[]) => {
      if (!args.length) return addError("Usage: cd <section>");
      const target = args[0].replace(/\/$/, "").toLowerCase();

      if (target in sections) {
        addOutput([`Navigating to /${target}...`]);
        setTimeout(() => {
          const element = document.getElementById(sections[target]);
          if (element) {
            element.scrollIntoView({ behavior: "smooth" });
            if (onNavigate) onNavigate(target);
          } else {
            window.location.hash = sections[target];
          }
        }, 350);
      } else {
        addError(`Section '${target}' not found. Try 'ls'.`);
      }
    },
    cat: (args: string[]) => {
      if (!args.length) return addError("Usage: cat <filename>");
      const file = args[0];
      if (file in fileSystem) {
        addOutput(fileSystem[file].split("\n"));
      } else {
        addError(`File '${file}' not found.`);
      }
    },
    whoami: () => {
      addOutput(["guest@ruturaj-itiss ~ role: read-only"]);
    },
    date: () => {
      addOutput([new Date().toString()]);
    },
    sudo: () => {
      addOutput(["[DENIED] Zero Trust enforced — implicit trust disabled."]);
    },
    clear: clearLines,
  };

  const execute = (input: string) => {
    const trimmed = input.trim();
    if (!trimmed) return;

    setCommandHistory((prev) => [...prev, trimmed]);
    setHistoryIndex(-1);

    setLines((prev) => [...prev, { type: "command", content: `❯ ${trimmed}` }]);

    const [cmd, ...args] = trimmed.split(" ");
    const cmdLower = cmd.toLowerCase();

    if (cmdLower in commands) {
      commands[cmdLower](args);
    } else {
      addError(`Command not found: ${cmd}. Type 'help'.`);
    }
  };

  return {
    lines,
    execute,
    commandHistory,
    historyIndex,
    setHistoryIndex,
  };
};
