import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { BookOpen } from "lucide-react"

interface HeaderProps {
  currentPage?: string
  showUserProfile?: boolean
  ctaText?: string
  ctaHref?: string
}

export function Header({
  currentPage = "",
  showUserProfile = false,
  ctaText = "Get Started",
  ctaHref = "/courses",
}: HeaderProps) {
  const isActive = (page: string) => currentPage === page

  return (
    <header className="sticky top-0 z-50 glass-effect border-b border-border/50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 interactive-element">
            <div className="p-3 bg-gradient-to-br from-primary via-primary/90 to-secondary rounded-2xl shadow-strong">
              <BookOpen className="h-7 w-7 text-white" />
            </div>
            <span className="font-serif text-3xl font-bold gradient-text">PKS</span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link
              href="/courses"
              className={`transition-all duration-300 focus-ring rounded-xl px-4 py-3 font-medium interactive-element ${
                isActive("courses")
                  ? "text-primary bg-primary/10 shadow-soft"
                  : "text-foreground hover:text-primary hover:bg-primary/5"
              }`}
            >
              Courses
            </Link>
            <Link
              href="/programs"
              className={`transition-all duration-300 focus-ring rounded-xl px-4 py-3 font-medium interactive-element ${
                isActive("programs")
                  ? "text-primary bg-primary/10 shadow-soft"
                  : "text-foreground hover:text-primary hover:bg-primary/5"
              }`}
            >
              Programs
            </Link>
            <Link
              href="/campaigns"
              className={`transition-all duration-300 focus-ring rounded-xl px-4 py-3 font-medium interactive-element ${
                isActive("campaigns")
                  ? "text-primary bg-primary/10 shadow-soft"
                  : "text-foreground hover:text-primary hover:bg-primary/5"
              }`}
            >
              Campaigns
            </Link>
            <Link
              href="/dashboard"
              className={`transition-all duration-300 focus-ring rounded-xl px-4 py-3 font-medium interactive-element ${
                isActive("dashboard")
                  ? "text-primary bg-primary/10 shadow-soft"
                  : "text-foreground hover:text-primary hover:bg-primary/5"
              }`}
            >
              Dashboard
            </Link>
            <Link
              href="/blog"
              className={`transition-all duration-300 focus-ring rounded-xl px-4 py-3 font-medium interactive-element ${
                isActive("blog")
                  ? "text-primary bg-primary/10 shadow-soft"
                  : "text-foreground hover:text-primary hover:bg-primary/5"
              }`}
            >
              Blog
            </Link>
          </nav>

          <div className="flex items-center gap-4">
            <ThemeToggle />
            {showUserProfile ? (
              <div className="flex items-center gap-3 interactive-element">
                <Avatar className="h-10 w-10 ring-2 ring-primary/30 shadow-medium">
                  <AvatarImage src="/diverse-user-avatars.png" alt="User" />
                  <AvatarFallback className="bg-gradient-to-br from-primary/20 to-secondary/20 text-primary font-bold">
                    JD
                  </AvatarFallback>
                </Avatar>
                <span className="hidden sm:inline text-foreground font-semibold">John Doe</span>
              </div>
            ) : (
              <Button className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-primary-foreground btn-hover shadow-strong font-semibold px-6 py-3 rounded-xl">
                <Link href={ctaHref}>{ctaText}</Link>
              </Button>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
