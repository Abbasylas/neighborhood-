import {business as cafe, clock, hours, photos, item, price, structured} from './content'
import {Status} from './Enhance'
import Enquiry from './Enquiry'
import Menu from './Menu'
import Opening from './Opening'
import Photo from './Photo'

function Directions({compact=false}:{compact?:boolean}) {
  return <a className={compact?'':'directions'} href={cafe.directionsUrl} rel="noopener noreferrer" target="_blank">
    {compact?'Directions':'Get directions'}
  </a>
}

const drinks = photos.filter(p=>p.use==='hero').map(p=>({
  photo:p, id:p.itemId || 'americano-1-shot', name:p.itemId ? item(p.itemId).name.toLowerCase() : 'americano'
}))

function CoffeeBoard(){
  return <fieldset className="board">
    <legend className="sr">Choose a coffee to see its price</legend>
    {drinks.map(({id,name,photo})=><div className="choice" key={id}
      style={{background:photo.background}}>
      <input type="radio" name="drink" id={'show-'+id} defaultChecked={!photo.itemId} className="sr"/>
      <label htmlFor={'show-'+id}>{name}</label>
      <a className="pictures" href={'#'+id}>
        <span className="sr">{name} </span>
        <Photo photo={photo} featured={!photo.itemId} ready/>
        <svg viewBox="0 0 460 460" aria-hidden="true">
          <defs><path id={'arc-'+id} d="M 49 230 A 181 181 0 0 1 411 230"/></defs>
          <text textAnchor="middle"><textPath href={'#arc-'+id} startOffset="50%">{name}</textPath></text>
        </svg>
        <span>{photo.itemId ? price(id) : <>1 shot {price(id)} &nbsp; / &nbsp; 2 shots {price('americano-2-shots')}</>}</span>
      </a>
    </div>)}
  </fieldset>
}

export default function Page(){
  const {address, hours:{open,close,days}, wholeCakeEnquiry:cake} = cafe
  return <>
    <header className="wrap">
      <div className="brand"><img id="compass" src="/img/logo.webp" width="52" height="52" alt="" fetchPriority="high"/>
        {cafe.name}
      </div>
      <nav aria-label="Main"><a href="#menu">Menu</a><Directions compact/></nav>
    </header>
    <Opening/>
    <main>
      <section className="hero" aria-labelledby="line">
        <div className="wrap stage">
          <div className="intro">
            <h1 id="line">{cafe.bioLine.split(' & ')[0]} <span>&amp; {cafe.bioLine.split(' & ')[1]}</span></h1>
            <p><Status opens={open} closes={close} start={clock(open)} end={clock(close)}
              zone={cafe.timezone} fallback={days+', '+hours}/><br/>{address.split(', Lebanon')[0]}</p>
            <div className="actions">
              <a className="primary" href="#menu">See the menu</a>
              <Directions/>
            </div>
          </div>
          <CoffeeBoard/>
        </div>
      </section>
      <Menu/>
      {cake.enabled && <Enquiry sendTo={cake.sendTo}/>}
      <section id="visit">
        <div className="wrap visit">
          <div>
            <h2>Visit</h2>
            <p>{days}<br/><strong>{hours}</strong></p>
            <address>{address.split(', Beirut')[0]},<br/>Beirut, Lebanon</address>
            <Directions/>
            <div className="contact">
              <a href={cafe.phoneHref}>{cafe.phoneDisplay}</a>
              <a href={'mailto:'+cafe.email}>{cafe.email}</a>
              <a href={cafe.instagramUrl}>Instagram</a>
            </div>
          </div>
          <Photo photo={photos.find(p=>p.use==='visit')!}/>
        </div>
      </section>
    </main>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(structured).replace(/</g,'\\u003c')}}/>
  </>
}
