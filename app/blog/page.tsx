import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Calendar, Clock, ArrowRight, TrendingUp } from "lucide-react"
import Link from "next/link"
import { Header } from "@/components/header"

const blogPosts = [
  {
    id: 1,
    title: "The Future of Online Learning: AI and VR Revolution",
    excerpt:
      "Exploring how artificial intelligence and virtual reality are transforming the educational landscape and creating new opportunities for learners worldwide.",
    content: "Full article content here...",
    image: "/futuristic-online-learning.png",
    author: {
      name: "Dr. Sarah Chen",
      avatar: "/professional-woman-instructor.png",
    },
    category: "Technology",
    publishedAt: "2024-12-15",
    readTime: "5 min read",
    featured: true,
    tags: ["AI", "VR", "EdTech", "Future"],
  },
  {
    id: 2,
    title: "Building Inclusive Communities in Digital Learning",
    excerpt:
      "How educational platforms can foster diversity and create welcoming spaces for all learners, regardless of their background or circumstances.",
    content: "Full article content here...",
    image: "/diverse-community-meeting.png",
    author: {
      name: "Maria Rodriguez",
      avatar: "/diverse-user-avatars.png",
    },
    category: "Community",
    publishedAt: "2024-12-12",
    readTime: "7 min read",
    featured: true,
    tags: ["Diversity", "Inclusion", "Community", "Education"],
  },
  {
    id: 3,
    title: "Essential Skills for Tomorrow's Workforce",
    excerpt:
      "The essential skills that will define career success in the rapidly evolving job market and how to develop them through continuous learning.",
    content: "Full article content here...",
    image: "/modern-workplace-training.png",
    author: {
      name: "James Wilson",
      avatar: "/professional-man-instructor.png",
    },
    category: "Career",
    publishedAt: "2024-12-10",
    readTime: "6 min read",
    featured: false,
    tags: ["Skills", "Career", "Workforce", "Development"],
  },
  {
    id: 4,
    title: "The Psychology of Effective Learning",
    excerpt:
      "Understanding how our brains process information and practical strategies to improve retention and comprehension in online learning environments.",
    content: "Full article content here...",
    image: "/brain-learning-psychology.png",
    author: {
      name: "Dr. Emily Foster",
      avatar: "/professional-woman-instructor.png",
    },
    category: "Education",
    publishedAt: "2024-12-08",
    readTime: "8 min read",
    featured: false,
    tags: ["Psychology", "Learning", "Memory", "Education"],
  },
  {
    id: 5,
    title: "Success Stories: From Student to Industry Leader",
    excerpt:
      "Inspiring stories of PKS alumni who transformed their careers through continuous learning and community engagement.",
    content: "Full article content here...",
    image: "/success-story-graduate.png",
    author: {
      name: "Alex Kumar",
      avatar: "/diverse-user-avatars.png",
    },
    category: "Success Stories",
    publishedAt: "2024-12-05",
    readTime: "4 min read",
    featured: false,
    tags: ["Success", "Alumni", "Career", "Inspiration"],
  },
  {
    id: 6,
    title: "Microlearning: The Power of Small Steps",
    excerpt:
      "How breaking down complex topics into bite-sized lessons can improve learning outcomes and fit into busy schedules.",
    content: "Full article content here...",
    image: "/microlearning-mobile-app.png",
    author: {
      name: "Lisa Thompson",
      avatar: "/professional-woman-instructor.png",
    },
    category: "Education",
    publishedAt: "2024-12-03",
    readTime: "5 min read",
    featured: false,
    tags: ["Microlearning", "Productivity", "Learning", "Time Management"],
  },
]

const categories = ["All", "Technology", "Education", "Community", "Career", "Success Stories"]

export default function BlogPage() {
  const featuredPosts = blogPosts.filter((post) => post.featured)
  const regularPosts = blogPosts.filter((post) => !post.featured)

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <Header currentPage="blog" ctaText="Subscribe" ctaHref="/blog" />

      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="text-center mb-16">
          <h1 className="font-serif text-4xl lg:text-5xl font-bold text-foreground mb-6">PKS Blog</h1>
          <p className="text-muted-foreground text-xl max-w-3xl mx-auto">
            Insights, stories, and resources to inspire your learning journey and professional growth.
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-12 space-y-6">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Search articles..."
                className="pl-12 h-12 bg-card/50 backdrop-blur border-2 border-border focus:border-primary rounded-xl shadow-sm focus-ring"
              />
            </div>
            <div className="flex gap-3">
              <Select>
                <SelectTrigger className="w-[140px] h-12 bg-card/50 backdrop-blur border-border focus:border-primary rounded-xl">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent className="bg-card border-border">
                  {categories.map((category) => (
                    <SelectItem key={category} value={category.toLowerCase()}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger className="w-[120px] h-12 bg-card/50 backdrop-blur border-border focus:border-primary rounded-xl">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent className="bg-card border-border">
                  <SelectItem value="newest">Newest</SelectItem>
                  <SelectItem value="oldest">Oldest</SelectItem>
                  <SelectItem value="popular">Most Popular</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Featured Posts */}
        {featuredPosts.length > 0 && (
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2 bg-primary/10 rounded-xl">
                <TrendingUp className="h-6 w-6 text-primary" />
              </div>
              <h2 className="font-serif text-3xl font-bold text-foreground">Featured Articles</h2>
            </div>
            <div className="grid lg:grid-cols-2 gap-8">
              {featuredPosts.map((post) => (
                <Card key={post.id} className="bg-background border-border card-hover group overflow-hidden">
                  <div className="relative">
                    <img
                      src={post.image || "/placeholder.svg"}
                      alt={post.title}
                      className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-primary text-primary-foreground shadow-lg">Featured</Badge>
                    </div>
                  </div>
                  <CardHeader className="pb-4">
                    <div className="flex items-center gap-2 mb-3">
                      <Badge variant="outline" className="text-xs border-primary/20 text-primary">
                        {post.category}
                      </Badge>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          <span>{new Date(post.publishedAt).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          <span>{post.readTime}</span>
                        </div>
                      </div>
                    </div>
                    <CardTitle className="text-foreground text-xl group-hover:text-primary transition-colors">
                      <Link href={`/blog/${post.id}`}>{post.title}</Link>
                    </CardTitle>
                    <CardDescription className="line-clamp-3 text-base leading-relaxed">{post.excerpt}</CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <img
                          src={post.author.avatar || "/placeholder.svg"}
                          alt={post.author.name}
                          className="w-7 h-7 rounded-full ring-2 ring-primary/20"
                        />
                        <span className="text-sm text-muted-foreground font-medium">by {post.author.name}</span>
                      </div>
                      <Link href={`/blog/${post.id}`}>
                        <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80 btn-hover">
                          Read More
                          <ArrowRight className="h-4 w-4 ml-2" />
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* All Posts */}
        <div>
          <h2 className="font-serif text-3xl font-bold text-foreground mb-8">Latest Articles</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {regularPosts.map((post) => (
              <Card key={post.id} className="bg-background border-border card-hover group overflow-hidden">
                <div className="relative">
                  <img
                    src={post.image || "/placeholder.svg"}
                    alt={post.title}
                    className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-secondary text-secondary-foreground shadow-lg">{post.category}</Badge>
                  </div>
                </div>
                <CardHeader className="pb-4">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      <span>{new Date(post.publishedAt).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                  <CardTitle className="text-foreground text-lg group-hover:text-primary transition-colors line-clamp-2">
                    <Link href={`/blog/${post.id}`}>{post.title}</Link>
                  </CardTitle>
                  <CardDescription className="line-clamp-3 leading-relaxed">{post.excerpt}</CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <img
                        src={post.author.avatar || "/placeholder.svg"}
                        alt={post.author.name}
                        className="w-6 h-6 rounded-full ring-2 ring-primary/20"
                      />
                      <span className="text-sm text-muted-foreground font-medium">by {post.author.name}</span>
                    </div>
                    <Link href={`/blog/${post.id}`}>
                      <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80 btn-hover">
                        Read More
                        <ArrowRight className="h-4 w-4 ml-2" />
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Load More */}
        <div className="text-center mt-16">
          <Button
            variant="outline"
            size="lg"
            className="border-2 border-primary text-primary hover:bg-primary/10 bg-transparent btn-hover px-8 py-3 rounded-xl shadow-lg"
          >
            Load More Articles
          </Button>
        </div>

        {/* Newsletter Signup */}
        <div className="mt-20">
          <Card className="bg-card/50 backdrop-blur border-border card-hover">
            <CardContent className="p-12 text-center">
              <h3 className="font-serif text-3xl font-bold text-foreground mb-6">Stay Updated</h3>
              <p className="text-muted-foreground text-lg mb-8 max-w-md mx-auto">
                Get the latest insights and stories delivered to your inbox. Join our community of learners.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <Input
                  placeholder="Enter your email"
                  className="flex-1 h-12 bg-background border-2 border-border focus:border-primary rounded-xl focus-ring"
                />
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground btn-hover h-12 px-6 rounded-xl shadow-lg">
                  Subscribe
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
