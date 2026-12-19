import { useRef, useState, type ReactNode, type SubmitEvent } from 'react'
import { AlienHead } from '@/components/AlienHead'
import { Briefcase, Code, Send } from '@/components/icons'
import { Kicker, Page } from '@/components/Page'
import { profile } from '@/data/profile'
import { sendContact } from '@/lib/sendContact'

const YEAR = new Date().getFullYear()

const channelClass =
  'inline-flex min-h-11 items-center gap-2 rounded-lg border border-line bg-card px-3.5 text-sm text-fg hover:border-accent hover:text-accent'

function Channel({ href, icon, children }: { href: string; icon: ReactNode; children: ReactNode }) {
  return (
    <a href={href}
      target={href.startsWith('http') ? '_blank' : ""}
      rel="noreferrer" className={channelClass}>
      <span className="text-accent">{icon}</span>
      {children}
    </a>
  )
}

const fieldClass =
  'mt-1.5 w-full rounded-lg border border-line bg-inset px-3.5 py-3 text-sm text-fg placeholder:text-ph focus:border-accent focus:outline-none'

type Field = 'email' | 'message'
type Errors = Partial<Record<Field, string>>

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/** Both fields are required. Messages are shown inline under the field. */
function validate(email: string, message: string): Errors {
  const errors: Errors = {}
  if (!email.trim()) errors.email = 'Please enter email.'
  else if (!EMAIL_PATTERN.test(email.trim())) errors.email = 'Enter a valid email address, like you@example.com.'
  if (!message.trim()) errors.message = 'Please enter your message.'
  return errors
}

function FieldError({ id, children }: { id: string; children?: string }) {
  if (!children) return null
  return (
    <p id={id} role="alert" className="mt-1.5 text-xs text-danger">
      {children}
    </p>
  )
}

export function Contact({ seen }: { seen: boolean }) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [errors, setErrors] = useState<Errors>({})
  const emailRef = useRef<HTMLInputElement>(null)
  const messageRef = useRef<HTMLTextAreaElement>(null)
  const clearError = (field: Field) => setErrors((prev) => (prev[field] ? { ...prev, [field]: undefined } : prev))
  const submit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const found = validate(String(data.get('email') ?? ''), String(data.get('message') ?? ''))
    setErrors(found)
    if (found.email || found.message) {
      ;(found.email ? emailRef : messageRef).current?.focus()
      return
    }
    if (data.get('botcheck')) return setStatus('sent') // honeypot: bots tick the hidden box, humans never see it
    setStatus('sending')
    try {
      await sendContact({ email: String(data.get('email')), message: String(data.get('message')) })
      setStatus('sent')
    } catch {
      
      setStatus('error')
    }
  }
  const { linkedin, github } = profile.links

  return (
    <Page index={6} seen={seen}>
      <div className="grid items-center gap-8 min-[900px]:grid-cols-2 min-[900px]:gap-14">
        <div>
          <Kicker index={6} />
          <h2 id="h-contact" className="rise r2 mt-3 text-[clamp(28px,3vw,40px)] leading-[1.15] font-bold text-fg">
            Got a mission?
            <br />
            Transmit a signal
            <span className="animate-pulse text-accent motion-reduce:animate-none">_</span>
          </h2>
          <p className="rise r3 mt-4 max-w-md text-[clamp(15px,0.3vw+12px,17px)] leading-relaxed text-muted">
            Collaborations, product ideas or a good conversation about building with AI: my inbox is open.
          </p>
          <div className="rise r4 mt-5 flex flex-wrap gap-2.5">
            {linkedin && (
              <Channel href={linkedin} icon={<Briefcase size={16} />}>
                linkedin
              </Channel>
            )}
            <Channel href={github} icon={<Code size={16} />}>
              github
            </Channel>
          </div>
        </div>

        <div className="rise r5 rounded-2xl border border-line2 bg-card p-6 shadow-[0_0_40px_var(--halo)] max-sm:p-4">
          {status === 'sent' ? (
            <div role="status" className="flex flex-col items-center gap-2 py-6 text-center">
              <AlienHead className="h-14 w-auto text-accent" />
              <p className="text-lg font-bold text-fg">
                Signal received<span className="animate-pulse text-accent motion-reduce:animate-none">_</span>
              </p>
              <p className="text-sm text-muted">Thanks, earthling.</p>
              <button
                type="button"
                onClick={() => setStatus('idle')}
                className="mt-2 min-h-11 cursor-pointer rounded-lg border border-line px-4 text-sm font-bold text-accent hover:border-accent"
              >
                Send another
              </button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="space-y-4 max-sm:space-y-3">
              <div>
                <label htmlFor="spa-email" className="text-xs text-muted">
                  email
                </label>
                <input
                  ref={emailRef}
                  id="spa-email"
                  name="email"
                  type="email"
                  required
                  aria-required="true"
                  aria-invalid={errors.email ? true : undefined}
                  aria-describedby={errors.email ? 'spa-email-err' : undefined}
                  onChange={() => clearError('email')}
                  autoComplete="email"
                  placeholder="you@example.com"
                  className={`${fieldClass} ${errors.email ? 'border-danger!' : ''}`}
                />
                <FieldError id="spa-email-err">{errors.email}</FieldError>
              </div>
              <div>
                <label htmlFor="spa-msg" className="text-xs text-muted">
                  message
                </label>
                <textarea
                  ref={messageRef}
                  id="spa-msg"
                  name="message"
                  rows={3}
                  required
                  aria-required="true"
                  aria-invalid={errors.message ? true : undefined}
                  aria-describedby={errors.message ? 'spa-msg-err' : undefined}
                  onChange={() => clearError('message')}
                  placeholder="What are we building?"
                  className={`${fieldClass} resize-y ${errors.message ? 'border-danger!' : ''}`}
                />
                <FieldError id="spa-msg-err">{errors.message}</FieldError>
              </div>
              <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
              {status === 'error' && (
                <p role="alert" className="text-sm text-fg">
                  The signal got lost. Try again, or use the email thitoo07@gmail.com or find me on linkin.
                </p>
              )}
              <button
                type="submit"
                disabled={status === 'sending'}
                className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2.5 rounded-lg border border-accent bg-accent text-sm font-bold text-on-accent shadow-glow disabled:cursor-wait disabled:opacity-70"
              >
                {status === 'sending' ? 'Transmitting…' : 'Transmit signal'}
                <Send size={16} />
              </button>
              <p className="text-xs text-muted">Your message is delivered to my box directly.</p>
            </form>
          )}
        </div>
      </div>
      <p className="rise r6 mt-10 flex items-center gap-2 text-xs tracking-wide text-muted max-sm:mt-6">
        <AlienHead className="h-5 w-auto text-accent" />© {YEAR} · transmission ends here<span className="text-accent">_</span>
      </p>
    </Page>
  )
}
