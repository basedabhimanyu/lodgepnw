import {useEffect,useState,useRef} from 'react'
import type {FormEvent} from 'react'
import {Bandit} from './src/components/bandit/Bandit'
import {pinnedDestination} from './src/config/destinations'
import {tracks,trackAt,faqFor,type Track} from './content'
import {contactEmail} from './src/lib/leads'

const mail='mailto:'+contactEmail
function Logo(){return <a href="/" className="wordmark" aria-label="LodgePNW home"><svg width="47" height="44" viewBox="0 0 56 50" fill="currentColor" aria-hidden="true"><circle cx="38" cy="12" r="8" fill="#ee7136"/><path d="M1 41 21 6l12 21 5-8 16 22H43L38 32l-4 7-13-22-14 24z"/><path d="M21 23 11 42h20zM3 45h49v3H3z"/></svg><span>Lodge<span>PNW</span></span></a>}
function Icon({t}:{t:Track}){return <svg width="42" height="42" viewBox="0 0 40 40" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" fill="none" aria-hidden="true"><path d={t.icon}/></svg>}
const nav=[['#sectors','Who we help'],['#how','How it works'],['#plans','Pricing'],['#faq','FAQ']]
function Header(){
 const [menu,show]=useState(false)
 const toggle=useRef<HTMLButtonElement>(null)
 return <header className="mast" onKeyDown={e=>{if(e.key==='Escape'){show(false);toggle.current?.focus()}}}>
  <div className="bound"><Logo/><nav id="navigation" data-open={menu} aria-label="Main" onClick={()=>show(false)}>{nav.map(([url,label])=><a key={url} href={url}>{label}</a>)}</nav>
  <a href="#start" className="action small" onClick={()=>show(false)}>Get a free demo </a>
  <button ref={toggle} className="hamburger" onClick={()=>show(!menu)} aria-expanded={menu} aria-controls="navigation" aria-label={menu?'Close menu':'Open menu'}><svg width="27" height="27" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d={menu?'M5 5l14 14M5 19 19 5':'M2 7h20M2 13h20M2 19h20'}/></svg></button>
 </div></header>
}
function Hero({t}:{t?:Track}){
 const [city,setCity]=useState<string|null>(null)
 useEffect(()=>setCity(pinnedDestination(location.search)),[])
 const lines=t?.headline||['Turn visits into','direct bookings.']
 return <>
 <section className="landscape" id="top">
 <div className="scenery" aria-hidden="true"><Bandit pose="wave" className="ranger"/></div>
 <div className="bound"><div className="pitch">
 <p className="eyebrow"><svg width="31" height="21" viewBox="0 0 31 21" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M1 18 11 3l10 15H1Zm15-8 6-7 8 15H18M8 9l3 2 3-2"/></svg>{city||'Pacific Northwest'} · {t?.name||'Web studio'}</p>
 <h1>{lines[0]}<br/><span>{lines[1]}<svg viewBox="0 0 470 25" preserveAspectRatio="none" aria-hidden="true"><path fill="currentColor" d="M0 16Q122 -4 299 4T470 17L440 16L460 21Q260 8 19 23L58 16Z"/></svg></span></h1>
 <p className="dek">{t?.copy||<>We build websites for independent <strong>stays, venues and experiences</strong> across the Pacific Northwest. Make it easy for guests to book or ask about a date.</>}</p>
 <div className="actions"><a className="action" href="#start">Get a free demo </a><a className="under" href="#example">See an example</a></div>
 </div></div>
 </section>
 <section id="sectors" aria-label="Who we help"><div className="bound sectors">{tracks.map(v=><a key={v.slug} href={'/'+v.slug} aria-current={t===v?'page':undefined}><Icon t={v}/><span>{v.name}</span></a>)}</div></section>
 </>
}
function Sample({t,choose}:{t:Track,choose:(t:Track)=>void}){
 const [n,setN]=useState(t.value)
 return <div className="sampler"><div className="ticket"><Icon t={t}/><span className="eyebrow">Example only · {t.name}</span></div><h3>{t.example}</h3>
 <div className="answers"><label htmlFor="number">{t.question}</label><output htmlFor="number">{n} {n===1?t.unit==='people'?'person':t.unit.slice(0,-1):t.unit}</output></div>
 <input type="range" min={1} max={t.max} id="number" value={n} onChange={e=>setN(+e.target.value)}/>
 <div className="suggest"><span className="eyebrow">Suggested fit</span><strong aria-live="polite">{t.result(n)}</strong></div>
 <a href="#start" className="under" onClick={()=>choose(t)}>Request my own version </a></div>
}
function Example({t,choose}:{t?:Track,choose:(t:Track)=>void}){
 const [selected,set]=useState(t||tracks[1])
 return <section className="example pad" id="example"><div className="bound halves"><div>
 <p className="eyebrow">Try a sample</p>
 <h2>{t?'Before they inquire.':'One less guess for your guests.'}</h2>
 {!t&&<div className="choices" role="group" aria-label="Sample business type">{tracks.map(v=><button key={v.slug} aria-pressed={selected===v} onClick={()=>set(v)}>{v.name}</button>)}</div>}
 <p className="explain">{selected.hint}</p>
 {t?<ul className="list">{t.features.map(x=><li key={x}>{x}</li>)}</ul>:<a className="under" href={'/'+selected.slug}>Explore {selected.name.toLowerCase()} </a>}
 </div><Sample key={selected.slug} t={selected} choose={choose}/></div></section>
}
const steps=[['01','Free demo','Send your website or listing. I’ll mock up one improvement using your actual offer, so you can see what guests would experience.'],['02','Scope & build','We agree on the pages, price and timeline. I build around your current calendar, reservation software or sales inbox.'],['03','Test & launch','We check the site together on phones and computers, follow a booking or inquiry through, and launch when you approve.']]
function Savings(){
 const [revenue,setRevenue]=useState(120000)
 const [share,setShare]=useState(15)
 const [fees,setFees]=useState(15.5)
 const amount=revenue*share/100
 const usd=(n:number)=>'$'+Math.round(n).toLocaleString('en-US')
 return <section id="math" className="bound halves pad"><div><p className="eyebrow">For independent stays</p><h2>What could you keep?</h2><p>Estimate the difference in fees if some guests book on your website. Set the commission to match your own agreement.</p></div>
 <div className="sampler">
 <label className="answers" htmlFor="volume">Annual booking revenue <output>{usd(revenue)}</output></label><input type="range" id="volume" min={20000} max={600000} step={5000} value={revenue} onChange={e=>setRevenue(+e.target.value)}/>
 <label className="answers" htmlFor="share">Shift to direct <output>{share}%</output></label><input type="range" id="share" min={0} max={60} value={share} onChange={e=>setShare(+e.target.value)}/>
 <label className="answers" htmlFor="fees">Platform commission <output>{fees}%</output></label><input type="range" id="fees" min={3} max={30} step={0.5} value={fees} onChange={e=>setFees(+e.target.value)}/>
 <div className="suggest"><span className="eyebrow">Estimated yearly savings</span><strong>{usd(amount*(fees-3)/100)}</strong><p>Assumes {usd(amount)} in bookings move to direct checkout with 3% payment processing. Excludes website and software costs.</p></div>
 </div></section>
}
function Process(){return <section id="how" className="bound pad"><p className="eyebrow">How it works</p><h2>See it before you commit.</h2><div className="columns">{steps.map(([n,title,desc],i)=><article className="step" key={n}><Bandit pose={(['phone','hammer','thumbs'] as const)[i]}/><span className="eyebrow">Step {n}</span><h3>{title}</h3><p>{desc}</p></article>)}</div></section>}
function Pricing({t,plan}:{t?:Track,plan:(s:string)=>void}){
 const plans=[['Focused update','$1,500','One specific improvement on your existing site.','A mobile page or form update','Clearer copy and a direct next step','Phone and desktop testing'],['Custom project',t?'$'+t.price.toLocaleString('en-US'):'$2,500',t?.quote||'A planning page designed around the way your guests choose.',...(t?.features||['A package or space comparison','A tailored inquiry form','Connection to your current workflow'])],['Full website','$3,500','A complete home for your business online.','Custom design and service pages','Direct booking or event inquiries','Local search setup and launch support']]
 return <section id="plans" className="pad pricing"><div className="bound"><p className="eyebrow">Pricing · USD</p><h2>A clear price before we start.</h2><p>Half to start, half at launch. No required monthly plan.</p>
 <div className="columns">{plans.map(([title,cost,blurb,...items],i)=><article key={title}><h3>{title}</h3><p>{blurb}</p><div className="cost"><small className="eyebrow">From</small> {cost}</div><ul className="list">{items.map(x=><li key={x}>{x}</li>)}</ul><a className={'action '+(i===1?'':'outlined')} href="#start" onClick={()=>plan(title)}>Ask about this </a></article>)}</div>
 {t?.slug==='stays'&&<p className="pilot">Lodging pilot · The first two eligible owners this season can get a direct booking fix for $750 in exchange for a case study and testimonial. <a href={mail+'?subject=Lodging%20pilot'}>Ask about availability.</a></p>}
 </div></section>
}
function Faq({t}:{t?:Track}){
 const questions=faqFor(t)
 return <section id="faq" className="bound pad halves"><div><p className="eyebrow">FAQ</p><h2>Good to know.</h2><p>Have a different question?</p><a className="under" href={mail}>{contactEmail} </a></div><div>{questions.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
 <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org','@type':'FAQPage',mainEntity:questions.map(([name,text])=>({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}}))})}}/></section>
}
function Demo({kind,choose,plan,setPlan}:{kind:string,choose:(s:string)=>void,plan:string,setPlan:(s:string)=>void}){
 const [state,status]=useState<'ready'|'sending'|'success'|'failed'>('ready')
 const [fallback,setFallback]=useState(mail)
 async function send(e:FormEvent<HTMLFormElement>){
 e.preventDefault()
 if(state==='sending')return
 const f=new FormData(e.currentTarget)
 if(f.get('fax')){status('success');return}
 const val=(k:string)=>String(f.get(k)||'').trim()
 const subject='LodgePNW demo · '+kind
 const fields={Business:kind,Website:val('site'),BookingTool:val('tool'),Email:val('email'),Interest:plan||'Free personalized demo',Notes:val('notes'),Page:location.origin+location.pathname,Market:pinnedDestination(location.search)||''}
 setFallback(mail+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(Object.entries(fields).filter(([,v])=>v).map(([k,v])=>k+': '+v).join('\n')))
 status('sending')
 try{
 const id=import.meta.env.VITE_FORMSUBMIT_ID||'2e731b3f4a61c6c0ece89e7315f123cb'
 const result=await fetch('https://formsubmit.co/ajax/'+id,{method:'POST',headers:{Accept:'application/json','Content-Type':'application/json'},body:JSON.stringify({...fields,_subject:subject,_replyto:fields.Email,_template:'table',_captcha:'false'}),signal:AbortSignal.timeout(15000)})
 if(!result.ok||String((await result.json()).success)!=='true')throw Error()
 status('success')
 }catch{status('failed')}
 }
 return <section className="pad close" id="start"><div className="bound halves"><div><p className="eyebrow">Free personalized demo</p><h2>Let’s start with your site.</h2><p>I’m Abhimanyu, founder of LodgePNW. Send me a link and I’ll show you one change I’d make to help guests book or inquire directly. No call or payment required.</p>
 <a className="byline" href={mail}><Bandit pose="head"/><span><strong>Abhimanyu Nainkhwal</strong><br/>{contactEmail}</span></a></div>
 {state==='success'?<div className="sampler" role="status"><Bandit pose="thumbs" className="w-24"/><h3>Request received.</h3><p>I’ll reply by email about your demo.</p></div>:<form method="post" onSubmit={send} className="sampler" aria-label="Free demo request">
 <input name="fax" tabIndex={-1} autoComplete="off" hidden aria-hidden="true"/>
 <label>Business type<select name="type" required value={kind} onChange={e=>choose(e.target.value)}><option disabled value="">Choose your business</option>{[...tracks.map(x=>x.name),'Other'].map(x=><option key={x}>{x}</option>)}</select></label>
 <label>Website or listing<input name="site" required pattern=".*\S.*" inputMode="url" autoComplete="url" placeholder="yourbusiness.com" maxLength={400}/></label>
  {kind==='Stays'&&<label>Booking tool (optional)<input name="tool" maxLength={90} placeholder="Hostaway, Lodgify, direct email…"/></label>}
 <label>Work email<input name="email" required type="email" autoComplete="email" placeholder="you@yourbusiness.com" maxLength={220}/></label>
 {plan&&<div className="selectedPlan">{plan}<button type="button" aria-label="Clear plan" onClick={()=>setPlan('')}>×</button></div>}
 <label>What would you like to improve? (optional)<textarea name="notes" rows={2} maxLength={800} placeholder="More weekday bookings, wedding tours…"/></label>
 <button type="submit" className="action" disabled={state==='sending'}>{state==='sending'?'Sending…':'Request my free demo'} </button>
 {state==='failed'&&<p role="alert">The form couldn’t send your request. <a href={fallback}>Open a prefilled email</a> or write to {contactEmail}.</p>}</form>}
 </div></section>
}
export default function Hospitality({path}:{path:string}){
 const t=trackAt(path)
 const [kind,choose]=useState(t?.name||'')
 useEffect(()=>{
  const oldTargets:Record<string,string>={'#leaks':'example','#teardown':'start','#bandit':'start','#math':'math'}
  if(location.hash==='#math'&&!t){location.replace('/stays#math');return}
  const anchor=oldTargets[location.hash]
  if(anchor)document.getElementById(anchor)?.scrollIntoView()
 },[t])
 const [plan,setPlan]=useState('')
 return <><a className="skip" href="#main">Skip to content</a><Header/><main id="main">
 <Hero t={t}/><Example t={t} choose={v=>{choose(v.name);setPlan('')}}/><Process/>{t?.slug==='stays'&&<Savings/>}<Pricing t={t} plan={setPlan}/><Faq t={t}/>
 <Demo kind={kind} choose={choose} plan={plan} setPlan={setPlan}/></main>
 <footer className="bound foot"><Logo/><div><span>Washington · Oregon · North Idaho</span><a href={mail}>{contactEmail}</a></div><a href="#top" className="under">Back to top</a></footer></>
}
