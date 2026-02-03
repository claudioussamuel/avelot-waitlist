import { Button } from '@/components/ui/button'

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold text-sm">
              A
            </div>
            <span className="font-semibold text-foreground hidden sm:inline">
              Avelot
            </span>
          </div>
          {/* <Button variant="ghost" size="sm" className="text-primary hover:bg-primary/10">
            Sign In
          </Button> */}
        </div>
      </div>
    </header>
  )
}
