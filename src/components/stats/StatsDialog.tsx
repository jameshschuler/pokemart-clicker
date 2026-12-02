import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { FranchiseProgress } from './FranchiseProgress'
import { ItemGrid } from './ItemGrid'
import { LifetimeStats } from './LifetimeStats'
import { UpgradeGrid } from './UpgradeGrid'

export function StatsDialog() {
  return (
    <Dialog>
      <DialogTrigger render={<Button size="xs" variant="ghost" />}>Stats</DialogTrigger>
      <DialogContent className="flex max-h-[90svh] flex-col gap-4 p-6 sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle>Stats</DialogTitle>
          <DialogDescription>Everything since you opened your first mart.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-6 md:grid-cols-2">
          <section className="flex flex-col gap-2">
            <h3 className="text-xs font-medium text-muted-foreground">Lifetime</h3>
            <LifetimeStats />
          </section>
          <section className="flex flex-col gap-2">
            <h3 className="text-xs font-medium text-muted-foreground">Franchise</h3>
            <FranchiseProgress />
          </section>
        </div>
        <div className="flex min-h-0 flex-col gap-4 overflow-y-auto p-0.5">
          <section className="flex flex-col gap-2">
            <h3 className="text-xs font-medium text-muted-foreground">Register upgrades</h3>
            <UpgradeGrid />
          </section>
          <section className="flex flex-col gap-2">
            <h3 className="text-xs font-medium text-muted-foreground">Items</h3>
            <ItemGrid />
          </section>
        </div>
      </DialogContent>
    </Dialog>
  )
}
