import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"
import Link from "next/link"

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background gradient effect */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-accent/20 via-background to-background" />

      <div className="container mx-auto max-w-7xl relative z-10 px-4 md:px-6">
        <div className="flex flex-col items-center text-center space-y-8 max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/50 border border-border backdrop-blur-sm">
            <Sparkles className="w-4 h-4 text-accent" />
            <span className="text-sm text-muted-foreground">Keep your users informed</span>
          </div>

          {/* Main heading */}
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-balance">
            The complete platform for <span className="text-accent">product updates</span>
          </h1>

          {/* Subheading */}
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl text-balance leading-relaxed">
            Beautiful changelog widgets that keep your customers engaged. Embed in seconds, customize everything, and
            track engagement.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Button size="lg" className="text-base" asChild>
              <Link href="/signup">
                Get started free
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="text-base bg-transparent" asChild>
              <Link href="#demo">View demo</Link>
            </Button>
          </div>

          {/* Social proof */}
          <div className="pt-8 flex flex-col items-center gap-4">
            <p className="text-sm text-muted-foreground">Trusted by teams at</p>
            <div className="flex flex-wrap items-center justify-center gap-8 opacity-60">
              <div className="text-lg font-semibold">Acme Corp</div>
              <div className="text-lg font-semibold">TechStart</div>
              <div className="text-lg font-semibold">BuildFast</div>
              <div className="text-lg font-semibold">DevTools</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
