import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";

const Projects = () => {
  const projects = [
    {
      title: "WanderLust",
      description: "Full-stack wanderLust type solution with React, Node.js, and Stripe integration.",
      tags: ["React", "Node.js", "MongoDB", "Stripe"],
      gradient: "from-secondary to-primary",
      image:"wander_lust.jpg"
    },
    {
      title: "LinkedIn Clone",
      description: "linkedin like social media platform with functionality dewonload profile.",
      tags: ["React", "Firebase", "Tailwind CSS"],
      gradient: "from-primary to-accent",
      image:"social_media.jpg"
    },
    {
      title: "Online Meeting Platform",
      description: "Modern Meeting app powered by AI with real-time messaging capabilities.",
      tags: ["Next.js", "OpenAI", "WebSocket"],
      gradient: "from-accent to-secondary",
      image:"online-meet.jpg"
    }
  ];

  return (
    <section className="py-20 px-4 bg-card/50">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
          Featured <span className="text-accent">Projects</span>
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="group relative bg-card border border-border rounded-lg overflow-hidden hover:border-secondary transition-all duration-300 hover:shadow-glow-cyan animate-fade-in-up"
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              <div className={`h-48 bg-gradient-to-br opacity-20 group-hover:opacity-30 transition-opacity duration-300`}> <img src={project.image} alt="" /></div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold mb-3 group-hover:text-secondary transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-muted-foreground mb-4">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag, tagIdx) => (
                    <span
                      key={tagIdx}
                      className="px-3 py-1 bg-muted text-xs font-mono rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3">
                  <Button 
                    size="sm" 
                    variant="outline"
                    className="flex-1 border-secondary text-secondary hover:bg-secondary/10"
                  >
                    <Github className="mr-2 h-4 w-4" />
                    <a href="https://github.com/Priyanshu00625/WanderLust">code</a>
                  </Button>
                  <Button 
                    size="sm"
                    className="flex-1 bg-primary/20 text-primary border border-primary hover:bg-primary/30"
                  >
                    <ExternalLink className="mr-2 h-4 w-4" />
                    Demo
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
