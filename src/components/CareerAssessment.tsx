import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Progress } from "./ui/progress";
import { Sparkles, ArrowLeft, ArrowRight, Check, Info, Home } from "lucide-react";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "./ui/tooltip";

interface CareerAssessmentProps {
  onComplete: () => void;
  onBack: () => void;
}

export function CareerAssessment({ onComplete, onBack }: CareerAssessmentProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 4;

  const progress = (currentStep / totalSteps) * 100;

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete();
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    } else {
      onBack();
    }
  };

  const stepInfo = [
    {
      title: "Personal Information",
      description: "Tell us a bit about yourself to get started",
      tooltip: "Your personal information helps us understand your background and provide personalized recommendations."
    },
    {
      title: "Skills & Strengths",
      description: "Help us understand your abilities and interests",
      tooltip: "Be honest about your skills and strengths. This helps us match you with careers that align with your capabilities."
    },
    {
      title: "Education & Experience",
      description: "Share your educational background and experience",
      tooltip: "Your education and work experience are key factors in determining suitable career paths and opportunities."
    },
    {
      title: "Career Preferences",
      description: "Let us know what you're looking for in your career",
      tooltip: "Understanding your goals and preferences helps us recommend careers that match your aspirations and lifestyle."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-white border-b border-border sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-secondary" />
            </div>
            <span className="font-['Montserrat'] font-bold text-xl text-primary">PathWise</span>
          </div>
          <div className="flex items-center gap-3">
            <Button 
              variant="outline"
              onClick={onBack}
              className="border-primary/20 text-primary hover:bg-primary/5"
            >
              <Home className="mr-2 w-4 h-4" />
              Save & Exit
            </Button>
          </div>
        </div>
      </header>

      {/* Progress Bar */}
      <div className="bg-white border-b border-border">
        <div className="container mx-auto px-6 py-8">
          <div className="max-w-4xl mx-auto">
            {/* Step Indicators */}
            <div className="flex items-center justify-between mb-6">
              {[1, 2, 3, 4].map((step) => (
                <div key={step} className="flex items-center flex-1">
                  <div className="flex flex-col items-center flex-1">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center font-['Montserrat'] font-semibold transition-all duration-300 ${
                      step < currentStep 
                        ? "bg-primary text-white shadow-lg scale-110" 
                        : step === currentStep 
                          ? "bg-secondary text-foreground shadow-xl scale-125 ring-4 ring-secondary/20" 
                          : "bg-muted text-foreground/40"
                    }`}>
                      {step < currentStep ? <Check className="w-6 h-6" /> : step}
                    </div>
                    <p className={`text-xs mt-2 font-medium transition-colors ${
                      step === currentStep ? "text-primary" : "text-foreground/60"
                    }`}>
                      Step {step}
                    </p>
                  </div>
                  {step < 4 && (
                    <div className={`h-1 flex-1 mx-2 rounded-full transition-all duration-300 ${
                      step < currentStep ? "bg-primary" : "bg-muted"
                    }`}></div>
                  )}
                </div>
              ))}
            </div>

            {/* Progress Bar */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-foreground/60">Overall Progress</span>
                <span className="text-primary font-semibold">{Math.round(progress)}% Complete</span>
              </div>
              <Progress value={progress} className="h-3" />
            </div>
          </div>
        </div>
      </div>

      {/* Form Content */}
      <div className="container mx-auto px-6 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl border-2 border-border p-8 md:p-12">
            {/* Step Header with Tooltip */}
            <div className="mb-8">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <h2 className="font-['Montserrat'] font-bold text-3xl md:text-4xl text-foreground mb-2">
                    {stepInfo[currentStep - 1].title}
                  </h2>
                  <p className="text-foreground/60 text-lg">
                    {stepInfo[currentStep - 1].description}
                  </p>
                </div>
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <button className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center hover:bg-accent/20 transition-colors flex-shrink-0">
                        <Info className="w-5 h-5 text-accent" />
                      </button>
                    </TooltipTrigger>
                    <TooltipContent className="max-w-xs">
                      <p>{stepInfo[currentStep - 1].tooltip}</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>
            </div>

            {currentStep === 1 && (
              <div className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="fullName" className="flex items-center gap-2">
                    Full Name
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Info className="w-4 h-4 text-foreground/40 hover:text-accent cursor-help" />
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Enter your complete legal name</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </Label>
                  <Input
                    id="fullName"
                    placeholder="Enter your full name"
                    className="rounded-xl border-2 border-border focus:border-primary transition-colors h-12"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="age">Age</Label>
                    <Input
                      id="age"
                      type="number"
                      placeholder="Enter your age"
                      className="rounded-xl border-2 border-border focus:border-primary transition-colors h-12"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="qualification">Current Qualification</Label>
                    <Input
                      id="qualification"
                      placeholder="e.g., High School, Bachelor's"
                      className="rounded-xl border-2 border-border focus:border-primary transition-colors h-12"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
                  <Input
                    id="location"
                    placeholder="City, Country"
                    className="rounded-xl border-2 border-border focus:border-primary transition-colors h-12"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="flex items-center gap-2">
                    Email Address
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Info className="w-4 h-4 text-foreground/40 hover:text-accent cursor-help" />
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>We'll use this to send you career recommendations</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your.email@example.com"
                    className="rounded-xl border-2 border-border focus:border-primary transition-colors h-12"
                  />
                </div>
              </div>
            )}

            {currentStep === 2 && (
              <div className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="skills" className="flex items-center gap-2">
                    Technical Skills
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Info className="w-4 h-4 text-foreground/40 hover:text-accent cursor-help" />
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>List any technical abilities like programming, design tools, data analysis, etc.</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </Label>
                  <Textarea
                    id="skills"
                    placeholder="List your technical skills (e.g., Programming, Design, Data Analysis, Project Management)"
                    className="rounded-xl border-2 border-border focus:border-primary transition-colors min-h-32"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="strengths" className="flex items-center gap-2">
                    Personal Strengths
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Info className="w-4 h-4 text-foreground/40 hover:text-accent cursor-help" />
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Think about soft skills and personality traits that make you successful</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </Label>
                  <Textarea
                    id="strengths"
                    placeholder="Describe your personal strengths (e.g., Leadership, Communication, Problem-solving, Creativity)"
                    className="rounded-xl border-2 border-border focus:border-primary transition-colors min-h-32"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="interests">Areas of Interest</Label>
                  <Textarea
                    id="interests"
                    placeholder="What topics or fields interest you most? (e.g., Technology, Healthcare, Finance, Arts)"
                    className="rounded-xl border-2 border-border focus:border-primary transition-colors min-h-32"
                  />
                </div>
              </div>
            )}

            {currentStep === 3 && (
              <div className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="education">Highest Education Level</Label>
                  <Input
                    id="education"
                    placeholder="e.g., Bachelor's in Computer Science"
                    className="rounded-xl border-2 border-border focus:border-primary transition-colors h-12"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="institution" className="flex items-center gap-2">
                    Institution/University
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Info className="w-4 h-4 text-foreground/40 hover:text-accent cursor-help" />
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Name of your school, college, or university</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </Label>
                  <Input
                    id="institution"
                    placeholder="Enter institution name"
                    className="rounded-xl border-2 border-border focus:border-primary transition-colors h-12"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="experience">Work Experience</Label>
                  <Textarea
                    id="experience"
                    placeholder="Describe your work experience, internships, or projects. Include roles, companies, and duration."
                    className="rounded-xl border-2 border-border focus:border-primary transition-colors min-h-32"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="certifications" className="flex items-center gap-2">
                    Certifications & Achievements
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Info className="w-4 h-4 text-foreground/40 hover:text-accent cursor-help" />
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Include professional certifications, awards, honors, or notable accomplishments</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </Label>
                  <Textarea
                    id="certifications"
                    placeholder="List any certifications, awards, or notable achievements"
                    className="rounded-xl border-2 border-border focus:border-primary transition-colors min-h-32"
                  />
                </div>
              </div>
            )}

            {currentStep === 4 && (
              <div className="space-y-6">
                <div className="space-y-3">
                  <Label className="flex items-center gap-2">
                    Career Stage
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Info className="w-4 h-4 text-foreground/40 hover:text-accent cursor-help" />
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Tell us where you are in your career journey</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </Label>
                  <RadioGroup defaultValue="exploring" className="space-y-3">
                    <div className="flex items-center space-x-3 p-5 rounded-xl border-2 border-border hover:border-primary/50 hover:bg-primary/5 transition-all cursor-pointer">
                      <RadioGroupItem value="exploring" id="exploring" />
                      <Label htmlFor="exploring" className="cursor-pointer flex-1">
                        <p className="font-semibold text-foreground">Just exploring options</p>
                        <p className="text-sm text-foreground/60">I'm researching different career paths</p>
                      </Label>
                    </div>
                    <div className="flex items-center space-x-3 p-5 rounded-xl border-2 border-border hover:border-primary/50 hover:bg-primary/5 transition-all cursor-pointer">
                      <RadioGroupItem value="switching" id="switching" />
                      <Label htmlFor="switching" className="cursor-pointer flex-1">
                        <p className="font-semibold text-foreground">Looking to switch careers</p>
                        <p className="text-sm text-foreground/60">I want to transition to a new field</p>
                      </Label>
                    </div>
                    <div className="flex items-center space-x-3 p-5 rounded-xl border-2 border-border hover:border-primary/50 hover:bg-primary/5 transition-all cursor-pointer">
                      <RadioGroupItem value="advancing" id="advancing" />
                      <Label htmlFor="advancing" className="cursor-pointer flex-1">
                        <p className="font-semibold text-foreground">Advancing in current field</p>
                        <p className="text-sm text-foreground/60">I want to grow in my current career</p>
                      </Label>
                    </div>
                  </RadioGroup>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="goals">Career Goals</Label>
                  <Textarea
                    id="goals"
                    placeholder="What are your short-term and long-term career goals? (e.g., become a senior developer in 3 years, start my own business)"
                    className="rounded-xl border-2 border-border focus:border-primary transition-colors min-h-32"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="preferences" className="flex items-center gap-2">
                    Work Preferences
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Info className="w-4 h-4 text-foreground/40 hover:text-accent cursor-help" />
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Consider work environment, industry, company size, remote/office, etc.</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </Label>
                  <Textarea
                    id="preferences"
                    placeholder="Preferred work environment, industry, company size, remote/hybrid/office, etc."
                    className="rounded-xl border-2 border-border focus:border-primary transition-colors min-h-32"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="salary">Expected Salary Range (Optional)</Label>
                  <Input
                    id="salary"
                    placeholder="e.g., $60,000 - $80,000 per year"
                    className="rounded-xl border-2 border-border focus:border-primary transition-colors h-12"
                  />
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-12 pt-8 border-t-2 border-border">
              <Button
                onClick={handlePrevious}
                variant="outline"
                className="border-2 border-primary/20 text-primary hover:bg-primary/5 hover:border-primary/40 px-8 py-6 rounded-xl transition-all hover:scale-105"
              >
                <ArrowLeft className="mr-2 w-5 h-5" />
                {currentStep === 1 ? "Back to Dashboard" : "Previous"}
              </Button>
              <Button
                onClick={handleNext}
                className="bg-primary hover:bg-primary/90 text-white px-10 py-6 rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all"
              >
                {currentStep === totalSteps ? "Complete Assessment" : "Next Step"}
                {currentStep === totalSteps ? (
                  <Check className="ml-2 w-5 h-5" />
                ) : (
                  <ArrowRight className="ml-2 w-5 h-5" />
                )}
              </Button>
            </div>
          </div>

          {/* Help Text */}
          <div className="mt-6 text-center">
            <p className="text-sm text-foreground/60">
              Your information is secure and used only to provide personalized recommendations
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
