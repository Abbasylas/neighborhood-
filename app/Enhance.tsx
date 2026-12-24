export function Status({zone, opens, closes, start, end, fallback}:{
  zone:string,opens:string,closes:string,start:string,end:string,fallback:string
}) {
  return <strong id="status" aria-live="polite" data-zone={zone} data-opens={opens} data-closes={closes}
    data-start={start} data-end={end} suppressHydrationWarning>{fallback}</strong>
}

export function GroupLinks({links}:{links:{id:string,label:string}[]}){
  return <nav aria-label="Menu groups" className="groups">
    <div>{links.map(({id,label})=><a key={id} href={'#'+id} suppressHydrationWarning>{label}</a>)}</div>
  </nav>
}
