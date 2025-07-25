import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-tactical.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img 
          src={heroImage} 
          alt="Tactical Command Center" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-background/80" />
      </div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 opacity-20">
        <div className="h-full w-full bg-[linear-gradient(rgba(95,125,72,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(95,125,72,0.1)_1px,transparent_1px)] bg-[size:50px_50px]" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        {/* Status Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card/50 border border-primary/30 mb-8 backdrop-blur-sm">
          <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
          <span className="text-sm font-medium text-foreground">SYSTEM ONLINE</span>
        </div>

        {/* Main Heading */}
        <h1 className="text-6xl md:text-8xl font-black tracking-tight mb-6">
          <span className="text-foreground">UNIT</span>
          <span className="text-primary ml-4">MODE</span>
        </h1>

        {/* Tagline */}
        <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
          Discipline is default. War-ready. Aesthetic. Focused.
        </p>

        {/* Description */}
        <p className="text-lg text-muted-foreground mb-12 max-w-4xl mx-auto">
          High-performance OS for teens and young men chasing a sharp body, elite mindset, 
          structured daily life, and warrior-type lifestyle—with complete control over dopamine, 
          hormones, fitness, and purpose.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button variant="tactical" size="lg" className="text-lg px-8 py-6">
            ENTER UNIT MODE
          </Button>
          <Button variant="operator" size="lg" className="text-lg px-8 py-6">
            VIEW OPERATIONS
          </Button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-8 mt-16 max-w-2xl mx-auto">
          <div className="text-center">
            <div className="text-3xl font-bold text-primary">24/7</div>
            <div className="text-sm text-muted-foreground uppercase tracking-wide">OPERATION</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-success">100%</div>
            <div className="text-sm text-muted-foreground uppercase tracking-wide">DISCIPLINE</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-accent">ELITE</div>
            <div className="text-sm text-muted-foreground uppercase tracking-wide">MINDSET</div>
          </div>
        </div>
      </div>

      {/* Tactical Lines */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
    </section>
  );
};

export default HeroSection;