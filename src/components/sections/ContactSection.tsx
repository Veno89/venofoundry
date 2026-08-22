"use client";

import * as React from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Check, Code2, Copy, Mail } from "lucide-react";

export function ContactSection() {
  const [copyStatus, setCopyStatus] = React.useState<"idle" | "copied" | "error">("idle");

  async function copyEmailAddress() {
    try {
      await navigator.clipboard.writeText("contact@venofoundry.com");
      setCopyStatus("copied");
    } catch {
      setCopyStatus("error");
    }
  }

  return (
    <section id="contact" className="scroll-mt-24 py-20 md:py-24 relative">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto border border-brand-border bg-brand-surface/90 p-8 md:p-12 relative overflow-hidden">
          <div className="relative z-10 grid md:grid-cols-[1.2fr_0.8fr] gap-10 items-start">
            <div>
              <SectionHeading subtitle="For project questions, feedback, or a technical conversation, reach out by email or GitHub.">
                Contact
              </SectionHeading>
              
              <div className="flex flex-wrap gap-3 mt-8">
                <Button size="lg" asChild>
                  <a href="mailto:contact@venofoundry.com">
                    <Mail className="mr-2 h-4 w-4" /> Email Veno
                  </a>
                </Button>
                <Button variant="secondary" size="lg" asChild>
                  <a href="https://github.com/Veno89" target="_blank" rel="noopener noreferrer">
                    <Code2 className="mr-2 h-4 w-4" /> GitHub
                  </a>
                </Button>
              </div>

              <p className="mt-6 max-w-xl text-sm leading-relaxed text-brand-offwhite/65">
                Direct form delivery is not enabled. Email opens in your mail app, so this site does not collect or store the message content you send.
              </p>
            </div>
            
            <div className="border border-brand-border bg-brand-background/50 p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-ember">Email</p>
              <p className="mt-3 break-all font-heading text-lg font-semibold text-white">contact@venofoundry.com</p>
              <Button
                type="button"
                variant="outline"
                className="mt-6 w-full"
                onClick={copyEmailAddress}
              >
                {copyStatus === "copied" ? <Check className="mr-2 h-4 w-4" /> : <Copy className="mr-2 h-4 w-4" />}
                {copyStatus === "copied" ? "Email copied" : "Copy email"}
              </Button>
              <p className={copyStatus === "error" ? "mt-3 text-sm text-brand-warning" : "sr-only"} aria-live="polite">
                {copyStatus === "copied" ? "Email address copied to the clipboard." : ""}
                {copyStatus === "error" ? "Copy failed. Select the email address above or use the email button." : ""}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
