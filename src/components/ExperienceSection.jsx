import { Badge } from "@/components/ui/Badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";
import data from "@/data/data.json";
import { CalendarDays, CircleCheck, MapPin } from "lucide-react";

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="container mx-auto max-w-5xl scroll-mt-24 py-12 md:py-16 lg:py-20"
    >
      <div className="mb-10">
        <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400">
          Experience
        </p>
        <h2 className="text-3xl font-bold tracking-tight md:text-5xl">
          Where I&apos;ve Worked
        </h2>
      </div>
      <div className="grid gap-6">
        {data.workExperience.map((exp) => (
          <Card
            key={exp.id}
            className="rounded-2xl border-white/60 bg-white/45 shadow-lg shadow-slate-900/5 backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/45"
          >
            <CardHeader className="gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="space-y-2">
                <CardTitle className="text-xl font-bold md:text-2xl">
                  {exp.role}
                </CardTitle>
                <CardDescription className="flex flex-wrap items-center gap-x-2 gap-y-1 text-base text-slate-500 dark:text-slate-400">
                  <span className="font-medium text-slate-700 dark:text-slate-200">
                    {exp.company}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin aria-hidden="true" className="h-4 w-4" />
                    {exp.location}
                  </span>
                </CardDescription>
              </div>
              <span className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1.5 text-sm font-medium text-blue-700 dark:border-blue-900 dark:bg-blue-950/60 dark:text-blue-300">
                <CalendarDays aria-hidden="true" className="h-4 w-4" />
                {exp.startDate} – {exp.endDate}
              </span>
            </CardHeader>
            <CardContent className="space-y-6">
              <ul className="grid gap-3 text-slate-600 dark:text-slate-300">
                {exp.keyResponsibilities.map((resp) => (
                  <li key={resp} className="flex items-start gap-3">
                    <CircleCheck
                      aria-hidden="true"
                      className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500"
                    />
                    <span className="leading-relaxed">{resp}</span>
                  </li>
                ))}
              </ul>
              <div className="border-t border-slate-200 pt-5 dark:border-slate-700">
                <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
                  Technologies
                </h3>
                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((technology) => (
                    <Badge
                      key={technology}
                      variant="secondary"
                      className="transition-colors duration-200 hover:bg-blue-100 dark:hover:bg-blue-950/60"
                    >
                      {technology}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
