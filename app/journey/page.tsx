import React from "react";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import NoirPageHeader from "../components/NoirPageHeader";
import JourneyClient from "../components/JourneyClient";
import { programStats } from "@/data/journey";

export const metadata = {
  title: "CDAC PGCP-ITISS Journey | Ruturaj Khondre",
  description:
    "Curated engineering journey through CDAC ACTS Pune PGCP-ITISS (August 2026): Enterprise Networking, Active Directory & Linux Hardening, SOC/SIEM, AWS, Kubernetes, Ansible & Terraform.",
};

export default function JourneyPage() {
  return (
    <div className="min-h-screen bg-[#060608] text-[#f5f2eb] font-editorial">
      <Nav />

      <main>
        <NoirPageHeader
          kicker="CDAC ACTS Pune // PGCP-ITISS August 2026"
          title="My Engineering Journey"
          subtitle="A curated, high-signal walkthrough of the core infrastructure, network defense, SOC operations, and DevSecOps chapters mastered hands-on—built to prove production readiness from packet wire to automated cloud."
          image="/darknet/journey-hero.jpg"
          stats={programStats}
        />

        <JourneyClient />
      </main>

      <Footer />
    </div>
  );
}
