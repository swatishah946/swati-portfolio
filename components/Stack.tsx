"use client";

import { useState } from "react";
import { projects, skillGroups, skillAliases, coursework } from "@/data/swati";
import { TechIcon } from "./TechIcon";
import { Split } from "./Motion";

// One true line for each skill that no project's stack lists.
const OUTSIDE_PROJECTS: Record<string, string> = {
  "C/C++": "My language for competitive programming.",
  JavaScript: "Used across the React and Node.js work here, alongside TypeScript.",
  SQL: "Behind the PostgreSQL schemas in BaySync, VoiceKhata and NexusDesk.",
  "React Native": "For mobile apps; not part of the projects shown here.",
  Expo: "Tooling for React Native apps.",
  "REST APIs": "Every backend here exposes REST APIs.",
  RAG: "Powers NowledgeHub’s answers from PDFs.",
  Embeddings: "Gemini embeddings power NowledgeHub’s PDF search.",
  "Structured output": "Schema-checked AI output in VoiceKhata and VedaAI.",
  "Prompt engineering": "Structured, validated AI output in BaySync, VoiceKhata, NexusDesk and VedaAI.",
  Pandas: "Data preparation in NaviGAT.",
  NumPy: "Data preparation in NaviGAT.",
  "Graph neural networks": "NaviGAT’s graph attention network over phone sensor data.",
  "Model evaluation": "NaviGAT, benchmarked against kNN, LightGBM and a GRU on unseen walks.",
  Azure: "Cloud platform I’ve worked with.",
  Linux: "Day-to-day development and server deployments.",
  Git: "Every project here lives on GitHub.",
  "GitHub Actions": "CI for VoiceKhata’s backend tests.",
  Postman: "API testing while building the REST backends.",
  Vercel: "Hosts the BaySync, VoiceKhata, NowledgeHub and VedaAI front ends.",
  Render: "Hosts NaviGAT, the NowledgeHub and VedaAI APIs, and the BaySync backend.",
};

function usedIn(skill: string) {
  const name = (skillAliases[skill] ?? skill).toLowerCase();
  return projects.filter((p) => p.stack.some((s) => s.toLowerCase() === name));
}

function Usage({ skill }: { skill: string }) {
  const used = usedIn(skill);
  const note = OUTSIDE_PROJECTS[skill];
  return (
    <p className="usage small" aria-live="polite">
      <span className="ink font-semibold">{skill}</span>
      <span className="muted">
        {used.length ? (
          <>
            {" "}— used in{" "}
            {used.map((p, i) => (
              <span key={p.id}>
                <a href={`#${p.id}`} className="link">{p.name}</a>
                {i < used.length - 2 ? ", " : i === used.length - 2 ? " and " : ""}
              </span>
            ))}
            .
          </>
        ) : (
          <> — {note ?? "Not part of the projects shown here."}</>
        )}
      </span>
    </p>
  );
}

export function Stack() {
  const [picked, setPicked] = useState<{ group: string; skill: string } | null>(null);

  return (
    <section id="tools" className="section page">
      <div className="opener section-head">
        <h2 className="h2 split"><Split text="Tools I use" /></h2>
        <p className="muted lg:justify-self-end" data-reveal>Grouped by what they’re for. Select one to see which projects use it.</p>
      </div>

      <div className="tool-grid" data-stagger="0.08">
        {skillGroups.map((g) => (
          <div key={g.name} className="tool-card" data-spotlight>
            <h3 className="h4">{g.name}</h3>
            <ul className="flex flex-wrap gap-2">
              {g.items.map((s) => {
                const on = picked?.skill === s && picked.group === g.name;
                return (
                  <li key={s}>
                    <button
                      type="button"
                      className="chip"
                      aria-pressed={on}
                      onClick={() => setPicked(on ? null : { group: g.name, skill: s })}
                    >
                      <TechIcon name={s} size={14} />
                      {s}
                    </button>
                  </li>
                );
              })}
            </ul>
            {picked?.group === g.name ? <Usage skill={picked.skill} /> : null}
          </div>
        ))}
      </div>
      <p className="mt-8 small muted" data-reveal>
        <span className="ink font-semibold">CS fundamentals:</span> {coursework.join(", ")}.
      </p>
    </section>
  );
}
