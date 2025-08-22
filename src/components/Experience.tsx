import { Building, Calendar, MapPin, University } from "lucide-react";

const Experience = () => {
  const experiences = [
    {
      title: "Software Engineering Intern",
      company: "Hewlett Packard Enterprise", 
      location: "Tempe, AZ",
      duration: "May 2024 – Aug 2024",
      logo: "🏢", // You could replace with actual logo
      highlights: [
        "Developed car price prediction web app using Python, Flask, scikit-learn achieving >92% accuracy",
        "Implemented data preprocessing and visualization with Pandas, NumPy, and Matplotlib",
        "Containerized application with Docker and established CI/CD pipeline using GitHub and Jenkins",
        "Collaborated in Agile sprints using JIRA and conducted code reviews on GitHub Enterprise"
      ],
      color: "sky"
    },
    {
      title: "Full-Stack Developer",
      company: "Nanyang Technological University",
      location: "Singapore", 
      duration: "May 2023 – Aug 2023",
      logo: University,
      highlights: [
        "Built full-stack analytics dashboard using React.js, Node.js, and MongoDB improving analysis speed by ~40%",
        "Developed real-time APIs and integrated Chart.js for dynamic data visualization",
        "Implemented JWT authentication with Express.js and Bcrypt for secure user management",
        "Collaborated cross-functionally in Agile development environment"
      ],
      color: "lavender"
    }
  ];

  const getColorClasses = (color: string) => {
    const colorMap = {
      sky: "border-sky/30 bg-sky/10",
      lavender: "border-lavender/30 bg-lavender/10",
    };
    return colorMap[color as keyof typeof colorMap] || colorMap.sky;
  };

  return (
    <section id="experience" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
            Professional <span className="gradient-text">Experience</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Building real-world solutions through internships and collaborative projects
          </p>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-sky via-lavender to-blush hidden md:block"></div>

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div 
                key={index}
                className="relative md:ml-20"
                style={{animationDelay: `${index * 0.2}s`}}
              >
                {/* Timeline Dot */}
                <div className="absolute -left-24 top-8 w-8 h-8 bg-white rounded-full border-4 border-sky flex items-center justify-center hidden md:flex">
                  <div className="w-3 h-3 bg-sky rounded-full"></div>
                </div>

                <div className={`portfolio-card ${getColorClasses(exp.color)} border-l-4`}>
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6">
                    <div className="flex items-start gap-4">
                  <div className="text-4xl flex-shrink-0">
                    {typeof exp.logo === 'string' ? (
                      exp.logo
                    ) : (
                      <exp.logo className="h-10 w-10 text-muted-foreground" aria-label={exp.company === "Nanyang Technological University" ? "University" : "Company"} />
                    )}
                  </div>
                      <div>
                        <h3 className="text-2xl font-heading font-bold text-foreground mb-2">
                          {exp.title}
                        </h3>
                        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-muted-foreground">
                          <div className="flex items-center gap-2">
                            <Building className="h-4 w-4" />
                            <span className="font-semibold">{exp.company}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <MapPin className="h-4 w-4" />
                            <span>{exp.location}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2 text-muted-foreground mt-4 md:mt-0 flex-shrink-0">
                      <Calendar className="h-4 w-4" />
                      <span className="font-medium">{exp.duration}</span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {exp.highlights.map((highlight, highlightIndex) => (
                      <div key={highlightIndex} className="flex items-start gap-3">
                        <div className="w-2 h-2 rounded-full bg-sky flex-shrink-0 mt-2"></div>
                        <p className="text-foreground/80 leading-relaxed">
                          {highlight}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;