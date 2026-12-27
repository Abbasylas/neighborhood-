import type { Metadata } from 'next'
import { business, site, hours } from './content'
import './style.css'

const title = business.name + ' (design concept, not the official site)'
const description = 'A design concept by Abbas Al Shab, not the official website. ' + business.bioLine + ' See the menu and prices. ' + business.hours.days + ', ' + hours + ' at ' + business.address + '.'
export const metadata: Metadata = {
  metadataBase:site, title, description, robots:{index:false,follow:false},
  icons:{icon:'/img/icon.png'},
  openGraph:{title,description,type:'website',url:site,images:[{
    url:'/img/shopfront-cup.webp',width:387,height:517,alt:'Takeaway cup held up in front of the café'
  }]},
  twitter:{card:'summary', title, description, images:['/img/shopfront-cup.webp']}
}
export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="en"><head>
    {['familjen-grotesk-latin-700','familjen-grotesk-latin-400'].map(font=>
      <link key={font} rel="preload" as="font" href={'/fonts/'+font+'-normal.woff2'} type="font/woff2" crossOrigin="anonymous"/>)}
  </head><body><p role="note" style={{ margin: 0, padding: '10px 16px', background: '#1b1b1b', color: '#fff', font: '500 14px/1.45 system-ui, sans-serif', textAlign: 'center' }}>
    Design concept by Abbas Al Shab. Not the official Neighbourhood website. Prices, hours and details may be wrong.</p>{children}<script defer src="/visitor.js"/></body></html>
}
