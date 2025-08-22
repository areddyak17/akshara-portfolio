import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Mail, Linkedin, Github, Download, Send, MapPin } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "", 
    projectType: "",
    budget: "",
    message: ""
  });

  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.name || !formData.email || !formData.message) {
      toast({
        title: "Please fill in all required fields",
        description: "Name, email, and message are required.",
        variant: "destructive",
      });
      return;
    }

    // Here you would typically send the form data to your backend
    toast({
      title: "Message sent successfully!",
      description: "Thank you for reaching out. I'll get back to you soon.",
    });

    // Reset form
    setFormData({
      name: "",
      email: "",
      projectType: "",
      budget: "", 
      message: ""
    });
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <section id="contact" className="py-20 px-6 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
            Let's <span className="gradient-text">Connect</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="portfolio-card">

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Name *
                  </label>
                  <Input
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                    className="bg-background/50 border-sky/30 rounded-xl"
                    placeholder="Your full name"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Email *
                  </label>
                  <Input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    className="bg-background/50 border-sky/30 rounded-xl"
                    placeholder="your@email.com"
                    required
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Project Type
                  </label>
                  <Select onValueChange={(value) => handleInputChange("projectType", value)}>
                    <SelectTrigger className="bg-background/50 border-sky/30 rounded-xl">
                      <SelectValue placeholder="Select project type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="web-app">Web Application</SelectItem>
                      <SelectItem value="dashboard">Analytics Dashboard</SelectItem>
                      <SelectItem value="ml-project">ML/AI Project</SelectItem>
                      <SelectItem value="computer-vision">Computer Vision</SelectItem>
                      <SelectItem value="consultation">Consultation</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Budget Range
                  </label>
                  <Select onValueChange={(value) => handleInputChange("budget", value)}>
                    <SelectTrigger className="bg-background/50 border-sky/30 rounded-xl">
                      <SelectValue placeholder="Select budget range" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="under-5k">Under $5,000</SelectItem>
                      <SelectItem value="5k-10k">$5,000 - $10,000</SelectItem>
                      <SelectItem value="10k-25k">$10,000 - $25,000</SelectItem>
                      <SelectItem value="25k-plus">$25,000+</SelectItem>
                      <SelectItem value="discuss">Let's discuss</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Message *
                </label>
                <Textarea
                  value={formData.message}
                  onChange={(e) => handleInputChange("message", e.target.value)}
                  className="bg-background/50 border-sky/30 rounded-xl min-h-[120px]"
                  placeholder="Tell me about your project..."
                  required
                />
              </div>

              <Button 
                type="submit"
                size="lg"
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl font-semibold py-6 transition-all hover:scale-[1.02]"
              >
                <Send className="mr-2 h-5 w-5" />
                Send Message
              </Button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            {/* Direct Contact */}
            <div className="portfolio-card">
              <h3 className="text-2xl font-heading font-semibold text-foreground mb-6">
                Get in touch directly
              </h3>

              <div className="space-y-4">
                <a
                  href="mailto:akshara@example.com"
                  className="flex items-center gap-4 p-4 rounded-2xl bg-sky/10 hover:bg-sky/20 transition-all hover:scale-[1.02] group"
                >
                  <div className="p-3 rounded-xl bg-sky/20 text-sky-dark group-hover:bg-sky/30">
                    <Mail className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Email</p>
                    <p className="text-muted-foreground">akshara@example.com</p>
                  </div>
                </a>

                <div className="flex items-center gap-4 p-4 rounded-2xl bg-sky/10">
                  <div className="p-3 rounded-xl bg-sky/20 text-sky-dark">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Location</p>
                    <p className="text-muted-foreground">Tempe, Arizona</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="portfolio-card">
              <h3 className="text-xl font-heading font-semibold text-foreground mb-6">
                Connect with me
              </h3>

              <div className="grid grid-cols-2 gap-4">
                <a
                  href="https://linkedin.com/in/akshara-reddy-akkati"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-4 rounded-2xl bg-sky/10 hover:bg-sky/20 transition-all hover:scale-[1.02] group"
                >
                  <Linkedin className="h-6 w-6 text-sky-dark" />
                  <span className="font-medium text-foreground">LinkedIn</span>
                </a>

                <a
                  href="https://github.com/akshara-reddy-akkati"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-4 rounded-2xl bg-lavender/10 hover:bg-lavender/20 transition-all hover:scale-[1.02] group"
                >
                  <Github className="h-6 w-6 text-lavender-dark" />
                  <span className="font-medium text-foreground">GitHub</span>
                </a>
              </div>
            </div>

            {/* Download Resume */}
            <div className="portfolio-card text-center">
              <h3 className="text-xl font-heading font-semibold text-foreground mb-4">
                Download my resume
              </h3>
              <p className="text-muted-foreground mb-6">
                Get a detailed overview of my experience and skills
              </p>
              <Button 
                variant="outline"
                className="border-primary bg-primary/10 hover:bg-primary/20 text-foreground font-semibold px-6 py-3 rounded-xl"
                onClick={() => window.open("#", "_blank")}
              >
                <Download className="mr-2 h-4 w-4" />
                Download Resume
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;