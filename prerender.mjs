import {readFileSync,writeFileSync,rmSync} from 'node:fs'
import {render,tracks,titleFor,homeCopy} from './dist-ssr/render.js'
const template=readFileSync('dist/index.html','utf8')
const base='https://www.lodgepnw.com/'
const escape=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;')
const pages=[undefined,...tracks]
for(const track of pages){
 const slug=track?.slug||''
 const url=base+slug,title=escape(titleFor(track)),desc=escape(track?.copy||homeCopy)
 const schema={'@context':'https://schema.org','@type':'ProfessionalService',name:'LodgePNW',email:'abhimanyu@lodgepnw.com',url:base,description:homeCopy,areaServed:['Washington','Oregon','North Idaho'],serviceType:track?.title||'Hospitality website design'}
 const head='<title>'+title+'</title><meta name="description" content="'+desc+'"/><link rel="canonical" href="'+url+'"/><meta property="og:title" content="'+title+'"/><meta property="og:url" content="'+url+'"/><meta property="og:description" content="'+desc+'"/><script type="application/ld+json">'+JSON.stringify(schema)+'</script>'
 writeFileSync('dist/'+(slug||'index')+'.html',template.replace('<title>LodgePNW</title>',()=>head).replace('<!--app-html-->',()=>render('/'+slug)))
}
writeFileSync('dist/sitemap.xml','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+pages.map(t=>'<url><loc>'+base+(t?.slug||'')+'</loc></url>').join('')+'</urlset>')
writeFileSync('dist/robots.txt','User-agent: *\nAllow: /\nSitemap: '+base+'sitemap.xml\n')
rmSync('dist-ssr',{recursive:true,force:true})
