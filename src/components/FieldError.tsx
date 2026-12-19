/** Inline error under a field. Pair `id` with the field's `aria-describedby`. Renders nothing without a message. */
export function FieldError({ id, children }: { id: string; children?: string }) {
  if (!children) return null
  return (
    <p id={id} role="alert" className="mt-1.5 text-xs text-danger">
      {children}
    </p>
  )
}
