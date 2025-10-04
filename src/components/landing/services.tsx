import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dumbbell, HeartPulse, Wind, Users } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const services = [
  {
    icon: Dumbbell,
    title: 'Weight Training',
    description: 'Build strength and muscle with our wide range of free weights and resistance machines.',
    imageId: 'service-weights'
  },
  {
    icon: HeartPulse,
    title: 'Cardio Zone',
    description: 'Get your heart pumping with our top-of-the-line treadmills, ellipticals, and stationary bikes.',
    imageId: 'service-cardio'
  },
  {
    icon: Wind,
    title: 'Yoga & Mind',
    description: 'Find your balance and peace in our dedicated yoga studio. Classes for all levels.',
    imageId: 'service-yoga'
  },
  {
    icon: Users,
    title: 'Group Classes',
    description: 'Join high-energy group classes like HIIT, Zumba, and Spinning. Fun with fitness!',
    imageId: 'service-classes'
  },
];

export function Services() {
  return (
    <section id="services" className="py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">
              Our Services & Classes
            </h2>
            <p className="max-w-[900px] text-foreground/60 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              We offer a diverse range of services and classes to help you achieve your fitness goals, no matter your level.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:max-w-none lg:grid-cols-4 mt-12">
          {services.map((service) => {
            const serviceImage = PlaceHolderImages.find(p => p.id === service.imageId);
            return (
              <Card key={service.title} className="flex flex-col overflow-hidden transition-transform duration-300 ease-in-out hover:-translate-y-2 hover:shadow-xl">
                <CardHeader className="flex flex-row items-center gap-4">
                  <service.icon className="h-8 w-8 text-primary" />
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col flex-grow">
                  {serviceImage && (
                    <div className="relative w-full h-40 mb-4 rounded-md overflow-hidden">
                      <Image
                        src={serviceImage.imageUrl}
                        alt={serviceImage.description}
                        fill
                        className="object-cover"
                        data-ai-hint={serviceImage.imageHint}
                      />
                    </div>
                  )}
                  <p className="text-sm text-foreground/80">{service.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  );
}
