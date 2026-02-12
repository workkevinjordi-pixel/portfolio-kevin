import React from "react";

interface CaseStudy {
  id: number;
  category: string;
  title: string;
  description: string;
  color: string;
}

const studies: CaseStudy[] = [
  {
    id: 1,
    category: "Cybersecurity",
    title: "Sparta",
    description: "Cybersecurity platform for structured vulnerability reporting and bounty management.",
    color: "from-gray-800 to-gray-900",
  },
  {
    id: 2,
    category: "Energy",
    title: "Quadra Energy",
    description: "TotalEnergies-backed platform for renewable asset management and energy trading.",
    color: "from-blue-800 to-blue-900",
  },
  {
    id: 3,
    category: "Mobility & Transportation",
    title: "Simplyhop",
    description: "Mobility platform for shared rides and coordinated transport experiences.",
    color: "from-emerald-800 to-emerald-900",
  },
];

export function CaseStudies() {
  return (
    <section id="work" className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row gap-12 mb-16 md:mb-24">
        {/* Header */}
        <div className="w-full md:w-1/4">
          <span className="text-sm font-medium text-muted uppercase tracking-wider block mb-4">
            Case Study
          </span>
        </div>
        <div className="w-full md:w-3/4">
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-serif font-medium leading-tight">
            Work shaped by user insight <br className="hidden md:block" />
            and thoughtful design.
          </h2>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {studies.map((study) => (
          <div key={study.id} className="group cursor-pointer">
            <div className={`aspect-[4/5] w-full rounded-2xl bg-gradient-to-br ${study.color} relative overflow-hidden mb-6 transition-transform duration-300 group-hover:-translate-y-2`}>
              {/* Placeholder Content simulating UI */}
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                 <div className="bg-background/10 backdrop-blur-md rounded-xl p-4 border border-white/10">
                    <div className="h-2 w-1/3 bg-white/20 rounded mb-2"></div>
                    <div className="h-2 w-2/3 bg-white/20 rounded"></div>
                 </div>
              </div>
            </div>

            <div className="space-y-2">
              <span className="inline-block px-3 py-1 rounded-full bg-secondary text-xs font-medium text-muted border border-border">
                {study.category}
              </span>
              <h3 className="text-2xl font-serif font-medium">{study.title}</h3>
              <p className="text-muted text-sm leading-relaxed max-w-xs">
                {study.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
