import { groups, item, displayName, photos, price, type Block } from './content'
import { GroupLinks } from './Enhance'
import Photo from './Photo'

const links = groups.map(({id,title})=>({id,label:title}))

function MenuBlock({block}:{block:Block}){
  if (block.type === 'table' && block.rows) {
    return <table>
      <caption>{block.title}</caption>
      <thead><tr>
        <th scope="col">{block.columns.length===3 ? 'Origin' : 'Flavour'}</th>
        {block.columns.map(label=><th key={label} scope="col">{label}</th>)}
      </tr></thead>
      <tbody>{block.rows.map(row=><tr key={row.label}>
        <th scope="row">{row.label}</th>
        {row.cells.map((id,index)=>id ?
          <td id={id} data-item={id} key={id}>
            <span className="sr">{item(id).name} </span><span className="price">{price(id)}</span>
          </td> : <td key={index}><span className="sr">not available</span></td>)}
      </tr>)}</tbody>
    </table>
  }
  if(block.type==='extras') return <div className="extras">
    <h4>{block.title}</h4>
    <p>{block.items!.map((id,i)=><span key={id} id={id} data-item={id}>
      {i>0?', ':''}<b>{displayName(id)}</b>{'\u00a0'}<span className="price">{price(id)}</span>
    </span>)}.</p>
  </div>
  return <ul className="prices">{block.items!.map(id=>
    <li id={id} data-item={id} key={id}><b>{displayName(id)}</b><span className="price">{price(id)}</span></li>
  )}</ul>
}

export default function Menu(){
  return <section id="menu" aria-labelledby="menu-title">
    <h2 id="menu-title" className="wrap">Menu</h2>
    <GroupLinks links={links}/>
    <div className="wrap">{groups.map(group=>{
      const image = photos.find(p=>p.use==='menu: '+group.title.toLowerCase())
      return <section className="category split" key={group.id} id={group.id} aria-labelledby={group.id+'-title'}>
        <div className="group-heading">
          <h3 id={group.id+'-title'}>{group.title}</h3>
          {image && group.id!=='breakfast' && <Photo photo={image}/>}
        </div>
        <div>{group.blocks.map((b,i)=><MenuBlock key={i} block={b}/>)}</div>
      </section>
    })}</div>
  </section>
}
