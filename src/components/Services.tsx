import { Card, CardContent } from '@/components/ui/card';

const Services = () => {
  const services = [
    {
      title: 'Restaurant & Cafe Websites',
      description: 'Showcase your menu, ambiance, and location with beautiful imagery and easy online reservations.',
      image: 'https://miaoda-site-img.s3cdn.medo.dev/images/330d211c-8fcb-4cee-b1b3-373458a4b38e.jpg',
    },
    {
      title: 'Hotel & Resort Websites',
      description: 'Highlight your rooms, amenities, and services with stunning visuals and booking integration.',
      image: 'https://miaoda-site-img.s3cdn.medo.dev/images/dcc8f60e-cb7c-424a-9e3a-a38483bb8e3e.jpg',
    },
    {
      title: 'Clinic & Medical Websites',
      description: 'Build trust with professional design, appointment booking, and clear service information.',
      image: 'https://miaoda-site-img.s3cdn.medo.dev/images/4ad1ed6c-0498-4822-b558-789040d0f983.jpg',
    },
    {
      title: 'Real Estate Websites',
      description: 'Display properties with galleries, virtual tours, and easy contact forms for inquiries.',
      image: 'https://miaoda-site-img.s3cdn.medo.dev/images/ac03d96c-4099-4790-b9d1-01dac27da551.jpg',
    },
    {
      title: 'Fitness, Yoga & Wellness',
      description: 'Promote your classes, trainers, and schedules with vibrant design and membership options.',
      image: 'https://miaoda-site-img.s3cdn.medo.dev/images/44d0e9ff-0425-42eb-861b-2397482b0629.jpg',
    },
    {
      title: 'Home & Local Services',
      description: 'Connect with customers seeking plumbing, electrical, cleaning, and other home services.',
      image: 'https://miaoda-site-img.s3cdn.medo.dev/images/d788dd9c-5178-4fa4-ae3c-68e76284d937.jpg',
    },
  ];

  return (
    <section className="relative z-10 py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl xl:text-5xl font-bold">
            Services for <span className="text-primary">Local Businesses</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            We create custom websites tailored to your industry and business needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card 
              key={index} 
              className="group overflow-hidden border-border hover:border-primary transition-all duration-300 hover:shadow-lg"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent opacity-60" />
              </div>
              <CardContent className="p-6 space-y-3">
                <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
