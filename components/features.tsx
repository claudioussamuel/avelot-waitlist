import { Shield, TrendingUp, Zap, Users, Lock, BarChart3 } from 'lucide-react'

const features = [
  {
    icon: Shield,
    title: 'No-Loss Guarantee',
    description: 'Your stake is always protected. Whether you predict correctly or not, you never lose your initial investment.',
  },
  {
    icon: TrendingUp,
    title: 'Earn Real Returns',
    description: 'Successful predictions earn you rewards while your stake remains safe and accessible.',
  },
  {
    icon: Zap,
    title: 'Instant Settlement',
    description: 'Quick resolution times mean you get your rewards and capital back fast, no waiting.',
  },
  {
    icon: Users,
    title: 'Diverse Markets',
    description: 'Predict on sports, politics, crypto, weather, and more. Thousands of live markets available.',
  },
  {
    icon: Lock,
    title: 'Secure & Transparent',
    description: 'Blockchain-backed settlement ensures complete transparency and security for all predictions.',
  },
  {
    icon: BarChart3,
    title: 'Smart Analytics',
    description: 'Track your prediction accuracy, see market trends, and make informed decisions with real-time data.',
  },
]

export function Features() {
  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8 bg-muted/30">
      <div className="mx-auto max-w-6xl">
        <div className="space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-3xl font-bold text-foreground sm:text-4xl">
              Why Choose Avelot
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The only prediction market designed for risk-averse forecasters. Compete, predict, and profit without fear.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, idx) => {
              const Icon = feature.icon
              return (
                <div
                  key={idx}
                  className="group rounded-lg border border-border bg-card p-6 transition-all hover:border-accent hover:shadow-lg hover:shadow-accent/20"
                >
                  <div className="space-y-4">
                    <div className="inline-flex rounded-lg bg-accent/10 p-3 text-accent group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="font-semibold text-foreground text-lg">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
