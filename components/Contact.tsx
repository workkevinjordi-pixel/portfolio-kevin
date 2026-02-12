import React from "react";
import { ArrowUpRight } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row gap-12 md:gap-24">
        {/* Left Column - Label */}
        <div className="w-full md:w-1/4">
          <span className="text-sm font-medium text-muted uppercase tracking-wider block mb-4">
            Contact
          </span>
        </div>

        {/* Right Column - Content */}
        <div className="w-full md:w-3/4 space-y-12">
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-serif font-medium leading-tight">
            Get in touch
          </h2>

          <p className="text-lg md:text-xl text-muted font-light leading-relaxed max-w-xl">
            Reach me out, and let&apos;s explore what&apos;s possible.
          </p>

          <div className="flex flex-col sm:flex-row gap-6">
            <a
              href="mailto:example@example.com"
              className="inline-flex items-center justify-between px-8 py-4 border border-border rounded-full hover:bg-white/5 transition-colors group"
            >
              <span className="mr-4 font-medium">Send me an email</span>
              <ArrowUpRight className="w-5 h-5 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
            </a>

            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-between px-8 py-4 border border-border rounded-full hover:bg-white/5 transition-colors group"
            >
              <span className="mr-4 font-medium">LinkedIn</span>
              <ArrowUpRight className="w-5 h-5 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
