import { Button } from "@/components/ui/button";
import { Brain, Code, Palette, Download } from "lucide-react";

const About = () => {
  const interests = [
    {
      icon: Brain,
      title: "Artificial Intelligence",
      description: "Machine learning, deep learning, and computer vision applications"
    },
    {
      icon: Code,
      title: "Full-Stack Development", 
      description: "End-to-end web applications with modern technologies"
    },
    {
      icon: Palette,
      title: "UI/UX Design",
      description: "Creating beautiful, intuitive user experiences"
    }
  ];

  return (
    <section id="about" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Passionate about creating innovative solutions through technology
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Bio Section */}
          <div className="portfolio-card">
            <h3 className="text-2xl font-heading font-semibold mb-6 text-foreground">
              My Journey
            </h3>
            <div className="space-y-4 text-foreground/80 leading-relaxed">
              <p>
                I'm a junior pursuing a Bachelor of Science in Computer Science at Arizona State University, 
                with an expected graduation in December 2026. My passion lies at the intersection of 
                artificial intelligence, full-stack development, and user experience design.
              </p>
              
              <p>
                Recently, I completed a Software Engineering Internship at Hewlett Packard Enterprise, 
                where I developed a car price prediction web application using Python, Flask, and 
                scikit-learn, achieving over 92% accuracy. This experience strengthened my skills in 
                machine learning, data analysis, and modern development practices.
              </p>
              
              <p>
                I also gained valuable full-stack experience as a developer at Nanyang Technological 
                University, where I built analytics dashboards with React.js and Node.js, improving 
                analysis speed by approximately 40%.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-sky/20">
              <h4 className="text-lg font-heading font-semibold mb-4 text-foreground">
                Education
              </h4>
              <div className="bg-sky/10 rounded-2xl p-4">
                <p className="font-semibold text-foreground">B.S. Computer Science</p>
                <p className="text-muted-foreground">Arizona State University</p>
                <p className="text-sm text-muted-foreground">Expected December 2026</p>
              </div>
            </div>

            <div className="mt-8">
              <Button 
                variant="outline" 
                className="border-primary bg-primary/10 hover:bg-primary/20 text-foreground"
                onClick={() => window.open("#", "_blank")}
              >
                <Download className="mr-2 h-4 w-4" />
                Download Resume
              </Button>
            </div>
          </div>

          {/* Interests Section */}
          <div className="space-y-6">
            <h3 className="text-2xl font-heading font-semibold mb-8 text-center text-foreground">
              Areas of Interest
            </h3>
            
            {interests.map((interest, index) => (
              <div key={index} className="portfolio-card floating-card" style={{animationDelay: `${index * 0.5}s`}}>
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-2xl bg-sky/20 text-sky-dark flex-shrink-0">
                    <interest.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="text-lg font-heading font-semibold mb-2 text-foreground">
                      {interest.title}
                    </h4>
                    <p className="text-muted-foreground">
                      {interest.description}
                    </p>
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

export default About;