import { Button } from "@/components/ui/button";
import { Globe, BarChart3, Brain, Eye, Cloud, ArrowRight } from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: Globe,
      title: "Full-Stack Web Apps",
      description: "Modern web applications built with React, Node.js/Express, PostgreSQL/MongoDB, JWT authentication, and deployed to AWS/Heroku.",
      technologies: ["React", "Node.js", "PostgreSQL", "JWT", "AWS"],
      color: "sky"
    },
    {
      icon: BarChart3, 
      title: "Data Analytics Dashboards",
      description: "Interactive dashboards with real-time APIs, Chart.js visualizations, and performance-optimized user interfaces.",
      technologies: ["Chart.js", "Real-time APIs", "React", "MongoDB"],
      color: "lavender"
    },
    {
      icon: Brain,
      title: "ML/AI Prototypes", 
      description: "Machine learning models using scikit-learn/TensorFlow, wrapped in Flask APIs for demonstrations and pilot projects.",
      technologies: ["scikit-learn", "TensorFlow", "Flask", "Python"],
      color: "blush"
    },
    {
      icon: Eye,
      title: "Computer Vision Solutions",
      description: "OpenCV and Keras-powered computer vision pipelines with GPU acceleration capabilities when available.", 
      technologies: ["OpenCV", "TensorFlow/Keras", "CUDA", "Python"],
      color: "mint"
    },
    {
      icon: Cloud,
      title: "Cloud & DevOps Enablement",
      description: "Application containerization with Docker, CI/CD pipelines using Jenkins/GitHub, and AWS EC2 deployment setup.",
      technologies: ["Docker", "Jenkins", "AWS EC2", "CI/CD"],
      color: "butter"
    }
  ];

  const getColorClasses = (color: string) => {
    const colorMap = {
      sky: "bg-sky/20 text-sky-dark group-hover:bg-sky/30",
      lavender: "bg-lavender/20 text-lavender-dark group-hover:bg-lavender/30", 
      blush: "bg-blush/20 text-blush-dark group-hover:bg-blush/30",
      mint: "bg-mint/20 text-mint-dark group-hover:bg-mint/30",
      butter: "bg-butter/20 text-butter-dark group-hover:bg-butter/30"
    };
    return colorMap[color as keyof typeof colorMap] || colorMap.sky;
  };


  return (
    <section id="services" className="py-20 px-6 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
            What I <span className="gradient-text">Build</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Specialized in creating innovative solutions across web development, data analytics, and AI
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="portfolio-card group cursor-pointer"
              style={{animationDelay: `${index * 0.1}s`}}
            >
              <div className={`p-4 rounded-2xl ${getColorClasses(service.color)} transition-all duration-300 mb-6 w-fit`}>
                <service.icon className="h-8 w-8" />
              </div>

              <h3 className="text-xl font-heading font-semibold text-foreground mb-4">
                {service.title}
              </h3>

              <p className="text-foreground/80 leading-relaxed mb-6">
                {service.description}
              </p>

              {/* Technology Tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                {service.technologies.map((tech, techIndex) => (
                  <span 
                    key={techIndex}
                    className="px-3 py-1 text-xs font-medium bg-muted/60 text-muted-foreground rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between text-foreground/60 group-hover:text-foreground font-medium transition-all duration-300">
                <span>Available for projects</span>
                <ArrowRight className="h-4 w-4 transition-colors" />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Services;