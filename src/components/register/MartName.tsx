import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { MAX_MART_NAME_LENGTH } from '@/game/martName'
import { useGame } from '@/game/store'

export function MartName() {
  const martName = useGame((state) => state.martName)
  const renameMart = useGame((state) => state.renameMart)
  const [draft, setDraft] = useState<string | null>(null)

  if (draft === null) {
    return (
      <button
        type="button"
        title="Rename your mart"
        onClick={() => setDraft(martName)}
        className="block max-w-full truncate rounded-md text-left text-lg font-medium text-muted-foreground outline-none hover:text-foreground focus-visible:ring-1 focus-visible:ring-ring"
      >
        {martName}
      </button>
    )
  }

  function save() {
    renameMart(draft ?? '')
    setDraft(null)
  }

  return (
    <Input
      autoFocus
      aria-label="Mart name"
      value={draft}
      maxLength={MAX_MART_NAME_LENGTH}
      onChange={(event) => setDraft(event.target.value)}
      onBlur={save}
      onKeyDown={(event) => {
        if (event.key === 'Enter') {
          save()
        }

        if (event.key === 'Escape') {
          setDraft(null)
        }
      }}
      className="h-8 max-w-xs text-lg font-medium"
    />
  )
}
