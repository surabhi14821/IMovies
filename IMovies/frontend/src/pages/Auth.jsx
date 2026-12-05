import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Clapperboard, Mail, Lock, UserRound } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
export default function Auth({ mode }) {
  const isRegister=mode==='register', {login,register}=useAuth(), navigate=useNavigate(), location=useLocation();
  const [name,setName]=useState(''),[email,setEmail]=useState(''),[password,setPassword]=useState(''),[error,setError]=useState(''),[busy,setBusy]=useState(false);
  async function submit(e){e.preventDefault();setError('');setBusy(true);try{if(isRegister)await register(name,email,password);else await login(email,password);navigate(location.state?.from||'/');}catch(err){setError(err.response?.data?.message||'Something went wrong. Please try again.');}finally{setBusy(false);}}
  return <main className="auth-page"><div className="auth-card"><div className="auth-logo"><Clapperboard size={25}/></div><div className="eyebrow">WELCOME TO IMOVIES</div><h1>{isRegister?'Create your account':'Welcome back'}</h1><p className="muted">{isRegister?'Join us and make every movie night count.':'Log in to continue your movie experience.'}</p>
    <form onSubmit={submit} className="auth-form">
      {isRegister&&<label className="field"><span>Full name</span><div><UserRound size={17}/><input required minLength="2" maxLength="60" value={name} onChange={e=>setName(e.target.value)} placeholder="Your name"/></div></label>}
      <label className="field"><span>Email address</span><div><Mail size={17}/><input type="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com"/></div></label>
      <label className="field"><span>Password</span><div><Lock size={17}/><input type="password" required minLength="8" value={password} onChange={e=>setPassword(e.target.value)} placeholder="At least 8 characters"/></div></label>
      {error&&<div className="notice error">{error}</div>}<button disabled={busy} className="btn btn-primary btn-wide">{busy?'Please wait…':isRegister?'Create account':'Log in'}</button>
    </form><p className="auth-switch">{isRegister?'Already have an account?':'New to IMovies?'} <Link to={isRegister?'/login':'/register'}>{isRegister?'Log in':'Create an account'}</Link></p><Link to="/" className="back-link">← Back to home</Link>
  </div></main>;
}
