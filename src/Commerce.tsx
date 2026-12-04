import {useState,type FormEvent} from 'react'
import {Link,useNavigate,useSearchParams} from 'react-router-dom'
import {CalendarDays,Check,Flower2,Package,ShoppingBag,Trash2} from 'lucide-react'
import {catalog,money,occasions,type Kind,type Product} from './data'
import {today,totals,useDemo,useStored,type Order} from './state'
import {ButtonLink,Dialog,Img,PageHead,QR} from './ui'

const info:Record<Kind,[string,string,string]>={
 plaques:['QR PLAQUES','A small marker. A whole life behind it.','Choose a style, add an inscription, and connect it to a digital memorial. Images and prices are illustrative.'],
 flowers:['FLOWER DELIVERY','Send a little remembrance.','Try a one-time delivery or schedule flowers for the dates that come around every year. Prices are illustrative.'],
 care:['GRAVESITE CARE','Care when you can’t be there.','Explore simulated visits by local providers. Availability, cemetery rules and the stone’s condition would determine which services are offered.'],
 plans:['MEMORIAL PLANS','Space for the stories you’ll keep.','Start with a simple remembrance or explore larger family collections. All prices and features are illustrative.']
}
export default function Commerce({mode}:{mode:Kind|'cart'|'checkout'|'account'}){
 if(mode==='cart')return <Cart/>
 if(mode==='checkout')return <Checkout/>
 if(mode==='account')return <Account/>
 return <Shop key={mode} kind={mode}/>
}
function Shop({kind}:{kind:Kind}){
 const [product,setProduct]=useState<Product|null>(null)
 const [cat,setCat]=useState('')
 const [params]=useSearchParams()
 const [tag,title,copy]=info[kind]
 const categories=[...new Set(catalog[kind].map(p=>p.category))]
 return <>
  <PageHead tag={tag} title={title}>{copy}</PageHead>
  <section className="section wrap">
   {kind!=='plans'&&<div className="filter-pills" aria-label="Product categories">{['',...categories].map(c=><button key={c} aria-pressed={cat===c} onClick={()=>setCat(c)}>{c||'All '+(kind==='care'?'services':kind)}</button>)}</div>}
   <div className={'grid '+(kind==='plans'?'four':'three')}>{catalog[kind].filter(p=>!cat||p.category===cat).map(p=><article className={'card product '+(p.id==='legacy'?'plan-highlight':'')} key={p.id}>{p.image&&<Img name={p.image} alt={'Illustrative '+p.name.toLowerCase()}/>}<div className="card-body"><span className="eyebrow">{p.category}</span><h3>{p.name}</h3><p>{p.description}</p>{p.features&&<ul className="checklist">{p.features.map(f=><li key={f}><Check size={16}/>{f}</li>)}</ul>}<p className="price">{p.cents?money(p.cents):'Free'} {p.cents&&<small>{p.cadence}</small>}</p>{p.cents?<button className="button" onClick={()=>setProduct(p)}>{kind==='plaques'?'Customize plaque':kind==='flowers'?'Arrange delivery':kind==='care'?'Schedule service':'Select plan'}<span className="sr-only"> for {p.name}</span></button>:<ButtonLink to="/create">Create a memorial</ButtonLink>}</div></article>)}</div>
   {kind==='plans'&&<p className="fineprint">The Forever package represents a one-time purchase concept. Any long-term hosting offer would depend on defined terms, sustainable funding, and a preservation strategy.</p>}
   {kind==='flowers'&&<div className="callout"><h3>Remember the date, every year.</h3><p>Choose an annual occasion at checkout. Birthdays, anniversaries, holidays and custom dates are available in the demonstration.</p></div>}
   {kind==='care'&&<div className="callout"><span className="eyebrow">SAMPLE COMPLETION REPORT</span><h2>A visit you can see.</h2><div className="grid two">{[['care-before.webp','Before · loose leaves around the base'],['care-after.webp','After · debris cleared and grass tidied']].map(([image,label])=><figure className="before-after" key={image}><Img name={image} alt={label}/><figcaption>{label}</figcaption></figure>)}</div><p><strong>Illustrative visit report</strong> · Oak section, lot 14, plot B-6. The provider cleared loose leaves, tidied the grass edge, and photographed the marker. The report recommends a material review before any stone treatment.</p><p>Local independent providers would document work and verify cemetery rules before accepting a visit.</p></div>}
  </section>
  {product&&<Configure key={product.id} product={product} kind={kind} initial={params.get('memorial')??''} onClose={()=>setProduct(null)}/>}
 </>
}
function Configure({product,kind,initial,onClose}:{product:Product;kind:Kind;initial:string;onClose:()=>void}){
 const {records,add}=useDemo()
 const [recipient,setRecipient]=useState(records.find(r=>r.id===initial)?.id??'samuel-whitaker')
 const [engraving,setEngraving]=useState(records.find(r=>r.id===recipient)?.name??'')
 const [occ,setOcc]=useState(kind==='care'?(product.id==='annual'||product.id==='season-care'?'Quarterly visits':'One-time visit'):occasions[0])
 const [date,setDate]=useState('')
 const m=records.find(r=>r.id===recipient)
 function submit(e:FormEvent<HTMLFormElement>){
  e.preventDefault()
  const values=new FormData(e.currentTarget)
  const details=Object.fromEntries([...values].filter(([key,value])=>key!=='quantity'&&String(value).trim()).map(([key,value])=>[key,String(value).trim()]))
  details.Memorial=m?.name??'Sample memorial'
  if(kind==='flowers'||kind==='care')details.Location=(m?.cemetery||'Sample cemetery')+' · '+(m?.plot?'plot '+m.plot:'plot pending')
  if(add(product,kind,Number(values.get('quantity')??1),details))onClose()
 }
 return <Dialog title={product.name} onClose={onClose}><p>{product.description}</p><form className="stack" onSubmit={submit}>
  <label>Memorial recipient<select value={recipient} onChange={e=>{setRecipient(e.target.value);setEngraving(records.find(r=>r.id===e.target.value)?.name??'')}}>{records.map(r=><option key={r.id} value={r.id}>{r.name}</option>)}</select></label>
  {kind==='plaques'&&<><div className="form-row">{[['Material',[product.category,...['Steel','Bronze','Stone'].filter(v=>v!==product.category)]],['Size',['3 × 2 in','4 × 3 in','5 × 4 in']],['Finish',['Satin','Brushed','Matte']],['Shape',['Rectangle','Oval','Rounded rectangle']]].map(([label,values])=><label key={String(label)}>{label}<select name={String(label)}>{(values as string[]).map(value=><option key={value}>{value}</option>)}</select></label>)}</div><label>Engraved name<input name="Engraved name" value={engraving} onChange={e=>setEngraving(e.target.value)} maxLength={70} required/></label><label>Memorial dates<input key={recipient} name="Memorial dates" defaultValue={m?.birth.slice(0,4)+'–'+m?.death.slice(0,4)} maxLength={50}/></label><label>Personalized message<input name="Inscription" maxLength={100}/></label><div className="plaque-preview"><strong>{engraving}</strong><QR id={recipient}/><span>Scannable preview {m?.local?'· this browser only':''}</span></div></>}
  {(kind==='flowers'||kind==='care')&&<><p className="delivery-location"><strong>Illustrative location</strong> · {m?.cemetery||'Demo cemetery'} · {m?.section||'Section pending'} · {m?.plot||'Plot pending'}</p><label>{kind==='flowers'?'Delivery date':'Preferred service date'}<input type="date" name={kind==='flowers'?'Delivery date':'Service date'} value={date} min={today()} onChange={e=>setDate(e.target.value)} required/></label><label>{kind==='flowers'?'Delivery occasion':'Visit schedule'}<select name="Schedule" value={occ} onChange={e=>setOcc(e.target.value)}>{(kind==='flowers'?occasions:['One-time visit','Quarterly visits','Annual visit']).map(x=><option key={x}>{x}</option>)}</select></label>{kind==='flowers'&&occ!==occasions[0]&&<label className="checkbox"><input type="checkbox" name="Recurring" value="Every year" defaultChecked/> Repeat annually</label>}<label>{kind==='flowers'?'Card message':'Special instructions'}<textarea name={kind==='flowers'?'Card message':'Instructions'} maxLength={250}/></label></>}
  {kind!=='plans'&&<label>Quantity<input type="number" name="quantity" min={1} max={99} defaultValue={1} required/></label>}
  <div className="actions"><button className="button"><ShoppingBag size={17}/>Add to cart · {money(product.cents)}</button></div>
 </form></Dialog>
}
function Cart(){
 const {cart,setCart,setToast}=useDemo()
 const [promo,setPromo]=useStored('promo','')
 const [draft,setDraft]=useState(promo)
 function apply(e:FormEvent){e.preventDefault();const code=draft.trim().toUpperCase();if(!code||code==='MEMORY10'){setPromo(code);setToast(code?'10% demo discount applied.':'Promotion cleared.')}else setToast('Try the demo code MEMORY10.')}
 return <><PageHead tag="YOUR SELECTIONS" title="Shopping cart">Review memorial products and services before simulated checkout.</PageHead><section className="section wrap checkout-grid"><div>{cart.length?cart.map(line=><article className="card card-body cart-row" key={line.key}><div><h3>{line.product.name}</h3><p>{money(line.product.cents)} each</p><p className="muted">{Object.entries(line.details).map(([label,value])=>label+' · '+value).join(' / ')}</p></div><div><label>Quantity<input type="number" min={1} max={99} value={line.quantity} onChange={e=>{const quantity=e.target.valueAsNumber;if(Number.isInteger(quantity)&&quantity>=1&&quantity<=99)setCart(cart.map(l=>l.key===line.key?{...l,quantity}:l))}}/></label><button className="text-link" onClick={()=>setCart(cart.filter(l=>l.key!==line.key))}><Trash2 size={15}/> Remove</button></div></article>):<div className="card card-body empty"><h2>Your cart is empty</h2><p>Explore plaques, flowers, or a visit from a local gravesite care provider.</p><ButtonLink to="/plaques">Browse plaques</ButtonLink></div>}</div>{cart.length>0&&<aside className="card card-body"><h3>Order summary</h3><Summary promo={promo}/><form className="stack" onSubmit={apply}><label>Demo promo code<input maxLength={20} value={draft} onChange={e=>setDraft(e.target.value)} placeholder="MEMORY10"/></label><button className="button secondary">Apply code</button></form><ButtonLink to="/checkout">Continue to demo checkout</ButtonLink></aside>}</section></>
}
function Summary({promo}:{promo:string}){
 const {cart}=useDemo()
 const t=totals(cart,promo)
 return <dl className="summary"><dt>Subtotal</dt><dd>{money(t.subtotal)}</dd><dt>Illustrative shipping</dt><dd>{money(t.shipping)}</dd>{t.discount>0&&<><dt>Demo discount</dt><dd>−{money(t.discount)}</dd></>}<dt>Estimated total</dt><dd>{money(t.total)}</dd></dl>
}
function Checkout(){
 const {cart,placeOrder,setToast}=useDemo()
 const [promo,setPromo]=useStored('promo','')
 const [order,setOrder]=useState<Order>()
 const [accepted,setAccepted]=useState(false)
 return <><PageHead tag="SIMULATED CHECKOUT" title={order?'Your demo order is confirmed.':'Review your demo order.'}>No actual order, delivery or financial transaction will occur.</PageHead><section className="section wrap narrow"><div className="card card-body">
  {order?<><span className="line-icon"><Check/></span><h2>{order.number}</h2><p>{order.lines.length} selections · {money(order.total)} estimated total</p><ul>{order.lines.map(l=><li key={l.key}>{l.quantity} × {l.product.name}</li>)}</ul><ButtonLink to="/account">View demo order history</ButtonLink></>:cart.length?<><Summary promo={promo}/><label className="checkbox"><input type="checkbox" checked={accepted} onChange={e=>setAccepted(e.target.checked)}/>I understand this order is a simulation.</label><button className="button" disabled={!accepted} onClick={()=>{const result=placeOrder(totals(cart,promo).total);if(result){setPromo('');setOrder(result)}else setToast('This browser could not save your demo order.')}}>Place simulated order</button></>:<><h2>Your cart is empty</h2><ButtonLink to="/plaques">Browse plaques</ButtonLink></>}
 </div></section></>
}
function Account(){
 const {local,records,orders,saved,setToast}=useDemo()
 const nav=useNavigate()
 const [entered,enter]=useStored('account',false)
 const [prefs,setPrefs]=useStored('preferences',{anniversaries:true,services:true})
 const [plan,setPlan]=useStored('sample-plan','Legacy')
 const lines=orders.flatMap(order=>order.lines.map(line=>({...line,order:order.number})))
 const sample=records[0]
 return <><PageHead tag="MY ACCOUNT" title={entered?'Welcome, Claire.':'Your family’s remembrance space.'}>{entered?'Sample account · Changes stay in this browser.':'Open a fictional account to see memorials, schedules, and order history.'}</PageHead><section className="section wrap">
  {!entered&&<div className="card card-body empty"><h2>Explore the sample account</h2><p>One click, with no registration or personal information.</p><button className="button" onClick={()=>enter(true)}>Open demo account</button></div>}
  {entered&&<div className="grid two dashboard">
   <article className="card card-body"><h3>My memorials</h3><Link className="text-link" to={'/memorial/'+sample.id}>{sample.name}</Link>{local.map(m=><Link className="text-link" key={m.id} to={'/memorial/'+m.id}>{m.name}</Link>)}<ButtonLink to="/create">Create another memorial</ButtonLink></article>
   <article className="card card-body"><h3><Package size={20}/> My QR plaques</h3><Link className="text-link" to={'/memorial/'+sample.id+'?tab=qr'}>Samuel’s engraved bronze plaque</Link>{lines.filter(l=>l.kind==='plaques').map(l=><p key={l.order+l.key}>{l.product.name} · {l.details.Memorial}</p>)}</article>
   <article className="card card-body"><h3>Order history</h3><p>ILM-DEMO-014D · Bronze memorial plaque · $79.99</p>{orders.map(order=><p key={order.number}>{order.number} · {money(order.total)} · {order.date}</p>)}</article>
   <article className="card card-body"><h3><Flower2 size={20}/> Scheduled flower deliveries</h3><p>Samuel Whitaker · Birthday · repeats May 17 annually</p>{lines.filter(l=>l.kind==='flowers').map(l=><p key={l.order+l.key}>{l.details.Memorial} · {l.details.Schedule} · {l.details['Delivery date']}{l.details.Recurring?' · '+l.details.Recurring:''}</p>)}</article>
   <article className="card card-body"><h3>Gravesite maintenance</h3><p>Samuel Whitaker · seasonal visit · scheduled in the sample itinerary</p>{lines.filter(l=>l.kind==='care').map(l=><p key={l.order+l.key}>{l.details.Memorial} · {l.product.name} · {l.details['Service date']} · {l.details.Schedule}</p>)}</article>
   <article className="card card-body"><h3><CalendarDays size={20}/> Upcoming anniversaries</h3><p>Samuel’s birthday · May 17 annually</p><p>Elena’s remembrance day · July 13 annually</p></article>
   <article className="card card-body"><h3>Subscription management</h3><label>Sample subscription<select value={plan} onChange={e=>{setPlan(e.target.value);setToast('Sample subscription updated.')}}>{catalog.plans.map(p=><option key={p.id}>{p.name}</option>)}</select></label><Link className="text-link" to="/plans">Compare memorial plans</Link>{lines.filter(l=>l.kind==='plans').map(l=><p key={l.order+l.key}>{l.product.name} · {l.details.Memorial}</p>)}</article>
   <article className="card card-body"><h3>Saved memorials</h3>{saved.length?records.filter(m=>saved.includes(m.id)).map(m=><Link className="text-link" key={m.id} to={'/memorial/'+m.id}>{m.name}</Link>):<p>Use Save on any memorial to see it here.</p>}<Link className="text-link" to="/find">Find a loved one</Link></article>
   <article className="card card-body"><h3>Family contributors</h3><p>Claire Whitaker · Owner</p><p>Nora Whitaker · Contributor</p></article>
   <article className="card card-body"><h3>Notification preferences</h3><label className="checkbox"><input type="checkbox" checked={prefs.anniversaries} onChange={e=>setPrefs({...prefs,anniversaries:e.target.checked})}/> Anniversary reminders</label><label className="checkbox"><input type="checkbox" checked={prefs.services} onChange={e=>setPrefs({...prefs,services:e.target.checked})}/> Service updates</label><p>Preferences are saved. No notifications are sent.</p></article>
  </div>}
  {entered&&<div className="actions"><button className="button secondary" onClick={()=>{enter(false);nav('/')}}>Close demo account</button></div>}
 </section></>
}
