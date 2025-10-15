"use client"

import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { PageHeader } from "@/components/dashboard/page-header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Check, CreditCard, Download, Calendar, ArrowUpRight } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { useState } from "react"

const plans = [
  {
    name: "Starter",
    price: "$0",
    period: "forever",
    features: ["Up to 10 changelog entries", "Basic widget customization", "Email notifications", "Community support"],
    current: true,
  },
  {
    name: "Pro",
    price: "$29",
    period: "per month",
    features: [
      "Unlimited changelog entries",
      "Advanced customization",
      "Analytics & insights",
      "Priority support",
      "Custom domain",
      "API access",
    ],
    current: false,
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "pricing",
    features: [
      "Everything in Pro",
      "White-label solution",
      "SSO & advanced security",
      "Dedicated support",
      "Custom integrations",
      "SLA guarantee",
    ],
    current: false,
  },
]

const invoices = [
  {
    id: "INV-001",
    date: "2025-01-01",
    amount: "$0.00",
    status: "paid",
    plan: "Starter",
  },
  {
    id: "INV-002",
    date: "2024-12-01",
    amount: "$0.00",
    status: "paid",
    plan: "Starter",
  },
  {
    id: "INV-003",
    date: "2024-11-01",
    amount: "$0.00",
    status: "paid",
    plan: "Starter",
  },
]

export default function BillingPage() {
  const [loading, setLoading] = useState(false)
  const { toast } = useToast()

  const handleUpgrade = (planName: string) => {
    setLoading(true)
    setTimeout(() => {
      toast({
        title: "Redirecting to checkout",
        description: `Upgrading to ${planName} plan...`,
      })
      setLoading(false)
    }, 1000)
  }

  const handleManageSubscription = () => {
    toast({
      title: "Opening billing portal",
      description: "Redirecting to Stripe customer portal...",
    })
  }

  const handleDownloadInvoice = (invoiceId: string) => {
    toast({
      title: "Downloading invoice",
      description: `Invoice ${invoiceId} is being downloaded...`,
    })
  }

  return (
    <DashboardLayout>
      <PageHeader title="Billing" description="Manage your subscription and payment methods" />

      <div className="space-y-8">
        {/* Current plan */}
        <Card>
          <CardHeader>
            <div className="flex items-start justify-between">
              <div>
                <CardTitle>Current Plan</CardTitle>
                <CardDescription>You are currently on the Starter plan</CardDescription>
              </div>
              <Badge variant="outline" className="bg-accent/10 text-accent border-accent/30">
                Active
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold">$0</span>
              <span className="text-muted-foreground">/ forever</span>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground">Changelog entries</span>
                <span className="text-sm font-medium">3 / 10</span>
              </div>
              <Progress value={30} className="h-2" />
            </div>

            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Calendar className="w-4 h-4" />
              <span>Next billing date: N/A (Free plan)</span>
            </div>
          </CardContent>
          <CardFooter className="border-t border-border pt-6">
            <Button variant="outline" onClick={handleManageSubscription} className="w-full bg-transparent">
              <CreditCard className="w-4 h-4 mr-2" />
              Manage Payment Method
            </Button>
          </CardFooter>
        </Card>

        {/* Available plans */}
        <div>
          <h2 className="text-2xl font-bold mb-4">Upgrade Your Plan</h2>
          <p className="text-muted-foreground mb-6">Choose a plan that fits your needs</p>

          <div className="grid md:grid-cols-3 gap-6">
            {plans.map((plan) => (
              <Card
                key={plan.name}
                className={`relative ${
                  plan.popular ? "border-accent shadow-lg shadow-accent/10" : plan.current ? "border-accent/50" : ""
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge className="bg-accent text-accent-foreground">Most Popular</Badge>
                  </div>
                )}
                {plan.current && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge variant="outline" className="bg-background">
                      Current Plan
                    </Badge>
                  </div>
                )}
                <CardHeader className="text-center pb-8 pt-8">
                  <CardTitle className="text-xl">{plan.name}</CardTitle>
                  <div className="pt-4">
                    <span className="text-4xl font-bold">{plan.price}</span>
                    <span className="text-muted-foreground text-sm"> / {plan.period}</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter className="pt-6">
                  {plan.current ? (
                    <Button variant="outline" disabled className="w-full bg-transparent">
                      Current Plan
                    </Button>
                  ) : (
                    <Button
                      className="w-full"
                      variant={plan.popular ? "default" : "outline"}
                      onClick={() => handleUpgrade(plan.name)}
                      disabled={loading}
                    >
                      {plan.name === "Enterprise" ? "Contact Sales" : "Upgrade"}
                      <ArrowUpRight className="w-4 h-4 ml-2" />
                    </Button>
                  )}
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>

        {/* Billing history */}
        <Card>
          <CardHeader>
            <CardTitle>Billing History</CardTitle>
            <CardDescription>Download your past invoices and receipts</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {invoices.map((invoice) => (
                <div
                  key={invoice.id}
                  className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-secondary/50 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
                      <CreditCard className="w-5 h-5 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="font-medium">{invoice.id}</p>
                      <p className="text-sm text-muted-foreground">
                        {new Date(invoice.date).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}{" "}
                        • {invoice.plan}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="font-semibold">{invoice.amount}</p>
                      <Badge
                        variant="outline"
                        className={
                          invoice.status === "paid"
                            ? "bg-accent/10 text-accent border-accent/30"
                            : "bg-muted text-muted-foreground"
                        }
                      >
                        {invoice.status}
                      </Badge>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDownloadInvoice(invoice.id)}
                      title="Download invoice"
                    >
                      <Download className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
