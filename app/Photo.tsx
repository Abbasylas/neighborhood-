import type { Photo as Frame } from './content'

export default function Photo({photo,featured=false, ready=false}:{photo:Frame,featured?:boolean,ready?:boolean}){
  const {file, alt, width, height} = photo
  return <img width={width} height={height} alt={alt}
    src={'/img/' + file.replace('.png','.webp')} style={{maxWidth: width, aspectRatio:width+'/'+height}}
    decoding="async" loading={featured||ready?'eager':'lazy'} fetchPriority={featured?'high':ready?'low':'auto'}/>
}
