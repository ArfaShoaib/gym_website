import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Hero() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-section');

  return (
    <section className="relative h-[60vh] min-h-[400px] w-full md:h-[80vh]">
      {heroImage && (
         <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            data-ai-hint={heroImage.imageHint}
            priority
          />
      )}
      <div className="absolute inset-0 bg-accent/70" />
      <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-accent-foreground">
        <div className="container px-4 md:px-6">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl font-headline">
              Unleash Your Potential. Find Your Synergy.
            </h1>
            <p className="mt-6 max-w-2xl mx-auto text-lg md:text-xl text-accent-foreground/80">
              State-of-the-art facilities, expert trainers, and a vibrant community. Your fitness journey starts here.
            </p>
            <div className="mt-10">
              <Button size="lg" asChild className="bg-primary text-primary-foreground hover:bg-primary/90">
                <Link href="#pricing">Become a Member</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
