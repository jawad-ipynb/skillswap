import { useMemo, useState, type FormEvent } from 'react';
import { useTheme } from './context/ThemeContext';
import { useAuth } from './context/AuthContext';
import { useToast } from './context/ToastContext';
import { useLocal } from './lib/store';
import { CATEGORIES, LEVELS, SEED } from './data';
import { cn, formatDate, getInitials } from './lib/utils';
import type { Skill } from './types';

type View = 'browse' | 'post' | 'swaps' | 'account';
interface Swap { id: string; skillId: string; title: string; person: string; date: string }

const input = 'w-full rounded-lg border border-slate-300 bg-white px-3 py-2 outline-none focus:ring-2 focus:ring-brand-500 dark:border-slate-700 dark:bg-slate-900';
const btn = 'rounded-lg bg-brand-600 px-4 py-2 font-semibold text-white hover:bg-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-400';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const { user, signIn, signOut } = useAuth();
  const { toast } = useToast();
  const [view, setView] = useState<View>('browse');
  const [skills, setSkills] = useLocal<Skill[]>('skillswap_skills', SEED);
  const [swaps, setSwaps] = useLocal<Swap[]>('skillswap_swaps', []);
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('All');
  const [kind, setKind] = useState<'all' | Skill['kind']>('all');

  const shown = useMemo(() => skills.filter((k) =>
    (cat === 'All' || k.category === cat) && (kind === 'all' || k.kind === kind) &&
    (k.title + k.description + k.userName).toLowerCase().includes(q.toLowerCase())), [skills, q, cat, kind]);

  function propose(k: Skill) {
    if (!user) { toast({ title: 'Sign in to propose a swap', variant: 'warning' }); setView('account'); return; }
    if (k.userId === user.id) { toast({ title: 'This is your own listing', variant: 'warning' }); return; }
    if (swaps.some((s) => s.skillId === k.id)) { toast({ title: 'Already requested', description: `You've already contacted ${k.userName}.`, variant: 'warning' }); return; }
    setSwaps([{ id: crypto.randomUUID(), skillId: k.id, title: k.title, person: k.userName, date: new Date().toISOString() }, ...swaps]);
    toast({ title: 'Swap requested', description: `${k.userName} will see your request.`, variant: 'success' });
  }

  function post(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!user) { toast({ title: 'Sign in to post a skill', variant: 'warning' }); setView('account'); return; }
    const f = new FormData(e.currentTarget);
    const title = String(f.get('title')).trim();
    const description = String(f.get('description')).trim();
    if (!title || !description) { toast({ title: 'Add a title and description', variant: 'error' }); return; }
    const k: Skill = { id: crypto.randomUUID(), title, description, category: String(f.get('category')), level: f.get('level') as Skill['level'], kind: f.get('kind') as Skill['kind'], userId: user.id, userName: user.name, userAvatar: '', userRating: 5, createdAt: new Date().toISOString() };
    setSkills([k, ...skills]);
    toast({ title: 'Skill posted', variant: 'success' });
    setView('browse');
  }

  function auth(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get('name')).trim();
    const email = String(f.get('email')).trim();
    if (!name || !/^\S+@\S+\.\S+$/.test(email)) { toast({ title: 'Enter your name and a valid email', variant: 'error' }); return; }
    signIn(name, email);
    toast({ title: `Welcome, ${name.split(' ')[0]}`, variant: 'success' });
    setView('browse');
  }

  const nav: [View, string][] = [['browse', 'Browse'], ['post', 'Post a skill'], ['swaps', `My swaps${swaps.length ? ` (${swaps.length})` : ''}`]];

  return (
    <div className="min-h-screen font-sans">
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-2 px-4 py-3">
          <button onClick={() => setView('browse')} className="mr-4 text-xl font-extrabold tracking-tight text-brand-600 dark:text-brand-400">SkillSwap</button>
          <nav className="flex flex-1 flex-wrap gap-1">
            {nav.map(([v, label]) => (
              <button key={v} onClick={() => setView(v)} aria-current={view === v ? 'page' : undefined}
                className={cn('rounded-lg px-3 py-1.5 text-sm font-semibold', view === v ? 'bg-brand-100 text-brand-800 dark:bg-brand-900 dark:text-brand-100' : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800')}>{label}</button>
            ))}
          </nav>
          <button onClick={toggleTheme} className="rounded-lg px-3 py-1.5 text-sm hover:bg-slate-100 dark:hover:bg-slate-800" aria-label="Toggle theme">{theme === 'dark' ? 'Light mode' : 'Dark mode'}</button>
          <button onClick={() => setView('account')} className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-semibold dark:border-slate-700">{user ? user.name : 'Sign in'}</button>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-8">
        {view === 'browse' && (
          <>
            <h1 className="max-w-xl text-4xl font-extrabold tracking-tight sm:text-5xl">Trade what you know for what you want to learn.</h1>
            <p className="mt-3 max-w-lg text-slate-600 dark:text-slate-400">No money changes hands. Offer a skill, find someone who teaches what you need, and swap.</p>
            <div className="mt-6 flex flex-wrap gap-2">
              <input className={cn(input, 'max-w-xs')} placeholder="Search skills or people" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search" />
              <select className={cn(input, 'w-auto')} value={kind} onChange={(e) => setKind(e.target.value as typeof kind)} aria-label="Listing type">
                <option value="all">Offering and wanted</option><option value="offer">Offering</option><option value="want">Wanted</option>
              </select>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {['All', ...CATEGORIES].map((c) => (
                <button key={c} onClick={() => setCat(c)} className={cn('rounded-full border px-3 py-1 text-sm', cat === c ? 'border-brand-600 bg-brand-600 text-white' : 'border-slate-300 dark:border-slate-700')}>{c}</button>
              ))}
            </div>
            {shown.length === 0 ? (
              <p className="mt-10 text-slate-500">Nothing matches yet. Clear the filters or <button className="font-semibold text-brand-600 underline dark:text-brand-400" onClick={() => setView('post')}>post the first one</button>.</p>
            ) : (
              <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                {shown.map((k) => (
                  <li key={k.id} className="flex flex-col rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                    <div className="flex items-start justify-between gap-3">
                      <h2 className="text-lg font-bold">{k.title}</h2>
                      <span className={cn('shrink-0 rounded-full px-2 py-0.5 text-xs font-semibold', k.kind === 'offer' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300' : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300')}>{k.kind === 'offer' ? 'Offering' : 'Wanted'}</span>
                    </div>
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{k.category}, {k.level}</p>
                    <p className="mt-3 flex-1">{k.description}</p>
                    <div className="mt-4 flex items-center justify-between gap-2">
                      <span className="flex items-center gap-2 text-sm">
                        <span className="grid h-8 w-8 place-items-center rounded-full bg-brand-100 text-xs font-bold text-brand-800 dark:bg-brand-900 dark:text-brand-100">{getInitials(k.userName)}</span>
                        {k.userName} <span className="text-slate-500">{k.userRating.toFixed(1)}</span>
                      </span>
                      <button className={btn} onClick={() => propose(k)}>{k.kind === 'offer' ? 'Propose swap' : 'I can help'}</button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </>
        )}

        {view === 'post' && (
          <form onSubmit={post} className="mx-auto max-w-lg space-y-4">
            <h1 className="text-3xl font-extrabold">Post a skill</h1>
            <label className="block">Type
              <select name="kind" className={input}><option value="offer">I can teach this</option><option value="want">I want to learn this</option></select>
            </label>
            <label className="block">Title<input name="title" className={input} placeholder="e.g. Watercolour for beginners" /></label>
            <div className="grid grid-cols-2 gap-3">
              <label className="block">Category<select name="category" className={input}>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select></label>
              <label className="block">Level<select name="level" className={input}>{LEVELS.map((l) => <option key={l}>{l}</option>)}</select></label>
            </div>
            <label className="block">Description<textarea name="description" rows={4} className={input} placeholder="What will you teach or learn, and how?" /></label>
            <button className={btn}>Post skill</button>
          </form>
        )}

        {view === 'swaps' && (
          <>
            <h1 className="text-3xl font-extrabold">My swaps</h1>
            {swaps.length === 0 ? (
              <p className="mt-4 text-slate-500">No swap requests yet. <button className="font-semibold text-brand-600 underline dark:text-brand-400" onClick={() => setView('browse')}>Browse skills</button> and propose one.</p>
            ) : (
              <ul className="mt-6 space-y-3">
                {swaps.map((s) => (
                  <li key={s.id} className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                    <span><strong>{s.title}</strong> with {s.person}<br /><span className="text-sm text-slate-500">Requested {formatDate(s.date)}</span></span>
                    <button className="text-sm font-semibold text-rose-600 dark:text-rose-400" onClick={() => { setSwaps(swaps.filter((x) => x.id !== s.id)); toast({ title: 'Request cancelled' }); }}>Cancel</button>
                  </li>
                ))}
              </ul>
            )}
          </>
        )}

        {view === 'account' && (user ? (
          <div className="mx-auto max-w-sm space-y-3">
            <h1 className="text-3xl font-extrabold">{user.name}</h1>
            <p className="text-slate-500">{user.email}</p>
            <p>{skills.filter((k) => k.userId === user.id).length} skills posted, {swaps.length} swap requests.</p>
            <button className={btn} onClick={() => { signOut(); toast({ title: 'Signed out' }); setView('browse'); }}>Sign out</button>
          </div>
        ) : (
          <form onSubmit={auth} className="mx-auto max-w-sm space-y-4">
            <h1 className="text-3xl font-extrabold">Sign in</h1>
            <label className="block">Name<input name="name" className={input} autoComplete="name" /></label>
            <label className="block">Email<input name="email" type="email" className={input} autoComplete="email" /></label>
            <button className={btn}>Continue</button>
            <p className="text-sm text-slate-500">Demo sign-in: your details stay in this browser only.</p>
          </form>
        ))}
      </main>
    </div>
  );
}
