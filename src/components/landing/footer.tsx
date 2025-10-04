import Link from 'next/link';
import { SynergyFitLogo } from '@/components/icons';
import { Instagram, Facebook, Twitter } from 'lucide-react';

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t bg-muted/40">
      <div className="container flex flex-col items-center justify-between gap-4 py-10 md:h-24 md:flex-row md:py-0">
        <div className="flex flex-col items-center gap-4 px-8 md:flex-row md:gap-2 md:px-0">
          <SynergyFitLogo className="h-6 w-6 text-primary" />
          <p className="text-center text-sm leading-loose text-foreground/60 md:text-left">
            © {year} SynergyFit. All rights reserved.
          </p>
        </div>
        <div className="flex items-center gap-4">
          <Link href="#" aria-label="Twitter">
            <Twitter className="h-5 w-5 text-foreground/60 transition-colors hover:text-foreground" />
          </Link>
          <Link href="#" aria-label="Facebook">
            <Facebook className="h-5 w-5 text-foreground/60 transition-colors hover:text-foreground" />
          </Link>
          <Link href="#" aria-label="Instagram">
            <Instagram className="h-5 w-5 text-foreground/60 transition-colors hover:text-foreground" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
