import React from "react";

export function About() {
  return (
    <section id="about" className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row gap-12 md:gap-24">
        {/* Left Column - Label */}
        <div className="w-full md:w-1/4">
          <span className="text-sm font-medium text-muted uppercase tracking-wider block mb-4">
            About
          </span>
        </div>

        {/* Right Column - Content */}
        <div className="w-full md:w-3/4 space-y-12">
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-serif font-medium leading-tight">
            Clarity, structure, and <br className="hidden md:block" />
            scalable design.
          </h2>

          <div className="space-y-6 text-lg md:text-xl text-muted font-light leading-relaxed max-w-3xl">
            <p>
              Focused on creating modern digital products across startups,
              agencies, and emerging Web3 platforms.
            </p>
            <p>
              The work emphasizes clarity, structure, and scalable product design
              that supports multi-role and multi-platform environments.
            </p>
            <p>
              Efforts center on reducing complexity, improving stakeholder
              alignment, and introducing systems that help teams operate with
              precision and confidence.
            </p>
            <p>
              Projects span Web3, mobility, energy, fintech, and AI, with
              collaboration across distributed teams throughout Europe and Asia.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
