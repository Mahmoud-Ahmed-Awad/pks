import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Search, BookOpen, Users, Award, ArrowRight, Star, Play, TrendingUp, Globe, Zap } from "lucide-react"
import { Header } from "@/components/header"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <Header currentPage="" ctaText="Get Started" ctaHref="/courses" />

      {/* Hero Section */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-secondary/10"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(5,150,105,0.15),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(16,185,129,0.15),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(5,150,105,0.05)_50%,transparent_75%)]"></div>

        <div className="container mx-auto px-4 relative">
          <div className="max-w-5xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 glass-effect text-primary px-6 py-3 rounded-full text-sm font-medium mb-8 shadow-lg">
              <Zap className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              <span>Join 10,000+ Active Learners</span>
            </div>

            <h1 className="font-serif text-5xl lg:text-7xl font-bold text-foreground mb-8 leading-tight">
              Empower Your <span className="gradient-text">Learning Journey</span>
            </h1>

            <p className="text-xl lg:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed">
              Join PKS - Path to Knowledge Society, where education meets community impact. Discover courses, connect
              with learners, and contribute to meaningful initiatives.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto mb-12">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  placeholder="Search courses..."
                  className="pl-12 h-14 bg-card/50 backdrop-blur border-2 border-border focus:border-primary text-lg rounded-xl shadow-lg focus-ring"
                />
              </div>
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground btn-hover h-14 px-8 rounded-xl shadow-lg"
              >
                Explore
              </Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-2xl mx-auto">
              <div className="flex flex-col items-center gap-3 p-6 rounded-2xl glass-effect card-hover">
                <div className="p-4 bg-gradient-to-br from-primary to-primary/80 rounded-2xl shadow-lg">
                  <Users className="h-8 w-8 text-white" />
                </div>
                <div className="text-3xl font-bold text-foreground">10,000+</div>
                <div className="text-sm text-muted-foreground font-medium">Active Learners</div>
              </div>
              <div className="flex flex-col items-center gap-3 p-6 rounded-2xl glass-effect card-hover">
                <div className="p-4 bg-gradient-to-br from-secondary to-secondary/80 rounded-2xl shadow-lg">
                  <BookOpen className="h-8 w-8 text-white" />
                </div>
                <div className="text-3xl font-bold text-foreground">500+</div>
                <div className="text-sm text-muted-foreground font-medium">Expert Courses</div>
              </div>
              <div className="flex flex-col items-center gap-3 p-6 rounded-2xl glass-effect card-hover">
                <div className="p-4 bg-gradient-to-br from-primary to-secondary rounded-2xl shadow-lg">
                  <Award className="h-8 w-8 text-white" />
                </div>
                <div className="text-3xl font-bold text-foreground">95%</div>
                <div className="text-sm text-muted-foreground font-medium">Success Rate</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section id="courses" className="py-20 bg-card/30 backdrop-blur">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl lg:text-5xl font-bold text-card-foreground mb-6">Featured Courses</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Discover our most popular courses designed to accelerate your learning and career growth.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Digital Marketing Mastery",
                description: "Learn modern marketing strategies and tools to grow your business online.",
                image: "/digital-marketing-course.png",
                rating: 4.8,
                students: 2340,
                duration: "8 weeks",
                level: "Intermediate",
                price: "$99",
              },
              {
                title: "Web Development Fundamentals",
                description: "Build responsive websites from scratch using HTML, CSS, and JavaScript.",
                image: "/web-development-coding.png",
                rating: 4.9,
                students: 1890,
                duration: "12 weeks",
                level: "Beginner",
                price: "$149",
              },
              {
                title: "Leadership & Management",
                description: "Develop essential leadership skills for managing teams and projects effectively.",
                image: "/leadership-business-meeting.png",
                rating: 4.7,
                students: 1560,
                duration: "6 weeks",
                level: "Advanced",
                price: "$199",
              },
            ].map((course, index) => (
              <Card key={index} className="bg-background border-border card-hover group overflow-hidden">
                <div className="relative">
                  <img
                    src={course.image || "/placeholder.svg"}
                    alt={course.title}
                    className="w-full h-52 object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4 bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-sm font-medium">
                    {course.level}
                  </div>
                  <div className="absolute top-4 right-4 bg-background/90 backdrop-blur text-foreground px-3 py-1 rounded-full text-sm font-bold">
                    {course.price}
                  </div>
                </div>
                <CardHeader className="pb-4">
                  <CardTitle className="text-foreground text-xl group-hover:text-primary transition-colors">
                    {course.title}
                  </CardTitle>
                  <CardDescription className="text-base leading-relaxed">{course.description}</CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-semibold">{course.rating}</span>
                      <span className="text-sm text-muted-foreground">({course.students})</span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span>{course.duration}</span>
                    </div>
                  </div>
                  <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground btn-hover">
                    <Play className="h-4 w-4 mr-2" />
                    Start Learning
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Community Initiatives */}
      <section id="community" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl lg:text-5xl font-bold text-foreground mb-6">Community Impact</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Together, we're building a society where knowledge creates positive change in communities worldwide.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="absolute -inset-6 bg-gradient-to-r from-primary/30 to-secondary/30 rounded-3xl blur-2xl"></div>
              <img
                src="/diverse-students-learning.png"
                alt="Community learning"
                className="relative rounded-3xl shadow-2xl w-full border border-border/50"
              />
            </div>

            <div className="space-y-8">
              <div className="flex gap-6 group p-6 rounded-2xl hover:bg-card/50 transition-all duration-300">
                <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-primary to-primary/80 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg">
                  <Globe className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-foreground mb-3">Global Learning Network</h3>
                  <p className="text-muted-foreground text-lg leading-relaxed">
                    Connect with learners from over 50 countries, sharing knowledge and cultural perspectives.
                  </p>
                </div>
              </div>

              <div className="flex gap-6 group p-6 rounded-2xl hover:bg-card/50 transition-all duration-300">
                <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-secondary to-secondary/80 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg">
                  <TrendingUp className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-foreground mb-3">Skill-Based Volunteering</h3>
                  <p className="text-muted-foreground text-lg leading-relaxed">
                    Apply your newly acquired skills to real-world projects that make a difference in communities.
                  </p>
                </div>
              </div>

              <div className="flex gap-6 group p-6 rounded-2xl hover:bg-card/50 transition-all duration-300">
                <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg">
                  <BookOpen className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-foreground mb-3">Knowledge Sharing</h3>
                  <p className="text-muted-foreground text-lg leading-relaxed">
                    Contribute to our growing library of resources and help others on their learning journey.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Highlights */}
      <section id="blog" className="py-16 bg-card/30 backdrop-blur">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-card-foreground mb-4">Latest Insights</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Stay updated with the latest trends in education, technology, and community development.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "The Future of Online Learning",
                excerpt:
                  "Exploring how AI and VR are transforming the educational landscape and creating new opportunities for learners.",
                image: "/futuristic-online-learning.png",
                date: "Dec 15, 2024",
                readTime: "5 min read",
              },
              {
                title: "Building Inclusive Communities",
                excerpt: "How educational platforms can foster diversity and create welcoming spaces for all learners.",
                image: "/diverse-community-meeting.png",
                date: "Dec 12, 2024",
                readTime: "7 min read",
              },
              {
                title: "Skills for Tomorrow's Workforce",
                excerpt: "The essential skills that will define career success in the rapidly evolving job market.",
                image: "/modern-workplace-training.png",
                date: "Dec 10, 2024",
                readTime: "6 min read",
              },
            ].map((post, index) => (
              <Card key={index} className="bg-background border-border hover:shadow-lg transition-shadow">
                <img
                  src={post.image || "/placeholder.svg"}
                  alt={post.title}
                  className="w-full h-48 object-cover rounded-t-lg"
                />
                <CardHeader>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                    <span>{post.date}</span>
                    <span>•</span>
                    <span>{post.readTime}</span>
                  </div>
                  <CardTitle className="text-foreground">{post.title}</CardTitle>
                  <CardDescription>{post.excerpt}</CardDescription>
                </CardHeader>
                <CardContent>
                  <a href={`/blog/${index + 1}`}>
                    <Button variant="ghost" className="text-secondary hover:text-secondary/80 p-0">
                      Read More
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Button>
                  </a>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="relative bg-gradient-to-br from-primary via-primary/90 to-secondary rounded-3xl p-12 lg:p-16 text-center overflow-hidden shadow-2xl">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.15),transparent_50%)]"></div>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(255,255,255,0.15),transparent_50%)]"></div>
            <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.05)_50%,transparent_75%)]"></div>

            <div className="relative">
              <h2 className="font-serif text-4xl lg:text-5xl font-bold text-white mb-6">
                Ready to Start Your Journey?
              </h2>
              <p className="text-white/90 text-xl mb-10 max-w-3xl mx-auto leading-relaxed">
                Join thousands of learners who are already transforming their lives through education and community
                engagement.
              </p>
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <Button
                  size="lg"
                  className="bg-white text-primary hover:bg-white/90 btn-hover text-lg px-8 py-4 shadow-lg"
                >
                  Browse Courses
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-white text-white hover:bg-white hover:text-primary bg-transparent btn-hover text-lg px-8 py-4 shadow-lg"
                >
                  Join Community
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card/50 backdrop-blur border-t border-border py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <BookOpen className="h-6 w-6 text-secondary" />
                <span className="font-serif text-xl font-bold text-card-foreground">PKS</span>
              </div>
              <p className="text-muted-foreground mb-4">
                Empowering learners worldwide through quality education and community initiatives.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-card-foreground mb-4">Learn</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-secondary transition-colors">
                    Browse Courses
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-secondary transition-colors">
                    Certifications
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-secondary transition-colors">
                    Learning Paths
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-secondary transition-colors">
                    Free Resources
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-card-foreground mb-4">Community</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-secondary transition-colors">
                    Discussion Forums
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-secondary transition-colors">
                    Study Groups
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-secondary transition-colors">
                    Events
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-secondary transition-colors">
                    Mentorship
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-card-foreground mb-4">Support</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-secondary transition-colors">
                    Help Center
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-secondary transition-colors">
                    Contact Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-secondary transition-colors">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-secondary transition-colors">
                    Terms of Service
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border mt-8 pt-8 text-center text-muted-foreground">
            <p>&copy; 2024 PKS - Path to Knowledge Society. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
