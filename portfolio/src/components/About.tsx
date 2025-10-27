import { Code2, Lightbulb, Rocket, Award, Coffee, Users } from "lucide-react";
import profileImage from "@/assets/profile-workspace.jpg";

const About = () => {
  const stats = [
    { label: "Years Experience", value: "5+", icon: Award },
    { label: "Projects Completed", value: "50+", icon: Rocket },
    { label: "Coffee Consumed", value: "∞", icon: Coffee },
    { label: "Happy Clients", value: "30+", icon: Users },
  ];

  return (
    <section className="py-20 px-4 bg-card/50 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto max-w-6xl relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center">
          About <span className="text-secondary">Me</span>
        </h2>

   
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          
          <div className="space-y-8 animate-fade-in">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-accent rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-500"></div>
              <div className="relative rounded-2xl overflow-hidden border border-border">
                <img 
                  src={profileImage} 
                  alt="Developer workspace" 
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, idx) => (
                <div 
                  key={idx}
                  className="p-4 bg-background/50 backdrop-blur-sm border border-border rounded-lg text-center hover:border-secondary transition-all duration-300 group animate-scale-in"
                  style={{ animationDelay: `${idx * 0.1}s` }}
                >
                  <stat.icon className="h-6 w-6 mx-auto mb-2 text-secondary group-hover:scale-110 transition-transform" />
                  <div className="text-2xl font-bold text-primary mb-1">{stat.value}</div>
                  <div className="text-xs text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Text content */}
          <div className="space-y-6 animate-fade-in-up">
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-foreground">
                Passionate Developer & <span className="text-transparent bg-gradient-accent bg-clip-text">Problem Solver</span>
              </h3>
              
              <p className="text-lg text-muted-foreground leading-relaxed">
                I'm a full-stack software developer with a keen eye for design and a passion for 
                building exceptional digital experiences. My journey in tech started with a simple 
                "Hello World" and evolved into creating complex, scalable applications that make a difference.
              </p>
              
              <p className="text-lg text-muted-foreground leading-relaxed">
                I specialize in modern web technologies and love the challenge of turning complex 
                problems into elegant, user-friendly solutions. Whether it's architecting robust 
                backend systems or crafting pixel-perfect interfaces, I bring dedication and 
                creativity to every project.
              </p>

              <p className="text-lg text-muted-foreground leading-relaxed">
                When I'm not coding, I'm actively contributing to open-source projects, writing 
                technical articles, mentoring aspiring developers, or exploring the latest trends 
                in AI and web development.
              </p>
            </div>

            {/* Feature cards */}
            <div className="grid gap-4 pt-4">
              <div className="p-4 bg-card border-l-4 border-secondary rounded-lg hover:shadow-glow-cyan transition-all duration-300">
                <div className="flex items-start gap-4">
                  <Code2 className="h-8 w-8 text-secondary mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold mb-1">Clean & Scalable Code</h4>
                    <p className="text-sm text-muted-foreground">
                      Writing maintainable code with best practices, SOLID principles, and comprehensive testing.
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-card border-l-4 border-primary rounded-lg hover:shadow-glow-cyan transition-all duration-300">
                <div className="flex items-start gap-4">
                  <Lightbulb className="h-8 w-8 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold mb-1">Innovative Solutions</h4>
                    <p className="text-sm text-muted-foreground">
                      Leveraging cutting-edge technologies to solve real-world problems creatively and efficiently.
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-card border-l-4 border-accent rounded-lg hover:shadow-glow-orange transition-all duration-300">
                <div className="flex items-start gap-4">
                  <Rocket className="h-8 w-8 text-accent mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold mb-1">Rapid Development</h4>
                    <p className="text-sm text-muted-foreground">
                      Agile methodologies with continuous integration and deployment for faster time-to-market.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
