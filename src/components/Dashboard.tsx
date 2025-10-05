import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Progress } from "./ui/progress";
import { Badge } from "./ui/badge";
import { 
  LayoutDashboard, 
  FileText, 
  Trophy, 
  BookmarkIcon, 
  Sparkles,
  ArrowRight,
  GraduationCap,
  Briefcase,
  TrendingUp,
  Home,
  Clock,
  Star
} from "lucide-react";

interface DashboardProps {
  onStartAssessment: () => void;
  onViewResults: () => void;
  onBackToHome: () => void;
}

export function Dashboard({ onStartAssessment, onViewResults, onBackToHome }: DashboardProps) {
  const progressPercentage = 65;

  return (
    <div className="min-h-screen bg-background">
      {/* Top Bar */}
      <header className="bg-white border-b border-border sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-secondary" />
              </div>
              <span className="font-['Montserrat'] font-bold text-xl text-primary">PathWise</span>
            </div>
            <div className="hidden md:block h-6 w-px bg-border"></div>
            <h1 className="hidden md:block font-['Montserrat'] font-semibold text-lg text-foreground">
              Dashboard
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <Button
              onClick={onBackToHome}
              variant="outline"
              className="border-2 border-secondary text-secondary hover:bg-secondary/5"
            >
              <Home className="mr-2 w-4 h-4" />
              Back to Home
            </Button>
            <Avatar className="w-10 h-10">
              <AvatarFallback className="bg-primary text-white">AJ</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-primary text-white p-6 flex flex-col relative min-h-[calc(100vh-73px)]">
          <nav className="space-y-2 flex-1">
            {[
              { icon: LayoutDashboard, label: "Dashboard", active: true, onClick: () => {} },
              { icon: FileText, label: "Assessment", active: false, onClick: onStartAssessment },
              { icon: Trophy, label: "Results", active: false, onClick: onViewResults },
              { icon: BookmarkIcon, label: "Saved", active: false, onClick: () => {} },
            ].map((item, index) => (
              <button
                key={index}
                onClick={item.onClick}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  item.active 
                    ? "bg-secondary/20 text-secondary shadow-lg" 
                    : "text-white/80 hover:bg-white/10 hover:text-white"
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </button>
            ))}
          </nav>

          <div className="mt-8">
            <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm border border-white/20">
              <p className="text-white/80 text-sm mb-2">Need help?</p>
              <Button 
                variant="secondary"
                className="w-full bg-secondary text-foreground hover:bg-secondary/90"
              >
                Contact Support
              </Button>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8 overflow-auto">
          <div className="max-w-6xl mx-auto space-y-8">
            {/* Welcome Message Card */}
            <Card className="border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5">
              <CardContent className="p-8">
                <div className="flex items-start justify-between">
                  <div className="space-y-2">
                    <h2 className="font-['Montserrat'] font-bold text-3xl text-foreground">
                      Welcome Back, Alex! 👋
                    </h2>
                    <p className="text-lg text-foreground/70">
                      Let's continue building your career path and achieving your goals
                    </p>
                  </div>
                  <Badge className="bg-accent text-white px-4 py-2 text-sm">
                    <Star className="w-4 h-4 mr-1" />
                    Premium User
                  </Badge>
                </div>
              </CardContent>
            </Card>

            {/* Progress Tracker & Quick Actions */}
            <div className="grid md:grid-cols-3 gap-6">
              {/* Circular Progress Tracker */}
              <Card className="border-2 border-secondary/20 shadow-lg">
                <CardHeader>
                  <CardTitle className="font-['Montserrat'] text-lg">Profile Completion</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-col items-center">
                    <div className="relative w-40 h-40 mb-4">
                      <svg className="transform -rotate-90 w-40 h-40">
                        <circle
                          cx="80"
                          cy="80"
                          r="70"
                          stroke="currentColor"
                          strokeWidth="12"
                          fill="transparent"
                          className="text-muted"
                        />
                        <circle
                          cx="80"
                          cy="80"
                          r="70"
                          stroke="currentColor"
                          strokeWidth="12"
                          fill="transparent"
                          strokeDasharray={`${2 * Math.PI * 70}`}
                          strokeDashoffset={`${2 * Math.PI * 70 * (1 - progressPercentage / 100)}`}
                          className="text-primary"
                          strokeLinecap="round"
                        />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center">
                          <p className="font-['Montserrat'] font-bold text-4xl text-primary">{progressPercentage}%</p>
                          <p className="text-xs text-foreground/60">Complete</p>
                        </div>
                      </div>
                    </div>
                    <Button
                      onClick={onStartAssessment}
                      className="w-full bg-secondary hover:bg-secondary/90 text-foreground"
                    >
                      Complete Profile
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card className="md:col-span-2 border-2 border-primary/20 shadow-lg">
                <CardHeader>
                  <CardTitle className="font-['Montserrat']">Quick Actions</CardTitle>
                  <CardDescription>Continue your career journey</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <button
                      onClick={onStartAssessment}
                      className="p-6 rounded-xl border-2 border-primary/20 bg-primary/5 hover:bg-primary/10 hover:border-primary/40 transition-all group text-left"
                    >
                      <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                        <FileText className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="font-['Montserrat'] font-semibold text-lg text-foreground mb-2">
                        Continue Assessment
                      </h3>
                      <p className="text-sm text-foreground/60">Complete your profile for better recommendations</p>
                    </button>

                    <button
                      onClick={onViewResults}
                      className="p-6 rounded-xl border-2 border-accent/20 bg-accent/5 hover:bg-accent/10 hover:border-accent/40 transition-all group text-left"
                    >
                      <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                        <Trophy className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="font-['Montserrat'] font-semibold text-lg text-foreground mb-2">
                        View Results
                      </h3>
                      <p className="text-sm text-foreground/60">See your personalized career recommendations</p>
                    </button>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Quick Stats */}
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { 
                  icon: GraduationCap, 
                  label: "Career Options", 
                  value: "12", 
                  color: "bg-primary/10 text-primary",
                  trend: "+3 new",
                  trendUp: true
                },
                { 
                  icon: Briefcase, 
                  label: "Job Matches", 
                  value: "48", 
                  color: "bg-accent/10 text-accent",
                  trend: "+12 this week",
                  trendUp: true
                },
                { 
                  icon: TrendingUp, 
                  label: "Skills to Learn", 
                  value: "8", 
                  color: "bg-secondary/20 text-foreground",
                  trend: "In progress",
                  trendUp: false
                },
              ].map((stat, index) => (
                <Card key={index} className="border border-border shadow-sm hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <p className="text-foreground/60 text-sm mb-2">{stat.label}</p>
                        <p className="font-['Montserrat'] font-bold text-4xl text-foreground mb-2">
                          {stat.value}
                        </p>
                        <div className="flex items-center gap-1">
                          {stat.trendUp && <TrendingUp className="w-4 h-4 text-accent" />}
                          <p className={`text-sm ${stat.trendUp ? 'text-accent' : 'text-foreground/60'}`}>
                            {stat.trend}
                          </p>
                        </div>
                      </div>
                      <div className={`w-14 h-14 rounded-xl ${stat.color} flex items-center justify-center flex-shrink-0`}>
                        <stat.icon className="w-7 h-7" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Latest Recommendations Feed */}
            <Card className="border border-border shadow-sm">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="font-['Montserrat']">Latest Recommendations</CardTitle>
                    <CardDescription>Personalized suggestions based on your profile</CardDescription>
                  </div>
                  <Button variant="outline" className="border-primary/30 text-primary">
                    View All
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    {
                      type: "Career Path",
                      title: "Senior Software Engineer",
                      description: "Based on your current skills and 5 years of experience",
                      match: "95%",
                      time: "2 hours ago",
                      icon: GraduationCap,
                      color: "primary"
                    },
                    {
                      type: "Skill Development",
                      title: "Advanced Machine Learning",
                      description: "Recommended course to advance in Data Science",
                      match: "88%",
                      time: "5 hours ago",
                      icon: TrendingUp,
                      color: "accent"
                    },
                    {
                      type: "Job Opening",
                      title: "Full Stack Developer at TechCorp",
                      description: "Perfect match for your JavaScript and React skills",
                      match: "92%",
                      time: "1 day ago",
                      icon: Briefcase,
                      color: "secondary"
                    }
                  ].map((item, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-4 p-5 rounded-xl border-2 border-border hover:border-primary/30 hover:shadow-md transition-all group cursor-pointer"
                    >
                      <div className={`w-12 h-12 rounded-xl bg-${item.color}/10 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                        <item.icon className={`w-6 h-6 text-${item.color}`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <Badge variant="outline" className="text-xs">
                            {item.type}
                          </Badge>
                          <Badge className="bg-accent text-white text-xs">
                            {item.match} Match
                          </Badge>
                        </div>
                        <h4 className="font-['Montserrat'] font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">
                          {item.title}
                        </h4>
                        <p className="text-sm text-foreground/70 mb-2">
                          {item.description}
                        </p>
                        <div className="flex items-center gap-2 text-xs text-foreground/60">
                          <Clock className="w-3 h-3" />
                          {item.time}
                        </div>
                      </div>
                      <Button
                        size="sm"
                        variant="outline"
                        className="border-primary/30 text-primary hover:bg-primary hover:text-white opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        View
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card className="border border-border">
              <CardHeader>
                <CardTitle className="font-['Montserrat']">Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { 
                      title: "Software Engineering Assessment Completed",
                      time: "2 hours ago",
                      icon: FileText
                    },
                    { 
                      title: "Saved 3 new career recommendations",
                      time: "1 day ago",
                      icon: BookmarkIcon
                    },
                    { 
                      title: "Updated profile information",
                      time: "3 days ago",
                      icon: LayoutDashboard
                    },
                  ].map((activity, index) => (
                    <div 
                      key={index}
                      className="flex items-start gap-4 p-4 rounded-xl hover:bg-muted/50 transition-colors"
                    >
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <activity.icon className="w-5 h-5 text-primary" />
                      </div>
                      <div className="flex-1">
                        <p className="text-foreground font-medium">{activity.title}</p>
                        <p className="text-sm text-foreground/60">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
}
