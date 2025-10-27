import { Button } from "@/components/ui/button";
import { ArrowDown, Github, Link, Linkedin, Mail } from "lucide-react";
import heroImage from "@/assets/hero-bg.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-background/90"></div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 z-10 text-center animate-fade-in-up">
        <div className="inline-block mb-4">
          <span className="px-4 py-2 bg-secondary/10 border border-secondary rounded-full text-secondary text-sm font-mono font-bold">
            Priyanshu Rathi
          </span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
          Software Developer
        </h1>
        
        <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          Crafting elegant solutions through clean code and innovative design.
          Building the future, one line at a time.
        </p>

        <div className="flex flex-wrap gap-4 justify-center mb-12">
          <Button 
            size="lg" 
            className="bg-gradient-accent text-accent-foreground hover:shadow-glow-cyan transition-all duration-300 hover:scale-105"
          >
            <Mail className="mr-2 h-5 w-5" />
            Get In Touch
          </Button>
          <Button 
            size="lg" 
            variant="outline"
            className="border-primary text-primary hover:bg-primary/10 transition-all duration-300"
          >
            View Projects
            <ArrowDown className="ml-2 h-5 w-5" />
          </Button>
        </div>

        <div className="flex gap-6 justify-center">
          <a href="https://github.com/Priyanshu00625" className="text-muted-foreground hover:text-secondary transition-colors duration-300 hover:scale-110 transform">
            <Github className="h-6 w-6" />
          </a>
          <a href="https://www.linkedin.com/in/priyanshu-rathi-2243a02b8" className="text-muted-foreground hover:text-primary transition-colors duration-300 hover:scale-110 transform">
            <Linkedin className="h-6 w-6" />
          </a>
          <a href="" className="text-muted-foreground hover:text-accent transition-colors duration-300 hover:scale-110 transform">
            <Mail className="h-6 w-6" />
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ArrowDown className="h-6 w-6 text-secondary" />
      </div>
    </section>
  );
};

export default Hero;
