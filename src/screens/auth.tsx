import type { FormHTMLAttributes, ReactNode } from 'react'
import { Button } from '../components/button.js'
import { Checkbox, RadioGroup } from '../components/choice.js'
import { Notice } from '../components/feedback.js'
import { CodeField, TextField, type Option } from '../components/field.js'
import { PasswordField } from '../components/password-field.js'
import type { GlossyAccent } from '../layouts/glossy.js'
import { SkipLink } from '../layouts/nav.js'

export interface AuthLayoutProps {
  brand: ReactNode
  title: string
  intro?: ReactNode
  /** The brand panel beside the form. Hidden on phones, so never put anything essential in it. */
  aside?: ReactNode
  /** The way across to the other screen, such as "New here? Create an account". */
  switcher?: ReactNode
  accent?: GlossyAccent
  children: ReactNode
}

export function AuthLayout({ brand, title, intro, aside, switcher, accent = 'peach', children }: AuthLayoutProps) {
  return (
    <div className={`lk-page lk-auth lk-glossy${aside ? ' lk-auth-split' : ''}`} data-accent={accent}>
      <SkipLink />
      {aside && (
        <aside className="lk-auth-aside lk-glass-feature lk-on-brand">
          <div className="lk-auth-halo" aria-hidden="true" />
          <div className="lk-auth-aside-content">{aside}</div>
        </aside>
      )}
      <main id="main">
        <div className="lk-auth-box">
          <div className="lk-brand">{brand}</div>
          <div>
            <h1>{title}</h1>
            {intro && <p className="lk-muted">{intro}</p>}
          </div>
          {children}
          {switcher && <p className="lk-auth-switch">{switcher}</p>}
        </div>
      </main>
    </div>
  )
}

/** `action` or `onSubmit` receives the form. Hidden inputs can go in `children`. */
interface AuthFormProps extends Pick<FormHTMLAttributes<HTMLFormElement>, 'action' | 'onSubmit' | 'children'> {
  /** One message for the whole form. For sign-in, do not say which of email or password was wrong. */
  error?: string
  pending?: boolean
}

export interface AuthErrors {
  name?: string
  email?: string
  password?: string
  terms?: string
}

function AuthForm({ error, pending, submit, pendingLabel, children, extra, ...form }: Pick<AuthFormProps, 'action' | 'onSubmit' | 'error' | 'pending'> & { submit: string; pendingLabel: string; children: ReactNode; extra?: ReactNode }) {
  return (
    <form className="lk-stack lk-gap-regular" noValidate {...form}>
      {error && <Notice tone="danger" live>{error}</Notice>}
      {extra}
      {children}
      <Button type="submit" block loading={pending} loadingLabel={pendingLabel}>{submit}</Button>
    </form>
  )
}

/** Email with a password, or email alone when a code is sent instead. */
export function SignInForm({ method = 'password', email, errors = {}, forgot, children, ...form }: AuthFormProps & { method?: 'password' | 'code'; email?: string; errors?: AuthErrors; forgot?: ReactNode }) {
  return (
    <AuthForm submit={method === 'code' ? 'Email me a code' : 'Sign in'} pendingLabel={method === 'code' ? 'Sending…' : 'Signing in…'} extra={children} {...form}>
      <TextField label="Email address" name="email" type="email" autoComplete="email" inputMode="email" defaultValue={email} error={errors.email} required />
      {method === 'password' && <PasswordField label="Password" name="password" autoComplete="current-password" error={errors.password} required />}
      {method === 'password' && forgot && <p className="lk-small">{forgot}</p>}
    </AuthForm>
  )
}

export function CodeForm({ email, codeError, children, resend, autoFocus = true, ...form }: AuthFormProps & { email: string; /** What is wrong with the code. */ codeError?: string; resend?: ReactNode; autoFocus?: boolean }) {
  return (
    <AuthForm submit="Sign in" pendingLabel="Checking…" extra={children} {...form}>
      <CodeField hint={<>We sent it to <strong>{email}</strong>.</>} error={codeError} autoFocus={autoFocus} />
      {resend && <p className="lk-small">{resend}</p>}
    </AuthForm>
  )
}

export function SignUpForm({ audiences, audience, name, email, errors = {}, terms, children, passwordHint = 'At least 12 characters. A few words together work well.', ...form }: AuthFormProps & { audiences?: Option[]; audience?: string; name?: string; email?: string; errors?: AuthErrors; terms: ReactNode; passwordHint?: string }) {
  return (
    <AuthForm submit="Create account" pendingLabel="Creating…" extra={children} {...form}>
      {audiences && <RadioGroup name="audience" label="I am joining as" look="cards" options={audiences} defaultValue={audience ?? audiences[0]?.value} />}
      <TextField label="Your name" name="name" autoComplete="name" defaultValue={name} error={errors.name} required />
      <TextField label="Email address" name="email" type="email" autoComplete="email" inputMode="email" defaultValue={email} error={errors.email} required />
      <PasswordField label="Password" name="password" autoComplete="new-password" minLength={12} hint={passwordHint} error={errors.password} required />
      <Checkbox name="terms" label={terms} error={errors.terms} required />
    </AuthForm>
  )
}
