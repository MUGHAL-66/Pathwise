import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { 
  Sparkles, 
  GraduationCap, 
  BookOpen, 
  Wrench, 
  Briefcase,
  ArrowLeft,
  Download,
  Share2,
  TrendingUp,
  Award,
  BookmarkPlus,
  Check,
  Home
} from "lucide-react";
import { toast } from "sonner@2.0.3";

interface ResultsPageProps {
  onBack: () => void;
}

export function ResultsPage({ onBack }: ResultsPageProps) {
  const [savedItems, setSavedItems] = useState<Set<string>>(new Set());

  const handleSave = (id: string, title: string) => {
    setSavedItems(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
        toast.success(`Removed "${title}" from saved items`);
      } else {
        newSet.add(id);
        toast.success(`Saved "${title}" to dashboard`);
      }
      return newSet;
    });
  };

  const handleExportPDF = () => {
    toast.success("Generating PDF report... This will be ready for download shortly!");
  };

  const handleShare = () => {
    toast.success("Share link copied to clipboard!");
  };

  const careerOptions = [
    {
      id: "career-1",
      title: "Software Engineer",
      match: "95%",
      description: "Design, develop, and maintain software applications and systems.",
      skills: ["Programming", "Problem Solving", "Teamwork"],
      salary: "$80k - $150k",
      outlook: "Excellent"
    },
    {
      id: "career-2",
      title: "Data Scientist",
      match: "88%",
      description: "Analyze complex data to help organizations make better decisions.",
      skills: ["Statistics", "Python", "Machine Learning"],
      salary: "$90k - $160k",
      outlook: "Excellent"
    },
    {
      id: "career-3",
      title: "UX Designer",
      match: "82%",
      description: "Create intuitive and engaging user experiences for digital products.",
      skills: ["Design Thinking", "Prototyping", "User Research"],
      salary: "$70k - $130k",
      outlook: "Very Good"
    }
  ];

  const studyFields = [
    {
      id: "study-1",
      title: "Computer Science",
      relevance: "High",
      duration: "4 years",
      institutions: "200+ universities"
    },
    {
      id: "study-2",
      title: "Information Technology",
      relevance: "High",
      duration: "4 years",
      institutions: "150+ universities"
    },
    {
      id: "study-3",
      title: "Data Analytics",
      relevance: "Medium",
      duration: "2 years",
      institutions: "100+ programs"
    }
  ];

  const skillsToImprove = [
    { id: "skill-1", name: "Python Programming", priority: "High", courses: 45 },
    { id: "skill-2", name: "Machine Learning", priority: "High", courses: 32 },
    { id: "skill-3", name: "Cloud Computing", priority: "Medium", courses: 28 },
    { id: "skill-4", name: "Data Visualization", priority: "Medium", courses: 24 },
  ];

  const jobSuggestions = [
    {
      id: "job-1",
      title: "Junior Software Developer",
      company: "TechCorp Inc.",
      location: "Remote",
      type: "Full-time"
    },
    {
      id: "job-2",
      title: "Frontend Developer Intern",
      company: "StartupXYZ",
      location: "New York, NY",
      type: "Internship"
    },
    {
      id: "job-3",
      title: "Web Developer",
      company: "Digital Solutions",
      location: "San Francisco, CA",
      type: "Full-time"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-white border-b border-border sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                onClick={onBack}
                variant="outline"
                className="border-primary/20 text-primary hover:bg-primary/5"
              >
                <ArrowLeft className="mr-2 w-4 h-4" />
                Back to Dashboard
              </Button>
              <div className="h-6 w-px bg-border hidden md:block"></div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-secondary" />
                </div>
                <span className="font-['Montserrat'] font-bold text-lg text-primary">PathWise</span>
              </div>
            </div>
            <div className="flex gap-2">
              <Button 
                onClick={handleShare}
                variant="outline" 
                className="border-border hover:bg-muted"
              >
                <Share2 className="mr-2 w-4 h-4" />
                <span className="hidden md:inline">Share</span>
              </Button>
              <Button 
                onClick={handleExportPDF}
                className="bg-secondary hover:bg-secondary/90 text-foreground"
              >
                <Download className="mr-2 w-4 h-4" />
                <span className="hidden md:inline">Export as PDF</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Results Content */}
      <div className="container mx-auto px-6 py-12">
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Hero Section */}
          <div className="bg-gradient-to-br from-primary to-primary/80 rounded-2xl p-8 md:p-12 text-white shadow-2xl">
            <div className="flex items-start justify-between">
              <div className="space-y-4 flex-1">
                <Badge className="bg-secondary text-foreground hover:bg-secondary">
                  <Award className="w-4 h-4 mr-1" />
                  Assessment Complete
                </Badge>
                <h1 className="font-['Montserrat'] font-bold text-4xl md:text-5xl">
                  Your Career Recommendations
                </h1>
                <p className="text-white/90 text-lg max-w-2xl">
                  Based on your skills, interests, and preferences, we've curated personalized recommendations to guide your career journey.
                </p>
                <div className="flex items-center gap-6 pt-4">
                  <div>
                    <p className="font-['Montserrat'] font-bold text-3xl">95%</p>
                    <p className="text-white/80 text-sm">Match Score</p>
                  </div>
                  <div className="w-px h-12 bg-white/20"></div>
                  <div>
                    <p className="font-['Montserrat'] font-bold text-3xl">12</p>
                    <p className="text-white/80 text-sm">Career Options</p>
                  </div>
                  <div className="w-px h-12 bg-white/20"></div>
                  <div>
                    <p className="font-['Montserrat'] font-bold text-3xl">48</p>
                    <p className="text-white/80 text-sm">Job Matches</p>
                  </div>
                </div>
              </div>
              <div className="hidden md:block">
                <div className="w-24 h-24 rounded-2xl bg-secondary/20 backdrop-blur-sm flex items-center justify-center">
                  <TrendingUp className="w-12 h-12 text-secondary" />
                </div>
              </div>
            </div>
          </div>

          {/* Career Options */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h2 className="font-['Montserrat'] font-bold text-3xl text-foreground">
                  🎓 Career Options
                </h2>
                <p className="text-foreground/60">Top career paths matching your profile</p>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {careerOptions.map((career, index) => (
                <Card 
                  key={career.id}
                  className="border-2 border-primary/20 hover:border-primary/40 hover:shadow-xl transition-all duration-300 group"
                >
                  <CardHeader>
                    <div className="flex items-start justify-between mb-2">
                      <CardTitle className="font-['Montserrat'] text-xl flex-1">
                        {career.title}
                      </CardTitle>
                      <Badge className="bg-accent text-white">{career.match}</Badge>
                    </div>
                    <p className="text-foreground/70 text-sm">{career.description}</p>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <p className="text-xs text-foreground/60 mb-2">Key Skills</p>
                      <div className="flex flex-wrap gap-2">
                        {career.skills.map((skill, idx) => (
                          <Badge key={idx} variant="outline" className="border-primary/30 text-primary">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div className="pt-4 border-t border-border space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-foreground/60">Salary Range</span>
                        <span className="font-semibold text-foreground">{career.salary}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-foreground/60">Job Outlook</span>
                        <span className="font-semibold text-accent">{career.outlook}</span>
                      </div>
                    </div>
                    <div className="flex gap-2 pt-2">
                      <Button 
                        onClick={() => handleSave(career.id, career.title)}
                        variant={savedItems.has(career.id) ? "default" : "outline"}
                        className={`flex-1 ${
                          savedItems.has(career.id)
                            ? "bg-accent text-white hover:bg-accent/90"
                            : "border-accent/30 text-accent hover:bg-accent/5"
                        }`}
                      >
                        {savedItems.has(career.id) ? (
                          <>
                            <Check className="mr-2 w-4 h-4" />
                            Saved
                          </>
                        ) : (
                          <>
                            <BookmarkPlus className="mr-2 w-4 h-4" />
                            Save
                          </>
                        )}
                      </Button>
                      <Button 
                        className="flex-1 bg-primary hover:bg-primary/90 text-white"
                      >
                        Learn More
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Study Fields */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-accent" />
              </div>
              <div>
                <h2 className="font-['Montserrat'] font-bold text-3xl text-foreground">
                  📚 Study Recommendations
                </h2>
                <p className="text-foreground/60">Education paths to achieve your goals</p>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {studyFields.map((field, index) => (
                <Card key={field.id} className="border-2 border-border hover:border-accent/30 hover:shadow-lg transition-all">
                  <CardContent className="p-6">
                    <h3 className="font-['Montserrat'] font-semibold text-lg text-foreground mb-4">
                      {field.title}
                    </h3>
                    <div className="space-y-3 mb-4">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-foreground/60">Relevance</span>
                        <Badge className={field.relevance === "High" ? "bg-accent text-white" : "bg-muted text-foreground"}>
                          {field.relevance}
                        </Badge>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-foreground/60">Duration</span>
                        <span className="font-medium text-foreground">{field.duration}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-foreground/60">Available at</span>
                        <span className="font-medium text-foreground">{field.institutions}</span>
                      </div>
                    </div>
                    <Button
                      onClick={() => handleSave(field.id, field.title)}
                      variant="outline"
                      className="w-full border-accent/30 text-accent hover:bg-accent/5"
                    >
                      {savedItems.has(field.id) ? (
                        <>
                          <Check className="mr-2 w-4 h-4" />
                          Saved
                        </>
                      ) : (
                        <>
                          <BookmarkPlus className="mr-2 w-4 h-4" />
                          Save to Dashboard
                        </>
                      )}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Skills to Improve */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-secondary/20 flex items-center justify-center">
                <Wrench className="w-6 h-6 text-foreground" />
              </div>
              <div>
                <h2 className="font-['Montserrat'] font-bold text-3xl text-foreground">
                  🛠 Skills to Improve
                </h2>
                <p className="text-foreground/60">Enhance your expertise with these skills</p>
              </div>
            </div>

            <Card className="border-2 border-border shadow-lg">
              <CardContent className="p-6">
                <div className="space-y-4">
                  {skillsToImprove.map((skill, index) => (
                    <div 
                      key={skill.id}
                      className="flex items-center justify-between p-5 rounded-xl bg-background hover:bg-muted/50 transition-colors border-2 border-border hover:border-primary/30"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-1">
                          <h4 className="font-['Montserrat'] font-semibold text-foreground">
                            {skill.name}
                          </h4>
                          <Badge 
                            variant="outline"
                            className={skill.priority === "High" ? "border-primary text-primary" : "border-border"}
                          >
                            {skill.priority} Priority
                          </Badge>
                        </div>
                        <p className="text-sm text-foreground/60">
                          {skill.courses} courses available
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          onClick={() => handleSave(skill.id, skill.name)}
                          variant="outline"
                          size="sm"
                          className="border-accent/30 text-accent hover:bg-accent/5"
                        >
                          {savedItems.has(skill.id) ? (
                            <Check className="w-4 h-4" />
                          ) : (
                            <BookmarkPlus className="w-4 h-4" />
                          )}
                        </Button>
                        <Button 
                          size="sm"
                          className="bg-primary hover:bg-primary/90 text-white"
                        >
                          View Courses
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Job Suggestions */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <Briefcase className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h2 className="font-['Montserrat'] font-bold text-3xl text-foreground">
                  💼 Job Suggestions
                </h2>
                <p className="text-foreground/60">Current opportunities matching your profile</p>
              </div>
            </div>

            <div className="space-y-4">
              {jobSuggestions.map((job, index) => (
                <Card key={job.id} className="border-2 border-border hover:border-accent/30 hover:shadow-md transition-all">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <h3 className="font-['Montserrat'] font-semibold text-lg text-foreground mb-2">
                          {job.title}
                        </h3>
                        <div className="flex flex-wrap gap-4 text-sm text-foreground/70">
                          <span className="flex items-center gap-1">
                            <Briefcase className="w-4 h-4" />
                            {job.company}
                          </span>
                          <span>{job.location}</span>
                          <Badge variant="outline" className="border-accent/30 text-accent">
                            {job.type}
                          </Badge>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          onClick={() => handleSave(job.id, job.title)}
                          variant="outline"
                          className="border-accent/30 text-accent hover:bg-accent/5"
                        >
                          {savedItems.has(job.id) ? (
                            <>
                              <Check className="mr-2 w-4 h-4" />
                              Saved
                            </>
                          ) : (
                            <>
                              <BookmarkPlus className="mr-2 w-4 h-4" />
                              Save
                            </>
                          )}
                        </Button>
                        <Button className="bg-accent hover:bg-accent/90 text-white">
                          Apply Now
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Bottom Actions */}
          <div className="flex justify-center gap-4 pt-8">
            <Button
              onClick={onBack}
              variant="outline"
              className="border-2 border-primary text-primary hover:bg-primary/5 px-8 py-6"
            >
              <Home className="mr-2 w-5 h-5" />
              Back to Dashboard
            </Button>
            <Button
              onClick={handleExportPDF}
              className="bg-secondary hover:bg-secondary/90 text-foreground px-8 py-6"
            >
              <Download className="mr-2 w-5 h-5" />
              Export Full Report
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
