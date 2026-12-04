import {useState} from 'react'
import {Link,useParams,useSearchParams} from 'react-router-dom'
import {ArrowUpRight,Bookmark,Flame,Flower2,Heart,Leaf,MapPin,Play,Share2,QrCode} from 'lucide-react'
import {asset,findMemorials,type Memorial} from './data'
import {useDemo,useStored} from './state'
import {ButtonLink,copyText,Dialog,Img,MemorialCard,memorialUrl,PageHead,Portrait,QR} from './ui'

export default function Memorials({mode}:{mode:'search'|'profile'}){return mode==='search'?<Directory/>:<Profile/>}
function Directory(){
 const {records}=useDemo()
 const [params,setParams]=useSearchParams()
 const q=params.get('q')??''
 const [advanced,setAdvanced]=useState(false)
 const [filter,setFilter]=useState({birth:'',death:'',city:'',state:'',cemetery:'',veteran:'',sort:'name'})
 const results=findMemorials(records,{...filter,q})
 const fields=[['birth','Birth year'],['death','Death year'],['city','City'],['state','State'],['cemetery','Cemetery']] as const
 return <>
  <PageHead tag="MEMORIAL DIRECTORY" title="Find a loved one">Explore fictional memorials by name, location, year or military service.</PageHead>
  <section className="section wrap search-page">
   <div className="card card-body filter">
    <div className="form-row"><label>Search the directory<input value={q} onChange={e=>setParams(e.target.value?{q:e.target.value}:{},{replace:true})} maxLength={100} placeholder="Name, city, cemetery, or year"/></label><button className="button secondary" onClick={()=>setAdvanced(!advanced)} aria-expanded={advanced}>{advanced?'Hide filters':'More filters'}</button></div>
    {advanced&&<div className="form-row filters">{fields.map(([key,label])=><label key={key}>{label}<input value={filter[key]} inputMode={key==='birth'||key==='death'?'numeric':'text'} maxLength={key==='birth'||key==='death'?4:80} onChange={e=>setFilter({...filter,[key]:e.target.value})}/></label>)}<label>Military service<select value={filter.veteran} onChange={e=>setFilter({...filter,veteran:e.target.value})}><option value="">Any memorial</option><option value="yes">Veterans</option><option value="no">Other memorials</option></select></label></div>}
   </div>
   <div className="result-bar"><p role="status">{results.length} {results.length===1?'memorial':'memorials'} found</p><label>Sort by <select value={filter.sort} onChange={e=>setFilter({...filter,sort:e.target.value})}><option value="name">Name A–Z</option><option value="recent">Most recent passing</option></select></label></div>
   {results.length?<div className="grid three">{results.map(m=><MemorialCard key={m.id} m={m}/>)}</div>:<div className="card card-body empty"><h2>No matching memorials</h2><p>Try a shorter name, a different spelling, or fewer filters.</p><button className="button" onClick={()=>{setFilter({birth:'',death:'',city:'',state:'',cemetery:'',veteran:'',sort:'name'});setParams({})}}>Clear search</button></div>}
  </section>
 </>
}
const tabs=[['story','Life story'],['photos','Photos & film'],['tributes','Tributes'],['location','Gravesite'],['qr','QR & sharing']]
const dateLabel=(date:string)=>new Date(date+'T12:00:00').toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'})
function Profile(){
 const {id}=useParams()
 const state=useDemo()
 const m=state.records.find(record=>record.id===id)
 const [params,setParams]=useSearchParams()
 const [dialog,setDialog]=useState('')
 const [photo,setPhoto]=useState('')
 const [amount,setAmount]=useState(25)
 const [pledges,savePledges]=useStored<Record<string,number>>('pledges',{})
 const current=tabs.some(([key])=>key===params.get('tab'))?params.get('tab'):'story'
 if(!m)return <><PageHead tag="MEMORIAL UNAVAILABLE" title="This memorial isn’t available here.">Memorials created in the demo can be opened on the browser where they were published.</PageHead><div className="section wrap"><ButtonLink to="/find">Browse sample memorials</ButtonLink></div></>
 const memorial=m
 const lit=state.candles.includes(m.id)
 const saved=state.saved.includes(m.id)
 const gallery=(m.gallery?.length?m.gallery:[m.portrait,'garden.webp','flowers.webp']).filter((img):img is string=>!!img)
 function toggle(what:'candle'|'save'){
  const isCandle=what==='candle'
  const entries=isCandle?state.candles:state.saved
  const active=entries.includes(memorial.id)
  const next=active?entries.filter(entry=>entry!==memorial.id):[...entries,memorial.id]
  const ok=isCandle?state.setCandles(next):state.setSaved(next)
  state.setToast(ok?(isCandle?(active?'Your candle was removed.':'You lit a candle in remembrance.'):(active?'Memorial removed from saved items.':'Memorial saved to your account.')):'This browser could not save your change.')
 }
 async function share(text:string){
  state.setToast(await copyText(text)?'Link copied.':'Copy unavailable. Select the link in the sharing panel.')
 }
 return <>
  <section className="memorial-banner"><div className="wrap memorial-intro"><Portrait m={m} eager/><div><span className="eyebrow">{m.local?'BROWSER-LOCAL MEMORIAL':'FICTIONAL DEMONSTRATION MEMORIAL'}</span><h1>{m.name}</h1><p className="memorial-dates">{m.id==='ruth-and-arthur-bell'?'Ruth (1946–2022) · Arthur (1944–2024)':dateLabel(m.birth)+' – '+dateLabel(m.death)}</p><p className="serif">{m.title}</p>{m.veteran&&<p className="service-tag">{m.veteran}</p>}<div className="actions"><button className="button" aria-pressed={lit} onClick={()=>toggle('candle')}><Flame size={18}/>{lit?'Candle lit':'Light a candle'}</button><button className="button secondary" onClick={()=>setDialog('share')}><Share2 size={17}/> Share memorial</button><button className="button secondary" aria-pressed={saved} onClick={()=>toggle('save')}><Bookmark size={17}/>{saved?'Saved':'Save'}</button></div></div></div></section>
  <div className="memorial-nav"><nav aria-label="Memorial sections" className="wrap">{tabs.map(([key,label])=><button key={key} onClick={()=>setParams({tab:key})} aria-current={current===key?'page':undefined}>{label}</button>)}</nav></div>
  <div className="wrap section profile-grid"><section className="profile-content">
   {current==='story'&&<><span className="eyebrow">REMEMBERING THEIR LIFE</span><h2>{m.title}</h2><p className="story-lead">{m.story}</p>{[['Obituary',m.obituary],['Family',m.family],['Interests',m.interests],['What they leave behind',m.legacy]].filter(([,v])=>v).map(([label,value])=><section className="story-part" key={label}><h3>{label}</h3><p>{value}</p></section>)}<h3>Life timeline</h3><ol className="timeline"><li><strong>{m.birth.slice(0,4)}</strong> Born</li>{m.id==='samuel-whitaker'&&<><li><strong>1967</strong> Began Air Force service</li><li><strong>1974</strong> Married Evelyn</li></>}<li><strong>{m.death.slice(0,4)}</strong> Remembered by family and friends</li></ol></>}
   {current==='photos'&&<><h2>Photos & film</h2><p>Illustrative images for this remembrance.</p><div className="grid three gallery">{gallery.map((name,i)=><button key={i} onClick={()=>setPhoto(name)} aria-label={'Enlarge photo '+(i+1)}><Img name={name} alt={'Memorial gallery photo '+(i+1)}/></button>)}</div>{m.id==='samuel-whitaker'&&<div className="video"><h3><Play size={18}/> A life remembered</h3><video controls preload="metadata" playsInline aria-label="Silent sample memorial slideshow" poster={asset('samuel.webp')} src={asset('samuel-remembrance.mp4')}/><p className="muted">Silent memorial slideshow using fictional sample imagery.</p></div>}</>}
   {current==='tributes'&&<><h2>Tributes & guestbook</h2><p>Leave a fictional memory. Entries are saved in this browser.</p>{[...(m.initialTribute?[m.initialTribute]:[]),...(state.tributes[m.id]??[])].map((entry,i)=><blockquote className="tribute" key={i}>{entry}</blockquote>)}<form className="stack" onSubmit={e=>{e.preventDefault();const form=e.currentTarget;const value=String(new FormData(form).get('tribute')).trim();if(value&&state.setTributes({...state.tributes,[m.id]:[...(state.tributes[m.id]??[]),value]})){form.reset();state.setToast('Your tribute was saved.')}else state.setToast('Enter a tribute or make space in browser storage.')}}><label>Write a tribute<textarea name="tribute" required maxLength={400}/></label><button className="button">Post demo tribute</button></form></>}
   {current==='location'&&<Location m={m}/>}
   {current==='qr'&&<><h2>Scan to open this memorial</h2><p>{m.local?'This memorial and any code generated for it are only usable in this browser.':'Scan from another device to open this fictional memorial without an account.'}</p><QR id={m.id} download/><label>Memorial link <input value={memorialUrl(m.id)} readOnly onFocus={e=>e.target.select()}/></label><button className="button secondary" onClick={()=>share(memorialUrl(m.id))}><Share2 size={16}/>Copy memorial link</button></>}
   </section><aside className="profile-side card card-body"><h3>Honor their memory</h3><p>A gesture that keeps them close.</p><Link to={'/flowers?memorial='+m.id}><Flower2 size={19}/> Send flowers <ArrowUpRight size={16}/></Link><Link to={'/care?memorial='+m.id}><Leaf size={19}/> Arrange gravesite care <ArrowUpRight size={16}/></Link><Link to="?tab=location"><MapPin size={19}/> View gravesite <ArrowUpRight size={16}/></Link><Link to={'/plaques?memorial='+m.id}><QrCode size={19}/> Create a QR plaque <ArrowUpRight size={16}/></Link><button className="profile-action" onClick={()=>setDialog('pledge')}><Heart size={19}/> Make a demo pledge <ArrowUpRight size={16}/></button></aside>
  </div>
  {photo&&<Dialog title="Memorial photograph" onClose={()=>setPhoto('')}><Img className="lightbox" name={photo} alt="Enlarged memorial gallery photograph"/></Dialog>}
  {dialog==='share'&&<Dialog title="Share this memorial" onClose={()=>setDialog('')}><p>{m.local?'This link opens the memorial in the browser where you published it.':'Send the link or download a QR code for someone to scan.'}</p><label>Memorial link<input readOnly value={memorialUrl(m.id)} onFocus={e=>e.target.select()}/></label><button className="button" onClick={()=>share(memorialUrl(m.id))}>Copy link</button><QR id={m.id} download/></Dialog>}
  {dialog==='pledge'&&<Dialog title="Make a demo pledge" onClose={()=>setDialog('')}><p>Try pledging to the fictional Generations Community Fund. No payment is collected.</p><p>Demo pledge total on this device: ${pledges[m.id]??0}</p><form className="stack" onSubmit={e=>{e.preventDefault();if(savePledges({...pledges,[m.id]:(pledges[m.id]??0)+amount})){setDialog('');state.setToast('Demo pledge recorded. No donation was collected.')}else state.setToast('This browser could not save your pledge.')}}><label>Illustrative amount ($)<input type="number" min={1} max={10000} value={amount} onChange={e=>setAmount(Number(e.target.value))} required/></label><button className="button">Record demo pledge</button></form></Dialog>}
 </>
}
const coordinates:Record<string,string>={'TX-New Braunfels':'29.70, -98.12','TX-Fredericksburg':'30.28, -98.89','VA-Woodbridge':'38.66, -77.25','AL-Huntsville':'34.73, -86.59','MA-Somerville':'42.39, -71.10'}
function Location({m}:{m:Memorial}){
 const {setToast}=useDemo()
 const gps=m.local?undefined:coordinates[m.state+'-'+m.city]
 const location=[m.cemetery,m.city+(m.state?', '+m.state:''),m.section&&'Section '+m.section,m.lot&&'Lot '+m.lot,m.plot&&'Plot '+m.plot].filter(Boolean).join(' · ')
 const [lat,lon]=(gps??'').split(', ')
 return <><h2>Find the gravesite</h2><p>Fictional cemetery and plot. The directions link shows the city vicinity for demonstration.</p><div className="map" role="img" aria-label="Illustrative cemetery layout. Oak, Rose and Cedar sections surround a looping path."><span className="map-oak">OAK</span><span className="map-rose">ROSE</span><span className="map-cedar">CEDAR</span><div className="map-path"/><span className="map-pin"><MapPin size={32}/></span><small>Illustrative layout</small></div><dl className="facts"><dt>Cemetery</dt><dd>{m.cemetery||'Unspecified'}</dd><dt>Illustrative address</dt><dd>{m.local?m.city+' '+m.state:'100 Remembrance Lane · '+m.city+', '+m.state}</dd><dt>Section · lot · plot</dt><dd>{[m.section,m.lot,m.plot].filter(Boolean).join(' · ')||'Unspecified'}</dd>{gps&&<><dt>City-vicinity coordinates</dt><dd>{gps}</dd></>}{m.note&&<><dt>Location notes</dt><dd>{m.note}</dd></>}</dl><div className="actions">{gps&&<a className="button" href={'https://www.openstreetmap.org/?mlat='+lat+'&mlon='+lon+'#map=13/'+lat+'/'+lon} target="_blank" rel="noreferrer">View city on OpenStreetMap <ArrowUpRight size={16}/></a>}<button className="button secondary" onClick={async()=>setToast(await copyText(location+(gps?' · '+gps:''))?'Illustrative location copied.':'Clipboard unavailable.')}>Copy location</button><button className="button secondary" onClick={async()=>setToast(await copyText(memorialUrl(m.id)+'?tab=location')?'Gravesite link copied.':'Clipboard unavailable.')}>Share location</button></div><Img className="location-image" name="garden.webp" alt="Illustrative memorial garden photograph"/></>
}
