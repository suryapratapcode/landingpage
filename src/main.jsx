import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const paths = {
 arrow: <><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></>,
 play: <path d="m9 5 11 7-11 7z"/>,
 layers: <><path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/></>,
 bolt: <path d="m13 2-9 12h7l-1 8 10-13h-7l0-7Z"/>,
 target: <><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/></>,
 check: <path d="m5 12 4 4L19 6"/>,
 grid: <><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/></>,
 chart: <><path d="M4 20h16M7 16v-5m5 5V5m5 11V8"/></>,
 users: <><circle cx="9" cy="8" r="3"/><path d="M3 20v-2a6 6 0 0 1 12 0v2M16 5a3 3 0 0 1 0 6m2 3a5 5 0 0 1 3 5"/></>,
 close: <path d="m6 6 12 12M18 6 6 18"/>,
 menu: <path d="M3 6h18M3 12h18M3 18h18"/>,
 spark: <><path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5L12 2Z"/></>,
};
function Icon({name, size=20}) {
 return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}
function Mark() {
 return <svg className="mark" viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" rx="15" fill="#6950df"/><ellipse cx="24" cy="24" rx="15" ry="7" transform="rotate(-40 24 24)" fill="none" stroke="white" strokeWidth="3"/><circle cx="24" cy="24" r="4" fill="#e3f59e"/></svg>;
}
const features = [
 {icon:'layers', title:'Everything in one place', text:'Keep tasks, notes and milestones together in a shared workspace.', color:'lilac'},
 {icon:'bolt', title:'Move work forward', text:'Turn priorities into clear next steps with simple, focused workflows.', color:'peach'},
 {icon:'target', title:'See the big picture', text:'Follow progress at a glance and spot what needs your attention.', color:'lime'},
];
const initialTasks = [
 {name:'Brand exploration', tag:'Design', done:true},
 {name:'Homepage wireframes', tag:'Design', done:false},
 {name:'Launch checklist', tag:'Planning', done:false},
];
function Dashboard({interactive=false}) {
 const [tasks,setTasks]=useState(initialTasks);
 const [tab,setTab]=useState('Overview');
 const completed=tasks.filter(t=>t.done).length;
 return <div className={'dashboard '+(interactive?'interactive':'')} aria-label="Workspace dashboard preview">
   <aside className="dash-side">
    <div className="dash-brand"><Mark/><span>orbitly</span></div>
    <div className="side-label">WORKSPACE</div>
    {['Overview','Projects','Insights'].map((item,i)=><button key={item} type="button" className={'side-item '+(tab===item?'selected':'')} onClick={()=>interactive && setTab(item)} disabled={!interactive}><Icon name={['grid','layers','chart'][i]} size={15}/>{item}</button>)}
    <div className="side-profile"><span className="avatar a1">JD</span><span>Jamie Davis<small>Workspace admin</small></span></div>
   </aside>
   <div className="dash-main">
    <div className="dash-top"><span>Workspace / {tab}</span><span className="tiny-dot"/></div>
    <h3>{tab==='Overview'?'Project overview':tab==='Projects'?'Your projects':'Workspace insights'}</h3>
    <p className="dash-sub">{tab==='Overview'?'Here’s what’s happening today.':tab==='Projects'?'Track your current work.':'A snapshot of task progress.'}</p>
    <div className="metrics"><div><small>Active projects</small><strong>08</strong><span className="metric-note">↗ 2 this month</span></div><div><small>Tasks completed</small><strong>{interactive?24+completed:25}</strong><span className="metric-note">↗ 12% this week</span></div></div>
    <div className="task-head"><b>{tab==='Insights'?'Task progress':'Recent tasks'}</b><span>{interactive?'Click to toggle':'This week'}</span></div>
    <div className="task-list">{tasks.map((t,i)=><div className="task-row" key={t.name}>
      <button type="button" className={'task-check '+(t.done?'checked':'')} aria-label={(t.done?'Mark incomplete: ':'Complete: ')+t.name} disabled={!interactive} onClick={()=>setTasks(old=>old.map((v,j)=>j===i?{...v,done:!v.done}:v))}>{t.done&&<Icon name="check" size={11}/>}</button>
      <span>{t.name}</span><em className={t.tag==='Design'?'tag-design':'tag-plan'}>{t.tag}</em>
    </div>)}</div>
   </div>
 </div>;
}
function App() {
 const [menu,setMenu]=useState(false);
 const [modal,setModal]=useState(null);
 const [email,setEmail]=useState('');
 const [submitted,setSubmitted]=useState(false);
 const dialog=useRef(null);
 const trigger=useRef(null);
 function openModal(type) { trigger.current=document.activeElement; setSubmitted(false);setEmail('');setMenu(false);setModal(type); }
 function closeModal() { setModal(null); }
 useEffect(()=>{
  if(!modal) return;
  const el=dialog.current;
  el.showModal();
  const previous=document.body.style.overflow;
  document.body.style.overflow='hidden';
  return ()=>{document.body.style.overflow=previous; if(el.open) el.close(); trigger.current?.focus();};
 },[modal]);
 return <>
 <header className="site-header"><div className="nav-wrap">
  <a className="brand" href="#home" onClick={()=>setMenu(false)}><Mark/>orbitly<span className="brand-period">.</span></a>
  <button className="menu-toggle" aria-label="Toggle navigation" aria-expanded={menu} onClick={()=>setMenu(!menu)}><Icon name={menu?'close':'menu'}/></button>
  <nav className={menu?'nav open':'nav'} aria-label="Main navigation">
   <a href="#features" onClick={()=>setMenu(false)}>Features</a><a href="#how-it-works" onClick={()=>setMenu(false)}>How it works</a>
   <button className="nav-cta" onClick={()=>openModal('signup')}>Get started <Icon name="arrow" size={16}/></button>
  </nav>
 </div></header>
 <main id="home">
 <section className="hero shell">
  <div className="hero-copy">
   <div className="eyebrow"><span className="live-dot"/> THE TEAM WORKSPACE</div>
   <h1>Make room for <span>better work.</span></h1>
   <p className="hero-description">Projects, tasks and ideas in one beautifully simple workspace. Keep your team aligned and your best work moving.</p>
   <div className="actions"><button className="primary" onClick={()=>openModal('signup')}>Get started free <Icon name="arrow" size={19}/></button><button className="secondary" onClick={()=>openModal('demo')}><span className="play-icon"><Icon name="play" size={13}/></span> Explore demo</button></div>
   <div className="hero-foot"><div className="avatars" aria-hidden="true"><span className="avatar a1">JD</span><span className="avatar a2">AK</span><span className="avatar a3">ML</span></div><span>Built for creative teams</span></div>
  </div>
  <div className="hero-art">
   <div className="art-grid"/><div className="orbit orbit-one"/><div className="orbit orbit-two"/>
   <div className="art-label"><Icon name="spark" size={15}/> WORKSPACE PREVIEW</div>
   <Dashboard/>
   <div className="float-note"><span className="note-icon"><Icon name="check" size={18}/></span><span><b>Task completed</b><small>Nice work, team!</small></span></div>
  </div>
 </section>
 <section className="features shell" id="features">
  <div className="section-heading"><div className="eyebrow"><span className="line"/> WHAT YOU GET</div><h2>Less busywork. More clarity.</h2><p>Everything your team needs to stay in sync.</p></div>
  <div className="feature-grid">{features.map(f=><article className="feature-card" key={f.title}><div className={'feature-icon '+f.color}><Icon name={f.icon} size={25}/></div><h3>{f.title}</h3><p>{f.text}</p></article>)}</div>
 </section>
 <section className="steps shell" id="how-it-works"><div className="steps-inner"><div><div className="eyebrow light">HOW IT WORKS</div><h2>Start in three steps.</h2></div><ol><li><b>01</b> Create your workspace</li><li><b>02</b> Add your projects</li><li><b>03</b> Track progress together</li></ol></div></section>
 </main>
 <footer className="footer shell"><a className="brand" href="#home"><Mark/>orbitly<span className="brand-period">.</span></a><span>© {new Date().getFullYear()} Orbitly</span></footer>
 {modal&&<dialog ref={dialog} className={'modal '+(modal==='demo'?'demo-modal':'')} onCancel={closeModal} onClick={e=>{if(e.target===e.currentTarget)closeModal();}}>
 <button className="close" aria-label="Close dialog" onClick={closeModal}><Icon name="close"/></button>
 {modal==='demo'?<><h2>Explore the workspace</h2><p>Switch views or toggle tasks to try the demo.</p><Dashboard interactive/></>:submitted==='error'?<><h2>Storage unavailable</h2><p>Your browser could not save this demo request. Check your storage settings and try again.</p><button className="primary" onClick={()=>setSubmitted(false)}>Try again</button></>:submitted?<><div className="feature-icon lime"><Icon name="check"/></div><h2>You're all set!</h2><p>Your demo request was saved on this device. This starter does not send email.</p><button className="primary" onClick={closeModal}>Done</button></>:<><div className="feature-icon lilac"><Icon name="spark"/></div><h2>Get started with Orbitly</h2><p>Enter an email to try the local signup flow.</p><form onSubmit={e=>{e.preventDefault();try{localStorage.setItem('orbitly-demo-email',email);setSubmitted(true);}catch{setSubmitted('error');}}}><label htmlFor="email">Email address</label><input id="email" type="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" autoFocus/><button className="primary" type="submit">Continue <Icon name="arrow" size={18}/></button></form></>}
 </dialog>}
 </>;
}
createRoot(document.getElementById('root')).render(<App/>);
