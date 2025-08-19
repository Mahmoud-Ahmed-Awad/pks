import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Filter, Clock, Users, Star, Play } from "lucide-react"
import Link from "next/link"
import { Header } from "@/components/header"

const courses = [
  {
    id: 1,
    title: "Digital Marketing Mastery",
    description: "Learn modern marketing strategies and tools to grow your business online.",
    image: "/digital-marketing-course.png",
    rating: 4.8,
    students: 2340,
    duration: "8 weeks",
    level: "Intermediate",
    category: "Marketing",
    price: "$99",
    instructor: "Sarah Johnson",
    lessons: 24,
  },
  {
    id: 2,
    title: "Web Development Fundamentals",
    description: "Build responsive websites from scratch using HTML, CSS, and JavaScript.",
    image: "/web-development-coding.png",
    rating: 4.9,
    students: 1890,
    duration: "12 weeks",
    level: "Beginner",
    category: "Technology",
    price: "$149",
    instructor: "Mike Chen",
    lessons: 36,
  },
  {
    id: 3,
    title: "Leadership & Management",
    description: "Develop essential leadership skills for managing teams and projects effectively.",
    image: "/leadership-business-meeting.png",
    rating: 4.7,
    students: 1560,
    duration: "6 weeks",
    level: "Advanced",
    category: "Business",
    price: "$129",
    instructor: "Dr. Emily Rodriguez",
    lessons: 18,
  },
  {
    id: 4,
    title: "Data Science Essentials",
    description: "Master data analysis, visualization, and machine learning fundamentals.",
    image: "/data-science-analytics-charts.png",
    rating: 4.6,
    students: 980,
    duration: "10 weeks",
    level: "Intermediate",
    category: "Technology",
    price: "$179",
    instructor: "Alex Kumar",
    lessons: 30,
  },
  {
    id: 5,
    title: "Creative Writing Workshop",
    description: "Unlock your creativity and develop your writing skills across various genres.",
    image: "/placeholder-e454n.png",
    rating: 4.5,
    students: 750,
    duration: "8 weeks",
    level: "Beginner",
    category: "Arts",
    price: "$89",
    instructor: "Jennifer Adams",
    lessons: 20,
  },
  {
    id: 6,
    title: "Financial Planning & Investment",
    description: "Learn to manage personal finances and make smart investment decisions.",
    image: "/placeholder-rk8q8.png",
    rating: 4.8,
    students: 1200,
    duration: "6 weeks",
    level: "Beginner",
    category: "Finance",
    price: "$119",
    instructor: "Robert Thompson",
    lessons: 16,
  },
]

export default function CoursesPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header currentPage="courses" ctaText="My Learning" ctaHref="/dashboard" />

      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="mb-12 text-center">
          <h1 className="font-serif text-4xl lg:text-5xl font-bold text-foreground mb-6">All Courses</h1>
          <p className="text-muted-foreground text-xl max-w-3xl mx-auto">
            Discover courses that will accelerate your learning and career growth.
          </p>
        </div>

        {/* Filters and Search */}
        <div className="mb-12 space-y-6">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Search courses..."
                className="pl-12 h-12 bg-card/50 backdrop-blur border-2 border-border focus:border-primary rounded-xl shadow-sm focus-ring"
              />
            </div>
            <div className="flex gap-3">
              <Select>
                <SelectTrigger className="w-[140px] h-12 bg-card/50 backdrop-blur border-border focus:border-primary rounded-xl">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent className="bg-card border-border">
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="technology">Technology</SelectItem>
                  <SelectItem value="business">Business</SelectItem>
                  <SelectItem value="marketing">Marketing</SelectItem>
                  <SelectItem value="arts">Arts</SelectItem>
                  <SelectItem value="finance">Finance</SelectItem>
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger className="w-[120px] h-12 bg-card/50 backdrop-blur border-border focus:border-primary rounded-xl">
                  <SelectValue placeholder="Level" />
                </SelectTrigger>
                <SelectContent className="bg-card border-border">
                  <SelectItem value="all">All Levels</SelectItem>
                  <SelectItem value="beginner">Beginner</SelectItem>
                  <SelectItem value="intermediate">Intermediate</SelectItem>
                  <SelectItem value="advanced">Advanced</SelectItem>
                </SelectContent>
              </Select>
              <Button
                variant="outline"
                size="icon"
                className="h-12 w-12 border-border hover:bg-card/50 rounded-xl bg-transparent"
              >
                <Filter className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>

        {/* Course Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course) => (
            <Card key={course.id} className="bg-background border-border card-hover group overflow-hidden">
              <div className="relative">
                <img
                  src={course.image || "/placeholder.svg"}
                  alt={course.title}
                  className="w-full h-52 object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-secondary text-secondary-foreground shadow-lg">{course.category}</Badge>
                </div>
                <div className="absolute top-4 right-4 bg-background/90 backdrop-blur text-foreground px-3 py-1 rounded-full text-sm font-bold shadow-lg">
                  {course.price}
                </div>
              </div>
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between mb-3">
                  <Badge variant="outline" className="text-xs border-primary/20 text-primary">
                    {course.level}
                  </Badge>
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-semibold">{course.rating}</span>
                  </div>
                </div>
                <CardTitle className="text-foreground text-xl group-hover:text-primary transition-colors">
                  {course.title}
                </CardTitle>
                <CardDescription className="text-base leading-relaxed">{course.description}</CardDescription>
                <div className="text-sm text-muted-foreground font-medium">by {course.instructor}</div>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="flex items-center justify-between text-sm text-muted-foreground mb-6">
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    <span>{course.duration}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Play className="h-4 w-4" />
                    <span>{course.lessons} lessons</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    <span>{course.students}</span>
                  </div>
                </div>
                <Link href={`/courses/${course.id}`}>
                  <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground btn-hover">
                    View Course
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-16">
          <Button
            variant="outline"
            size="lg"
            className="border-2 border-primary text-primary hover:bg-primary/10 bg-transparent btn-hover px-8 py-3 rounded-xl shadow-lg"
          >
            Load More Courses
          </Button>
        </div>
      </div>
    </div>
  )
}
