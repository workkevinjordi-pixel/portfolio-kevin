import React from "react";

const ways = [
  {
    number: "1.",
    title: "Understanding before executing",
    description: "Work starts by defining context users, roles, goals, and constraints. Clear understanding keeps decisions steady and direction intact.",
  },
  {
    number: "2.",
    title: "Structure that scales",
    description: "Products evolve. Systems hold the line. Modular patterns and consistent logic keep the design adaptable across platforms and future decisions.",
  },
  {
    number: "3.",
    title: "Decisions based on behavior",
    description: "Real usage guides the structure. Flows, hierarchy, and interaction patterns form around how people actually move through the product.",
  },
  {
    number: "4.",
    title: "Collaboration without friction",
    description: "Progress moves faster when communication is clear. Aligned expectations and precise handoffs keep the work smooth from concept to implementation.",
  },
];

export function WaysOfWorking() {
  return (
    <section className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="flex flex-col lg:flex-row gap-12 lg:gap-24">
        {/* Left Column */}
        <div className="w-full lg:w-1/3 space-y-6">
          <span className="text-sm font-medium text-muted uppercase tracking-wider block">
            Ways of Working
          </span>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-serif font-medium leading-tight">
            Guided by clarity, <br />
            shaped by insight, <br />
            built for scale.
          </h2>
        </div>

        {/* Right Column - List */}
        <div className="w-full lg:w-2/3 space-y-12">
          {ways.map((way, index) => (
            <div key={index} className="flex gap-6 border-l border-border/20 pl-6 md:pl-12 py-2">
              <span className="text-xl md:text-2xl font-serif font-medium text-muted">
                {way.number}
              </span>
              <div className="space-y-4">
                <h3 className="text-xl md:text-2xl font-serif font-medium">
                  {way.title}
                </h3>
                <p className="text-muted text-base md:text-lg leading-relaxed max-w-xl">
                  {way.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
