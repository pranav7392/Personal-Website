import { CheckCircle2 } from 'lucide-react';

const About = () => {
  const features = [
    'Custom website design',
    'Mobile-first layouts',
    'Fast loading & SEO-friendly',
    'Designed for local customers',
    'Simple contact & inquiry flow',
  ];

  return (
    <section className="relative z-10 py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-4xl xl:text-5xl font-bold">
            Helping Local Businesses <span className="text-primary">Shine Online</span>
          </h2>
          <p className="text-xl text-muted-foreground leading-relaxed">
            At JSPARK, we believe every local business deserves a beautiful, professional website 
            that doesn't break the bank. We specialize in creating affordable, design-driven websites 
            that help you attract more customers, build trust, and grow your business online.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-8 text-left max-w-2xl mx-auto">
            {features.map((feature, index) => (
              <div key={index} className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-foreground font-medium">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
