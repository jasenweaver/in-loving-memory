import {useState,type FormEvent} from 'react'
import {useNavigate} from 'react-router-dom'
import {Check,ImagePlus} from 'lucide-react'
import {catalog,money,type Memorial} from './data'
import {today,useDemo} from './state'
import {PageHead,Portrait} from './ui'

const steps=['Basics','Life story','Photos & memories','Gravesite','Memorial plan','QR plaque','Preview']
const blanks={name:'',birth:'',death:'',title:'',story:'',obituary:'',legacy:'',interests:'',family:'',cemetery:'',city:'',state:'',section:'',lot:'',plot:'',note:'',initialTribute:'',packageName:'essential',plaqueName:''}
const groups=[
 [['name','Full fictional name'],['birth','Birth date'],['death','Death date'],['title','Memorial headline']],
 [['obituary','Obituary'],['story','Biography'],['legacy','Accomplishments'],['interests','Interests'],['family','Family relationships']],
 [],
 [['cemetery','Fictional cemetery'],['city','City'],['state','State'],['section','Section'],['lot','Lot'],['plot','Plot'],['note','Illustrative location or GPS notes']]
] as const

async function resize(file:File){
 if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>8*1024*1024)throw Error('Choose JPG, PNG or WebP images up to 8 MB each.')
 const bmp=await createImageBitmap(file)
 const size=Math.min(1,700/Math.max(bmp.width,bmp.height))
 const canvas=document.createElement('canvas')
 canvas.width=Math.round(bmp.width*size);canvas.height=Math.round(bmp.height*size)
 try{
  const context=canvas.getContext('2d')
  if(!context)throw Error('Your browser cannot resize this image.')
  context.drawImage(bmp,0,0,canvas.width,canvas.height)
  return canvas.toDataURL('image/webp',.75)
 }finally{bmp.close()}
}
export default function Create(){
 const [step,setStep]=useState(0)
 const [draft,setDraft]=useState(blanks)
 const [portrait,setPortrait]=useState('')
 const [gallery,setGallery]=useState<string[]>([])
 const [error,setError]=useState('')
 const [busy,setBusy]=useState(false)
 const {local,setLocal,add,setToast}=useDemo()
 const nav=useNavigate()
 const m:Memorial={...draft,id:'preview',local:true,portrait, gallery:gallery.length?gallery:undefined}
 function update(key:keyof typeof blanks,value:string){setDraft(previous=>({...previous,[key]:value}))}
 function move(next:number){setStep(next);setError('');document.getElementById('wizard-heading')?.focus()}
 async function images(files:FileList|null,isGallery:boolean){
  if(!files?.length)return
  if(files.length>4){setError('Choose up to four gallery photos.');return}
  setBusy(true);setError('')
  try{const urls=await Promise.all([...files].map(resize));if(isGallery)setGallery(urls);else setPortrait(urls[0])}
  catch(e){setError(e instanceof Error?e.message:'The selected image could not be opened.')}
  finally{setBusy(false)}
 }
 function next(e:FormEvent){
  e.preventDefault()
  if(step===0&&(!draft.name.trim()||!draft.title.trim()||draft.birth>draft.death)){setError('Enter a name and headline, and choose a passing date on or after the birth date.');return}
  if(step<6){move(step+1);return}
  const plaque=catalog.plaques.find(p=>p.id===draft.plaqueName)
  const plan=catalog.plans.find(p=>p.id===draft.packageName)
  const created={...m,id:'local-'+crypto.randomUUID(),name:m.name.trim(),title:m.title.trim(),story:m.story.trim(),packageName:plan?.name,plaqueName:plaque?.name}
  if(!setLocal([...local,created])){setError('Browser storage is full or unavailable. Remove some photos and try again.');return}
  if(plaque)add(plaque,'plaques',1,{Memorial:created.name})
  if(plan?.cents)add(plan,'plans',1,{Memorial:created.name})
  setToast('Your fictional memorial was published in this browser.')
  nav('/memorial/'+created.id)
 }
 return <>
  <PageHead tag="CREATE A MEMORIAL" title="Tell their story in your own words.">Use fictional names, details and images. Your sample memorial stays on this browser.</PageHead>
  <section className="section wrap wizard"><ol aria-label="Memorial creation steps" className="wizard-steps">{steps.map((s,i)=><li key={s} aria-current={i===step?'step':undefined}><span>{i<step?<Check size={16}/>:i+1}</span>{s}</li>)}</ol>
  <div className="card card-body wizard-content"><h2 id="wizard-heading" tabIndex={-1}>{steps[step]}</h2><form className="stack" onSubmit={next}>
    {groups[step]?.map(([key,label])=><label key={key}>{label}{step===1||key==='note'?<textarea value={draft[key]} required={key==='story'} maxLength={key==='story'||key==='obituary'?2200:400} onChange={e=>update(key,e.target.value)}/>:<input type={key==='birth'||key==='death'?'date':'text'} min={key==='birth'||key==='death'?'1800-01-01':undefined} max={key==='birth'||key==='death'?today():undefined} required={step===0} maxLength={90} value={draft[key]} onChange={e=>update(key,e.target.value)}/>}</label>)}
    {step===2&&<><p>Use generated images only. You can also continue with a monogram.</p><label><ImagePlus size={17}/> Fictional profile photograph<input type="file" accept="image/jpeg,image/png,image/webp" onChange={e=>images(e.target.files,false)}/></label><label>Gallery photographs (up to four)<input type="file" accept="image/jpeg,image/png,image/webp" multiple onChange={e=>images(e.target.files,true)}/></label>{(portrait||gallery.length>0)&&<><p>{portrait?'Portrait selected. ':''}{gallery.length} gallery images selected.</p><button type="button" className="text-link" onClick={()=>{setPortrait('');setGallery([])}}>Remove selected images</button></>}<label>Opening tribute<textarea maxLength={400} value={draft.initialTribute} onChange={e=>update('initialTribute',e.target.value)}/></label><p><a href="#/memorial/samuel-whitaker?tab=photos" target="_blank" rel="noreferrer">Open the sample memorial film</a>. Uploading a custom video is a production feature.</p></>}
    {(step===4||step===5)&&<fieldset><legend>{step===4?'Select a memorial plan':'Add an optional plaque'}</legend>{step===5&&<label className="option"><input type="radio" name="plaque" value="" checked={!draft.plaqueName} onChange={()=>update('plaqueName','')}/> Skip the plaque</label>}{(step===4?catalog.plans:catalog.plaques).map(p=><label key={p.id} className="option"><input name={step===4?'plan':'plaque'} type="radio" value={p.id} checked={draft[step===4?'packageName':'plaqueName']===p.id} onChange={()=>update(step===4?'packageName':'plaqueName',p.id)}/><span><strong>{p.name} · {p.cents?money(p.cents):'Free'} {p.cents?p.cadence:''}</strong><small>{p.description}</small></span></label>)}</fieldset>}
    {step===6&&<><div className="preview memorial-intro"><Portrait m={m}/><div><span className="eyebrow">FICTIONAL MEMORIAL PREVIEW</span><h3>{draft.name}</h3><p>{draft.birth} – {draft.death}</p><p>{draft.title}</p></div></div><p>{draft.story}</p>{draft.cemetery&&<p>{draft.cemetery} · {draft.city}, {draft.state}</p>}<p>Package: {catalog.plans.find(p=>p.id===draft.packageName)?.name}. {draft.plaqueName?'Paid selections are added to the demo cart.':''}</p><p>Publishing saves the memorial in this browser.</p></>}
    {error&&<p className="error" role="alert">{error}</p>}
    <div className="actions">{step>0&&<button type="button" className="button secondary" onClick={()=>move(step-1)}>Back</button>}<button className="button" disabled={busy}>{busy?'Preparing images…':step===6?'Publish demo memorial':'Continue'}</button></div>
  </form></div></section>
 </>
}
