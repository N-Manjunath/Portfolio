import {
  Code2,
  Database,
  Globe2,
  Terminal,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";
import data from "@/data/data.json";

const skillGroups = [
  {
    title: "Programming Languages",
    skills: data.skills.languages,
    Icon: Code2,
    accent: "text-blue-400",
  },
  {
    title: "Frontend",
    skills: data.skills.frontend,
    Icon: Globe2,
    accent: "text-cyan-400",
  },
  {
    title: "Backend",
    skills: data.skills.backend,
    Icon: Database,
    accent: "text-emerald-400",
  },
  {
    title: "Others",
    skills: data.skills.tools,
    Icon: Terminal,
    accent: "text-purple-400",
  },
];

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative isolate overflow-hidden py-12 md:py-16 lg:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_55%_55%,rgba(59,130,246,0.12),transparent_55%),radial-gradient(ellipse_at_20%_85%,rgba(147,51,234,0.1),transparent_45%)]"
      />
      <div className="container mx-auto max-w-7xl">
        <h2 className="mb-12 text-center text-3xl font-bold tracking-tight text-sky-500 md:text-5xl dark:text-sky-400">
          Skills &amp; Technologies
        </h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map(({ title, skills, Icon, accent }) => (
            <Card
              key={title}
              className="h-full min-h-64 rounded-2xl border-white/60 bg-white/45 shadow-lg shadow-slate-900/5 backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/45 dark:text-slate-100"
            >
              <CardHeader className="flex flex-row items-center gap-4 space-y-0">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-100/70 dark:bg-slate-800/70">
                  <Icon aria-hidden="true" className={`h-7 w-7 ${accent}`} />
                </span>
                <CardTitle className="text-xl font-bold tracking-tight md:text-2xl">
                  {title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="flex flex-wrap gap-2" aria-label={title}>
                  {skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full border border-slate-200/70 bg-slate-100/70 px-3.5 py-1.5 text-sm text-slate-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-300 hover:bg-blue-50/80 hover:shadow-sm motion-reduce:transition-none motion-reduce:hover:transform-none dark:border-slate-700/70 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:border-blue-700 dark:hover:bg-blue-950/50"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
