import { useShallow } from 'zustand/react/shallow'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { formatDuration, formatMoney } from '@/game/format'
import { useGame } from '@/game/store'

export function WelcomeBackDialog() {
  const { report, dismiss } = useGame(
    useShallow((state) => ({ report: state.awayReport, dismiss: state.dismissAwayReport })),
  )

  return (
    <Dialog open={report !== undefined} onOpenChange={(open) => !open && dismiss()}>
      <DialogContent className="p-6 sm:max-w-sm" showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>Welcome back</DialogTitle>
        </DialogHeader>
        {report && (
          <dl className="flex flex-col gap-1.5 text-sm tabular-nums">
            <div className="flex justify-between gap-3">
              <dt className="text-muted-foreground">Time away</dt>
              <dd>{formatDuration(report.seconds)}</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-muted-foreground">Earned</dt>
              <dd className="font-mono font-semibold">₽{formatMoney(report.earned)}</dd>
            </div>
          </dl>
        )}
        <DialogFooter className="-mx-6 -mb-6 px-6">
          <Button onClick={dismiss}>Back to the counter</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
