const ENDPOINT = 'https://api.web3forms.com/submit'
const TIMEOUT_MS = 15_000

/** Public Web3Forms access key (safe to ship in the bundle). Set VITE_WEB3FORMS_KEY, see .env.example. */
const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY

export interface ContactMessage {
  email: string
  message: string
}

/** Sends the contact form through Web3Forms, which emails it to the address registered for the key. Throws on any failure. */
export async function sendContact({ email, message }: ContactMessage): Promise<void> {
  if (!ACCESS_KEY) throw new Error('Contact form is not configured: VITE_WEB3FORMS_KEY is missing.')

  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      access_key: ACCESS_KEY,
      subject: 'New message from thitoo.github.io',
      from_name: 'thitoo.github.io contact form',
      email, // Web3Forms uses this as the reply-to address
      message,
    }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  })
  const data = (await res.json().catch(() => null)) as { success?: boolean; message?: string } | null
  if (!res.ok || !data?.success) throw new Error(data?.message ?? `Contact form request failed (${res.status}).`)
}
