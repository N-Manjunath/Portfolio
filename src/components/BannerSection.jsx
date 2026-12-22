import {
  EnvelopeClosedIcon,
  GitHubLogoIcon,
  LinkedInLogoIcon,
} from "@radix-ui/react-icons";
import { Button } from "@/components/ui/Button";
import data from "@/data/data.json";

export default function BannerSection() {
  const emailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(data.contactInfo.email)}`;

  return (
    <section
      id="home"
      className="container max-w-5xl mx-auto py-12 md:py-16 lg:py-20"
    >
      <div className="flex flex-col items-center justify-center gap-12 rounded-3xl border border-white/60 bg-white/45 p-6 shadow-xl shadow-slate-900/5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-2xl motion-reduce:transition-none motion-reduce:hover:transform-none dark:border-white/10 dark:bg-slate-900/45 dark:hover:border-blue-400/40 md:flex-row md:p-10">
        <div className="w-1/2 mx-auto lg:w-1/3">
          <img
            src="/assets/profile.jpg"
            width={280}
            height={280}
            alt="Developer"
            className="mx-auto aspect-square overflow-hidden rounded-full object-cover object-center transition-transform duration-500 hover:scale-105 motion-reduce:transition-none motion-reduce:hover:transform-none"
          />
        </div>
        <div className="w-full lg:w-2/3 space-y-4">
          <div className="space-y-2">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tighter ">
              Hey 👋, I&apos;m {data.personalInfo.name}
            </h1>
          </div>
          <p className="max-w-[600px] lg:text-lg text-gray-500 dark:text-gray-400">
            {data.personalInfo.bio}
          </p>
          <div className="space-x-4">
            <Button asChild variant="secondary" size="icon" className="transition-all duration-200 hover:-translate-y-1 hover:scale-110 hover:shadow-md motion-reduce:transition-none motion-reduce:hover:transform-none">
              <a href={data.contactInfo.github} aria-label="GitHub profile">
                <GitHubLogoIcon className="h-4 w-4" />
              </a>
            </Button>
            <Button asChild variant="secondary" size="icon" className="transition-all duration-200 hover:-translate-y-1 hover:scale-110 hover:shadow-md motion-reduce:transition-none motion-reduce:hover:transform-none">
              <a href={data.contactInfo.twitter} aria-label="Twitter profile">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 25"
                  className="h-4 w-4"
                  fill="currentColor"
                >
                  <path d="M18.901 1.153h3.68L14.54 11.18 24 24.85h-7.41l-5.8-8.1-6.634 8.1H.474l8.58-10.29L0 1.153h7.6l5.24 7.53zm-1.29 21.3h2.039L6.486 3.42H4.298z" />
                </svg>
              </a>
            </Button>
            <Button asChild variant="secondary" size="icon" className="transition-all duration-200 hover:-translate-y-1 hover:scale-110 hover:shadow-md motion-reduce:transition-none motion-reduce:hover:transform-none">
              <a href={data.contactInfo.linkedin} aria-label="LinkedIn profile">
                <LinkedInLogoIcon className="h-4 w-4" />
              </a>
            </Button>
            <Button asChild variant="secondary" size="icon" className="transition-all duration-200 hover:-translate-y-1 hover:scale-110 hover:shadow-md motion-reduce:transition-none motion-reduce:hover:transform-none">
              <a
                href={emailComposeUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Compose an email in Gmail"
              >
                <EnvelopeClosedIcon className="h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
