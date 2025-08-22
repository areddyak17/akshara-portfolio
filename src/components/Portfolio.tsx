import { Button } from "@/components/ui/button";
import { ExternalLink, Github, Eye } from "lucide-react";

const Portfolio = () => {
  const projects = [
    {
      title: "Finance Tracker",
      category: "Personal Project", 
      description: "Full-stack personal finance management application with secure authentication, interactive dashboards, and data export capabilities.",
      technologies: ["Flask", "PostgreSQL", "Bootstrap", "Chart.js", "JWT", "AWS EC2"],
      features: [
        "Secure user authentication with Bcrypt and JWT",
        "Interactive financial dashboards with Plotly and Chart.js", 
        "CSV data export functionality",
        "Real-time budget alerts and notifications",
        "Deployed on AWS EC2 with scalable architecture"
      ],
      github: "#",
      demo: "#",
      color: "sky"
    },
    {
      title: "Real-Time Face Recognition",
      category: "Class Project",
      description: "Advanced computer vision system for real-time face recognition with deep learning models and containerized deployment.",
      technologies: ["OpenCV", "TensorFlow/Keras", "Docker", "PostgreSQL", "CUDA"],
      features: [
        "Real-time face detection and recognition using OpenCV and Dlib",
        "Custom trained deep learning models with TensorFlow/Keras", 
        "GPU acceleration support with CUDA for faster processing",
        "RESTful API built with Flask for easy integration",
        "Containerized with Docker for consistent deployment"
      ],
      github: "#",
      demo: "#", 
      color: "lavender"
    },
    {
      title: "Car Price Prediction",
      category: "HPE Internship",
      description: "Machine learning web application achieving >92% accuracy in predicting car prices with comprehensive data preprocessing.",
      technologies: ["Python", "Flask", "scikit-learn", "Pandas", "Matplotlib"],
      features: [
        "Advanced data preprocessing and feature engineering",
        "Multiple ML algorithms compared for optimal performance",
        "Interactive data visualization with Matplotlib",
        "Achieved >92% prediction accuracy on test dataset",
        "Comprehensive model evaluation and validation"
      ],
      github: "#",
      demo: "#",
      color: "blush"
    },
    {
      title: "Voice-to-Text Security Search", 
      category: "HPE Internship",
      description: "Intelligent voice-powered search system for security documentation using Google Cloud APIs and natural language processing.",
      technologies: ["Java", "Google Cloud Speech", "Dialogflow", "NLP"],
      features: [
        "Voice-to-text conversion using Google Cloud Speech API",
        "Natural language processing for query understanding",
        "Intelligent search through security documentation",
        "Integration with existing enterprise systems",
        "Multi-language support and accuracy optimization"
      ],
      github: "#",
      demo: "#",
      color: "lavender"
    },
    {
      title: "Analytics Dashboard",
      category: "NTU Internship", 
      description: "High-performance analytics dashboard improving data analysis speed by ~40% with real-time visualization capabilities.",
      technologies: ["React.js", "Node.js", "MongoDB", "Chart.js", "JWT"],
      features: [
        "Real-time data APIs for live dashboard updates",
        "Interactive charts and visualizations with Chart.js",
        "Secure JWT authentication with Express.js",
        "Optimized database queries for improved performance",
        "Responsive design for mobile and desktop access"
      ],
      github: "#", 
      demo: "#",
      color: "butter"
    }
  ];

  const getColorClasses = (color: string) => {
    const colorMap = {
      sky: "bg-sky/10 border-sky/30 text-sky-dark",
      lavender: "bg-lavender/10 border-lavender/30 text-lavender-dark", 
      blush: "bg-blush/10 border-blush/30 text-blush-dark",
      mint: "bg-mint/10 border-mint/30 text-mint-dark",
      butter: "bg-butter/10 border-butter/30 text-butter-dark"
    };
    return colorMap[color as keyof typeof colorMap] || colorMap.sky;
  };

  return (
    <section id="portfolio" className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Real-world applications showcasing technical expertise and problem-solving skills
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div 
              key={index}
              className="portfolio-card group"
              style={{animationDelay: `${index * 0.1}s`}}
            >
              {/* Project Header */}
              <div className="flex items-start justify-between mb-6">
                <div>
                  <span className={`px-3 py-1 text-sm font-medium rounded-full border ${getColorClasses(project.color)}`}>
                    {project.category}
                  </span>
                  <h3 className="text-2xl font-heading font-bold text-foreground mt-4 mb-2">
                    {project.title}
                  </h3>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="ghost" 
                    size="sm"
                    className="p-2 hover:bg-muted/60"
                    onClick={() => window.open(project.github, "_blank")}
                    aria-label="View source code"
                  >
                    <Github className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm" 
                    className="p-2 hover:bg-muted/60"
                    onClick={() => window.open(project.demo, "_blank")}
                    aria-label="View live demo"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <p className="text-foreground/80 leading-relaxed mb-6">
                {project.description}
              </p>

              {/* Technology Stack */}
              <div className="flex flex-wrap gap-2 mb-6">
                {project.technologies.map((tech, techIndex) => (
                  <span 
                    key={techIndex}
                    className="px-3 py-1 text-xs font-medium bg-muted/40 text-muted-foreground rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Key Features */}
              <div className="space-y-2 mb-6">
                <h4 className="font-semibold text-foreground">Key Features:</h4>
                {project.features.slice(0, 3).map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-sky flex-shrink-0 mt-2"></div>
                    <p className="text-sm text-foreground/70 leading-relaxed">
                      {feature}
                    </p>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <div className="flex gap-3">
                <Button 
                  variant="outline"
                  className="flex-1 border-sky bg-sky/10 hover:bg-sky/20 text-foreground"
                  onClick={() => window.open(project.demo, "_blank")}
                >
                  <Eye className="mr-2 h-4 w-4" />
                  View Project
                </Button>
                <Button
                  variant="ghost"
                  className="flex-1 hover:bg-muted/60 text-foreground"
                  onClick={() => window.open(project.github, "_blank")}
                >
                  <Github className="mr-2 h-4 w-4" />
                  Source Code
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* View More CTA */}
        <div className="text-center mt-16">
          <Button 
            variant="outline"
            size="lg"
            className="border-primary bg-primary/10 hover:bg-primary/20 text-foreground px-8 py-6 rounded-2xl font-semibold"
            onClick={() => window.open("https://github.com/akshara-reddy-akkati", "_blank")}
          >
            <Github className="mr-2 h-5 w-5" />
            View All Projects on GitHub
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;