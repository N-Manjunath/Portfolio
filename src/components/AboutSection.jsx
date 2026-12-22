import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";
import data from "@/data/data.json";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="container mx-auto grid max-w-5xl scroll-mt-24 gap-6 py-12 md:py-16 lg:py-20"
    >
      <Card className="rounded-2xl border-white/60 bg-white/45 shadow-lg shadow-slate-900/5 backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/45">
        <CardHeader>
          <CardTitle className="text-2xl font-bold md:text-3xl">
            Who I Am
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <p className="text-lg leading-relaxed text-slate-700 dark:text-slate-300 md:text-xl">
            {data.personalInfo.bio}
          </p>
          <p className="leading-relaxed text-slate-500 dark:text-slate-400 md:text-lg">
            I enjoy turning ideas into useful web applications and exploring
            technologies that help me build them better. I value clear,
            maintainable code and thoughtful experiences across the stack.
          </p>
        </CardContent>
      </Card>
    </section>
  );
}
