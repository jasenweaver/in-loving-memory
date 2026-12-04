import {useEffect,useRef,useState,type ReactNode} from 'react'
import {Link} from 'react-router-dom'
import {ArrowUpRight,BookOpen,Flower2,Image as ImageIcon,Leaf,MapPin,QrCode,Search,Sprout,X} from 'lucide-react'
import QRCode from 'qrcode'
import {asset,type Memorial} from './data'

export function Img({name,alt,className='',eager=false}:{name:string;alt:string;className?:string;eager?:boolean}){
  return <img className={className} src={name.startsWith('data:image/')?name:asset(name)} alt={alt} loading={eager?'eager':'lazy'} decoding={eager?'auto':'async'}/>
}
export function Portrait({m,eager=false}:{m:Memorial;eager?:boolean}){
  return m.portrait?<Img className="portrait" name={m.portrait} alt={'Illustrative portrait for '+m.name} eager={eager}/>:<div className="portrait initials" aria-label={'Monogram for '+m.name}>{m.name.split(' ').filter(s=>s!=='&').slice(0,2).map(s=>s[0]).join('')}</div>
}
export function Brand(){return <Link className="brand" to="/" aria-label="In Loving Memory home"><span className="brand-icon"><Sprout size={22}/></span><span>In Loving Memory <small>DIGITAL MEMORIALS</small></span></Link>}
export function ButtonLink({to,children,secondary=false}:{to:string;children:ReactNode;secondary?:boolean}){
  return <Link className={'button'+(secondary?' secondary':'')} to={to}>{children}</Link>
}
export function PageHead({tag,title,children}:{tag:string;title:string;children:ReactNode}){
  return <header className="page-head"><div className="wrap"><span className="eyebrow">{tag}</span><h1>{title}</h1><p>{children}</p></div></header>
}
export function MemorialCard({m}:{m:Memorial}){
  return <article className="card memorial-card"><Link to={'/memorial/'+m.id} className="card-photo" tabIndex={-1} aria-hidden="true"><Portrait m={m}/></Link><div className="card-body"><p className="eyebrow">{m.local?'Browser-local memorial':m.veteran?'Veteran memorial':'Fictional memorial'}</p><h3><Link to={'/memorial/'+m.id}>{m.name}</Link></h3><p className="muted">{m.birth.slice(0,4)}–{m.death.slice(0,4)} · {m.title}</p><p className="place"><MapPin size={15}/>{m.cemetery} · {m.city}, {m.state}</p><Link className="text-link" to={'/memorial/'+m.id} aria-label={'View memorial for '+m.name}>View memorial <ArrowUpRight size={15}/></Link></div></article>
}
export function Lookup({onSubmit}:{onSubmit:(q:string)=>void}){
  const [q,setQ]=useState('')
  return <form className="lookup" onSubmit={e=>{e.preventDefault();onSubmit(q.trim())}}><label className="searchbox"><Search size={19}/><span className="sr-only">Name, city, or cemetery</span><input value={q} maxLength={100} onChange={e=>setQ(e.target.value)} placeholder="Name, city, or cemetery"/></label><button className="button">Search memorials</button></form>
}
export function Steps(){
  const steps=[{Icon:BookOpen,title:'Create their memorial',copy:'Start with a name and a few words about what made them special.'},{Icon:ImageIcon,title:'Tell their story',copy:'Add photos, stories, and the memories family members still share.'},{Icon:QrCode,title:'Connect it to a place',copy:'Link a QR plaque to their page so visitors can open it at the gravesite.'},{Icon:Leaf,title:'Keep it in the family',copy:'Share their page and give the next generation a place to find it.'}]
  return <div className="steps">{steps.map(({Icon,title,copy})=><div key={title}><span className="line-icon"><Icon size={24}/></span><h3>{title}</h3><p>{copy}</p></div>)}</div>
}
export function Dialog({title,children,onClose}:{title:string;children:ReactNode;onClose:()=>void}){
  const ref=useRef<HTMLDialogElement>(null)
  useEffect(()=>{const dialog=ref.current; dialog?.showModal();return ()=>dialog?.close()},[])
  return <dialog ref={ref} aria-label={title} onCancel={onClose}><div className="dialog-top"><h2>{title}</h2><button type="button" className="icon-button" onClick={onClose} aria-label="Close dialog"><X size={23}/></button></div>{children}</dialog>
}
export function memorialUrl(id:string){return new URL('#/memorial/'+encodeURIComponent(id),window.location.href).href}
export function QR({id,download=false}:{id:string;download?:boolean}){
  const url=memorialUrl(id)
  const [code,setCode]=useState('')
  useEffect(()=>{let active=true;QRCode.toDataURL(url,{width:360,margin:4,errorCorrectionLevel:'M'}).then(result=>{if(active)setCode(result)}).catch(()=>{if(active)setCode('')});return ()=>{active=false}},[url])
  return <div className="qr">{code?<img src={code} alt="Scannable QR code for this memorial" width={148} height={148}/>:<p role="status">Preparing QR code…</p>}{download&&code&&<a className="text-link" href={code} download={id+'-memorial-qr.png'}>Download QR code</a>}</div>
}
export const serviceLinks = [{to:'/plaques',name:'Memorial plaques',Icon:QrCode},{to:'/flowers',name:'Send flowers',Icon:Flower2},{to:'/care',name:'Gravesite care',Icon:Leaf}]
export async function copyText(text:string){
  try { await navigator.clipboard.writeText(text); return true } catch { return false }
}
