"use client"

import type React from "react"
import { AuthLayout } from "@/components/auth/auth-layout"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"
import Link from "next/link"
import { useState } from "react"
import { Loader2, ArrowLeft } from "lucide-react"
import { resetPassword } from "@/lib/firebase/auth"

export default function ResetPasswordPage() {
  const [loading, setLoading] = useState(false)
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)
  const { toast } = useToast()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    const { error } = await resetPassword(email)

    if (error) {
      toast({
        title: "Error",
        description: error,
        variant: "destructive",
      })
      setLoading(false)
    } else {
      setSubmitted(true)
      toast({
        title: "Reset link sent!",
        description: "Check your email for password reset instructions.",
      })
      setLoading(false)
    }
  }

  if (submitted) {
    return (
      <AuthLayout title="Check your email" description="We've sent you a password reset link">
        <div className="space-y-6">
          <div className="p-4 rounded-lg bg-accent/10 border border-accent/20">
            <p className="text-sm text-muted-foreground leading-relaxed">
              We've sent a password reset link to <strong className="text-foreground">{email}</strong>. Click the link
              in the email to reset your password.
            </p>
          </div>

          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">Didn't receive the email? Check your spam folder.</p>
            <Button
              variant="outline"
              className="w-full bg-transparent"
              onClick={() => {
                setSubmitted(false)
                setEmail("")
              }}
            >
              Try another email
            </Button>
          </div>

          <div className="pt-4">
            <Link href="/login" className="flex items-center justify-center text-sm text-accent hover:underline">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to login
            </Link>
          </div>
        </div>
      </AuthLayout>
    )
  }

  return (
    <AuthLayout title="Reset your password" description="Enter your email to receive a reset link">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            placeholder="you@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            disabled={loading}
          />
        </div>

        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Sending reset link...
            </>
          ) : (
            "Send reset link"
          )}
        </Button>

        <div className="pt-4">
          <Link href="/login" className="flex items-center justify-center text-sm text-accent hover:underline">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to login
          </Link>
        </div>
      </form>
    </AuthLayout>
  )
}
