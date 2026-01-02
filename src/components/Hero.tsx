import { useEffect, useState, useRef } from 'react';
import { Instagram, Facebook, Globe } from 'lucide-react';

const TOTAL_FRAMES = 192;
const BASE_URL = 'https://hxploknarcmdudyshucc.supabase.co/storage/v1/object/public/Webp%20Sequence/ezgif-split';

const Hero = () => {
  const [currentFrame, setCurrentFrame] = useState(0);
  const [imagesLoaded, setImagesLoaded] = useState(false);
  const [loadProgress, setLoadProgress] = useState(0);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const lastScrollY = useRef(0);

  // Preload all images
  useEffect(() => {
    let loadedCount = 0;
    const images: HTMLImageElement[] = [];

    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new Image();
      const frameNumber = String(i).padStart(3, '0');
      img.src = `${BASE_URL}/frame_${frameNumber}_delay-0.042s.webp`;
      
      img.onload = () => {
        loadedCount++;
        setLoadProgress(Math.round((loadedCount / TOTAL_FRAMES) * 100));
        if (loadedCount === TOTAL_FRAMES) {
          setImagesLoaded(true);
        }
      };

      img.onerror = () => {
        loadedCount++;
        setLoadProgress(Math.round((loadedCount / TOTAL_FRAMES) * 100));
        if (loadedCount === TOTAL_FRAMES) {
          setImagesLoaded(true);
        }
      };

      images.push(img);
    }

    imagesRef.current = images;
  }, []);

  // Handle scroll-based frame animation
  useEffect(() => {
    if (!imagesLoaded) return;

    const handleScroll = () => {
      const scrollY = window.scrollY;
      const maxScroll = window.innerHeight;
      const scrollProgress = Math.min(scrollY / maxScroll, 1);
      
      // Calculate frame based on scroll direction
      const targetFrame = Math.floor(scrollProgress * (TOTAL_FRAMES - 1));
      
      setCurrentFrame(targetFrame);
      lastScrollY.current = scrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [imagesLoaded]);

  const getFrameUrl = (frameIndex: number) => {
    const frameNumber = String(frameIndex).padStart(3, '0');
    return `${BASE_URL}/frame_${frameNumber}_delay-0.042s.webp`;
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Parallax Background */}
      <div className="absolute inset-0 z-0">
        {!imagesLoaded ? (
          <div className="w-full h-full flex items-center justify-center bg-background">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-4">Loading...</div>
              <div className="text-xl text-muted-foreground">{loadProgress}%</div>
            </div>
          </div>
        ) : (
          <div className="relative w-full h-full rounded-b-[3rem] overflow-hidden">
            <img
              src={getFrameUrl(currentFrame)}
              alt="Hero animation"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background" />
          </div>
        )}
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-20">
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-12 items-center">
          {/* Left Side */}
          <div className="space-y-8">
            <p className="text-primary text-sm font-semibold tracking-wider uppercase">
              Creative websites for local businesses
            </p>
            <h1 className="text-5xl xl:text-7xl font-bold leading-tight">
              JSPARK /<br />
              <span className="text-primary">Web Studio</span>
            </h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="space-y-1">
                <span className="text-primary font-mono text-sm">#01</span>
                <p className="text-foreground font-medium">Local Business Websites</p>
              </div>
              <div className="space-y-1">
                <span className="text-primary font-mono text-sm">#02</span>
                <p className="text-foreground font-medium">Creative Visual Design</p>
              </div>
              <div className="space-y-1">
                <span className="text-primary font-mono text-sm">#03</span>
                <p className="text-foreground font-medium">Mobile-Friendly Layouts</p>
              </div>
              <div className="space-y-1">
                <span className="text-primary font-mono text-sm">#04</span>
                <p className="text-foreground font-medium">Affordable Pricing</p>
              </div>
            </div>
          </div>

          {/* Right Side */}
          <div className="space-y-6">
            <h2 className="text-3xl xl:text-4xl font-bold leading-tight">
              Beautiful Websites That Help Local Businesses Get More Customers.
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We design modern, affordable websites for local businesses — helping you stand out, 
              build trust, and get more calls, bookings, and inquiries online.
            </p>
          </div>
        </div>

        {/* Social Icons */}
        <div className="flex gap-6 mt-16 justify-center xl:justify-start">
          <a 
            href="#" 
            className="text-muted-foreground hover:text-primary transition-colors"
            aria-label="Instagram"
          >
            <Instagram className="w-6 h-6" />
          </a>
          <a 
            href="#" 
            className="text-muted-foreground hover:text-primary transition-colors"
            aria-label="Facebook"
          >
            <Facebook className="w-6 h-6" />
          </a>
          <a 
            href="#" 
            className="text-muted-foreground hover:text-primary transition-colors"
            aria-label="Google Business"
          >
            <Globe className="w-6 h-6" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
