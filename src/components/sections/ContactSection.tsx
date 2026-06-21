"use client";

import * as React from "react";
import { useActionState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Mail, MessageSquare, Code2, Loader2, CheckCircle2 } from "lucide-react";
import { submitContact } from "@/actions/contact";

export function ContactSection() {
  const [state, formAction, isPending] = useActionState(submitContact, null);

  return (
    <section id="contact" className="py-24 relative">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto glass-panel p-8 md:p-12 rounded-2xl relative overflow-hidden">
          {/* Subtle background glow */}
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-brand-accent/5 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
            <div>
              <SectionHeading subtitle="Got a question, idea, or just want to connect? Reach out below.">
                Contact the Forge
              </SectionHeading>
              
              <div className="space-y-6 mt-8">
                <a href="mailto:contact@venofoundry.example.com" className="flex items-center gap-4 text-brand-offwhite/80 hover:text-white group transition-colors">
                  <div className="w-12 h-12 rounded-full bg-brand-surface border border-brand-border flex items-center justify-center group-hover:border-brand-accent/50 group-hover:text-brand-accent transition-colors">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Email</h4>
                    <span className="text-sm text-brand-offwhite/50">contact@venofoundry.example.com</span>
                  </div>
                </a>
                
                <a href="https://github.com/Veno89/venofoundry" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-brand-offwhite/80 hover:text-white group transition-colors">
                  <div className="w-12 h-12 rounded-full bg-brand-surface border border-brand-border flex items-center justify-center group-hover:border-brand-accent/50 group-hover:text-brand-accent transition-colors">
                    <Code2 className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold">GitHub</h4>
                    <span className="text-sm text-brand-offwhite/50">View open source projects</span>
                  </div>
                </a>
              </div>
            </div>
            
            <div className="bg-brand-background/50 border border-brand-border rounded-xl p-6">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <MessageSquare className="h-5 w-5 text-brand-accent" />
                Send a Message
              </h3>
              
              {state?.success ? (
                <div className="flex flex-col items-center justify-center py-12 text-center animate-in fade-in zoom-in duration-500">
                  <div className="w-16 h-16 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mb-4">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <p className="text-white font-medium mb-2">Message Sent!</p>
                  <p className="text-sm text-brand-offwhite/70">{state.success}</p>
                </div>
              ) : (
                <form className="space-y-4" action={formAction}>
                  <div>
                    <label htmlFor="name" className="block text-xs font-medium text-brand-offwhite/70 mb-1">Name</label>
                    <input 
                      type="text" 
                      id="name" 
                      name="name"
                      required
                      className="w-full bg-brand-surface border border-brand-border rounded-md px-4 py-2 text-white focus:outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent transition-colors"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-xs font-medium text-brand-offwhite/70 mb-1">Email</label>
                    <input 
                      type="email" 
                      id="email" 
                      name="email"
                      required
                      className="w-full bg-brand-surface border border-brand-border rounded-md px-4 py-2 text-white focus:outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent transition-colors"
                      placeholder="your@email.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-xs font-medium text-brand-offwhite/70 mb-1">Message</label>
                    <textarea 
                      id="message" 
                      name="message"
                      rows={4}
                      required
                      className="w-full bg-brand-surface border border-brand-border rounded-md px-4 py-2 text-white focus:outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent transition-colors resize-none"
                      placeholder="What's on your mind?"
                    />
                  </div>
                  
                  {state?.error && (
                    <p className="text-red-400 text-sm mt-2">{state.error}</p>
                  )}

                  <Button type="submit" className="w-full" disabled={isPending}>
                    {isPending ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Sending...
                      </>
                    ) : (
                      "Send Message"
                    )}
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
