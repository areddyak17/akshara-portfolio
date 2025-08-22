import { useEffect } from "react";
import { Mail, Linkedin, Github } from "lucide-react";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Services from "@/components/Services";
import Portfolio from "@/components/Portfolio";

const Index = () => {
  useEffect(() => {
    // Smooth scroll for navigation links
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -100px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, observerOptions);

    const fadeElements = document.querySelectorAll('.fade-in-up');
    fadeElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-sky/20">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="font-heading font-bold text-xl gradient-text">
              Akshara Reddy Akkati
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#about" className="text-foreground/70 hover:text-foreground transition-colors">About</a>
              <a href="#skills" className="text-foreground/70 hover:text-foreground transition-colors">Skills</a>
              <a href="#experience" className="text-foreground/70 hover:text-foreground transition-colors">Experience</a>
              <a href="#services" className="text-foreground/70 hover:text-foreground transition-colors">Services</a>
              <a href="#portfolio" className="text-foreground/70 hover:text-foreground transition-colors">Portfolio</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Services />
        <Portfolio />
      </main>
      
      {/* Footer with minimal contact links */}
      <footer className="py-12 px-6 bg-muted/30 border-t border-border/50">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex justify-center gap-6 mb-6">
            <a
              href="mailto:akshara@example.com"
              className="p-3 rounded-full bg-sky/10 text-sky-dark hover:bg-sky/20 transition-all hover:scale-110"
              aria-label="Email Contact"
            >
              <Mail className="h-6 w-6" />
            </a>
            
            <a
              href="https://linkedin.com/in/akshara-reddy-akkati"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-sky/10 text-sky-dark hover:bg-sky/20 transition-all hover:scale-110"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="h-6 w-6" />
            </a>
            
            <a
              href="https://github.com/akshara-reddy-akkati"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-sky/10 text-sky-dark hover:bg-sky/20 transition-all hover:scale-110"
              aria-label="GitHub Profile"
            >
              <Github className="h-6 w-6" />
            </a>
          </div>
          
          <p className="text-muted-foreground text-sm">
            © 2024 Akshara Reddy Akkati. All rights reserved.
          </p>
        </div>
      </footer>

      {/* Back to top button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 p-3 bg-primary text-primary-foreground rounded-full shadow-lg hover:scale-110 transition-all hover:shadow-xl z-50"
        aria-label="Back to top"
      >
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
        </svg>
      </button>
    </div>
  );
};

export default Index;
