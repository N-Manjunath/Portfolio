import { GraduationCap } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";
import data from "@/data/data.json";

export default function EducationSection() {
  return (
    <section
      id="education"
      className="container mx-auto max-w-5xl scroll-mt-24 pb-12 md:pb-16 lg:pb-20"
    >
      <Card className="rounded-2xl border-white/60 bg-white/45 shadow-lg shadow-slate-900/5 backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/45">
        <CardHeader className="flex flex-row items-center gap-4 space-y-0">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-600 dark:bg-blue-950 dark:text-blue-400">
            <GraduationCap aria-hidden="true" className="h-7 w-7" />
          </span>
          <CardTitle className="text-2xl font-bold md:text-3xl">
            Education
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {data.education.map((education, index) => (
            <article
              key={`${education.degree}-${education.startDate}`}
              className={
                index > 0
                  ? "border-t border-slate-200 pt-6 dark:border-slate-700"
                  : ""
              }
            >
              <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200 md:text-2xl">
                {education.degree}
              </h3>
              <p className="mt-2 text-slate-500 dark:text-slate-400">
                {education.institution}
              </p>
              <span className="mt-4 inline-flex rounded-full border border-blue-200 bg-blue-50 px-4 py-1.5 text-sm font-medium text-blue-700 dark:border-blue-900 dark:bg-blue-950/60 dark:text-blue-300">
                {education.startDate.trim()} – {education.endDate.trim()}
              </span>
            </article>
          ))}
        </CardContent>
      </Card>
    </section>
  );
}
