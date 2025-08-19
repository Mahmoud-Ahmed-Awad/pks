import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Users, Clock, Award, Star, Calendar, Target, TrendingUp } from "lucide-react"
import { Header } from "@/components/header"

export default function ProgramsPage() {
  const programs = [
    {
      id: 1,
      title: "Future Leaders Academy",
      description:
        "A comprehensive 6-month leadership development program designed to nurture the next generation of changemakers and innovators.",
      image: "/leadership-development-academy.png",
      category: "Leadership",
      level: "Advanced",
      duration: "6 months",
      participants: 45,
      maxParticipants: 50,
      startDate: "April 2025",
      price: "₹25,000",
      rating: 4.9,
      features: ["Executive mentorship", "Real-world projects", "Global networking", "Leadership certification"],
      outcomes: [
        "Strategic thinking skills",
        "Team management expertise",
        "Public speaking confidence",
        "Innovation mindset",
      ],
    },
    {
      id: 2,
      title: "Digital Marketing Mastery",
      description:
        "Master the art and science of digital marketing with hands-on experience in SEO, social media, content marketing, and analytics.",
      image: "/digital-marketing-mastery.png",
      category: "Marketing",
      level: "Intermediate",
      duration: "4 months",
      participants: 78,
      maxParticipants: 80,
      startDate: "March 2025",
      price: "₹18,000",
      rating: 4.8,
      features: [
        "Industry case studies",
        "Live campaign management",
        "Analytics certification",
        "Portfolio development",
      ],
      outcomes: ["Campaign optimization", "Data-driven decisions", "Brand storytelling", "ROI measurement"],
    },
    {
      id: 3,
      title: "Sustainable Business Innovation",
      description:
        "Learn to build businesses that create positive environmental and social impact while maintaining profitability and growth.",
      image: "/sustainable-business-innovation.png",
      category: "Sustainability",
      level: "Advanced",
      duration: "8 months",
      participants: 32,
      maxParticipants: 40,
      startDate: "May 2025",
      price: "₹35,000",
      rating: 4.9,
      features: ["Impact measurement", "Green financing", "Stakeholder engagement", "Sustainability reporting"],
      outcomes: [
        "ESG framework knowledge",
        "Impact business models",
        "Sustainable operations",
        "Green innovation skills",
      ],
    },
    {
      id: 4,
      title: "Data Science & AI Bootcamp",
      description:
        "Intensive program covering machine learning, data analysis, and AI applications with real industry projects and mentorship.",
      image: "/data-science-ai-bootcamp.png",
      category: "Technology",
      level: "Intermediate",
      duration: "5 months",
      participants: 65,
      maxParticipants: 70,
      startDate: "February 2025",
      price: "₹28,000",
      rating: 4.7,
      features: ["Hands-on projects", "Industry mentors", "Job placement support", "Portfolio building"],
      outcomes: [
        "Machine learning expertise",
        "Data visualization skills",
        "AI model deployment",
        "Statistical analysis",
      ],
    },
    {
      id: 5,
      title: "Social Entrepreneurship Program",
      description:
        "Transform your passion for social change into a sustainable venture that addresses community challenges and creates lasting impact.",
      image: "/social-entrepreneurship-program.png",
      category: "Social Impact",
      level: "Beginner",
      duration: "3 months",
      participants: 28,
      maxParticipants: 35,
      startDate: "June 2025",
      price: "₹15,000",
      rating: 4.8,
      features: ["Impact measurement", "Funding strategies", "Community engagement", "Legal framework"],
      outcomes: ["Social venture creation", "Impact assessment", "Stakeholder management", "Sustainable scaling"],
    },
    {
      id: 6,
      title: "Creative Design Thinking",
      description:
        "Develop innovative problem-solving skills through design thinking methodology, creativity workshops, and collaborative projects.",
      image: "/creative-design-thinking-program.png",
      category: "Design",
      level: "Beginner",
      duration: "3 months",
      participants: 42,
      maxParticipants: 45,
      startDate: "April 2025",
      price: "₹12,000",
      rating: 4.6,
      features: ["Design workshops", "Prototype development", "User research methods", "Innovation frameworks"],
      outcomes: ["Creative problem solving", "User-centered design", "Prototype validation", "Innovation mindset"],
    },
  ]

  const getLevelColor = (level: string) => {
    switch (level) {
      case "Beginner":
        return "bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20"
      case "Intermediate":
        return "bg-yellow-500/10 text-yellow-600 dark:text-yellow-400 border-yellow-500/20"
      case "Advanced":
        return "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20"
      default:
        return "bg-muted text-muted-foreground border-border"
    }
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Leadership":
        return "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20"
      case "Marketing":
        return "bg-pink-500/10 text-pink-600 dark:text-pink-400 border-pink-500/20"
      case "Sustainability":
        return "bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20"
      case "Technology":
        return "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20"
      case "Social Impact":
        return "bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-500/20"
      case "Design":
        return "bg-teal-500/10 text-teal-600 dark:text-teal-400 border-teal-500/20"
      default:
        return "bg-muted text-muted-foreground border-border"
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <Header currentPage="programs" ctaText="Apply Now" ctaHref="/programs" />

      {/* Page Header */}
      <section className="py-20 bg-gradient-to-br from-primary via-primary/90 to-secondary text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.1),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(255,255,255,0.1),transparent_50%)]"></div>
        <div className="container mx-auto px-4 text-center relative">
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-6">Structured Learning Programs</h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto mb-12 leading-relaxed">
            Accelerate your career and personal growth through our intensive, cohort-based programs. Learn from industry
            experts, collaborate with peers, and build skills that matter.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <div className="p-6 rounded-2xl glass-effect">
              <div className="text-3xl font-bold mb-2">15+</div>
              <div className="text-white/80">Active Programs</div>
            </div>
            <div className="p-6 rounded-2xl glass-effect">
              <div className="text-3xl font-bold mb-2">500+</div>
              <div className="text-white/80">Graduates</div>
            </div>
            <div className="p-6 rounded-2xl glass-effect">
              <div className="text-3xl font-bold mb-2">95%</div>
              <div className="text-white/80">Completion Rate</div>
            </div>
            <div className="p-6 rounded-2xl glass-effect">
              <div className="text-3xl font-bold mb-2">4.8★</div>
              <div className="text-white/80">Average Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {programs.map((program) => (
              <Card key={program.id} className="bg-background border-border card-hover group overflow-hidden">
                <div className="relative">
                  <img
                    src={program.image || "/placeholder.svg"}
                    alt={program.title}
                    className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4 flex gap-2">
                    <Badge variant="outline" className={getCategoryColor(program.category)}>
                      {program.category}
                    </Badge>
                    <Badge variant="outline" className={getLevelColor(program.level)}>
                      {program.level}
                    </Badge>
                  </div>
                  <div className="absolute top-4 right-4 bg-background/90 backdrop-blur rounded-full px-3 py-1 flex items-center gap-1 shadow-lg">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-medium text-foreground">{program.rating}</span>
                  </div>
                </div>
                <CardHeader className="pb-4">
                  <CardTitle className="font-serif text-xl group-hover:text-primary transition-colors">
                    {program.title}
                  </CardTitle>
                  <CardDescription className="text-base leading-relaxed">{program.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <div className="p-1 bg-primary/10 rounded">
                        <Clock className="h-4 w-4 text-primary" />
                      </div>
                      <span className="font-medium">{program.duration}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="p-1 bg-primary/10 rounded">
                        <Users className="h-4 w-4 text-primary" />
                      </div>
                      <span className="font-medium">
                        {program.participants}/{program.maxParticipants} enrolled
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="p-1 bg-primary/10 rounded">
                        <Calendar className="h-4 w-4 text-primary" />
                      </div>
                      <span className="font-medium">Starts {program.startDate}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="p-1 bg-primary/10 rounded">
                        <TrendingUp className="h-4 w-4 text-primary" />
                      </div>
                      <span className="font-bold text-primary bg-primary/10 px-2 py-1 rounded">{program.price}</span>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-sm mb-3 text-foreground">Key Features:</h4>
                      <ul className="text-sm text-muted-foreground space-y-2">
                        {program.features.slice(0, 2).map((feature, index) => (
                          <li key={index} className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-gradient-to-r from-primary to-secondary rounded-full" />
                            <span className="font-medium">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-semibold text-sm mb-3 text-foreground">Learning Outcomes:</h4>
                      <ul className="text-sm text-muted-foreground space-y-2">
                        {program.outcomes.slice(0, 2).map((outcome, index) => (
                          <li key={index} className="flex items-center gap-2">
                            <div className="p-0.5 bg-secondary/10 rounded">
                              <Target className="w-3 h-3 text-secondary" />
                            </div>
                            <span className="font-medium">{outcome}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="flex gap-3 pt-4">
                    <Button className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground btn-hover">
                      <Award className="h-4 w-4 mr-2" />
                      Apply Now
                    </Button>
                    <Button variant="outline" className="flex-1 border-border hover:bg-card/50 bg-transparent">
                      Learn More
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-card/30 backdrop-blur">
        <div className="container mx-auto px-4">
          <div className="relative bg-gradient-to-br from-primary via-primary/90 to-secondary rounded-3xl p-12 lg:p-16 text-center overflow-hidden shadow-2xl">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.15),transparent_50%)]"></div>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(255,255,255,0.15),transparent_50%)]"></div>
            <div className="relative">
              <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6 text-white">
                Ready to Transform Your Career?
              </h2>
              <p className="text-xl text-white/90 max-w-2xl mx-auto mb-10 leading-relaxed">
                Join thousands of professionals who have accelerated their growth through our structured learning
                programs. Your journey to excellence starts here.
              </p>
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <Button
                  size="lg"
                  className="bg-white text-primary hover:bg-white/90 btn-hover text-lg px-8 py-4 shadow-lg"
                >
                  Browse All Programs
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-white text-white hover:bg-white hover:text-primary bg-transparent btn-hover text-lg px-8 py-4 shadow-lg"
                >
                  Schedule Consultation
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
