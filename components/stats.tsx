const stats = [
  {
    value: '10K+',
    label: 'Early Adopters',
  },
  {
    value: '100%',
    label: 'Capital Protected',
  },
  {
    value: '500+',
    label: 'Active Markets',
  },
  {
    value: '$2M+',
    label: 'Volume Predicted',
  },
]

export function Stats() {
  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8">
      {/* <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, idx) => (
            <div key={idx} className="text-center">
              <p className="text-4xl sm:text-5xl font-bold text-primary mb-2">
                {stat.value}
              </p>
              <p className="text-muted-foreground text-sm sm:text-base">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div> */}
    </section>
  )
}
