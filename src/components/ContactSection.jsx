import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { GitHubLogoIcon, LinkedInLogoIcon } from "@radix-ui/react-icons";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import data from "@/data/data.json";

export default function ContactSection() {
  const phoneLink = data.contactInfo.phone.replace(/[^\d+]/g, "");
  const emailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(data.contactInfo.email)}`;
  const contactMethods = [
    {
      title: "Email",
      value: data.contactInfo.email,
      description: "Opens Gmail to compose a message.",
      href: emailComposeUrl,
      Icon: Mail,
      linkLabel: "Email me",
      external: true,
    },
    {
      title: "Phone",
      value: data.contactInfo.phone,
      description: "Call me directly.",
      href: `tel:${phoneLink}`,
      Icon: Phone,
      linkLabel: "Call me",
    },
    {
      title: "LinkedIn",
      value: "Connect professionally",
      description: "Let’s connect and start a conversation.",
      href: data.contactInfo.linkedin,
      Icon: LinkedInLogoIcon,
      linkLabel: "Visit LinkedIn",
      external: true,
    },
    {
      title: "GitHub",
      value: "Explore my work",
      description: "See my projects and code.",
      href: data.contactInfo.github,
      Icon: GitHubLogoIcon,
      linkLabel: "Visit GitHub",
      external: true,
    },
  ];

  return (
    <section
      id="contact"
      className="relative isolate scroll-mt-24 overflow-hidden py-12 md:py-16 lg:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_75%_35%,rgba(59,130,246,0.16),transparent_48%),radial-gradient(ellipse_at_20%_85%,rgba(147,51,234,0.12),transparent_45%)]"
      />
      <div className="container mx-auto max-w-5xl">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-sky-500 md:text-5xl dark:text-sky-400">
            Get In Touch
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-600 dark:text-slate-300">
            Have a project or opportunity in mind? Choose the contact method
            that works best for you.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {contactMethods.map(
            ({
              title,
              value,
              description,
              href,
              Icon,
              linkLabel,
              external,
            }) => (
              <a
                key={title}
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noreferrer" : undefined}
                aria-label={`${linkLabel}: ${value}`}
                className="group block h-full rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-950"
              >
                <Card className="h-full rounded-2xl border-white/60 bg-white/45 shadow-lg shadow-slate-900/5 backdrop-blur-xl transition duration-200 group-hover:-translate-y-1 group-hover:border-blue-300 group-hover:shadow-xl dark:border-white/10 dark:bg-slate-900/45 dark:group-hover:border-blue-800">
                  <CardHeader className="flex flex-row items-center gap-4 space-y-0">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-600 dark:bg-blue-950 dark:text-blue-400">
                      <Icon aria-hidden="true" className="h-6 w-6" />
                    </span>
                    <CardTitle className="text-xl font-bold md:text-2xl">
                      {title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="break-all font-semibold text-slate-800 dark:text-slate-200">
                      {value}
                    </p>
                    <div className="mt-4 flex items-center justify-between gap-3 text-sm text-slate-500 dark:text-slate-400">
                      <span>{description}</span>
                      <span className="inline-flex shrink-0 items-center gap-1 font-medium text-blue-600 group-hover:text-blue-700 dark:text-blue-400 dark:group-hover:text-blue-300">
                        {linkLabel}
                        <ArrowUpRight
                          aria-hidden="true"
                          className="h-4 w-4"
                        />
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </a>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
