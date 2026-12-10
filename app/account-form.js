'use client';
import {useState} from 'react';
import {Snowflake} from 'lucide-react';

export default function AccountForm({mode='admin',embedded=false}) {
  const [busy,setBusy] = useState(false);
  const [error,setError] = useState('');
  const register = mode==='register';
  const owner = mode==='owner';

  async function submit(event) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setError('');
    const input = Object.fromEntries(new FormData(event.currentTarget));
    try {
      const response = await fetch('/api/auth/'+(register?'register':'login'),{
        method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...input,owner}),
      });
      const result = await response.json();
      if (!response.ok) throw Error(result.error);
      window.location.assign(owner?'/owner':'/admin');
    } catch (error) {
      setError(error.message || 'Please try again.');
      setBusy(false);
    }
  }

  const form = <>
    <form onSubmit={submit} className="loginForm">
      <label>Email<input name="email" type="email" autoComplete="username" maxLength={254} required/></label>
      <label>Password<input name="password" type="password" autoComplete={register?'new-password':'current-password'} minLength={register?8:undefined} maxLength={256} required/></label>
      {error && <p role="alert" className="error">{error}</p>}
      <button className="primary" disabled={busy}>{busy?'Please wait…':register?'Create practice account':'Sign in'}</button>
    </form>
    {!owner && <a className="backToSite" href={register?'/admin':'/register'}>{register?'Already registered? Sign in':'New here? Create a practice account'}</a>}
  </>;

  return embedded ? form : <main className="authShell"><section className="authPanel">
    <div className="brand"><span className="brandIcon"><Snowflake size={21} aria-hidden="true"/></span>ColdVault</div>
    <a href="/" className="backToSite">Back to ColdVault</a>
    <h1>{owner?'Owner sign-in':'Create a practice account'}</h1>
    {!owner && <p>Your workspace starts with sample stock and bookings.</p>}
    {form}
  </section></main>;
}
