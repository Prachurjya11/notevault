import React from 'react';
import { Link, Navigate } from 'react-router-dom';
import {
  BookMarked, Pencil, FolderOpen, Pin, Search, Lock, Smartphone,
  UserPlus, FileText, Zap, ArrowRight, CheckCircle,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const FEATURES = [
  { icon: Pencil,     title: 'Create & Edit Notes',      desc: 'Write notes with a title, rich content, tags, and category. Edit any time, from any device.' },
  { icon: FolderOpen, title: 'Organize with Categories', desc: 'Create your own categories and group notes exactly the way your mind works.' },
  { icon: Pin,        title: 'Pin Important Notes',       desc: 'Pin notes to keep them at the top of your list and always within reach.' },
  { icon: Search,     title: 'Search Instantly',          desc: 'Full-text search across every title, body, and tag — results appear as you type.' },
  { icon: Lock,       title: 'Secure Private Notes',      desc: 'Every note is tied to your account. Nobody else can read, edit, or delete your data.' },
  { icon: Smartphone, title: 'Access Anywhere',           desc: 'Fully responsive — works on desktop, tablet, and mobile without compromise.' },
];

const HOW_IT_WORKS = [
  { icon: UserPlus, step: '01', title: 'Create an account',            desc: 'Sign up free. No credit card required.' },
  { icon: FileText, step: '02', title: 'Create your notes',            desc: 'Add titles, content, categories, and tags.' },
  { icon: Zap,      step: '03', title: 'Organize and find instantly',  desc: 'Search, filter, and pin what matters.' },
];

const LandingPage = () => {
  const { user, loading } = useAuth();

  if (!loading && user) return <Navigate to="/dashboard" replace />;
  if (loading) return null;

  return (
    <div style={{ minHeight: '100vh', overflowX: 'hidden' }}>

      {/* ── HERO ─────────────────────────────────────────────── */}
      <section style={{
        paddingTop: 'calc(var(--nav-h) + 5rem)',
        paddingBottom: '5rem',
        paddingLeft: 'var(--sp-6)',
        paddingRight: 'var(--sp-6)',
        textAlign: 'center',
        background:
          'radial-gradient(ellipse 90% 55% at 50% 0%, rgba(79,70,229,0.09) 0%, transparent 65%),' +
          'var(--bg)',
        position: 'relative',
      }}>
        {/* Blobs */}
        <div aria-hidden style={{ position:'absolute',top:'15%',left:'3%',width:'22rem',height:'22rem',background:'rgba(79,70,229,0.05)',borderRadius:'50%',filter:'blur(60px)',pointerEvents:'none' }} />
        <div aria-hidden style={{ position:'absolute',top:'20%',right:'3%',width:'18rem',height:'18rem',background:'rgba(14,165,233,0.05)',borderRadius:'50%',filter:'blur(50px)',pointerEvents:'none' }} />

        <div style={{ maxWidth:'720px', margin:'0 auto', position:'relative' }}>
          {/* Eyebrow */}
          <div style={{
            display:'inline-flex', alignItems:'center', gap:'0.5rem',
            background:'var(--primary-50)', color:'var(--primary)',
            border:'1px solid var(--primary-100)',
            borderRadius:'var(--r-full)', padding:'0.35rem 1rem',
            fontSize:'var(--text-sm)', fontWeight:600,
            marginBottom:'var(--sp-6)',
          }}>
            <BookMarked size={13} /> Your personal knowledge vault
          </div>

          {/* Headline */}
          <h1 style={{
            fontSize:'clamp(2.4rem,5.5vw,4rem)',
            fontWeight:800,
            lineHeight:1.08,
            letterSpacing:'-0.03em',
            marginBottom:'var(--sp-6)',
          }}>
            Note Vault
          </h1>

          <p style={{
            fontSize:'clamp(1.1rem,2vw,1.35rem)',
            color:'var(--text-secondary)',
            lineHeight:1.65,
            marginBottom:'var(--sp-3)',
            fontWeight:500,
          }}>
            "Capture your ideas. Organize your thoughts. Find anything instantly."
          </p>

          <p style={{
            fontSize:'var(--text-base)',
            color:'var(--text-secondary)',
            lineHeight:1.7,
            maxWidth:'560px',
            margin:'0 auto var(--sp-10)',
          }}>
            Note Vault lets you create, organize, search, pin and securely manage
            your notes — all in one clean, fast workspace.
          </p>

          {/* CTAs */}
          <div style={{ display:'flex', gap:'var(--sp-3)', justifyContent:'center', flexWrap:'wrap' }}>
            <Link to="/register" className="btn btn-primary btn-xl">
              Get Started <ArrowRight size={18} />
            </Link>
            <Link to="/login" className="btn btn-secondary btn-xl">
              Sign In
            </Link>
          </div>

          <p style={{ marginTop:'var(--sp-5)', fontSize:'var(--text-xs)', color:'var(--text-muted)' }}>
            Free to use · No credit card required
          </p>
        </div>

        {/* App mockup */}
        <div style={{
          maxWidth:'820px', margin:'var(--sp-16) auto 0',
          background:'var(--surface)', border:'1px solid var(--border)',
          borderRadius:'var(--r-2xl)',
          boxShadow:'0 30px 60px -12px rgba(15,23,42,0.14), 0 0 0 1px rgba(226,232,240,0.7)',
          overflow:'hidden',
        }}>
          {/* Browser chrome */}
          <div style={{ background:'var(--gray-50)', borderBottom:'1px solid var(--border)', padding:'0.75rem 1.25rem', display:'flex', alignItems:'center', gap:'0.5rem' }}>
            {['#fca5a5','#fcd34d','#86efac'].map((c,i)=>(
              <div key={i} style={{ width:'0.625rem', height:'0.625rem', borderRadius:'50%', background:c }} />
            ))}
            <div style={{ flex:1, height:'1.4rem', background:'var(--border)', borderRadius:'var(--r-md)', margin:'0 1rem', maxWidth:'220px', display:'flex', alignItems:'center', paddingLeft:'0.75rem' }}>
              <span style={{ fontSize:'0.65rem', color:'var(--text-muted)' }}>note-vault.app/dashboard</span>
            </div>
          </div>
          {/* Dashboard preview */}
          <div style={{ padding:'1.5rem', background:'var(--bg)' }}>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'1.25rem' }}>
              <div>
                <div style={{ fontSize:'0.9rem', fontWeight:700 }}>Good morning, Alex 👋</div>
                <div style={{ fontSize:'0.72rem', color:'var(--text-muted)', marginTop:'0.1rem' }}>Here's what's in your vault</div>
              </div>
              <div style={{ background:'var(--primary)', color:'#fff', borderRadius:'var(--r-md)', padding:'0.35rem 0.8rem', fontSize:'0.72rem', fontWeight:600 }}>+ New Note</div>
            </div>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'0.65rem', marginBottom:'1.1rem' }}>
              {[{l:'Total Notes',v:'24',c:'var(--primary)',b:'var(--primary-50)'},{l:'Pinned',v:'6',c:'var(--warning)',b:'var(--warning-50)'},{l:'Categories',v:'5',c:'var(--success)',b:'var(--success-100)'}].map(s=>(
                <div key={s.l} style={{ background:s.b, border:`1px solid ${s.c}22`, borderRadius:'var(--r-lg)', padding:'0.8rem' }}>
                  <div style={{ fontSize:'1.35rem', fontWeight:800, color:s.c, lineHeight:1 }}>{s.v}</div>
                  <div style={{ fontSize:'0.65rem', color:s.c, opacity:0.8, marginTop:'0.2rem', fontWeight:500 }}>{s.l}</div>
                </div>
              ))}
            </div>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(160px,1fr))', gap:'0.65rem' }}>
              {[
                {title:'Q4 planning notes',cat:'Work',pinned:true},
                {title:'Weekend reading list',cat:'Personal',pinned:false},
                {title:'API design patterns',cat:'Dev',pinned:false},
              ].map(n=>(
                <div key={n.title} style={{ background:'var(--surface)', border:`1px solid ${n.pinned?'#fde68a':'var(--border)'}`, borderLeft:n.pinned?'3px solid var(--warning)':undefined, borderRadius:'var(--r-lg)', padding:'0.75rem' }}>
                  <div style={{ fontSize:'0.75rem', fontWeight:600, marginBottom:'0.4rem', lineHeight:1.3 }}>{n.pinned?'📌 ':''}{n.title}</div>
                  <div style={{ fontSize:'0.62rem', background:'var(--primary-50)', color:'var(--primary)', borderRadius:'var(--r-full)', display:'inline-block', padding:'0.1rem 0.45rem', fontWeight:600 }}>{n.cat}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── FEATURES ─────────────────────────────────────────── */}
      <section style={{ maxWidth:'var(--max-w)', margin:'0 auto', padding:'6rem var(--sp-6)' }}>
        <div style={{ textAlign:'center', marginBottom:'3.5rem' }}>
          <h2 style={{ marginBottom:'var(--sp-4)' }}>Everything you need to stay organized</h2>
          <p style={{ fontSize:'var(--text-lg)', color:'var(--text-secondary)', maxWidth:'480px', margin:'0 auto', lineHeight:1.65 }}>
            Designed to be fast, focused, and completely distraction-free.
          </p>
        </div>

        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(280px,1fr))', gap:'var(--sp-5)' }}>
          {FEATURES.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="card card-hover"
              style={{ transition:'box-shadow var(--t-base), transform var(--t-base), border-color var(--t-base)' }}
              onMouseEnter={e=>{ e.currentTarget.style.transform='translateY(-4px)'; }}
              onMouseLeave={e=>{ e.currentTarget.style.transform='translateY(0)'; }}
            >
              <div style={{
                width:'2.75rem', height:'2.75rem',
                background:'var(--primary-50)', borderRadius:'var(--r-lg)',
                display:'flex', alignItems:'center', justifyContent:'center',
                color:'var(--primary)', marginBottom:'var(--sp-4)',
                border:'1px solid var(--primary-100)',
              }}>
                <Icon size={18} />
              </div>
              <h4 style={{ marginBottom:'var(--sp-2)', fontSize:'var(--text-base)' }}>{title}</h4>
              <p style={{ fontSize:'var(--text-sm)', color:'var(--text-secondary)', lineHeight:1.65 }}>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── HOW IT WORKS ─────────────────────────────────────── */}
      <section style={{ background:'var(--surface)', borderTop:'1px solid var(--border)', borderBottom:'1px solid var(--border)', padding:'5rem var(--sp-6)' }}>
        <div style={{ maxWidth:'var(--max-w)', margin:'0 auto' }}>
          <div style={{ textAlign:'center', marginBottom:'3.5rem' }}>
            <h2 style={{ marginBottom:'var(--sp-4)' }}>How it works</h2>
            <p style={{ fontSize:'var(--text-lg)', color:'var(--text-secondary)', maxWidth:'420px', margin:'0 auto' }}>
              Up and running in under a minute.
            </p>
          </div>

          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))', gap:'var(--sp-8)', maxWidth:'800px', margin:'0 auto' }}>
            {HOW_IT_WORKS.map(({ icon: Icon, step, title, desc }) => (
              <div key={step} style={{ display:'flex', flexDirection:'column', alignItems:'center', textAlign:'center', gap:'var(--sp-4)' }}>
                <div style={{
                  width:'4rem', height:'4rem',
                  background:'linear-gradient(135deg,var(--primary-50),var(--accent-50,#f0f9ff))',
                  border:'1px solid var(--primary-100)',
                  borderRadius:'var(--r-2xl)',
                  display:'flex', alignItems:'center', justifyContent:'center',
                  color:'var(--primary)',
                }}>
                  <Icon size={22} />
                </div>
                <div>
                  <div style={{ fontSize:'var(--text-xs)', fontWeight:700, color:'var(--primary)', letterSpacing:'0.08em', marginBottom:'var(--sp-1)' }}>STEP {step}</div>
                  <h4 style={{ marginBottom:'var(--sp-2)', fontSize:'var(--text-lg)' }}>{title}</h4>
                  <p style={{ fontSize:'var(--text-sm)', color:'var(--text-secondary)', lineHeight:1.6 }}>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ─────────────────────────────────────────── */}
      <section style={{
        padding:'5rem var(--sp-6)', textAlign:'center',
        background:'linear-gradient(135deg,var(--primary) 0%,#6366f1 60%,var(--accent-dark,#0284c7) 100%)',
        position:'relative', overflow:'hidden',
      }}>
        <div aria-hidden style={{ position:'absolute',top:'-30%',left:'-8%',width:'28rem',height:'28rem',background:'rgba(255,255,255,0.05)',borderRadius:'50%' }} />
        <div aria-hidden style={{ position:'absolute',bottom:'-25%',right:'-6%',width:'22rem',height:'22rem',background:'rgba(255,255,255,0.04)',borderRadius:'50%' }} />
        <div style={{ maxWidth:'540px', margin:'0 auto', position:'relative' }}>
          <h2 style={{ color:'#fff', marginBottom:'var(--sp-4)' }}>Ready to organize your thoughts?</h2>
          <p style={{ color:'rgba(255,255,255,0.8)', fontSize:'var(--text-lg)', marginBottom:'var(--sp-8)', lineHeight:1.65 }}>
            Join Note Vault and start building your personal knowledge base today.
          </p>
          <Link
            to="/register"
            style={{
              display:'inline-flex', alignItems:'center', gap:'0.5rem',
              background:'#fff', color:'var(--primary)',
              padding:'0.875rem 2.25rem',
              borderRadius:'var(--r-lg)',
              fontWeight:700, fontSize:'var(--text-base)',
              textDecoration:'none',
              boxShadow:'0 4px 16px rgba(0,0,0,0.12)',
              transition:'transform 150ms ease,box-shadow 150ms ease',
            }}
            onMouseEnter={e=>{ e.currentTarget.style.transform='translateY(-2px)'; e.currentTarget.style.boxShadow='0 8px 24px rgba(0,0,0,0.18)'; }}
            onMouseLeave={e=>{ e.currentTarget.style.transform='translateY(0)'; e.currentTarget.style.boxShadow='0 4px 16px rgba(0,0,0,0.12)'; }}
          >
            Create Your Vault <ArrowRight size={18} />
          </Link>
          <p style={{ marginTop:'var(--sp-5)', fontSize:'var(--text-sm)', color:'rgba(255,255,255,0.65)' }}>
            Already have an account?{' '}
            <Link to="/login" style={{ color:'rgba(255,255,255,0.9)', fontWeight:600 }}>Sign in</Link>
          </p>
        </div>
      </section>

      {/* ── FOOTER ───────────────────────────────────────────── */}
      <footer style={{ background:'var(--surface)', borderTop:'1px solid var(--border)', padding:'var(--sp-8) var(--sp-6)' }}>
        <div style={{ maxWidth:'var(--max-w)', margin:'0 auto', display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:'var(--sp-4)' }}>
          <div style={{ display:'flex', alignItems:'center', gap:'var(--sp-2)' }}>
            <div style={{ width:'1.75rem', height:'1.75rem', background:'linear-gradient(135deg,var(--primary),var(--accent,#0ea5e9))', borderRadius:'var(--r-sm)', display:'flex', alignItems:'center', justifyContent:'center', color:'#fff' }}>
              <BookMarked size={12} />
            </div>
            <span style={{ fontWeight:700, fontSize:'var(--text-sm)' }}>Note Vault</span>
          </div>
          <p style={{ fontSize:'var(--text-sm)', color:'var(--text-muted)' }}>
            © {new Date().getFullYear()} Note Vault · Your thoughts. Organized. Secure. Accessible.
          </p>
          <div style={{ display:'flex', gap:'var(--sp-5)' }}>
            <Link to="/login"    style={{ fontSize:'var(--text-sm)', color:'var(--text-secondary)' }}>Sign In</Link>
            <Link to="/register" style={{ fontSize:'var(--text-sm)', color:'var(--text-secondary)' }}>Register</Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
