import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, GraduationCap, ShieldCheck, LogOut, UserRound } from 'lucide-react'
import './index.css'

const API = (import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api').replace(/\/$/, '')

export default function PortalPage() {
  const [mode, setMode] = useState('login')
  const [form, setForm] = useState({ email: '', password: '', first_name: '', last_name: '' })
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [session, setSession] = useState(null)
  const [profile, setProfile] = useState(null)
  const update = e => setForm(s => ({ ...s, [e.target.name]: e.target.value }))
  const submit = async e => {
    e.preventDefault(); setBusy(true); setError(''); setNotice('')
    try {
      if (mode === 'register') {
        const r = await fetch(`${API}/auth/register/`, { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(form) })
        const data = await r.json()
        if (!r.ok) throw new Error(Object.values(data).flat().join(' ') || 'Could not create account.')
        setNotice('Account created. Sign in with your email and password.'); setMode('login')
      } else {
        const r = await fetch(`${API}/auth/token/`, { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({email:form.email,password:form.password}) })
        const data = await r.json()
        if (!r.ok) throw new Error(Object.values(data).flat().join(' ') || 'Sign in failed.')
        const me = await fetch(`${API}/auth/me/`, { headers:{ Authorization:`Bearer ${data.access}` } })
        if (!me.ok) throw new Error('Signed in, but profile could not be loaded.')
        setSession(data); setProfile(await me.json())
      }
    } catch (err) { setError(err.message || 'Could not connect to the Aurelia API. Is Django running?') }
    finally { setBusy(false) }
  }
  const logout = async () => {
    try { if (session?.refresh) await fetch(`${API}/auth/logout/`, { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({refresh:session.refresh}) }) } finally { setSession(null); setProfile(null); setForm({ email:'',password:'',first_name:'',last_name:'' }); setNotice('You have signed out.') }
  }
  return <main className="min-h-screen bg-[#f6f0e9] px-4 py-8 text-[#111619] sm:px-8 sm:py-12">
    <div className="mx-auto flex max-w-6xl items-center justify-between gap-4"><Link to="/" className="inline-flex items-center gap-3 font-extrabold"><span className="grid h-11 w-11 place-items-center rounded-xl bg-[#111619] text-[#ff4d1c]"><GraduationCap size={25}/></span><span className="leading-tight">AURELIA<small className="block text-[10px] tracking-[.2em]">UNIVERSITY</small></span></Link><Link to="/" className="inline-flex items-center gap-2 text-sm font-bold text-[#526068] hover:text-[#ff4d1c]"><ArrowLeft size={16}/> Back to website</Link></div>
    <div className="mx-auto mt-10 grid max-w-6xl overflow-hidden rounded-3xl bg-white shadow-2xl shadow-[#263238]/10 lg:mt-16 lg:grid-cols-[1fr_.9fr]">
      <section className="relative hidden min-h-[620px] flex-col justify-between overflow-hidden bg-[#18313a] p-10 text-white lg:flex xl:p-14"><div className="absolute -right-28 -top-24 h-96 w-96 rounded-full border-[70px] border-[#ff4d1c]/25"/><div className="absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-[#ff4d1c]/15 blur-2xl"/><div className="relative"><div className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs font-bold uppercase tracking-[.16em] text-[#ffd166]"><ShieldCheck size={15}/> Secure student portal</div><h1 className="mt-10 font-display text-6xl font-extrabold leading-[.98] tracking-[-.06em]">Your next<br/>chapter starts<br/>here<span className="text-[#ffd166]">.</span></h1><p className="mt-6 max-w-md text-base leading-[1.9] text-white/65">Sign in to access your Aurelia account. Your learning journey deserves a secure place to begin.</p></div><div className="relative border-t border-white/15 pt-6 text-xs text-white/45">Aurelia University · Learn boldly. Make a difference.</div></section>
      <section className="px-6 py-9 sm:px-10 sm:py-12 lg:px-12 xl:px-16 xl:py-14">
        {session && profile ? <><span className="grid h-14 w-14 place-items-center rounded-2xl bg-[#e7f5ef] text-emerald-800"><UserRound size={25}/></span><h2 className="mt-6 font-display text-3xl font-extrabold">Welcome{profile.first_name ? `, ${profile.first_name}` : ' back'}.</h2><p className="mt-2 text-sm text-[#687277]">You are signed in as {profile.email}.</p><div className="mt-8 rounded-2xl border border-black/10 bg-[#faf8f4] p-5"><div className="text-xs font-bold uppercase tracking-widest text-[#788287]">Account status</div><div className="mt-2 flex items-center gap-2 font-bold"><span className="h-2 w-2 rounded-full bg-emerald-500"/> Authenticated session</div><p className="mt-3 text-sm leading-relaxed text-[#687277]">Your access token is held in page memory and is not written to local storage. This demo portal can be extended with enrollment and application tracking.</p></div><button onClick={logout} className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#111619] px-5 py-3 font-bold text-white transition hover:bg-[#ff4d1c]"><LogOut size={16}/> Sign out</button></> : <>
          <div className="text-xs font-extrabold uppercase tracking-[.2em] text-[#ff4d1c]">Aurelia account</div><h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">{mode === 'login' ? 'Welcome back.' : 'Create your account.'}</h2><p className="mt-3 text-sm leading-relaxed text-[#687277]">{mode === 'login' ? 'Sign in with your registered email to continue.' : 'Use a strong password with at least 12 characters.'}</p>
          <div className="mt-7 grid grid-cols-2 rounded-xl bg-[#f4f1ed] p-1"><button type="button" onClick={()=>{setMode('login');setError('');setNotice('')}} className={`rounded-lg py-3 text-sm font-extrabold transition ${mode==='login'?'bg-white shadow-sm':'text-[#687277]'}`}>Sign in</button><button type="button" onClick={()=>{setMode('register');setError('');setNotice('')}} className={`rounded-lg py-3 text-sm font-extrabold transition ${mode==='register'?'bg-white shadow-sm':'text-[#687277]'}`}>Create account</button></div>
          <form onSubmit={submit} className="mt-6 grid gap-4">
            {mode==='register' && <div className="grid gap-4 sm:grid-cols-2"><label className="text-sm font-bold">First name<input className="form-field mt-2" name="first_name" autoComplete="given-name" value={form.first_name} onChange={update} required/></label><label className="text-sm font-bold">Last name<input className="form-field mt-2" name="last_name" autoComplete="family-name" value={form.last_name} onChange={update} required/></label></div>}
            <label className="text-sm font-bold">Email address<input className="form-field mt-2" type="email" name="email" autoComplete="email" value={form.email} onChange={update} required/></label>
            <label className="text-sm font-bold">Password<input className="form-field mt-2" type="password" name="password" autoComplete={mode==='login'?'current-password':'new-password'} minLength={mode==='register'?12:1} value={form.password} onChange={update} required/></label>
            {error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}{notice && <p role="status" className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-800">{notice}</p>}
            <button disabled={busy} className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-[#ff4d1c] px-5 py-4 text-sm font-extrabold text-white shadow-lg shadow-[#ff4d1c]/20 transition hover:-translate-y-0.5 hover:bg-[#e63b11] disabled:opacity-60">{busy?'Please wait…':mode==='login'?'Sign in securely':'Create account'} <ArrowRight size={16}/></button>
          </form><p className="mt-6 text-xs leading-relaxed text-[#7a8387]">Never share your password. Use only an official Aurelia account. If you need help, contact the admissions team.</p>
        </>}
      </section>
    </div>
  </main>
}
