import { Card, CardContent } from '@/components/ui/card';
import { Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      quote: "JSPARK created a beautiful website for my restaurant that perfectly captures our atmosphere. We've seen a 40% increase in online reservations!",
      name: 'Maria Rodriguez',
      role: 'Restaurant Owner',
      image: 'https://miaoda-site-img.s3cdn.medo.dev/images/db3c90aa-cb4a-4468-bb20-8d51836e8a15.jpg',
    },
    {
      quote: "Professional, affordable, and exactly what my real estate business needed. The website has helped me attract more clients and close more deals.",
      name: 'James Chen',
      role: 'Realtor',
      image: 'https://miaoda-site-img.s3cdn.medo.dev/images/3ddd4820-5494-45ff-8407-ee28320fa158.jpg',
    },
    {
      quote: "The team understood my vision for my fitness studio perfectly. The website is modern, easy to navigate, and my members love it!",
      name: 'Sarah Thompson',
      role: 'Gym Owner',
      image: 'https://miaoda-site-img.s3cdn.medo.dev/images/9b2a7888-8a34-4c6f-968b-562c57528ec6.jpg',
    },
  ];

  return (
    <section className="relative z-10 py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl xl:text-5xl font-bold">
            What Our <span className="text-primary">Clients Say</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Real feedback from local business owners we've helped grow online
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border-border hover:border-primary transition-all duration-300">
              <CardContent className="p-6 space-y-6">
                <Quote className="w-10 h-10 text-primary opacity-50" />
                <p className="text-foreground leading-relaxed italic">
                  "{testimonial.quote}"
                </p>
                <div className="flex items-center gap-4 pt-4 border-t border-border">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
