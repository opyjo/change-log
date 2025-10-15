import type React from "react"
import Link from "next/link"

interface AuthLayoutProps {
  children: React.ReactNode
  title: string
  description: string
}

export function AuthLayout({ children, title, description }: AuthLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Left side - Branding */}
      <div className="hidden md:flex md:w-1/2 bg-secondary/20 p-12 flex-col justify-between relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-accent/10 via-transparent to-transparent" />
        <div className="relative z-10">
          <Link href="/" className="font-bold text-2xl">
            ChangelogWidget
          </Link>
        </div>
        <div className="relative z-10 space-y-4">
          <h2 className="text-4xl font-bold text-balance">Keep your users in the loop</h2>
          <p className="text-xl text-muted-foreground text-balance leading-relaxed">
            Beautiful changelog widgets that your customers will love. Ship updates with confidence.
          </p>
        </div>
      </div>

      {/* Right side - Form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md space-y-8">
          <div className="md:hidden">
            <Link href="/" className="font-bold text-xl">
              ChangelogWidget
            </Link>
          </div>
          <div className="space-y-2">
            <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
            <p className="text-muted-foreground">{description}</p>
          </div>
          {children}
        </div>
      </div>
    </div>
  )
}
