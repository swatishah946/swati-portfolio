import { ArrowDown, ArrowUpRight, Briefcase } from "lucide-react";
import { experience } from "@/data/swati";
import { TechIcon } from "./TechIcon";
import { Split } from "./Motion";

export function Experience() {
  return (
    <section id="experience" className="section page">
      <div className="opener section-head">
        <h2 className="h2 split"><Split text="Experience" /></h2>
        <p className="muted lg:justify-self-end" data-reveal>
          Where I’ve worked on a team and shipped to real users.
        </p>
      </div>

      <ol className="grid gap-6">
        {experience.map((e) => (
          <li key={e.company} className="panel p-6 sm:p-8" data-reveal data-spotlight>
            <div className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
              <div className="flex flex-col gap-4">
                <p className="flex flex-wrap items-center gap-x-4 gap-y-1">
                  <span className="status live"><i aria-hidden="true" />Internship</span>
                  <span className="small muted">{e.period}</span>
                </p>
                <div className="flex items-start gap-4">
                  <span className="fact-icon !w-11 !h-11 !rounded-xl shrink-0" aria-hidden="true">
                    <Briefcase className="w-5 h-5" />
                  </span>
                  <div>
                    <h3 className="font-display font-bold text-[1.6rem] leading-tight tracking-tight">{e.role}</h3>
                    <p className="ink mt-1">{e.company}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2.5 pt-2">
                  <a href={`#${e.project.id}`} className="btn btn-line btn-sm">
                    See {e.project.name} <ArrowDown className="w-4 h-4" aria-hidden="true" />
                  </a>
                  {e.project.live ? (
                    <a href={e.project.live} target="_blank" rel="noreferrer" className="btn btn-solid btn-sm">
                      {e.project.name} live <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              </div>

              <div className="flex flex-col gap-6 min-w-0">
                <ul className="dash-list" data-stagger="0.1">
                  {e.points.map((pt) => <li key={pt}>{pt}</li>)}
                </ul>
                <ul className="flex flex-wrap gap-2" data-stagger="0.03" aria-label="Worked with">
                  {e.stack.map((s) => (
                    <li key={s} className="chip">
                      <TechIcon name={s} size={13} />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
