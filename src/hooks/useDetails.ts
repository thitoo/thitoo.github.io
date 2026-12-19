import { useId, useState } from 'react'

/** Open/closed state for a "details" toggle (phones only) plus the id that links the button to its panel. */
export function useDetails() {
  const [open, setOpen] = useState(false)
  const id = useId()
  return { open, id, toggle: () => setOpen((o) => !o) }
}
