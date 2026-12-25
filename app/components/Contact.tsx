"use client";

import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { ShineBorder } from "@/components/ui/shine-border";
import { IconArrowUpRight, IconCheck, IconMail } from "@tabler/icons-react";

const Contact = () => {
  const form = useRef<HTMLFormElement>(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const sendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus("idle");

    const SERVICE_ID = process.env.NEXT_PUBLIC_SERVICE_ID;
    const TEMPLATE_ID = process.env.NEXT_PUBLIC_TEMPLATE_ID;
    const PUBLIC_KEY = process.env.NEXT_PUBLIC_PUBLIC_KEY;

    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
      alert("EmailJS configuration is missing. Please check your environment variables.");
      setLoading(false);
      return;
    }

    if (form.current) {
      emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form.current, PUBLIC_KEY).then(
        () => {
          setLoading(false);
          setStatus("success");
          if (form.current) form.current.reset();
          setTimeout(() => setStatus("idle"), 5000);
        },
        () => {
          setLoading(false);
          setStatus("error");
        }
      );
    }
  };

  return (
    <section
      id="contact"
      className="relative py-24 bg-[#08080b] border-t border-zinc-900 overflow-hidden font-editorial"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Info */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#e11d2e]" />
              <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#ff1e2e]">
                Establish Comms
              </span>
            </div>

            <h2 className="font-display uppercase text-5xl sm:text-6xl text-[#f5f2eb] leading-[0.98]">
              Let&apos;s Build <br />
              Secure Systems
            </h2>

            <p className="text-[#8b8d98] text-base sm:text-lg leading-relaxed max-w-lg">
              Available for Network Security, SOC/SIEM Operations, Linux/Windows Administration, and Cloud/DevSecOps roles or project collaborations.
            </p>

            <div className="space-y-3 pt-2">
              {[
                "Full-time & Internship Opportunities (2026)",
                "Enterprise Network & Security Lab Collaborations",
                "Technical Reviews & Automation Consulting",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 text-sm text-[#f5f2eb]/85"
                >
                  <span className="w-2 h-2 bg-[#e11d2e] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <a
              href="mailto:contact@ruturaj.dev"
              className="inline-flex items-center gap-3 border border-zinc-800 bg-[#0c0c10] hover:border-[#e11d2e] px-5 py-3.5 transition-colors mt-4"
            >
              <IconMail className="w-5 h-5 text-[#ff1e2e]" />
              <span className="font-mono text-sm text-[#f5f2eb]">
                contact@ruturaj.dev
              </span>
              <IconArrowUpRight className="w-4 h-4 text-[#8b8d98]" />
            </a>
          </div>

          {/* Right: Obsidian Contact Form */}
          <div className="lg:col-span-6 w-full relative">
            <div className="relative bg-[#0c0c10] border border-zinc-800 overflow-hidden">
              <ShineBorder
                shineColor={["#e11d2e", "#521218", "#ff1e2e"]}
                borderWidth={1}
              />

              <form
                ref={form}
                onSubmit={sendEmail}
                className="flex flex-col gap-5 p-7 sm:p-9 relative z-10"
              >
                <div className="flex items-center justify-between border-b border-zinc-900 pb-4 mb-1">
                  <span className="font-display uppercase text-xl text-[#f5f2eb]">
                    Send Transmission
                  </span>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#e11d2e]">
                    TLS // ENCRYPTED
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="user_name"
                      className="text-[11px] font-mono uppercase tracking-wider text-[#8b8d98]"
                    >
                      Name
                    </label>
                    <input
                      type="text"
                      name="user_name"
                      id="user_name"
                      required
                      placeholder="Your name"
                      className="w-full px-3.5 py-2.5 bg-[#060608] border border-zinc-800 text-[#f5f2eb] focus:outline-none focus:border-[#e11d2e] transition-colors placeholder:text-zinc-600 text-sm"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="user_email"
                      className="text-[11px] font-mono uppercase tracking-wider text-[#8b8d98]"
                    >
                      Email
                    </label>
                    <input
                      type="email"
                      name="user_email"
                      id="user_email"
                      required
                      placeholder="you@company.com"
                      className="w-full px-3.5 py-2.5 bg-[#060608] border border-zinc-800 text-[#f5f2eb] focus:outline-none focus:border-[#e11d2e] transition-colors placeholder:text-zinc-600 text-sm"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="phone"
                    className="text-[11px] font-mono uppercase tracking-wider text-[#8b8d98]"
                  >
                    Phone (Optional)
                  </label>
                  <div className="flex">
                    <span className="px-3 py-2.5 bg-[#111116] border border-r-0 border-zinc-800 text-[#8b8d98] text-sm font-mono">
                      +91
                    </span>
                    <input
                      type="tel"
                      name="phone"
                      id="phone"
                      placeholder="Phone number"
                      className="w-full px-3.5 py-2.5 bg-[#060608] border border-zinc-800 text-[#f5f2eb] focus:outline-none focus:border-[#e11d2e] transition-colors placeholder:text-zinc-600 text-sm"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="message"
                    className="text-[11px] font-mono uppercase tracking-wider text-[#8b8d98]"
                  >
                    Message
                  </label>
                  <textarea
                    name="message"
                    id="message"
                    required
                    placeholder="Role, project, or collaboration details..."
                    rows={4}
                    className="w-full px-3.5 py-2.5 bg-[#060608] border border-zinc-800 text-[#f5f2eb] focus:outline-none focus:border-[#e11d2e] transition-colors placeholder:text-zinc-600 resize-none text-sm"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="mt-2 w-full py-3.5 bg-[#e11d2e] hover:bg-[#ff1e2e] text-white font-mono font-bold uppercase tracking-[0.16em] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-xs"
                >
                  {loading ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Transmitting...
                    </>
                  ) : status === "success" ? (
                    <>
                      <IconCheck className="w-4 h-4" />
                      Message Sent
                    </>
                  ) : status === "error" ? (
                    "Transmission Failed — Retry"
                  ) : (
                    <>
                      Send Message
                      <IconArrowUpRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
