import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';

const Pricing = () => {
  const packages = [
    {
      name: 'Starter',
      price: '$200',
      features: [
        '1-page website',
        'Mobile-friendly',
        'Contact form',
        'Basic SEO',
      ],
    },
    {
      name: 'Standard',
      price: '$350',
      features: [
        '3–5 sections',
        'Image gallery',
        'Inquiry form',
        'Google Maps embed',
      ],
      popular: true,
    },
    {
      name: 'Premium',
      price: '$500',
      features: [
        'Advanced design',
        'Booking or request form',
        'Multiple service sections',
        'Priority delivery',
      ],
    },
  ];

  return (
    <section className="relative z-10 py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl xl:text-5xl font-bold">
            Simple, <span className="text-primary">Affordable Pricing</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Choose the package that fits your business needs and budget
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {packages.map((pkg, index) => (
            <Card 
              key={index}
              className={`relative overflow-hidden border-2 transition-all duration-300 hover:shadow-xl ${
                pkg.popular 
                  ? 'border-primary shadow-lg scale-105' 
                  : 'border-border hover:border-primary'
              }`}
            >
              {pkg.popular && (
                <div className="absolute top-0 right-0 bg-primary text-primary-foreground px-4 py-1 text-sm font-semibold">
                  Popular
                </div>
              )}
              <CardHeader className="text-center pb-8 pt-8">
                <CardTitle className="text-2xl font-bold mb-2">{pkg.name}</CardTitle>
                <div className="text-5xl font-bold text-primary">{pkg.price}</div>
              </CardHeader>
              <CardContent className="space-y-6">
                <ul className="space-y-4">
                  {pkg.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button 
                  className="w-full"
                  variant={pkg.popular ? 'default' : 'outline'}
                  onClick={() => {
                    const contactSection = document.getElementById('contact');
                    contactSection?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  Get Started
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
