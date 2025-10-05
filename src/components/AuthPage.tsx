import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Sparkles } from "lucide-react";

interface AuthPageProps {
  onLogin: () => void;
}

export function AuthPage({ onLogin }: AuthPageProps) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [role, setRole] = useState("student");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin();
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left Side - Illustration */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-primary to-primary/80 p-12 flex-col justify-between relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-64 h-64 bg-secondary rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-accent rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-8">
            <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-primary" />
            </div>
            <span className="font-['Montserrat'] font-bold text-xl text-white">PathWise</span>
          </div>
          
          <h2 className="font-['Montserrat'] font-bold text-4xl text-white mb-6 leading-tight">
            Your Journey to the Perfect Career Starts Here
          </h2>
          <p className="text-white/90 text-lg leading-relaxed max-w-md">
            Discover personalized career paths, skill recommendations, and educational opportunities powered by AI.
          </p>
        </div>

        <div className="relative z-10">
          <div className="rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br from-secondary/20 to-accent/20 h-64 flex items-center justify-center">
            <div className="text-center">
              <div className="w-24 h-24 mx-auto rounded-2xl bg-white/20 flex items-center justify-center mb-4">
                <Sparkles className="w-16 h-16 text-white" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <div className="mb-8 text-center lg:text-left">
            <div className="lg:hidden flex items-center justify-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-secondary" />
              </div>
              <span className="font-['Montserrat'] font-bold text-xl text-primary">PathWise</span>
            </div>
            
            <h3 className="font-['Montserrat'] font-bold text-3xl text-foreground mb-2">
              {isSignUp ? "Create Account" : "Welcome Back"}
            </h3>
            <p className="text-foreground/60">
              {isSignUp ? "Start your career journey today" : "Continue your career journey"}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {isSignUp && (
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="Enter your full name"
                  className="border-b-2 border-t-0 border-l-0 border-r-0 border-primary/20 focus:border-primary rounded-none bg-transparent px-0"
                  required
                />
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                placeholder="Enter your email"
                className="border-b-2 border-t-0 border-l-0 border-r-0 border-primary/20 focus:border-primary rounded-none bg-transparent px-0"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                className="border-b-2 border-t-0 border-l-0 border-r-0 border-primary/20 focus:border-primary rounded-none bg-transparent px-0"
                required
              />
            </div>

            {isSignUp && (
              <div className="space-y-3">
                <Label>I am a</Label>
                <RadioGroup value={role} onValueChange={setRole} className="space-y-3">
                  <div className="flex items-center space-x-3 p-4 rounded-xl border-2 border-border hover:border-primary/50 transition-colors cursor-pointer">
                    <RadioGroupItem value="student" id="student" />
                    <Label htmlFor="student" className="cursor-pointer flex-1">
                      Student
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3 p-4 rounded-xl border-2 border-border hover:border-primary/50 transition-colors cursor-pointer">
                    <RadioGroupItem value="jobseeker" id="jobseeker" />
                    <Label htmlFor="jobseeker" className="cursor-pointer flex-1">
                      Job Seeker
                    </Label>
                  </div>
                </RadioGroup>
              </div>
            )}

            <Button 
              type="submit"
              className="w-full bg-secondary hover:bg-secondary/90 text-foreground py-6 rounded-xl shadow-lg"
            >
              {isSignUp ? "Sign Up" : "Sign In"}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-foreground/60">
              {isSignUp ? "Already have an account? " : "Don't have an account? "}
              <button
                onClick={() => setIsSignUp(!isSignUp)}
                className="text-primary hover:underline font-semibold"
              >
                {isSignUp ? "Sign In" : "Sign Up"}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
