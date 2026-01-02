import { useEffect, useState, useRef } from 'react';
import { Instagram, Facebook, Globe, ArrowDown } from 'lucide-react';
import { Button } from '@/components/ui/button';

const TOTAL_FRAMES = 192;
const BASE_URL = 'https://hxploknarcmdudyshucc.supabase.co/storage/v1/object/public/Webp%20Sequence/ezgif-split';

const Hero = () => {
  const [currentFrame, setCurrentFrame] = useState(0);
  const [imagesLoaded, setImagesLoaded] = useState(false);
  const [loadProgress, setLoadProgress] = useState(0);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const rafRef = useRef<number | undefined>(undefined);
  const targetFrameRef = useRef(0);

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

  // Smooth frame interpolation using requestAnimationFrame
  useEffect(() => {
    if (!imagesLoaded) return;

    const smoothAnimate = () => {
      setCurrentFrame((prevFrame) => {
        const diff = targetFrameRef.current - prevFrame;
        // Smooth interpolation with easing
        const step = diff * 0.15; // Adjust this value for smoothness (0.1-0.2 works well)
        
        if (Math.abs(diff) < 0.5) {
          return targetFrameRef.current;
        }
        
        return prevFrame + step;
      });

      rafRef.current = requestAnimationFrame(smoothAnimate);
    };

    rafRef.current = requestAnimationFrame(smoothAnimate);

    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [imagesLoaded]);

  // Handle scroll-based frame animation with smooth calculation
  useEffect(() => {
    if (!imagesLoaded) return;

    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollY = window.scrollY;
          // Extend the scroll range to cover hero + about section
          // This makes the animation complete when reaching the about section
          const maxScroll = window.innerHeight * 2; // Double the viewport height
          
          // Use easing function for smoother scroll progress
          const rawProgress = Math.min(scrollY / maxScroll, 1);
          const easedProgress = rawProgress; // Linear for now, can add easing if needed
          
          // Calculate target frame based on scroll progress
          const targetFrame = easedProgress * (TOTAL_FRAMES - 1);
          targetFrameRef.current = targetFrame;
          
          ticking = false;
        });

        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [imagesLoaded]);

  const getFrameUrl = (frameIndex: number) => {
    const frameNumber = String(Math.floor(frameIndex)).padStart(3, '0');
    return `${BASE_URL}/frame_${frameNumber}_delay-0.042s.webp`;
  };

  const scrollToAbout = () => {
    const aboutSection = document.getElementById('about');
    aboutSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-[200vh] flex items-start justify-center overflow-hidden">
      {/* Parallax Background - Fixed position */}
      <div className="fixed inset-0 z-0">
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
              style={{ 
                willChange: 'transform',
                transform: 'translateZ(0)', // Hardware acceleration
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/50 to-background/90" />
          </div>
        )}
      </div>

      {/* Content Overlay */}
      <div className="relative z-10 container mx-auto px-4 py-20 min-h-screen flex items-center">
        <div className="max-w-5xl mx-auto text-center space-y-8 w-full">
          {/* Small intro line */}
          <p className="text-primary text-sm font-semibold tracking-wider uppercase animate-fade-in">
            Creative websites for local businesses
          </p>

          {/* Main Title */}
          <h1 className="text-6xl xl:text-8xl font-bold leading-tight animate-fade-in-up">
            JSParK /<br />
            <span className="text-primary">Web Studio</span>
          </h1>

          {/* Subheadline */}
          <h2 className="text-2xl xl:text-3xl font-semibold leading-tight text-foreground/90 max-w-3xl mx-auto animate-fade-in-up">
            Beautiful Websites That Help Local Businesses Get More Customers
          </h2>

          {/* Supporting paragraph */}
          <p className="text-lg xl:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto animate-fade-in-up">
            We design modern, affordable websites for local businesses — helping you stand out, 
            build trust, and get more calls, bookings, and inquiries online.
          </p>

          {/* Service highlights row */}
          <div className="grid grid-cols-2 xl:grid-cols-4 gap-6 pt-8 max-w-4xl mx-auto animate-fade-in-up">
            <div className="space-y-2 text-center">
              <span className="text-primary font-mono text-sm font-bold">#01</span>
              <p className="text-foreground font-medium text-sm xl:text-base">Local Business Websites</p>
            </div>
            <div className="space-y-2 text-center">
              <span className="text-primary font-mono text-sm font-bold">#02</span>
              <p className="text-foreground font-medium text-sm xl:text-base">Creative Visual Design</p>
            </div>
            <div className="space-y-2 text-center">
              <span className="text-primary font-mono text-sm font-bold">#03</span>
              <p className="text-foreground font-medium text-sm xl:text-base">Mobile-Friendly Layouts</p>
            </div>
            <div className="space-y-2 text-center">
              <span className="text-primary font-mono text-sm font-bold">#04</span>
              <p className="text-foreground font-medium text-sm xl:text-base">Affordable Pricing</p>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8 animate-fade-in-up">
            <Button 
              size="lg" 
              className="text-lg px-8"
              onClick={() => {
                const contactSection = document.getElementById('contact');
                contactSection?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Get Started
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="text-lg px-8"
              onClick={scrollToAbout}
            >
              Learn More
            </Button>
          </div>

          {/* Social Icons */}
          <div className="flex gap-6 justify-center pt-8 animate-fade-in">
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

        {/* Scroll Indicator */}
        <button
          onClick={scrollToAbout}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce"
          aria-label="Scroll down"
        >
          <ArrowDown className="w-8 h-8 text-primary" />
        </button>
      </div>
    </section>
  );
};

export default Hero;
