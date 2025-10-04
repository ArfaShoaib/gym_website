"use client";

import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { MapPin, Phone, Mail } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const contactDetails = [
  {
    icon: MapPin,
    text: '123 Fitness Ave, Wellness City, 45678',
  },
  {
    icon: Phone,
    text: '(123) 456-7890',
  },
  {
    icon: Mail,
    text: 'contact@synergyfit.com',
  },
];

export function Contact() {
  const mapImage = PlaceHolderImages.find(p => p.id === 'map');

  return (
    <section id="contact" className="py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Contact Us</h2>
            <p className="max-w-[900px] text-foreground/60 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Have questions? Get in touch with us. We're here to help!
            </p>
          </div>
        </div>
        <div className="mx-auto mt-12 grid max-w-5xl gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-8">
            <div className="space-y-4">
              <h3 className="text-2xl font-bold">Get in Touch</h3>
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <Input placeholder="Your Name" type="text" />
                <Input placeholder="Your Email" type="email" />
                <Textarea placeholder="Your Message" rows={5} />
                <Button type="submit" className="w-full">Send Message</Button>
              </form>
            </div>
            <div className="space-y-4">
                <h3 className="text-2xl font-bold">Our Location</h3>
                <ul className="space-y-2">
                    {contactDetails.map((detail, index) => (
                        <li key={index} className="flex items-center gap-3">
                            <detail.icon className="h-5 w-5 text-primary" />
                            <span>{detail.text}</span>
                        </li>
                    ))}
                </ul>
            </div>
          </div>
          <Card className="overflow-hidden">
            <CardContent className="p-0">
              {mapImage && (
                 <div className="relative w-full h-full min-h-[400px]">
                    <Image
                        src={mapImage.imageUrl}
                        alt={mapImage.description}
                        fill
                        className="object-cover"
                        data-ai-hint={mapImage.imageHint}
                    />
                 </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
