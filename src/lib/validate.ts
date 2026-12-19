export type Field = 'email' | 'message'
export type Errors = Partial<Record<Field, string>>

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/** Contact form validation: both fields are required. Returns one message per invalid field. */
export function validate(email: string, message: string): Errors {
  const errors: Errors = {}
  if (!email.trim()) errors.email = 'Please enter email.'
  else if (!EMAIL_PATTERN.test(email.trim())) errors.email = 'Enter a valid email address, like you@example.com.'
  if (!message.trim()) errors.message = 'Please enter your message.'
  return errors
}
