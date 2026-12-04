import React, { useEffect, useRef, useState } from 'react';
import { upload } from '@vercel/blob/client';
import { ArrowLeft, CheckCircle2, FileDown, FileUp, KeyRound, LoaderCircle, LogOut, ShieldCheck } from 'lucide-react';

export default function AdminPage() {
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [file, setFile] = useState(null);
  const [current, setCurrent] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const input = useRef(null);

  async function refreshSession() {
    try {
      const response = await fetch('/api/resume?action=session', { credentials: 'same-origin' });
      const data = await response.json();
      setAuthenticated(Boolean(data.authenticated));
      if (data.authenticated) setCurrent(data.filename || 'Current résumé is ready for recruiters.');
    } catch {
      setError('The admin service is unavailable right now.');
    }
  }

  useEffect(() => { refreshSession(); }, []);

  async function signIn(event) {
    event.preventDefault();
    setBusy(true); setError('');
    try {
      const response = await fetch('/api/resume?action=login', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin', body: JSON.stringify({ password }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Could not sign in.');
      setPassword(''); setAuthenticated(true); setCurrent(data.filename || 'Current résumé is ready for recruiters.');
    } catch (err) { setError(err.message); }
    finally { setBusy(false); }
  }

  async function saveResume(event) {
    event.preventDefault();
    if (!file) return;
    if (file.type !== 'application/pdf' || !file.name.toLowerCase().endsWith('.pdf')) {
      setError('Choose a PDF file.'); return;
    }
    if (file.size > 10 * 1024 * 1024) { setError('The résumé must be 10 MB or smaller.'); return; }
    setBusy(true); setError(''); setMessage('Uploading your résumé…');
    try {
      await upload('resume/current.pdf', file, {
        access: 'public', handleUploadUrl: '/api/resume?action=upload',
        contentType: 'application/pdf', addRandomSuffix: false, allowOverwrite: true,
      });
      setCurrent(file.name); setFile(null); if (input.current) input.current.value = '';
      setMessage('Résumé updated. Recruiters will now get the new PDF.');
    } catch (err) { setMessage(''); setError(err.message || 'Upload failed. Please try again.'); }
    finally { setBusy(false); }
  }

  async function signOut() {
    await fetch('/api/resume?action=logout', { method: 'POST', credentials: 'same-origin' });
    setAuthenticated(false); setMessage(''); setError('');
  }

  return <main className="admin-page">
    <div className="admin-grain" aria-hidden="true" />
    <header className="admin-top"><a href="/" className="admin-back"><ArrowLeft size={15}/> Back to portfolio</a><span className="admin-brand">BALAJI TC <small>PERSONAL LEDGER</small></span></header>
    <section className="admin-card">
      <div className="admin-kicker"><span>PRIVATE AREA</span><i/> ADMINISTRATION</div>
      {!authenticated ? <>
        <div className="admin-icon"><KeyRound size={21}/></div>
        <h1>Admin <em>sign in.</em></h1>
        <p className="admin-intro">Sign in to replace the résumé shown to recruiters. Your upload is stored securely and stays available after future site updates.</p>
        <form className="admin-form" onSubmit={signIn}>
          <label htmlFor="admin-password">ADMIN PASSWORD</label>
          <input id="admin-password" type="password" autoComplete="current-password" value={password} onChange={event=>setPassword(event.target.value)} required />
          <button className="admin-submit" disabled={busy}>{busy?<LoaderCircle className="spin" size={16}/>:<ShieldCheck size={16}/>} Sign in securely</button>
        </form>
      </> : <>
        <div className="admin-icon"><FileUp size={21}/></div>
        <h1>Update your <em>résumé.</em></h1>
        <p className="admin-intro">Upload a PDF to replace the one recruiters can download. The public résumé link stays the same.</p>
        <div className="admin-current"><span><CheckCircle2 size={15}/>{current || 'Résumé ready'}</span><a href="/api/resume?download=1"><FileDown size={14}/> View public PDF</a></div>
        <form className="admin-form" onSubmit={saveResume}>
          <label htmlFor="resume-file">NEW PDF · UP TO 10 MB</label>
          <input ref={input} id="resume-file" type="file" accept="application/pdf,.pdf" onChange={event=>{setFile(event.target.files?.[0]||null);setError('');setMessage('')}} />
          {file && <div className="admin-file-name">{file.name} · {(file.size/1024/1024).toFixed(2)} MB</div>}
          <button className="admin-submit" disabled={busy||!file}>{busy?<LoaderCircle className="spin" size={16}/>:<FileUp size={16}/>} {busy?'Updating résumé…':'Upload and replace'}</button>
        </form>
        <button type="button" className="admin-signout" onClick={signOut}><LogOut size={14}/> Sign out</button>
      </>}
      {error && <p className="admin-alert" role="alert">{error}</p>}
      {message && <p className="admin-success" role="status">{message}</p>}
      <div className="admin-foot">ONLY YOU CAN CHANGE THIS FILE <span>·</span> RECRUITER DOWNLOADS ARE PUBLIC</div>
    </section>
  </main>;
}
