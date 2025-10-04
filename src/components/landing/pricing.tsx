import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check } from 'lucide-react';

const tiers = [
  {
    name: 'Basic Fit',
    price: '$29',
    priceSuffix: '/month',
    features: ['Gym Access', 'Locker Rooms', 'Basic Equipment'],
    isPopular: false,
  },
  {
    name: 'Pro Synergy',
    price: '$49',
    priceSuffix: '/month',
    features: ['Everything in Basic', 'All Group Classes', 'Cardio Zone Access', 'Sauna Access'],
    isPopular: true,
  },
  {
    name: 'Elite Performance',
    price: '$79',
    priceSuffix: '/month',
    features: ['Everything in Pro', 'Personal Training Session (1/month)', 'Towel Service', 'Guest Passes (2/month)'],
    isPopular: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="py-12 md:py-24 lg:py-32 bg-muted/40">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Choose Your Plan</h2>
            <p className="max-w-[900px] text-foreground/60 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Simple, transparent pricing. No hidden fees. Commit to your health today.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-md items-start gap-8 sm:max-w-4xl sm:grid-cols-2 md:gap-12 lg:max-w-5xl lg:grid-cols-3 mt-12">
          {tiers.map((tier) => (
            <Card key={tier.name} className={`flex flex-col ${tier.isPopular ? 'border-primary shadow-lg' : ''}`}>
              <CardHeader className="p-6">
                {tier.isPopular && <Badge className="absolute top-0 -translate-y-1/2 bg-primary text-primary-foreground">Most Popular</Badge>}
                <CardTitle className="text-2xl font-bold">{tier.name}</CardTitle>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold">{tier.price}</span>
                  <span className="text-sm font-medium text-foreground/60">{tier.priceSuffix}</span>
                </div>
              </CardHeader>
              <CardContent className="flex-1 p-6 pt-0">
                <ul className="space-y-3">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2">
                      <Check className="h-5 w-5 text-primary" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter className="p-6 pt-0">
                <Button className={`w-full ${tier.isPopular ? '' : 'bg-accent text-accent-foreground hover:bg-accent/90'}`} size="lg">
                  Sign Up
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
