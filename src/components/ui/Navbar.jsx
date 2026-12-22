import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetTitle,
} from "@/components/ui/Sheet";
import { Button } from "@/components/ui/Button";
import data from "@/data/data.json";
import ThemeToggler from "./ThemeToggler";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 z-50 w-full border-b border-white/60 bg-white/65 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/55">
      <div className="container max-w-5xl mx-auto flex h-18 items-center justify-between py-2 px-4 md:px-6">
        <Link to="/" className="flex h-[60px] items-center">
          <span className="bg-gradient-to-r from-blue-400 via-cyan-600 to-violet-500 bg-clip-text text-xl font-bold tracking-tight text-transparent transition-[filter] duration-200 hover:brightness-110 dark:from-blue-400 dark:via-cyan-300 dark:to-violet-400">
            {data.personalInfo.name}
          </span>
        </Link>
        <nav className="hidden space-x-4 lg:flex">
          <ThemeToggler />
          {data.visual.navbar.links.map((item) => (
            <Link
              to={{ pathname: "/", hash: item.path }}
              key={item.path}
              className="rounded-sm text-sm transition-all duration-200 text-gray-350 hover:-translate-y-0.5 hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:hover:text-blue-300"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="lg:hidden">
              <MenuIcon className="h-6 w-6" />
              <span className="sr-only">Toggle navigation menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent
            side="right"
            aria-describedby={undefined}
            className="border-l border-white/60 bg-white/80 backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/80"
          >
            <SheetTitle className="sr-only">Navigation</SheetTitle>
            <div className="grid gap-6 p-6">
              <ThemeToggler />
              {data.visual.navbar.links.map((item) => (
                <Link
                  to={{ pathname: "/", hash: item.path }}
                  key={item.path}
                  onClick={() => setOpen(false)}
                  className="rounded-sm text-sm transition-all duration-200 text-gray-350 hover:-translate-y-0.5 hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:hover:text-blue-300"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}

function MenuIcon(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="4" x2="20" y1="12" y2="12" />
      <line x1="4" x2="20" y1="6" y2="6" />
      <line x1="4" x2="20" y1="18" y2="18" />
    </svg>
  );
}
