"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { ThemeToggle } from "@/components/theme-toggle"
import {
  Calendar,
  Clock,
  Share2,
  BookOpen,
  ArrowLeft,
  Heart,
  MessageCircle,
  Bookmark,
  Twitter,
  Facebook,
  Linkedin,
  Home,
  Menu,
  X,
  ChevronRight,
} from "lucide-react"
import Link from "next/link"
import { useState } from "react"

const blogPost = {
  id: 1,
  title: "The Future of Online Learning: AI and VR Revolution",
  content: `
    <p>The landscape of education is undergoing a dramatic transformation, driven by advances in artificial intelligence and virtual reality technologies. As we stand at the threshold of a new era in learning, it's crucial to understand how these technologies are reshaping the way we acquire knowledge and skills.</p>

    <h2>The AI Revolution in Education</h2>
    <p>Artificial intelligence is revolutionizing education by providing personalized learning experiences that adapt to individual student needs. AI-powered systems can analyze learning patterns, identify knowledge gaps, and recommend customized content paths that optimize learning outcomes.</p>

    <p>Key benefits of AI in education include:</p>
    <ul>
      <li><strong>Personalized Learning Paths:</strong> AI algorithms create unique learning journeys for each student based on their strengths, weaknesses, and learning style.</li>
      <li><strong>Intelligent Tutoring:</strong> Virtual tutors provide 24/7 support, answering questions and providing explanations tailored to individual comprehension levels.</li>
      <li><strong>Automated Assessment:</strong> AI can evaluate student work instantly, providing immediate feedback and identifying areas for improvement.</li>
      <li><strong>Predictive Analytics:</strong> Machine learning models can predict student performance and identify at-risk learners before they fall behind.</li>
    </ul>

    <h2>Virtual Reality: Immersive Learning Experiences</h2>
    <p>Virtual reality technology is creating unprecedented opportunities for immersive learning experiences. Students can now explore ancient civilizations, conduct virtual science experiments, or practice complex procedures in risk-free environments.</p>

    <p>VR applications in education include:</p>
    <ul>
      <li><strong>Virtual Field Trips:</strong> Students can visit historical sites, explore the depths of the ocean, or journey through the human body without leaving the classroom.</li>
      <li><strong>Skill Training:</strong> Medical students can perform virtual surgeries, engineering students can build and test structures, and language learners can practice conversations with native speakers.</li>
      <li><strong>Collaborative Spaces:</strong> Virtual classrooms enable students from around the world to collaborate on projects and share experiences in shared digital environments.</li>
    </ul>

    <h2>The Convergence: AI-Powered VR Learning</h2>
    <p>The most exciting developments occur when AI and VR technologies converge. AI-powered VR environments can adapt in real-time to student behavior, creating truly personalized immersive experiences that respond to individual learning needs.</p>

    <p>This convergence enables:</p>
    <ul>
      <li><strong>Adaptive Virtual Environments:</strong> VR worlds that change based on student performance and engagement levels.</li>
      <li><strong>Intelligent Virtual Characters:</strong> AI-driven avatars that can serve as tutors, mentors, or collaborative partners within virtual learning spaces.</li>
      <li><strong>Real-time Performance Analysis:</strong> AI systems that monitor student behavior in VR environments to optimize learning experiences.</li>
    </ul>

    <h2>Challenges and Considerations</h2>
    <p>While the potential is enormous, several challenges must be addressed:</p>
    <ul>
      <li><strong>Accessibility:</strong> Ensuring that advanced technologies are available to all learners, regardless of economic background.</li>
      <li><strong>Privacy and Ethics:</strong> Protecting student data and ensuring ethical use of AI in educational settings.</li>
      <li><strong>Teacher Training:</strong> Preparing educators to effectively integrate these technologies into their teaching practices.</li>
      <li><strong>Content Quality:</strong> Developing high-quality educational content that leverages these technologies effectively.</li>
    </ul>

    <h2>Looking Ahead</h2>
    <p>As we look to the future, it's clear that AI and VR will play increasingly important roles in education. The key to success will be thoughtful implementation that prioritizes learning outcomes while addressing the challenges that come with technological advancement.</p>

    <p>Educational institutions, technology companies, and policymakers must work together to ensure that these powerful tools are used to create more equitable, effective, and engaging learning experiences for all students.</p>

    <p>The future of online learning is bright, and we're just beginning to scratch the surface of what's possible when human creativity meets technological innovation.</p>
  `,
  excerpt:
    "Exploring how artificial intelligence and virtual reality are transforming the educational landscape and creating new opportunities for learners worldwide.",
  image: "/futuristic-online-learning.png",
  author: {
    name: "Dr. Sarah Chen",
    avatar: "/professional-woman-instructor.png",
    bio: "Dr. Sarah Chen is a leading researcher in educational technology with over 15 years of experience in AI and VR applications in learning environments.",
    title: "EdTech Research Director",
  },
  category: "Technology",
  publishedAt: "2024-12-15",
  readTime: "5 min read",
  tags: ["AI", "VR", "EdTech", "Future"],
  likes: 127,
  comments: 23,
  shares: 45,
}

const relatedPosts = [
  {
    id: 2,
    title: "Building Inclusive Communities in Digital Learning",
    image: "/diverse-community-meeting.png",
    category: "Community",
    readTime: "7 min read",
  },
  {
    id: 3,
    title: "Essential Skills for Tomorrow's Workforce",
    image: "/modern-workplace-training.png",
    category: "Career",
    readTime: "6 min read",
  },
  {
    id: 4,
    title: "The Psychology of Effective Learning",
    image: "/brain-learning-psychology.png",
    category: "Education",
    readTime: "8 min read",
  },
]

export default function BlogPostPage({ params }: { params: { id: string } }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            {/* Logo and Brand */}
            <Link href="/" className="flex items-center gap-2">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary rounded-lg blur-sm opacity-75"></div>
                <div className="relative bg-gradient-to-r from-primary to-secondary p-2 rounded-lg">
                  <BookOpen className="h-6 w-6 text-white" />
                </div>
              </div>
              <span className="font-serif text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                PKS
              </span>
            </Link>

            {/* Breadcrumb Navigation */}
            <div className="hidden lg:flex items-center gap-2 text-sm text-muted-foreground">
              <Link href="/" className="hover:text-foreground transition-colors">
                <Home className="h-4 w-4" />
              </Link>
              <ChevronRight className="h-4 w-4" />
              <Link href="/blog" className="hover:text-foreground transition-colors">
                Blog
              </Link>
              <ChevronRight className="h-4 w-4" />
              <span className="text-foreground font-medium">Article</span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-6">
              <Link href="/courses" className="text-muted-foreground hover:text-primary transition-colors font-medium">
                Courses
              </Link>
              <Link href="/programs" className="text-muted-foreground hover:text-primary transition-colors font-medium">
                Programs
              </Link>
              <Link
                href="/campaigns"
                className="text-muted-foreground hover:text-primary transition-colors font-medium"
              >
                Campaigns
              </Link>
              <Link
                href="/dashboard"
                className="text-muted-foreground hover:text-primary transition-colors font-medium"
              >
                Dashboard
              </Link>
              <Link href="/blog" className="text-primary font-semibold">
                Blog
              </Link>
            </nav>

            {/* Right Side Actions */}
            <div className="flex items-center gap-3">
              {/* Quick Actions */}
              <div className="hidden sm:flex items-center gap-2">
                <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-primary">
                  <Bookmark className="h-4 w-4 mr-2" />
                  Save
                </Button>
                <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-primary">
                  <Share2 className="h-4 w-4 mr-2" />
                  Share
                </Button>
              </div>

              <ThemeToggle />

              <Button className="hidden sm:inline-flex bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white font-medium">
                Subscribe
              </Button>

              {/* Mobile Menu Button */}
              <Button
                variant="ghost"
                size="sm"
                className="md:hidden"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <div className="md:hidden mt-4 pb-4 border-t border-border">
              <nav className="flex flex-col gap-3 pt-4">
                <Link
                  href="/courses"
                  className="text-muted-foreground hover:text-primary transition-colors font-medium"
                >
                  Courses
                </Link>
                <Link
                  href="/programs"
                  className="text-muted-foreground hover:text-primary transition-colors font-medium"
                >
                  Programs
                </Link>
                <Link
                  href="/campaigns"
                  className="text-muted-foreground hover:text-primary transition-colors font-medium"
                >
                  Campaigns
                </Link>
                <Link
                  href="/dashboard"
                  className="text-muted-foreground hover:text-primary transition-colors font-medium"
                >
                  Dashboard
                </Link>
                <Link href="/blog" className="text-primary font-semibold">
                  Blog
                </Link>
                <div className="flex items-center gap-2 pt-2">
                  <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-primary">
                    <Bookmark className="h-4 w-4 mr-2" />
                    Save
                  </Button>
                  <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-primary">
                    <Share2 className="h-4 w-4 mr-2" />
                    Share
                  </Button>
                </div>
                <Button className="mt-2 bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white font-medium">
                  Subscribe
                </Button>
              </nav>
            </div>
          )}
        </div>
      </header>

      <article className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Back Navigation */}
        <div className="mb-6">
          <Link href="/blog" className="inline-flex items-center gap-2 text-secondary hover:text-secondary/80 text-sm">
            <ArrowLeft className="h-4 w-4" />
            Back to Blog
          </Link>
        </div>

        {/* Article Header */}
        <header className="mb-8">
          <div className="mb-4">
            <Badge variant="secondary" className="mb-4">
              {blogPost.category}
            </Badge>
            <h1 className="font-serif text-3xl lg:text-4xl font-bold text-foreground mb-4">{blogPost.title}</h1>
            <p className="text-muted text-lg leading-relaxed">{blogPost.excerpt}</p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
            <div className="flex items-center gap-4">
              <Avatar className="h-12 w-12">
                <AvatarImage src={blogPost.author.avatar || "/placeholder.svg"} alt={blogPost.author.name} />
                <AvatarFallback>SC</AvatarFallback>
              </Avatar>
              <div>
                <div className="font-medium text-foreground">{blogPost.author.name}</div>
                <div className="text-sm text-muted">{blogPost.author.title}</div>
              </div>
            </div>
            <div className="flex items-center gap-4 text-sm text-muted">
              <div className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                <span>{new Date(blogPost.publishedAt).toLocaleDateString()}</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                <span>{blogPost.readTime}</span>
              </div>
            </div>
          </div>

          {/* Social Actions */}
          <div className="flex items-center justify-between py-4 border-y border-border">
            <div className="flex items-center gap-6">
              <Button variant="ghost" size="sm" className="text-muted hover:text-secondary">
                <Heart className="h-4 w-4 mr-2" />
                {blogPost.likes}
              </Button>
              <Button variant="ghost" size="sm" className="text-muted hover:text-secondary">
                <MessageCircle className="h-4 w-4 mr-2" />
                {blogPost.comments}
              </Button>
              <Button variant="ghost" size="sm" className="text-muted hover:text-secondary">
                <Bookmark className="h-4 w-4 mr-2" />
                Save
              </Button>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted mr-2">Share:</span>
              <Button variant="ghost" size="sm" className="text-muted hover:text-secondary">
                <Twitter className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" className="text-muted hover:text-secondary">
                <Facebook className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" className="text-muted hover:text-secondary">
                <Linkedin className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" className="text-muted hover:text-secondary">
                <Share2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </header>

        {/* Featured Image */}
        <div className="mb-8">
          <img
            src={blogPost.image || "/placeholder.svg"}
            alt={blogPost.title}
            className="w-full h-64 lg:h-96 object-cover rounded-lg"
          />
        </div>

        {/* Article Content */}
        <div className="prose prose-lg max-w-none mb-8">
          <div className="text-foreground leading-relaxed" dangerouslySetInnerHTML={{ __html: blogPost.content }} />
        </div>

        {/* Tags */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-2">
            {blogPost.tags.map((tag) => (
              <Badge key={tag} variant="outline" className="text-xs">
                #{tag}
              </Badge>
            ))}
          </div>
        </div>

        <Separator className="my-8" />

        {/* Author Bio */}
        <div className="mb-8">
          <Card className="bg-card border-border">
            <CardContent className="p-6">
              <div className="flex gap-4">
                <Avatar className="h-16 w-16 flex-shrink-0">
                  <AvatarImage src={blogPost.author.avatar || "/placeholder.svg"} alt={blogPost.author.name} />
                  <AvatarFallback>SC</AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="font-serif text-xl font-semibold text-card-foreground mb-1">{blogPost.author.name}</h3>
                  <p className="text-sm text-muted mb-2">{blogPost.author.title}</p>
                  <p className="text-muted">{blogPost.author.bio}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Related Posts */}
        <div>
          <h2 className="font-serif text-2xl font-bold text-foreground mb-6">Related Articles</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {relatedPosts.map((post) => (
              <Card key={post.id} className="bg-card border-border hover:shadow-lg transition-shadow">
                <div className="relative">
                  <img
                    src={post.image || "/placeholder.svg"}
                    alt={post.title}
                    className="w-full h-40 object-cover rounded-t-lg"
                  />
                  <div className="absolute top-3 left-3">
                    <Badge variant="secondary" className="bg-background/90 text-foreground text-xs">
                      {post.category}
                    </Badge>
                  </div>
                </div>
                <CardContent className="p-4">
                  <h3 className="font-semibold text-card-foreground mb-2 line-clamp-2 hover:text-secondary transition-colors">
                    <Link href={`/blog/${post.id}`}>{post.title}</Link>
                  </h3>
                  <div className="flex items-center gap-1 text-sm text-muted">
                    <Clock className="h-3 w-3" />
                    <span>{post.readTime}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </article>
    </div>
  )
}
