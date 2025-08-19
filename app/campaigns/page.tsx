import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Heart, Users, Target, Calendar, MapPin } from "lucide-react"
import { Header } from "@/components/header"

export default function CampaignsPage() {
  const campaigns = [
    {
      id: 1,
      title: "Digital Literacy for Rural Communities",
      description:
        "Bringing essential digital skills to underserved rural areas through mobile learning units and community workshops.",
      image: "/rural-digital-learning.png",
      category: "Education",
      status: "Active",
      raised: 45000,
      goal: 75000,
      supporters: 234,
      location: "Rural Maharashtra, India",
      endDate: "March 2025",
      impact: "500+ families trained",
    },
    {
      id: 2,
      title: "Women in Tech Leadership Program",
      description:
        "Empowering women to take leadership roles in technology through mentorship, training, and networking opportunities.",
      image: "/women-tech-leaders.png",
      category: "Empowerment",
      status: "Active",
      raised: 32000,
      goal: 50000,
      supporters: 189,
      location: "Multiple Cities",
      endDate: "June 2025",
      impact: "150+ women mentored",
    },
    {
      id: 3,
      title: "Clean Water & Education Initiative",
      description:
        "Providing clean water access and educational resources to remote communities, creating sustainable learning environments.",
      image: "/clean-water-education.png",
      category: "Sustainability",
      status: "Funded",
      raised: 100000,
      goal: 100000,
      supporters: 456,
      location: "East Africa",
      endDate: "Completed",
      impact: "10 schools, 2000+ students",
    },
    {
      id: 4,
      title: "Youth Entrepreneurship Bootcamp",
      description:
        "Supporting young entrepreneurs with business skills, funding opportunities, and mentorship to start their own ventures.",
      image: "/youth-entrepreneurship-bootcamp.png",
      category: "Business",
      status: "Active",
      raised: 18500,
      goal: 40000,
      supporters: 92,
      location: "Urban Centers",
      endDate: "August 2025",
      impact: "50+ startups launched",
    },
    {
      id: 5,
      title: "Mental Health Awareness Campaign",
      description:
        "Breaking stigma and providing mental health resources and support systems for students and young professionals.",
      image: "/mental-health-awareness.png",
      category: "Health",
      status: "Planning",
      raised: 8200,
      goal: 25000,
      supporters: 67,
      location: "Nationwide",
      endDate: "December 2025",
      impact: "1000+ people reached",
    },
    {
      id: 6,
      title: "Green Skills Training Initiative",
      description:
        "Training individuals in renewable energy, sustainable agriculture, and environmental conservation practices.",
      image: "/green-skills-renewable-energy-training.png",
      category: "Environment",
      status: "Active",
      raised: 28000,
      goal: 60000,
      supporters: 156,
      location: "Coastal Regions",
      endDate: "September 2025",
      impact: "300+ green jobs created",
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active":
        return "bg-primary/10 text-primary border-primary/20"
      case "Funded":
        return "bg-secondary/10 text-secondary border-secondary/20"
      case "Planning":
        return "bg-yellow-500/10 text-yellow-600 dark:text-yellow-400 border-yellow-500/20"
      default:
        return "bg-muted text-muted-foreground border-border"
    }
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Education":
        return "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20"
      case "Empowerment":
        return "bg-pink-500/10 text-pink-600 dark:text-pink-400 border-pink-500/20"
      case "Sustainability":
        return "bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20"
      case "Business":
        return "bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-500/20"
      case "Health":
        return "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20"
      case "Environment":
        return "bg-teal-500/10 text-teal-600 dark:text-teal-400 border-teal-500/20"
      default:
        return "bg-muted text-muted-foreground border-border"
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <Header currentPage="campaigns" ctaText="Support a Cause" ctaHref="/campaigns" />

      {/* Page Header */}
      <section className="py-20 bg-gradient-to-br from-primary via-primary/90 to-secondary text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.1),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(255,255,255,0.1),transparent_50%)]"></div>
        <div className="container mx-auto px-4 text-center relative">
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-6">Campaigns & Initiatives</h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto mb-12 leading-relaxed">
            Join our mission to create positive change through education, empowerment, and community impact. Support
            campaigns that are transforming lives and building a better future for all.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <div className="p-6 rounded-2xl glass-effect">
              <div className="text-3xl font-bold mb-2">50+</div>
              <div className="text-white/80">Active Campaigns</div>
            </div>
            <div className="p-6 rounded-2xl glass-effect">
              <div className="text-3xl font-bold mb-2">₹2.5M+</div>
              <div className="text-white/80">Funds Raised</div>
            </div>
            <div className="p-6 rounded-2xl glass-effect">
              <div className="text-3xl font-bold mb-2">10K+</div>
              <div className="text-white/80">Lives Impacted</div>
            </div>
            <div className="p-6 rounded-2xl glass-effect">
              <div className="text-3xl font-bold mb-2">1.2K+</div>
              <div className="text-white/80">Supporters</div>
            </div>
          </div>
        </div>
      </section>

      {/* Campaigns Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {campaigns.map((campaign) => (
              <Card key={campaign.id} className="bg-background border-border card-hover group overflow-hidden">
                <div className="relative">
                  <img
                    src={campaign.image || "/placeholder.svg"}
                    alt={campaign.title}
                    className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4 flex gap-2">
                    <Badge variant="outline" className={getCategoryColor(campaign.category)}>
                      {campaign.category}
                    </Badge>
                    <Badge variant="outline" className={getStatusColor(campaign.status)}>
                      {campaign.status}
                    </Badge>
                  </div>
                </div>
                <CardHeader className="pb-4">
                  <CardTitle className="font-serif text-xl group-hover:text-primary transition-colors">
                    {campaign.title}
                  </CardTitle>
                  <CardDescription className="text-base leading-relaxed">{campaign.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground font-medium">Progress</span>
                      <span className="font-bold text-foreground bg-primary/10 px-3 py-1 rounded-full">
                        ₹{campaign.raised.toLocaleString()} / ₹{campaign.goal.toLocaleString()}
                      </span>
                    </div>
                    <Progress value={(campaign.raised / campaign.goal) * 100} className="h-3" />
                    <div className="text-sm text-muted-foreground font-medium">
                      {Math.round((campaign.raised / campaign.goal) * 100)}% funded
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <div className="p-1 bg-primary/10 rounded">
                        <Users className="h-4 w-4 text-primary" />
                      </div>
                      <span className="font-medium">{campaign.supporters} supporters</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="p-1 bg-primary/10 rounded">
                        <MapPin className="h-4 w-4 text-primary" />
                      </div>
                      <span className="font-medium">{campaign.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="p-1 bg-primary/10 rounded">
                        <Calendar className="h-4 w-4 text-primary" />
                      </div>
                      <span className="font-medium">{campaign.endDate}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="p-1 bg-primary/10 rounded">
                        <Target className="h-4 w-4 text-primary" />
                      </div>
                      <span className="font-medium">{campaign.impact}</span>
                    </div>
                  </div>

                  <div className="flex gap-3 pt-4">
                    <Button className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground btn-hover">
                      <Heart className="h-4 w-4 mr-2" />
                      Support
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
              <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6 text-white">Start Your Own Campaign</h2>
              <p className="text-xl text-white/90 max-w-2xl mx-auto mb-10 leading-relaxed">
                Have an idea that can create positive impact? Launch your own campaign and rally the community around
                your cause.
              </p>
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <Button
                  size="lg"
                  className="bg-white text-primary hover:bg-white/90 btn-hover text-lg px-8 py-4 shadow-lg"
                >
                  Launch Campaign
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-white text-white hover:bg-white hover:text-primary bg-transparent btn-hover text-lg px-8 py-4 shadow-lg"
                >
                  Learn How It Works
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
