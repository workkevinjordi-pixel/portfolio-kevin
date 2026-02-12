import React from "react";

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex flex-col justify-center items-center text-center px-6 md:px-12 pt-32 pb-24 bg-background overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-0 left-0 right-0 h-full w-full opacity-30 pointer-events-none">
        <div className="absolute -top-[20%] left-[20%] w-[600px] h-[600px] bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-full blur-[120px]" />
        <div className="absolute top-[40%] right-[10%] w-[500px] h-[500px] bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto space-y-6 animate-fade-in-up">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-medium leading-tight tracking-tight">
          Building modern digital products <br className="hidden md:block" />
          through structured, <span className="italic">intentional</span> design.
        </h1>
        <p className="text-lg md:text-xl text-muted max-w-2xl mx-auto font-light">
          Designing clear, scalable, intentional product experiences.
        </p>
      </div>
    </section>
  );
}
