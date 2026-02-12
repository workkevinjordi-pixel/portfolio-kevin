import Link from "next/link";
import { Linkedin } from "lucide-react";

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 py-6 px-6 md:px-12 flex justify-between items-center backdrop-blur-md bg-background/50 border-b border-transparent transition-all duration-300">
      <Link href="/" className="text-lg font-serif font-bold tracking-tight">
        Kevin Jordi
      </Link>

      <nav className="flex items-center gap-6 text-sm font-medium">
        <Link href="#about" className="hover:text-muted transition-colors">
          About
        </Link>
        <Link href="#work" className="hover:text-muted transition-colors">
          Work
        </Link>
        <a
          href="https://linkedin.com"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-muted transition-colors"
          aria-label="LinkedIn"
        >
          <Linkedin className="w-5 h-5" />
        </a>
      </nav>
    </header>
  );
}
