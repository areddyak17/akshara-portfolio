import { Code, Database, Brain, Cloud, Wrench } from "lucide-react";

const Skills = () => {
  const skillCategories = [
    {
      icon: Code,
      title: "Languages",
      color: "sky",
      skills: ["Java", "JavaScript", "Swift", "Python", "C/C++", "Bash", "C#"]
    },
    {
      icon: Code,
      title: "Front-End",
      color: "lavender", 
      skills: ["HTML", "CSS", "React.js", "Bootstrap"]
    },
    {
      icon: Database,
      title: "Back-End & Database",
      color: "blush",
      skills: ["Node.js", "Express.js", "PostgreSQL", "MongoDB", "JWT", "REST APIs"]
    },
    {
      icon: Brain,
      title: "Data & ML",
      color: "lavender",
      skills: ["Flask", "scikit-learn", "Pandas", "NumPy", "Matplotlib", "TensorFlow/Keras", "OpenCV", "CUDA"]
    },
    {
      icon: Cloud,
      title: "DevOps & Cloud",
      color: "butter",
      skills: ["Docker", "AWS/AWS EC2", "Jenkins", "Heroku", "Git/GitHub", "JIRA"]
    },
    {
      icon: Wrench,
      title: "Tools & Workflow",
      color: "sky",
      skills: ["Agile methodology", "Chart.js"]
    }
  ];

  const getColorClasses = (color: string) => {
    const colorMap = {
      sky: "bg-sky/20 text-sky-dark border-sky/30",
      lavender: "bg-lavender/20 text-lavender-dark border-lavender/30", 
      blush: "bg-blush/20 text-blush-dark border-blush/30",
      butter: "bg-butter/20 text-butter-dark border-butter/30"
    };
    return colorMap[color as keyof typeof colorMap] || colorMap.sky;
  };

  return (
    <section id="skills" className="py-20 px-6 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
            Technical <span className="gradient-text">Skills</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A comprehensive toolkit for building innovative solutions
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <div 
              key={index} 
              className="portfolio-card group"
              style={{animationDelay: `${index * 0.1}s`}}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className={`p-3 rounded-2xl ${getColorClasses(category.color)} flex-shrink-0`}>
                  <category.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-heading font-semibold text-foreground">
                  {category.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <span 
                    key={skillIndex}
                    className={`skill-badge ${getColorClasses(category.color)} border transition-all duration-200 hover:scale-105 cursor-default`}
                    title={`Experience with ${skill}`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="text-center mt-12">
          <p className="text-muted-foreground italic">
            Hover over skills to see additional context • Always learning and growing
          </p>
        </div>
      </div>
    </section>
  );
};

export default Skills;