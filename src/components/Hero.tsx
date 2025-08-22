import { Button } from "@/components/ui/button";
import { Github, Linkedin, Mail, Download, ExternalLink } from "lucide-react";
import profileImage from "@/assets/akshara-new-profile.jpg";

const Hero = () => {
  const handleDownloadResume = () => {
    // This would typically link to the actual resume file
    window.open("#", "_blank");
  };

  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-20">
      <div className="max-w-4xl mx-auto text-center">
        {/* Profile Image with Pastel Ring */}
        <div className="mb-8 flex justify-center">
          <div className="relative">
            <img
              src={profileImage}
              alt="Akshara Reddy Akkati - Portfolio"
              className="w-48 h-48 rounded-full object-cover profile-image"
            />
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-sky/30 via-lavender/30 to-blush/30 animate-pulse -z-10"></div>
          </div>
        </div>

        {/* Name */}
        <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">
          <span className="gradient-text">Akshara Reddy Akkati</span>
        </h1>

        {/* Subtitle */}
        <p className="text-xl md:text-2xl text-muted-foreground mb-4 font-medium">
          CS @ ASU | AI & Full-Stack
        </p>

        {/* Bio */}
        <p className="text-lg md:text-xl text-foreground/80 mb-8 max-w-3xl mx-auto leading-relaxed">
          Junior in Computer Science at Arizona State University, passionate about AI, 
          full stack development, and UI/UX. Recently completed a Software Engineer 
          Internship at Hewlett Packard Enterprise.
        </p>

        {/* Quick Facts */}
        <div className="mb-10 text-muted-foreground">
          <p>B.S. Computer Science • Arizona State University • Expected December 2026</p>
          <p className="mt-1">📍 Tempe, AZ</p>
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Button 
            variant="default" 
            size="lg" 
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 py-6 rounded-2xl transition-all hover:scale-105"
            onClick={() => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <ExternalLink className="mr-2 h-5 w-5" />
            View Projects
          </Button>
          
          <Button 
            variant="secondary" 
            size="lg" 
            className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-semibold px-8 py-6 rounded-2xl transition-all hover:scale-105"
            onClick={handleDownloadResume}
          >
            <Download className="mr-2 h-5 w-5" />
            Download Resume
          </Button>
          
          <Button 
            variant="outline" 
            size="lg" 
            className="border-sky bg-sky/10 hover:bg-sky/20 text-foreground font-semibold px-8 py-6 rounded-2xl transition-all hover:scale-105"
            onClick={() => window.location.href = 'mailto:akshara@example.com'}
          >
            <Mail className="mr-2 h-5 w-5" />
            Email Me
          </Button>
        </div>

        {/* Social Links */}
        <div className="flex justify-center gap-6">
          <a
            href="https://linkedin.com/in/akshara-reddy-akkati"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full bg-sky/20 text-sky-dark hover:bg-sky/30 transition-all hover:scale-110"
            aria-label="LinkedIn Profile"
          >
            <Linkedin className="h-6 w-6" />
          </a>
          
          <a
            href="https://github.com/akshara-reddy-akkati"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full bg-lavender/20 text-lavender-dark hover:bg-lavender/30 transition-all hover:scale-110"
            aria-label="GitHub Profile"
          >
            <Github className="h-6 w-6" />
          </a>
          
          <a
            href="mailto:akshara@example.com"
            className="p-3 rounded-full bg-blush/20 text-blush-dark hover:bg-blush/30 transition-all hover:scale-110"
            aria-label="Email Contact"
          >
            <Mail className="h-6 w-6" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;