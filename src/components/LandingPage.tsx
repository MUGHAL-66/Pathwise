import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Sparkles, Target, TrendingUp, Award, CheckCircle2, Users, Zap, ArrowRight, Linkedin, Twitter, Facebook, Instagram } from "lucide-react";

interface LandingPageProps {
  onGetStarted: () => void;
}

export function LandingPage({ onGetStarted }: LandingPageProps) {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Sticky Navbar */}
      <header className="border-b border-border/50 bg-white/95 backdrop-blur-md sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-secondary" />
            </div>
            <span className="font-['Montserrat'] font-bold text-xl text-primary">PathWise</span>
          </div>
          
          <nav className="hidden md:flex items-center gap-8">
            <button 
              onClick={() => scrollToSection('home')} 
              className="text-foreground/70 hover:text-primary transition-colors font-medium"
            >
              Home
            </button>
            <button 
              onClick={() => scrollToSection('how-it-works')} 
              className="text-foreground/70 hover:text-primary transition-colors font-medium"
            >
              How It Works
            </button>
            <button 
              onClick={() => scrollToSection('about')} 
              className="text-foreground/70 hover:text-primary transition-colors font-medium"
            >
              About
            </button>
            <button 
              onClick={() => scrollToSection('testimonials')} 
              className="text-foreground/70 hover:text-primary transition-colors font-medium"
            >
              Testimonials
            </button>
          </nav>

          <div className="flex items-center gap-3">
            <Button 
              onClick={onGetStarted}
              variant="outline" 
              className="border-primary text-primary hover:bg-primary hover:text-white transition-all"
            >
              Login
            </Button>
            <Button 
              onClick={onGetStarted}
              className="bg-secondary hover:bg-secondary/90 text-foreground shadow-lg"
            >
              Sign Up
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/5 py-24 md:py-32">
        {/* Abstract Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-secondary/5 rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-block px-4 py-2 rounded-full bg-accent/10 border border-accent/20">
                <p className="text-accent text-sm font-['Montserrat'] font-semibold">AI-Powered Career Guidance</p>
              </div>
              
              <h1 className="font-['Montserrat'] font-bold text-5xl md:text-6xl lg:text-7xl leading-tight text-foreground">
                Discover Your Best{" "}
                <span className="text-primary">Career Path</span>{" "}
                with AI Guidance
              </h1>
              
              <p className="text-lg md:text-xl text-foreground/70 leading-relaxed">
                PathWise helps students and job seekers find their ideal career, skills, and study options using AI-powered insights.
              </p>
              
              <div className="flex gap-4 flex-wrap">
                <Button 
                  onClick={onGetStarted}
                  className="bg-primary hover:bg-primary/90 text-white px-8 py-6 rounded-xl shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all"
                >
                  Get Started
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <Button 
                  variant="outline"
                  onClick={() => scrollToSection('how-it-works')}
                  className="border-2 border-primary text-primary hover:bg-primary/5 px-8 py-6 rounded-xl"
                >
                  Learn More
                </Button>
              </div>

              <div className="flex items-center gap-8 pt-8">
                <div className="text-center">
                  <p className="font-['Montserrat'] font-bold text-3xl text-primary">10K+</p>
                  <p className="text-sm text-foreground/60">Users Guided</p>
                </div>
                <div className="w-px h-12 bg-border"></div>
                <div className="text-center">
                  <p className="font-['Montserrat'] font-bold text-3xl text-primary">95%</p>
                  <p className="text-sm text-foreground/60">Success Rate</p>
                </div>
                <div className="w-px h-12 bg-border"></div>
                <div className="text-center">
                  <p className="font-['Montserrat'] font-bold text-3xl text-primary">500+</p>
                  <p className="text-sm text-foreground/60">Career Paths</p>
                </div>
              </div>
            </div>

            {/* Illustration */}
            <div className="relative hidden md:block">
              <div className="absolute -inset-8 bg-gradient-to-r from-primary/20 via-secondary/20 to-accent/20 rounded-3xl blur-3xl animate-pulse"></div>
              <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10 p-12 border border-primary/20">
                <div className="space-y-6">
                  <div className="w-full h-16 bg-white rounded-xl shadow-lg flex items-center px-6 gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                      <Target className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1 h-3 bg-primary/10 rounded-full"></div>
                  </div>
                  <div className="w-full h-16 bg-white rounded-xl shadow-lg flex items-center px-6 gap-4">
                    <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center">
                      <TrendingUp className="w-6 h-6 text-accent" />
                    </div>
                    <div className="flex-1 h-3 bg-accent/10 rounded-full"></div>
                  </div>
                  <div className="w-full h-16 bg-white rounded-xl shadow-lg flex items-center px-6 gap-4">
                    <div className="w-10 h-10 rounded-lg bg-secondary/20 flex items-center justify-center">
                      <Award className="w-6 h-6 text-secondary" />
                    </div>
                    <div className="flex-1 h-3 bg-secondary/10 rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <div className="inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-4">
              <p className="text-primary text-sm font-['Montserrat'] font-semibold">Simple Process</p>
            </div>
            <h2 className="font-['Montserrat'] font-bold text-4xl md:text-5xl text-foreground mb-4">
              How It Works
            </h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Get personalized career guidance in three simple steps
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                step: "01",
                icon: Users,
                title: "Create Your Profile",
                description: "Sign up and tell us about your skills, interests, and educational background."
              },
              {
                step: "02",
                icon: Zap,
                title: "AI Analysis",
                description: "Our AI analyzes your profile and matches you with ideal career paths and opportunities."
              },
              {
                step: "03",
                icon: Target,
                title: "Get Recommendations",
                description: "Receive personalized career suggestions, study plans, and skill development roadmaps."
              }
            ].map((item, index) => (
              <Card 
                key={index}
                className="relative bg-background border-2 border-border hover:border-primary/30 hover:shadow-xl transition-all duration-300 group overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/5 to-transparent rounded-bl-[100px] transition-all group-hover:scale-110"></div>
                <CardContent className="p-8 relative z-10">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:scale-110 transition-all">
                    <item.icon className="w-8 h-8 text-primary group-hover:text-white transition-colors" />
                  </div>
                  <div className="text-6xl font-['Montserrat'] font-bold text-primary/10 mb-4">{item.step}</div>
                  <h3 className="font-['Montserrat'] font-semibold text-xl mb-3 text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-foreground/70 leading-relaxed">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-gradient-to-br from-primary/5 to-background">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
            {/* Left Image */}
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-accent/20 rounded-3xl blur-2xl"></div>
              <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-primary to-primary/80 p-12 aspect-square flex items-center justify-center">
                <div className="text-center space-y-6">
                  <div className="w-32 h-32 mx-auto rounded-2xl bg-secondary/20 flex items-center justify-center backdrop-blur-sm">
                    <Sparkles className="w-20 h-20 text-secondary" />
                  </div>
                  <div className="space-y-2 text-white">
                    <p className="font-['Montserrat'] font-bold text-4xl">AI-Powered</p>
                    <p className="text-white/80 text-lg">Career Intelligence</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Text */}
            <div className="space-y-6">
              <div className="inline-block px-4 py-2 rounded-full bg-accent/10 border border-accent/20">
                <p className="text-accent text-sm font-['Montserrat'] font-semibold">About PathWise</p>
              </div>
              
              <h2 className="font-['Montserrat'] font-bold text-4xl md:text-5xl text-foreground">
                Your Trusted Partner in Career Success
              </h2>
              
              <p className="text-lg text-foreground/70 leading-relaxed">
                PathWise combines cutting-edge AI technology with comprehensive career data to provide personalized guidance for students and job seekers worldwide.
              </p>

              <div className="space-y-4">
                {[
                  "Personalized career matching based on your unique profile",
                  "Access to 500+ career paths and growing opportunities",
                  "Real-time job market insights and salary data",
                  "Skill gap analysis and learning recommendations"
                ].map((feature, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-accent flex-shrink-0 mt-0.5" />
                    <p className="text-foreground/80">{feature}</p>
                  </div>
                ))}
              </div>

              <Button 
                onClick={onGetStarted}
                className="bg-primary hover:bg-primary/90 text-white px-8 py-6 rounded-xl shadow-lg mt-6"
              >
                Start Your Journey
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <div className="inline-block px-4 py-2 rounded-full bg-secondary/20 border border-secondary/30 mb-4">
              <p className="text-foreground text-sm font-['Montserrat'] font-semibold">Success Stories</p>
            </div>
            <h2 className="font-['Montserrat'] font-bold text-4xl md:text-5xl text-foreground mb-4">
              What Our Users Say
            </h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Join thousands of satisfied users who found their dream careers
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                name: "Sarah Johnson",
                role: "Software Engineer",
                company: "Tech Corp",
                testimonial: "PathWise helped me transition from marketing to software engineering. The personalized roadmap was invaluable!",
                rating: 5
              },
              {
                name: "Michael Chen",
                role: "Data Scientist",
                company: "Analytics Inc",
                testimonial: "The AI recommendations matched my skills perfectly. I landed my dream job within 3 months of using PathWise.",
                rating: 5
              },
              {
                name: "Emily Rodriguez",
                role: "UX Designer",
                company: "Design Studio",
                testimonial: "As a student, PathWise gave me clear direction on what skills to learn and which career path to pursue.",
                rating: 5
              }
            ].map((testimonial, index) => (
              <Card key={index} className="border-2 border-border hover:border-primary/30 hover:shadow-xl transition-all duration-300">
                <CardContent className="p-8">
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Award key={i} className="w-5 h-5 text-secondary fill-secondary" />
                    ))}
                  </div>
                  <p className="text-foreground/80 leading-relaxed mb-6 italic">
                    "{testimonial.testimonial}"
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="font-['Montserrat'] font-bold text-primary">
                        {testimonial.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div>
                      <p className="font-['Montserrat'] font-semibold text-foreground">{testimonial.name}</p>
                      <p className="text-sm text-foreground/60">{testimonial.role} at {testimonial.company}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-primary to-primary/80 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/20 rounded-full blur-3xl"></div>
        </div>
        
        <div className="container mx-auto px-6 text-center relative z-10">
          <h2 className="font-['Montserrat'] font-bold text-4xl md:text-5xl text-white mb-6">
            Ready to Find Your Path?
          </h2>
          <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
            Join thousands of students and professionals who have discovered their ideal career with PathWise.
          </p>
          <Button 
            onClick={onGetStarted}
            className="bg-secondary hover:bg-secondary/90 text-foreground px-10 py-6 rounded-xl shadow-2xl hover:shadow-secondary/20 transition-all"
          >
            Start Your Journey Today
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-white py-12 border-t border-border">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-primary" />
                </div>
                <span className="font-['Montserrat'] font-bold text-lg">PathWise</span>
              </div>
              <p className="text-white/70 text-sm leading-relaxed">
                AI-powered career guidance for students and professionals.
              </p>
            </div>

            <div>
              <h4 className="font-['Montserrat'] font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li><button onClick={() => scrollToSection('home')} className="text-white/70 hover:text-secondary transition-colors">Home</button></li>
                <li><button onClick={() => scrollToSection('how-it-works')} className="text-white/70 hover:text-secondary transition-colors">How It Works</button></li>
                <li><button onClick={() => scrollToSection('about')} className="text-white/70 hover:text-secondary transition-colors">About</button></li>
                <li><button onClick={() => scrollToSection('testimonials')} className="text-white/70 hover:text-secondary transition-colors">Testimonials</button></li>
              </ul>
            </div>

            <div>
              <h4 className="font-['Montserrat'] font-semibold mb-4">Resources</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="text-white/70 hover:text-secondary transition-colors">Career Guides</a></li>
                <li><a href="#" className="text-white/70 hover:text-secondary transition-colors">Blog</a></li>
                <li><a href="#" className="text-white/70 hover:text-secondary transition-colors">FAQ</a></li>
                <li><a href="#" className="text-white/70 hover:text-secondary transition-colors">Support</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-['Montserrat'] font-semibold mb-4">Connect With Us</h4>
              <div className="flex gap-3">
                <a href="#" className="w-10 h-10 rounded-lg bg-white/10 hover:bg-secondary flex items-center justify-center transition-colors">
                  <Linkedin className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-lg bg-white/10 hover:bg-secondary flex items-center justify-center transition-colors">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-lg bg-white/10 hover:bg-secondary flex items-center justify-center transition-colors">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-lg bg-white/10 hover:bg-secondary flex items-center justify-center transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/60 text-sm">
              © 2025 PathWise. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-white/60 hover:text-secondary transition-colors">Privacy Policy</a>
              <a href="#" className="text-white/60 hover:text-secondary transition-colors">Terms of Service</a>
              <a href="#" className="text-white/60 hover:text-secondary transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
