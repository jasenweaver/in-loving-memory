import {useEffect,useRef,useState,lazy,Suspense} from 'react'
import {Link,NavLink,Route,Routes,useLocation} from 'react-router-dom'
import {Menu,Search,ShoppingBag,UserRound,X} from 'lucide-react'
import {Brand,ButtonLink,PageHead} from './ui'
import {useDemo} from './state'
import Home,{How,About} from './Home'
const Memorials=lazy(()=>import('./Memorials'))
const Commerce=lazy(()=>import('./Commerce'))
const Create=lazy(()=>import('./Create'))
const Partner=lazy(()=>import('./Partner'))

const nav=[['Home','/'],['Find a Loved One','/find'],['Create a Memorial','/create'],['Memorial Plaques','/plaques'],['Send Flowers','/flowers'],['Gravesite Care','/care'],['How It Works','/how'],['Partnerships','/partnerships'],['About Us','/about'],['My Account','/account']]
export default function App(){
 const [open,setOpen]=useState(false)
 const more=useRef<HTMLDetailsElement>(null)
 const {pathname}=useLocation()
 const {cart,toast,setToast}=useDemo()
 const count=cart.reduce((n,line)=>n+line.quantity,0)
 useEffect(()=>{window.scrollTo(0,0);setOpen(false);more.current?.removeAttribute('open')},[pathname])
 useEffect(()=>{if(toast){const timer=window.setTimeout(()=>setToast(''),3400);return ()=>clearTimeout(timer)}},[toast,setToast])
 return <>
  <a className="skip" href="#main-content" onClick={e=>{e.preventDefault();document.getElementById('main-content')?.focus()}}>Skip to content</a>
  <div className="disclosure">Interactive demonstration <span>·</span> All memorials are fictional <span>·</span> Orders are simulated</div>
  <header className="site-head"><div className="wrap head-inner"><Brand/><nav aria-label="Main navigation" className={open?'nav open':'nav'}>{nav.map(([label,to],i)=><NavLink key={to} to={to} end className={i===0||i>6?'mobile-only':''}>{label}</NavLink>)}<details ref={more} className="nav-more desktop-only"><summary>More</summary><div>{nav.slice(7,9).map(([label,to])=><NavLink key={to} end to={to}>{label}</NavLink>)}</div></details></nav><div className="head-actions"><Link aria-label="Search memorials" to="/find"><Search size={20}/></Link><Link aria-label="My account" to="/account"><UserRound size={19}/></Link><Link aria-label={'Shopping cart, '+count+' items'} to="/cart"><ShoppingBag size={20}/>{count>0&&<b>{count}</b>}</Link><button onClick={()=>setOpen(!open)} aria-expanded={open} aria-label={open?'Close menu':'Open menu'} className="icon-button menu">{open?<X/>:<Menu/>}</button></div></div></header>
  <main id="main-content" tabIndex={-1}><Suspense fallback={<p className="wrap section" role="status">Loading…</p>}><Routes>
    <Route path="/" element={<Home/>}/><Route path="/find" element={<Memorials mode="search"/>}/><Route path="/memorial/:id" element={<Memorials mode="profile"/>}/>
    <Route path="/create" element={<Create/>}/><Route path="/how" element={<How/>}/><Route path="/about" element={<About/>}/>
    {(['plaques','flowers','care','plans','cart','checkout','account'] as const).map(mode=><Route key={mode} path={'/'+mode} element={<Commerce mode={mode}/>}/>)}
    <Route path="/partnerships" element={<Partner mode="partnerships"/>}/><Route path="/opportunity" element={<Partner mode="opportunity"/>}/>
    {['privacy','terms','disclosure'].map(mode=><Route key={mode} path={'/'+mode} element={<Legal mode={mode}/>}/>)}
    <Route path="*" element={<><PageHead tag="PAGE UNAVAILABLE" title="We couldn’t find that page.">Try the memorial directory or return to the homepage.</PageHead><div className="wrap section"><ButtonLink to="/">Back to home</ButtonLink></div></>}/>
  </Routes></Suspense></main>
  <footer><div className="wrap footer-grid"><div><Brand/><p>Every life has a story.<br/>Let it live forever.</p></div><div><h3>Remember</h3>{nav.slice(1,3).map(([name,to])=><Link key={to} to={to}>{name}</Link>)}<Link to="/plans">Memorial plans</Link><Link to="/how">How it works</Link></div><div><h3>Care & services</h3>{nav.slice(3,6).map(([name,to])=><Link key={to} to={to}>{name}</Link>)}<Link to="/partnerships">Partnerships</Link></div><div><h3>In Loving Memory</h3><Link to="/about">About us</Link><Link to="/account">My account</Link><Link to="/privacy">Privacy policy</Link><Link to="/terms">Terms of use</Link></div></div><div className="wrap footer-bottom"><span>© {new Date().getFullYear()} In Loving Memory</span><Link to="/disclosure">Demonstration disclosure</Link></div></footer>
  {toast&&<div className="toast" role="status">{toast}</div>}
 </>
}
function Legal({mode}:{mode:string}){
 const copy:Record<string,[string,string,string]> = {
  privacy:['Privacy policy','This concept demo runs in your browser. Local storage holds demo memorials, orders, saved items and preferences on this device. Clear this site’s browser data to remove them.','Use fictional details and sample or generated images. The demo has no account registration, marketing analytics or payment fields. Hosting providers may process normal connection requests. External map links open a separate service.'],
  terms:['Terms of use','This site is an interactive business concept. Prices, packages, services, places, and schedules are illustrative. A simulated confirmation creates no order, contract, delivery, or payment.','All memorial records and family quotes are fictional. Cemetery permission, local availability, and monument material checks would apply to real installations or care.'],
  disclosure:['Demonstration disclosure','All memorial profiles, plot records, family quotes, purchases and service reports are fictional. Product photography and portraits are illustrative. Public sample memorials can be shared by link or QR.','Custom memorials, tributes, candles, orders and preferences stay in the browser where you created them. The partner calculator uses illustrative assumptions and has no access to customer or transaction data.'],
 }
 const [title,a,b]=copy[mode]
 return <><PageHead tag="IN LOVING MEMORY" title={title}>{a}</PageHead><div className="wrap narrow section"><p>{b}</p></div></>
}
