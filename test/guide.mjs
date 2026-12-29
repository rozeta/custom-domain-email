import {readFileSync} from 'node:fs'
import {test} from 'node:test'
import assert from 'node:assert/strict'
const read = p=>readFileSync(new URL('../docs/'+p,import.meta.url),'utf8')
const site='https://rozeta.github.io/custom-domain-email/'
const plan=read('plan.js')
const map=read('sitemap.xml')
for(const [locale,path] of [['ko',''],['en','en/']]){
 const html=read(path+'index.html')
 test(locale+' has a canonical address, reciprocal language links and useful static content',()=>{
   assert(html.includes('<html lang="'+locale+'">'))
   assert(html.includes('rel="canonical" href="'+site+path+'"'))
   assert(map.includes('<loc>'+site+path+'</loc>'))
   assert.equal(html.match(/<h1>/g)?.length,1)
   for(const l of ['en','ko','x-default'])assert(html.includes('hreflang="'+l+'"'))
   const schema=JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1])
   assert.equal(schema.url,site+path)
   assert.equal(schema.inLanguage,locale)
   assert.equal(schema['@type'],'TechArticle')
   for(const id of ['forward','local','send','compare','existing','try','setup','faq'])assert(html.includes('id="'+id+'"'))
   for(const match of html.matchAll(/href="#([^"]+)"/g))assert(html.includes('id="'+match[1]+'"'))
   assert(html.includes('npm run onboard'))
   assert(!html.includes('noindex'))
 })
 test(locale+' supports every checklist and does not collect email addresses',()=>{
   for(const route of ['forward','own','check','host','keep','local','domain']){
    assert(html.includes('id="steps-'+route+'"'))
   }
   assert.doesNotMatch(html,/<input[^>]*type="(?:email|text|password)"|<script[^>]*src="https:/)
   assert.doesNotMatch(plan,/\b(fetch|localStorage|sessionStorage|XMLHttpRequest|WebSocket|sendBeacon)\b/)
 })
}

test('only the two canonical language pages are submitted and the ownership marker is present',()=>{
 const urls = [...map.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1])
 assert.deepEqual(urls.sort(),[site,site+'en/'])
 assert.match(read('index.html'), /<meta name="google-site-verification" content="[A-Za-z0-9_-]+"/)
 for(const path of ['','en/']){
   const html=read(path+'index.html')
   for(const [,language,href] of html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)){
     assert.equal(href, language==='en'?site+'en/':site)
   }
 }
})
