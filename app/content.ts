import business from '../data/business.json'
import catalogue from '../data/menu.json'
import layout from '../data/menu-layout.json'
import photos from '../images/photos/photos.json'

export {business, photos}
export const groups = layout.groups
export type Block = (typeof groups)[number]['blocks'][number]
export type Photo = (typeof photos)[number]
export const items = new Map(catalogue.categories.flatMap(c=>c.items.map(i=>[i.id,i] as const)))
export function item(id:string) {
  const row = items.get(id)
  if (!row) throw new Error('Unknown menu item ' + id)
  return row
}
export function price(id:string) { return '$' + item(id).priceUSD }
export function displayName(id:string) {
  const name = item(id).name
  if (/^(the-butterfly-|neighborhood-|gemayze-|peru-|guatemala-|edio-|nicaragua-|cerrado-|extra-baileys)/.test(id)) return name
  return name[0] + name.slice(1).toLowerCase()
}
export function clock(time:string) {
  const [hour,min] = time.split(':')
  return (+hour % 12 || 12) + ':' + min + (+hour < 12 ? ' am' : ' pm')
}
export const hours = clock(business.hours.open) + ' to ' + clock(business.hours.close)
// Vercel supplies its own production address. Set SITE_URL for any other host.
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL
export const site = new URL(process.env.SITE_URL || (vercel ? 'https://' + vercel : 'https://neighborhood-psi.vercel.app'))
export const structured = {
  '@context':'https://schema.org',
  '@type':'CafeOrCoffeeShop',
  name:business.name, address:business.address, telephone:business.phoneHref.slice(4),
  email:business.email, sameAs:[business.instagramUrl], hasMap:business.directionsUrl,
  url:site.href, hasMenu:new URL('#menu',site).href,
  image:new URL('/img/shopfront-cup.webp',site).href,
  logo:new URL('/img/logo.webp',site).href,
  openingHoursSpecification:{
    '@type':'OpeningHoursSpecification', opens:business.hours.open, closes:business.hours.close,
    dayOfWeek:['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday']
  },
  currenciesAccepted:catalogue.currency
}
