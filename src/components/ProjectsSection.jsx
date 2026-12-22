import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import data from "@/data/data.json";
import { GitHubLogoIcon, GlobeIcon } from "@radix-ui/react-icons";

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="container max-w-5xl mx-auto py-12 md:py-16 lg:py-20"
    >
      <h2 className="font-bold text-3xl md:text-5xl mb-12">My Projects</h2>
      <div className="grid grid-cols-1 gap-4 lg:gap-6">
        {data.projects.map((project) => (
          <Card
            key={project.title}
            className="flex flex-col rounded-2xl border-white/60 bg-white/45 shadow-lg shadow-slate-900/5 backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/45 lg:flex-row"
          >
            <div className="w-full lg:w-1/3 p-2 flex items-center">
              <img
                src={project.cover}
                alt={project.title}
                height={600}
                width={300}
                className="rounded-md object-contain"
              />
            </div>

            <div className="w-full lg:w-2/3">
              <CardHeader>
                <CardTitle>{project.title}</CardTitle>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <Badge
                      key={tech}
                      variant="secondary"
                      className="transition-colors duration-200 hover:bg-blue-100 dark:hover:bg-blue-950/60"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription>{project.description}</CardDescription>
              </CardContent>
              <CardFooter>
                <div className="flex flex-wrap gap-3">
                  {project.live_url && (
                    <Button
                      asChild
                      size="sm"
                      className="transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md motion-reduce:transition-none motion-reduce:hover:transform-none"
                    >
                      <a href={project.live_url}>
                        <GlobeIcon className="h-3 w-3 mr-2" />
                        Live Demo
                      </a>
                    </Button>
                  )}
                  <Button
                    asChild
                    size="sm"
                    variant="outline"
                    className="transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md motion-reduce:transition-none motion-reduce:hover:transform-none"
                  >
                    <a href={project.code_repo_url}>
                      <GitHubLogoIcon className="h-3 w-3 mr-2" />
                      Open Repository
                    </a>
                  </Button>
                </div>
              </CardFooter>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
