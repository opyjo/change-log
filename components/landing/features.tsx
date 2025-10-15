import { Bell, Code2, Palette, BarChart3, Zap, Shield } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const features = [
  {
    icon: Bell,
    title: "Real-time Updates",
    description: "Notify users instantly when you ship new features or fixes.",
  },
  {
    icon: Code2,
    title: "Easy Integration",
    description: "One line of code to embed. Works with any website or app.",
  },
  {
    icon: Palette,
    title: "Fully Customizable",
    description: "Match your brand with custom colors, fonts, and positioning.",
  },
  {
    icon: BarChart3,
    title: "Analytics Built-in",
    description: "Track views, engagement, and user feedback automatically.",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Optimized for performance. No impact on your page speed.",
  },
  {
    icon: Shield,
    title: "Secure & Reliable",
    description: "99.9% uptime SLA. Your data is encrypted and protected.",
  },
]

export function Features() {
  return (
    <section id="features" className="py-24 md:py-32">
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-balance">
            Everything you need to keep users informed
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
            Powerful features that make changelog management effortless
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="bg-card/50 backdrop-blur-sm border-border hover:border-accent/50 transition-colors"
            >
              <CardContent className="p-6 space-y-4">
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                  <feature.icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-xl font-semibold">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
