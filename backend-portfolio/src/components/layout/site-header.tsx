import Link from "next/link";
import { nav, site } from "@/lib/site";
import { Container } from "@/components/ui/container";
import { getCommands } from "@/lib/commands";
import { CommandMenu } from "./command-menu";
import { Nav } from "./nav";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/85 backdrop-blur print:hidden">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded-md focus:bg-fg focus:px-3 focus:py-2 focus:text-sm focus:text-bg"
      >
        Skip to content
      </a>
      <Container className="relative flex h-14 items-center justify-between">
        <Link href="/" className="inline-flex min-h-11 items-center font-mono text-sm font-medium tracking-tight">
          {site.handle}
          <span className="text-faint">.com</span>
        </Link>
        <div className="flex items-center gap-2">
          <Nav items={nav} />
          <CommandMenu commands={getCommands()} />
          <ThemeToggle />
        </div>
      </Container>
    </header>
  );
}
