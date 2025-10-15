import { Navbar } from "@/components/landing/navbar"
import { Footer } from "@/components/landing/footer"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import {
  Zap,
  Palette,
  Code,
  Bell,
  Shield,
  BarChart,
  Globe,
  Smartphone,
  Lock,
  Sparkles,
  Users,
  Rocket,
} from "lucide-react"

export default function FeaturesPage() {
  const features = [
    {
      icon: Zap,
      title: "Lightning Fast",
      description:
        "Optimized for performance with lazy loading and minimal bundle size. Your widget loads in under 50ms without impacting page speed.",
    },
    {
      icon: Palette,
      title: "Fully Customizable",
      description:
        "Match your brand perfectly with custom colors, fonts, positioning, and styling. Complete control over the look and feel.",
    },
    {
      icon: Code,
      title: "Easy Integration",
      description:
        "One line of code to install. Works with any website, framework, or CMS. React, Vue, WordPress, Shopify - we support them all.",
    },
    {
      icon: Bell,
      title: "Smart Notifications",
      description:
        "Automatically notify users of new updates with a subtle badge. Configurable notification rules and user preferences.",
    },
    {
      icon: Shield,
      title: "Enterprise Security",
      description:
        "SOC 2 compliant with end-to-end encryption. Your data is secure with automatic backups and 99.9% uptime SLA.",
    },
    {
      icon: BarChart,
      title: "Analytics & Insights",
      description:
        "Track engagement, views, and user interactions. Understand which updates resonate with your audience.",
    },
    {
      icon: Globe,
      title: "Multi-language Support",
      description:
        "Reach a global audience with built-in internationalization. Support for 20+ languages out of the box.",
    },
    {
      icon: Smartphone,
      title: "Mobile Optimized",
      description:
        "Perfect experience on any device. Responsive design that adapts to mobile, tablet, and desktop screens.",
    },
    {
      icon: Lock,
      title: "Private Changelogs",
      description:
        "Create internal changelogs for your team or beta testers. Control who sees what with granular permissions.",
    },
    {
      icon: Sparkles,
      title: "Rich Content",
      description:
        "Add images, videos, GIFs, and formatted text. Support for Markdown, code blocks, and embedded media.",
    },
    {
      icon: Users,
      title: "Team Collaboration",
      description: "Work together with your team. Multiple editors, approval workflows, and scheduled publishing.",
    },
    {
      icon: Rocket,
      title: "Auto-Updates",
      description: "Widget automatically updates with new features and improvements. No manual updates required.",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto max-w-7xl px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance">
              Everything you need to keep users informed
            </h1>
            <p className="text-xl text-muted-foreground mb-8 text-pretty">
              A powerful changelog widget packed with features to help you communicate updates, engage users, and build
              trust with your audience.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link href="/signup">Start Free Trial</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/docs">View Documentation</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 border-t border-border">
        <div className="container mx-auto max-w-7xl px-4 md:px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="p-6 rounded-lg border border-border bg-card hover:border-primary/50 transition-colors"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-pretty">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Integration Section */}
      <section className="py-20 border-t border-border">
        <div className="container mx-auto max-w-7xl px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Works with your stack</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Code className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Any Framework</h3>
                <p className="text-sm text-muted-foreground">React, Vue, Angular, Svelte, or vanilla JavaScript</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Globe className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Any CMS</h3>
                <p className="text-sm text-muted-foreground">WordPress, Webflow, Shopify, or custom solutions</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Rocket className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Any Platform</h3>
                <p className="text-sm text-muted-foreground">Web, mobile web, or embedded applications</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 border-t border-border">
        <div className="container mx-auto max-w-7xl px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to get started?</h2>
            <p className="text-xl text-muted-foreground mb-8">
              Join thousands of companies using ChangelogWidget to keep their users informed.
            </p>
            <Button size="lg" asChild>
              <Link href="/signup">Start Free Trial</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
