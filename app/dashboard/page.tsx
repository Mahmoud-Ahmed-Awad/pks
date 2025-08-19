import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { BookOpen, Clock, Award, TrendingUp, Play, CheckCircle, Calendar, Target, Users } from "lucide-react"
import Link from "next/link"
import { Header } from "@/components/header"

const enrolledCourses = [
  {
    id: 1,
    title: "Digital Marketing Mastery",
    image: "/digital-marketing-course.png",
    progress: 33,
    totalLessons: 6,
    completedLessons: 2,
    nextLesson: "Social Media Marketing Fundamentals",
    instructor: "Sarah Johnson",
  },
  {
    id: 2,
    title: "Web Development Fundamentals",
    image: "/web-development-coding.png",
    progress: 67,
    totalLessons: 36,
    completedLessons: 24,
    nextLesson: "JavaScript Advanced Concepts",
    instructor: "Mike Chen",
  },
  {
    id: 3,
    title: "Leadership & Management",
    image: "/leadership-business-meeting.png",
    progress: 100,
    totalLessons: 18,
    completedLessons: 18,
    nextLesson: "Course Completed",
    instructor: "Dr. Emily Rodriguez",
  },
]

const achievements = [
  {
    title: "First Course Completed",
    description: "Completed your first course",
    icon: Award,
    earned: true,
    date: "Dec 10, 2024",
  },
  {
    title: "Consistent Learner",
    description: "Learned for 7 days straight",
    icon: Calendar,
    earned: true,
    date: "Dec 8, 2024",
  },
  {
    title: "Goal Achiever",
    description: "Reached your monthly learning goal",
    icon: Target,
    earned: false,
    date: null,
  },
  {
    title: "Community Helper",
    description: "Helped 10 fellow students",
    icon: Users,
    earned: false,
    date: null,
  },
]

const recentActivity = [
  {
    type: "lesson_completed",
    title: "Completed: Understanding Your Target Audience",
    course: "Digital Marketing Mastery",
    time: "2 hours ago",
  },
  {
    type: "course_enrolled",
    title: "Enrolled in Web Development Fundamentals",
    course: "Web Development Fundamentals",
    time: "1 day ago",
  },
  {
    type: "certificate_earned",
    title: "Earned certificate for Leadership & Management",
    course: "Leadership & Management",
    time: "3 days ago",
  },
]

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header currentPage="dashboard" showUserProfile={true} />

      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-12 text-center">
          <h1 className="font-serif text-4xl lg:text-5xl font-bold text-foreground mb-4">Welcome back, John!</h1>
          <p className="text-muted-foreground text-xl">Continue your learning journey and track your progress.</p>
        </div>

        {/* Stats Overview */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <Card className="bg-card/50 backdrop-blur border-border card-hover">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground font-medium">Courses Enrolled</p>
                  <p className="text-3xl font-bold text-card-foreground">3</p>
                </div>
                <div className="p-3 bg-primary/10 rounded-xl">
                  <BookOpen className="h-8 w-8 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card/50 backdrop-blur border-border card-hover">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground font-medium">Hours Learned</p>
                  <p className="text-3xl font-bold text-card-foreground">24</p>
                </div>
                <div className="p-3 bg-secondary/10 rounded-xl">
                  <Clock className="h-8 w-8 text-secondary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card/50 backdrop-blur border-border card-hover">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground font-medium">Certificates</p>
                  <p className="text-3xl font-bold text-card-foreground">1</p>
                </div>
                <div className="p-3 bg-primary/10 rounded-xl">
                  <Award className="h-8 w-8 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card/50 backdrop-blur border-border card-hover">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground font-medium">Learning Streak</p>
                  <p className="text-3xl font-bold text-card-foreground">7</p>
                </div>
                <div className="p-3 bg-secondary/10 rounded-xl">
                  <TrendingUp className="h-8 w-8 text-secondary" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Continue Learning */}
            <div>
              <h2 className="font-serif text-3xl font-bold text-foreground mb-8">Continue Learning</h2>
              <div className="space-y-6">
                {enrolledCourses.map((course) => (
                  <Card key={course.id} className="bg-background border-border card-hover">
                    <CardContent className="p-6">
                      <div className="flex gap-6">
                        <img
                          src={course.image || "/placeholder.svg"}
                          alt={course.title}
                          className="w-24 h-24 rounded-xl object-cover flex-shrink-0 shadow-lg"
                        />
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-xl text-card-foreground mb-2">{course.title}</h3>
                          <p className="text-sm text-muted-foreground mb-4 font-medium">by {course.instructor}</p>

                          <div className="flex items-center justify-between mb-4">
                            <span className="text-sm text-muted-foreground">
                              {course.completedLessons} of {course.totalLessons} lessons
                            </span>
                            <span className="text-sm font-bold text-card-foreground bg-primary/10 px-3 py-1 rounded-full">
                              {course.progress}%
                            </span>
                          </div>

                          <Progress value={course.progress} className="mb-4 h-2" />

                          <div className="flex items-center justify-between">
                            <span className="text-sm text-muted-foreground font-medium">Next: {course.nextLesson}</span>
                            <Link href={`/courses/${course.id}`}>
                              <Button
                                size="sm"
                                className="bg-primary hover:bg-primary/90 text-primary-foreground btn-hover shadow-lg"
                              >
                                {course.progress === 100 ? (
                                  <>
                                    <CheckCircle className="h-4 w-4 mr-2" />
                                    Review
                                  </>
                                ) : (
                                  <>
                                    <Play className="h-4 w-4 mr-2" />
                                    Continue
                                  </>
                                )}
                              </Button>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Recent Activity */}
            <div>
              <h2 className="font-serif text-3xl font-bold text-foreground mb-8">Recent Activity</h2>
              <Card className="bg-card/50 backdrop-blur border-border">
                <CardContent className="p-6">
                  <div className="space-y-6">
                    {recentActivity.map((activity, index) => (
                      <div
                        key={index}
                        className="flex items-start gap-4 pb-6 last:pb-0 border-b border-border last:border-0"
                      >
                        <div className="flex-shrink-0 w-3 h-3 bg-gradient-to-r from-primary to-secondary rounded-full mt-2 shadow-lg"></div>
                        <div className="flex-1">
                          <p className="text-card-foreground font-semibold text-base">{activity.title}</p>
                          <p className="text-sm text-muted-foreground font-medium">{activity.course}</p>
                          <p className="text-xs text-muted-foreground mt-2">{activity.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Achievements */}
            <div>
              <h2 className="font-serif text-2xl font-bold text-foreground mb-6">Achievements</h2>
              <div className="space-y-4">
                {achievements.map((achievement, index) => (
                  <Card
                    key={index}
                    className={`bg-card/50 backdrop-blur border-border card-hover ${
                      achievement.earned ? "ring-2 ring-primary/20" : "opacity-60"
                    }`}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-center gap-3">
                        <div
                          className={`p-3 rounded-xl shadow-lg ${achievement.earned ? "bg-primary/10" : "bg-muted/50"}`}
                        >
                          <achievement.icon
                            className={`h-6 w-6 ${achievement.earned ? "text-primary" : "text-muted-foreground"}`}
                          />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-card-foreground">{achievement.title}</h3>
                          <p className="text-sm text-muted-foreground">{achievement.description}</p>
                          {achievement.earned && achievement.date && (
                            <p className="text-xs text-primary mt-1 font-medium">Earned {achievement.date}</p>
                          )}
                        </div>
                        {achievement.earned && <CheckCircle className="h-5 w-5 text-green-500" />}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Learning Goal */}
            <Card className="bg-card/50 backdrop-blur border-border card-hover">
              <CardHeader>
                <CardTitle className="text-card-foreground text-xl">Monthly Goal</CardTitle>
                <CardDescription className="text-base">Complete 20 hours of learning</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground font-medium">Progress</span>
                    <span className="font-bold text-card-foreground bg-primary/10 px-3 py-1 rounded-full">
                      24 / 20 hours
                    </span>
                  </div>
                  <Progress value={100} className="h-3" />
                  <div className="flex items-center gap-2 text-sm p-3 bg-green-50 dark:bg-green-900/20 rounded-xl">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span className="text-green-600 dark:text-green-400 font-medium">Goal achieved!</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
