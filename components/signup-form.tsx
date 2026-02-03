'use client'

import React from "react"

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Mail, CheckCircle, AlertCircle } from 'lucide-react'
import { addDoc, collection, query, where, getDocs } from 'firebase/firestore'
import { db } from '@/lib/firebase'

export function SignupForm() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      // Check if email already exists
      const q = query(collection(db, 'waitlist'), where('email', '==', email))
      const existingDocs = await getDocs(q)

      if (existingDocs.size > 0) {
        setError('This email is already on the waitlist!')
        setLoading(false)
        return
      }

      // Add to Firestore
      await addDoc(collection(db, 'waitlist'), {
        email,
        timestamp: new Date(),
        status: 'pending',
      })

      setSubmitted(true)
      setEmail('')
      setLoading(false)

      // Reset after 5 seconds
      setTimeout(() => setSubmitted(false), 5000)
    } catch (err) {
      console.error('[v0] Firebase error:', err)
      setError('Failed to join waitlist. Please try again.')
      setLoading(false)
    }
  }

  return (
    <section
      id="signup-section"
      className="relative px-4 py-20 sm:px-6 lg:px-8 bg-primary text-primary-foreground overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-accent blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-secondary blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-2xl">
        <div className="text-center space-y-8">
          <div className="space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold text-balance">
              Join the Prediction Revolution
            </h2>
            <p className="text-lg text-primary-foreground/80">
              Get exclusive early access to Avelot. Start predicting with zero risk and earn rewards for accurate forecasts.
            </p>
          </div>

          {submitted ? (
            <div className="space-y-4 rounded-lg bg-primary-foreground/10 border border-primary-foreground/20 p-6 backdrop-blur-sm">
              <div className="flex justify-center">
                <div className="rounded-full bg-primary-foreground/20 p-3">
                  <CheckCircle className="h-6 w-6 text-primary-foreground" />
                </div>
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold text-lg">Welcome to Avelot!</h3>
                <p className="text-primary-foreground/80">
                  Thank you for joining Avelot. Get ready to predict with confidence.
                </p>
              </div>
            </div>
          ) : error ? (
            <div className="space-y-4 rounded-lg bg-red-500/10 border border-red-500/20 p-6 backdrop-blur-sm">
              <div className="flex justify-center">
                <div className="rounded-full bg-red-500/20 p-3">
                  <AlertCircle className="h-6 w-6 text-red-500" />
                </div>
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold text-lg text-red-500">Oops!</h3>
                <p className="text-red-500/80">{error}</p>
              </div>
              <Button
                onClick={() => setError('')}
                className="w-full bg-red-500 hover:bg-red-600 text-white"
              >
                Try Again
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1 relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-primary-foreground/60" />
                  <Input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="pl-10 bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/60 focus-visible:ring-primary-foreground/30"
                  />
                </div>
                <Button
                  type="submit"
                  disabled={loading}
                  className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 font-semibold"
                  size="lg"
                >
                  {loading ? 'Joining...' : 'Join Now'}
                </Button>
              </div>
              <p className="text-xs text-primary-foreground/60">
                We'll never spam you. Unsubscribe anytime.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
