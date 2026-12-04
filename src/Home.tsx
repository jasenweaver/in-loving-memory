import {Link,useNavigate} from 'react-router-dom'
import {ArrowUpRight,BookOpen,ChevronRight,Flower2,Heart,Leaf,MapPin,Play,QrCode,Quote,ScanLine,Sprout} from 'lucide-react'
import {featured,catalog,money} from './data'
import {ButtonLink,Img,Lookup,MemorialCard,Steps} from './ui'

export const faqs=[
 ['What happens when someone scans a plaque?','The QR code opens the linked digital memorial in a browser. Visitors can read the story and browse photos without creating an account. The downloadable codes for sample memorials work anywhere the public demo is accessible.'],
 ['Can I try the site with my own family’s details?','Please use fictional details and generated or sample images. The demo saves your activity in the browser where you entered it.'],
 ['Can I put a QR plaque on any headstone?','Cemeteries set their own rules. Families would need permission from the cemetery or plot owner before installing any marker.'],
 ['Can I send flowers on an anniversary every year?','Yes, the demo lets you choose an annual occasion and review the schedule at checkout. It simulates the order and saves it to the sample dashboard.'],
 ['What does the Forever package cover?','It illustrates a one-time preservation package. A production offering would need defined hosting terms, sustainable funding and a preservation strategy.'],
 ['Will any orders or donations go through?','Checkout, flowers, care visits and donation pledges are simulated. The website collects no payment details.']
]
export function FAQ(){return <div className="faq">{faqs.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>}
export default function Home(){
 const nav=useNavigate()
 return <>
  <section className="hero">
    <div className="hero-stage">
      <div className="hero-art">
        <div className="hero-art-frame">
          <Img className="hero-image" name="bronze-tribute.webp" alt="Bronze memorial plaque on dark granite beside ivory flowers and a candle" eager/>
          <span className="plaque-name" aria-hidden="true">Samuel Whitaker</span>
          <img className="plaque-code" src={import.meta.env.BASE_URL+'samuel-whitaker-qr.png'} alt="Scannable QR code for Samuel Whitaker’s memorial"/>
          <span className="plaque-caption" aria-hidden="true">Scan to remember</span>
        </div>
      </div>
      <div className="wrap hero-content">
        <div className="hero-copy">
          <span className="eyebrow hero-tag"><span/> DIGITAL MEMORIALS & GRAVESITE CARE</span>
          <h1>A lasting tribute.<br/><em>A story that lives on.</em></h1>
          <p>Bring their story to life with photos, memories, and a QR plaque. Help family find their resting place and send flowers from wherever they are.</p>
          <div className="actions">
            <ButtonLink to="/create"><QrCode size={19}/> Create a memorial</ButtonLink>
            <ButtonLink to="/how" secondary><Play size={17}/> See how it works</ButtonLink>
          </div>
        </div>
        <Link className="hero-sample" to="/memorial/samuel-whitaker?tab=qr">
          <ScanLine size={25}/><span><strong>Try a memorial QR</strong><small>Open Samuel’s memorial</small></span><ChevronRight size={17}/>
        </Link>
      </div>
    </div>
    <div className="wrap hero-services">
      {[
        {Icon:QrCode,to:'/plaques',name:'QR memorial plaques',copy:'Connect a physical marker to a digital memorial.'},
        {Icon:BookOpen,to:'/memorial/samuel-whitaker',name:'Obituaries & tributes',copy:'Explore photos, milestones, and shared memories.'},
        {Icon:MapPin,to:'/memorial/samuel-whitaker?tab=location',name:'Gravesite mapping',copy:'Explore a sample cemetery map and burial location.'},
        {Icon:Flower2,to:'/flowers',name:'Send flowers',copy:'Arrange flowers for a visit or an annual occasion.'},
      ].map(({Icon,to,name,copy})=><Link to={to} key={to} className="hero-service"><Icon size={34} strokeWidth={1.45}/><div><h2>{name}</h2><p>{copy}</p></div><ChevronRight className="service-chevron" size={16}/></Link>)}
    </div>
  </section>
  <section className="search-band" aria-labelledby="memorial-search-heading">
    <div className="wrap">
      <h2 id="memorial-search-heading"><span/> Find a memorial <span/></h2>
      <Lookup onSubmit={q=>nav('/find?q='+encodeURIComponent(q))}/>
    </div>
  </section>
  <section className="section wrap"><div className="section-head"><span className="eyebrow">HOW IT WORKS</span><h2>From a life remembered<br/>to a story shared.</h2></div><Steps/></section>
  <section className="section stone"><div className="wrap split"><div className="split-photo"><Img name="plaque.webp" alt="Illustrative bronze memorial plaque on light stone"/></div><div><span className="eyebrow"><QrCode size={16}/> QR MEMORIAL PLAQUES</span><h2>One scan brings their story closer.</h2><p>A small plaque connects the place you visit to the photos, voices, and stories you carry with you. Try a real code before designing one of your own.</p><div className="actions"><ButtonLink to="/plaques">Explore plaques</ButtonLink><ButtonLink to="/memorial/samuel-whitaker?tab=qr" secondary>Try a sample QR</ButtonLink></div></div></div></section>
  <section className="section wrap"><div className="section-head section-row"><div><span className="eyebrow">FEATURED MEMORIALS</span><h2>Lives worth remembering.</h2><p>See how families might tell their stories. Every profile here is fictional.</p></div><Link className="text-link" to="/find">Browse all memorials <ArrowUpRight size={17}/></Link></div><div className="grid three">{featured.slice(0,3).map(m=><MemorialCard key={m.id} m={m}/>)}</div></section>
  <section className="section stone"><div className="wrap"><div className="section-head"><span className="eyebrow"> FLOWERS & GRAVESITE CARE</span><h2>Care from wherever you are.</h2></div><div className="grid two">{[{image:'flowers.webp',Icon:Flower2,title:'Send flowers',copy:'Remember a birthday, an anniversary, or an ordinary day with fresh flowers. Try a one-time delivery or schedule an occasion each year.',to:'/flowers'},{image:'garden.webp',Icon:Leaf,title:'Arrange gravesite care',copy:'Schedule a simulated local visit for upkeep, gentle cleaning, or a photo update when you can’t be there.',to:'/care'}].map(({image,Icon,title,copy,to})=><article className="card service-card" key={to}><Img name={image} alt={title==='Send flowers'?'Cream remembrance flowers':'A landscaped memorial garden'}/><div className="card-body"><Icon size={21}/><h3>{title}</h3><p>{copy}</p><Link className="text-link" to={to}>Explore {title==='Send flowers'?'flowers':'care services'} <ArrowUpRight size={15}/></Link></div></article>)}</div></div></section>
  <section className="section wrap"><div className="section-head section-row"><div><span className="eyebrow">MEMORIAL PLANS</span><h2>Room for every kind of story.</h2></div><Link className="text-link" to="/plans">Compare plans <ArrowUpRight size={16}/></Link></div><div className="grid four">{catalog.plans.map(p=><article className="card card-body" key={p.id}><h3>{p.name}</h3><strong className="price">{p.cents?money(p.cents):'Free'} <small>{p.cents?p.cadence:''}</small></strong><p>{p.description}</p></article>)}</div></section>
  <section className="partner-band"><div className="wrap"><div><span className="eyebrow">WORK WITH US</span><h2>Give families more ways to remember.</h2><p>For funeral homes, cemeteries, florists, and monument makers.</p></div><ButtonLink to="/partnerships" secondary>Explore partnerships</ButtonLink></div></section>
  <section className="section wrap"><div className="section-head"><span className="eyebrow">ILLUSTRATIVE FAMILY STORIES</span><h2>What it could mean to a family.</h2></div><div className="grid two">{[['My son scanned the plaque and found a photo of his grandfather in the workshop. He’d only ever heard me tell those stories.','Claire W. · Fictional example'],['I live three states away. Being able to schedule flowers on Mom’s birthday would mean one less date to worry about missing.','Lucía M. · Fictional example']].map(([quote,who])=><figure className="card card-body quote" key={who}><Quote size={23}/><blockquote>“{quote}”</blockquote><figcaption>{who}</figcaption></figure>)}</div></section>
  <section className="section stone"><div className="wrap narrow"><div className="section-head"><span className="eyebrow"><Heart size={16}/> GOOD TO KNOW</span><h2>Frequently asked questions</h2></div><FAQ/></div></section>
 </>
}
export function How(){return <><section className="section wrap"><div className="section-head"><span className="eyebrow">HOW IT WORKS</span><h1>A place for their story.</h1><p>Start with the memories you have today. Add to them as family shares more.</p></div><Steps/><div className="actions"><ButtonLink to="/create">Start a memorial</ButtonLink><ButtonLink to="/memorial/samuel-whitaker" secondary>See a sample memorial</ButtonLink></div></section><section className="section stone"><div className="wrap narrow"><h2>Frequently asked questions</h2><FAQ/></div></section></>}
export function About(){return <section className="section wrap split"><div><span className="eyebrow"><Sprout size={18}/> OUR PURPOSE</span><h1>Every life has a story.</h1><p>Family stories are often scattered across photo albums, phones, and conversations. In Loving Memory brings those pieces together and gives loved ones a way to find them again at a gravesite or from home.</p><p>We built this concept around a simple idea. Families should be able to tell a story in their own words, visit it whenever they want, and arrange flowers or care when distance makes showing up difficult.</p><ButtonLink to="/memorial/samuel-whitaker">Explore a sample story</ButtonLink></div><Img className="rounded" name="garden.webp" alt="Sunlight in a quiet memorial garden"/></section>}
