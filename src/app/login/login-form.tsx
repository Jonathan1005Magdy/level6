'use client';

import { FormEvent, useState } from 'react';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/client';
import { ArrowLeft, ArrowUpRight, LoaderCircle, Orbit } from 'lucide-react';
import type { Provider } from '@supabase/supabase-js';

const providers: { id: Provider; label: string; mark: string }[] = [
  { id: 'google', label: 'Google', mark: 'G' },
  { id: 'discord', label: 'Discord', mark: 'D' },
  { id: 'apple', label: 'Apple', mark: 'A' },
  { id: 'facebook', label: 'Facebook', mark: 'f' },
];

export default function LoginForm() {
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [busyProvider, setBusyProvider] = useState<Provider | null>(null);
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');

  async function signInWithProvider(provider: Provider) {
    setBusyProvider(provider);
    setError('');
    setNotice('');
    try {
      const supabase = createClient();
      const { error: authError } = await supabase.auth.signInWithOAuth({
        provider,
        options: { redirectTo: `${window.location.origin}/auth/callback` },
      });
      if (authError) throw authError;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not start sign-in. Please try again.');
      setBusyProvider(null);
    }
  }

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError('');
    setNotice('');
    try {
      const supabase = createClient();
      if (mode === 'signup') {
        const { error: authError } = await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: `${window.location.origin}/auth/callback` },
        });
        if (authError) throw authError;
        setNotice('Check your inbox for a verification link. Once confirmed, you can sign in.');
      } else {
        const { error: authError } = await supabase.auth.signInWithPassword({ email, password });
        if (authError) throw authError;
        window.location.assign('/');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Sign-in failed. Check your details and try again.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="auth-page">
      <div className="auth-glow" />
      <Link href="/" className="auth-back"><ArrowLeft size={15} /> Back to OSS</Link>
      <section className="auth-card">
        <div className="auth-brand"><span><Orbit size={22} /></span><small>OPEN SOURCE<br /><b>SYSTEMS</b></small></div>
        <div className="section-kicker">OSS ACCOUNT ACCESS</div>
        <h1>{mode === 'signin' ? 'Welcome back.' : 'Create your account.'}</h1>
        <p className="auth-sub">{mode === 'signin' ? 'Sign in to your account.' : 'Create an account to use OSS.'}</p>

        <div className="auth-social" aria-label="Continue with a social account">
          {providers.map((provider) => (
            <button
              className="auth-social-button"
              type="button"
              key={provider.id}
              onClick={() => signInWithProvider(provider.id)}
              disabled={busy || busyProvider !== null}
            >
              {busyProvider === provider.id
                ? <LoaderCircle className="spin" size={17} />
                : <span className={`auth-provider-mark auth-provider-${provider.id}`} aria-hidden="true">{provider.mark}</span>}
              <span>Continue with {provider.label}</span>
            </button>
          ))}
        </div>

        <div className="auth-divider"><span>OR CONTINUE WITH EMAIL</span></div>
        <div className="auth-switch">
          <button className={mode === 'signin' ? 'active' : ''} onClick={() => { setMode('signin'); setNotice(''); setError(''); }}>Sign in</button>
          <button className={mode === 'signup' ? 'active' : ''} onClick={() => { setMode('signup'); setNotice(''); setError(''); }}>Create account</button>
        </div>
        <form onSubmit={submit} className="auth-form">
          <label>Email address<input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" autoComplete="email" required /></label>
          <label>Password<input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="At least 8 characters" minLength={8} autoComplete={mode === 'signin' ? 'current-password' : 'new-password'} required /></label>
          <button className="button button-primary auth-submit" disabled={busy || busyProvider !== null}>
            {busy ? <LoaderCircle className="spin" size={17} /> : mode === 'signin' ? 'Sign in' : 'Create account'} {!busy && <ArrowUpRight size={17} />}
          </button>
        </form>
        {notice && <p className="auth-notice" role="status">{notice}</p>}
        {error && <p className="auth-error" role="alert">{error}</p>}
        <p className="auth-legal">Account verification is handled by Supabase.</p>
      </section>
      <div className="auth-foot">BUILDING INTELLIGENCE INTO USEFUL SOFTWARE.</div>
    </main>
  );
}
