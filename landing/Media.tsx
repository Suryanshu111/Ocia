import * as React from "react";

const mediaLogos: { name: string; logo: React.ReactNode }[] = [
  {
    name: "Cognitive Currents",
    logo: (
      <svg width="150" height="50" viewBox="0 0 150 50" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M20 25 C 40 10, 60 40, 80 25" stroke="currentColor" strokeWidth="2" fill="none"/>
        <text x="90" y="32" fontFamily="sans-serif" fontSize="16" fill="currentColor">Currents</text>
      </svg>
    ),
  },
  {
    name: "Parenting Today",
    logo: (
        <svg width="150" height="50" viewBox="0 0 150 50" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M25 10 L10 25 L25 40 L40 25 Z" fill="currentColor" />
            <text x="50" y="32" fontFamily="sans-serif" fontSize="16" fill="currentColor">Parenting Today</text>
        </svg>
    ),
  },
  {
    name: "Health & Harmony",
    logo: (
        <svg width="150" height="50" viewBox="0 0 150 50" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="25" cy="25" r="15" stroke="currentColor" strokeWidth="2" fill="none" />
            <path d="M25 15 V 35 M 15 25 H 35" stroke="currentColor" strokeWidth="2" />
            <text x="50" y="32" fontFamily="sans-serif" fontSize="16" fill="currentColor">Health</text>
        </svg>
    ),
  },
  {
    name: "Modern Family",
    logo: (
        <svg width="150" height="50" viewBox="0 0 150 50" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="20" cy="25" r="10" fill="currentColor" />
            <circle cx="40" cy="25" r="10" fill="currentColor" />
            <text x="60" y="32" fontFamily="sans-serif" fontSize="16" fill="currentColor">Modern Family</text>
        </svg>
    ),
  },
  {
    name: "Therapy Times",
    logo: (
        <svg width="150" height="50" viewBox="0 0 150 50" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10 10 H 40 M 25 10 V 40" stroke="currentColor" strokeWidth="3" />
            <text x="50" y="32" fontFamily="sans-serif" fontSize="16" fill="currentColor">Therapy Times</text>
        </svg>
    ),
  },
];

export default function Media() {
  return (
    <section className="py-16">
      <div className="container">
        <h3 className="text-center text-xl font-semibold text-muted-foreground mb-8">
          As Featured In
        </h3>
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
          {mediaLogos.map((logo) => (
            <div key={logo.name} className="grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all text-muted-foreground hover:text-foreground" title={logo.name}>
              {logo.logo}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}