"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  BookOpen,
  Clock,
  Users,
  Star,
  Play,
  CheckCircle,
  Lock,
  Award,
  Download,
  MessageCircle,
  ArrowLeft,
  Menu,
  X,
} from "lucide-react"
import Link from "next/link"
import { ThemeToggle } from "@/components/theme-toggle"
import { useState } from "react"

const courseData = {
  id: 1,
  title: "Digital Marketing Mastery",
  description:
    "Learn modern marketing strategies and tools to grow your business online. This comprehensive course covers everything from social media marketing to email campaigns and analytics.",
  image: "/digital-marketing-course.png",
  rating: 4.8,
  students: 2340,
  duration: "8 weeks",
  level: "Intermediate",
  category: "Marketing",
  price: "$99",
  instructor: {
    name: "Sarah Johnson",
    avatar: "/professional-woman-instructor.png",
    bio: "Digital marketing expert with 10+ years of experience helping businesses grow online.",
    rating: 4.9,
    students: 15000,
  },
  lessons: [
    {
      id: 1,
      title: "Introduction to Digital Marketing",
      duration: "15 min",
      type: "video",
      completed: true,
      locked: false,
    },
    {
      id: 2,
      title: "Understanding Your Target Audience",
      duration: "22 min",
      type: "video",
      completed: true,
      locked: false,
    },
    {
      id: 3,
      title: "Social Media Marketing Fundamentals",
      duration: "28 min",
      type: "video",
      completed: false,
      locked: false,
    },
    {
      id: 4,
      title: "Content Creation Strategies",
      duration: "35 min",
      type: "video",
      completed: false,
      locked: false,
    },
    {
      id: 5,
      title: "Email Marketing Best Practices",
      duration: "25 min",
      type: "video",
      completed: false,
      locked: true,
    },
    {
      id: 6,
      title: "Analytics and Performance Tracking",
      duration: "30 min",
      type: "video",
      completed: false,
      locked: true,
    },
  ],
  progress: 33,
  enrolled: true,
}

export default function CoursePage({ params }: { params: { id: string } }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4">
          {/* Top Navigation Bar */}
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center gap-4">
              <Link href="/" className="flex items-center gap-2">
                <BookOpen className="h-8 w-8 text-primary" />
                <span className="font-serif text-2xl font-bold text-foreground">PKS</span>
              </Link>

              {/* Breadcrumb */}
              <div className="hidden md:flex items-center gap-2 text-sm text-muted-foreground">
                <Link href="/courses" className="hover:text-primary transition-colors">
                  Courses
                </Link>
                <span>/</span>
                <span className="text-foreground font-medium truncate max-w-[200px]">{courseData.title}</span>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-6">
              <Link href="/courses" className="text-foreground hover:text-primary transition-colors">
                All Courses
              </Link>
              <Link href="/dashboard" className="text-foreground hover:text-primary transition-colors">
                My Learning
              </Link>
              <Link href="/blog" className="text-foreground hover:text-primary transition-colors">
                Resources
              </Link>
            </nav>

            <div className="flex items-center gap-3">
              <ThemeToggle />
              <Button
                variant="ghost"
                size="sm"
                className="lg:hidden"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
              <Button className="hidden lg:flex bg-primary hover:bg-primary/90 text-primary-foreground">
                Continue Learning
              </Button>
            </div>
          </div>

          {/* Course Progress Bar */}
          {courseData.enrolled && (
            <div className="pb-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <Badge variant="secondary" className="text-xs">
                    {courseData.level}
                  </Badge>
                  <span className="text-sm font-medium text-foreground">Lesson 2 of {courseData.lessons.length}</span>
                </div>
                <span className="text-sm text-muted-foreground">{courseData.progress}% Complete</span>
              </div>
              <Progress value={courseData.progress} className="h-2" />
            </div>
          )}

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="lg:hidden border-t border-border py-4">
              <nav className="flex flex-col gap-4">
                <Link
                  href="/courses"
                  className="text-foreground hover:text-primary transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  All Courses
                </Link>
                <Link
                  href="/dashboard"
                  className="text-foreground hover:text-primary transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  My Learning
                </Link>
                <Link
                  href="/blog"
                  className="text-foreground hover:text-primary transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Resources
                </Link>
                <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground mt-2">
                  Continue Learning
                </Button>
              </nav>
            </div>
          )}
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Course Hero */}
        <div className="grid lg:grid-cols-3 gap-8 mb-8">
          <div className="lg:col-span-2">
            <div className="mb-4">
              <Link
                href="/courses"
                className="inline-flex items-center gap-2 text-primary hover:text-primary/80 text-sm"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Courses
              </Link>
            </div>
            <div className="mb-6">
              <Badge variant="secondary" className="mb-4">
                {courseData.category}
              </Badge>
              <h1 className="font-serif text-3xl lg:text-4xl font-bold text-foreground mb-4">{courseData.title}</h1>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">{courseData.description}</p>

              <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-medium">{courseData.rating}</span>
                  <span>({courseData.students} students)</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  <span>{courseData.duration}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Play className="h-4 w-4" />
                  <span>{courseData.lessons.length} lessons</span>
                </div>
                <Badge variant="outline">{courseData.level}</Badge>
              </div>
            </div>

            {courseData.enrolled && (
              <div className="bg-card p-4 rounded-lg border border-border mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-card-foreground">Course Progress</span>
                  <span className="text-sm text-muted-foreground">{courseData.progress}% Complete</span>
                </div>
                <Progress value={courseData.progress} className="mb-2" />
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span>2 of 6 lessons completed</span>
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-1">
            <Card className="bg-card border-border sticky top-4">
              <div className="relative">
                <img
                  src={courseData.image || "/placeholder.svg"}
                  alt={courseData.title}
                  className="w-full h-48 object-cover rounded-t-lg"
                />
                <div className="absolute inset-0 bg-black/20 rounded-t-lg flex items-center justify-center">
                  <Button size="lg" className="bg-white/90 hover:bg-white text-black">
                    <Play className="h-5 w-5 mr-2" />
                    Preview Course
                  </Button>
                </div>
              </div>
              <CardContent className="p-6">
                <div className="text-center mb-6">
                  <div className="text-3xl font-bold text-card-foreground mb-2">{courseData.price}</div>
                  <div className="text-sm text-muted-foreground">One-time payment</div>
                </div>

                {courseData.enrolled ? (
                  <div className="space-y-3">
                    <Button className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground">
                      Continue Learning
                    </Button>
                    <Button variant="outline" className="w-full bg-transparent">
                      <Download className="h-4 w-4 mr-2" />
                      Download Resources
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <Button className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground">
                      Enroll Now
                    </Button>
                    <Button variant="outline" className="w-full bg-transparent">
                      Add to Wishlist
                    </Button>
                  </div>
                )}

                <div className="mt-6 pt-6 border-t border-border">
                  <h3 className="font-semibold text-card-foreground mb-3">This course includes:</h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-center gap-2">
                      <Play className="h-4 w-4" />
                      <span>6 hours of video content</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Download className="h-4 w-4" />
                      <span>Downloadable resources</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Award className="h-4 w-4" />
                      <span>Certificate of completion</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <MessageCircle className="h-4 w-4" />
                      <span>Discussion forum access</span>
                    </li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Course Content */}
        <Tabs defaultValue="curriculum" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="curriculum">Curriculum</TabsTrigger>
            <TabsTrigger value="instructor">Instructor</TabsTrigger>
            <TabsTrigger value="reviews">Reviews</TabsTrigger>
          </TabsList>

          <TabsContent value="curriculum" className="mt-6">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-card-foreground">Course Curriculum</CardTitle>
                <CardDescription>
                  {courseData.lessons.length} lessons • {courseData.duration} total duration
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {courseData.lessons.map((lesson, index) => (
                    <div
                      key={lesson.id}
                      className="flex items-center justify-between p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex-shrink-0">
                          {lesson.completed ? (
                            <CheckCircle className="h-5 w-5 text-green-500" />
                          ) : lesson.locked ? (
                            <Lock className="h-5 w-5 text-muted" />
                          ) : (
                            <Play className="h-5 w-5 text-secondary" />
                          )}
                        </div>
                        <div>
                          <div className="font-medium text-card-foreground">{lesson.title}</div>
                          <div className="text-sm text-muted-foreground">{lesson.duration}</div>
                        </div>
                      </div>
                      {!lesson.locked && (
                        <Button variant="ghost" size="sm">
                          {lesson.completed ? "Review" : "Start"}
                        </Button>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="instructor" className="mt-6">
            <Card className="bg-card border-border">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <Avatar className="h-16 w-16">
                    <AvatarImage
                      src={courseData.instructor.avatar || "/placeholder.svg"}
                      alt={courseData.instructor.name}
                    />
                    <AvatarFallback>SJ</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <h3 className="font-serif text-xl font-semibold text-card-foreground mb-2">
                      {courseData.instructor.name}
                    </h3>
                    <p className="text-muted-foreground mb-4">{courseData.instructor.bio}</p>
                    <div className="flex items-center gap-6 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span>{courseData.instructor.rating} instructor rating</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="h-4 w-4" />
                        <span>{courseData.instructor.students.toLocaleString()} students</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reviews" className="mt-6">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-card-foreground">Student Reviews</CardTitle>
                <CardDescription>See what other students are saying about this course</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8 text-muted-foreground">
                  <MessageCircle className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>Reviews will be displayed here once available.</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
