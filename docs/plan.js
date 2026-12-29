// No network, cookies, storage, permissions, email addresses or domain lookups.
const plan = document.getElementById('plan')
const en = document.documentElement.lang === 'en'
const choose = (ko, english) => en ? english : ko
const sendline = document.getElementById('line-field')
const result = document.getElementById('result')
const tool = document.getElementById('tool')
const labels = {
  forward: choose('Cloudflare에서 Gmail로 전달','Forward to Gmail with Cloudflare'),
  keep: choose('기존 수신처부터 확인하세요','Keep your existing inbox for now'),
  check: choose('내 주소로 보내는 조건부터 확인하세요','Check how you can send first'),
  host: choose('지금 쓰는 발신 서버를 확인하세요','Check your existing outgoing mail server'),
  own: choose('Srebi로 직접 송수신을 시험해 보세요','Test direct delivery with Srebi'),
  local: choose('Srebi로 수신과 로컬 보관부터','Start with a local inbox in Srebi'),
  domain: choose('주소부터 정하고 도메인은 나중에','Try a local rehearsal before buying a domain')
}
function getRoute(goal,domain,line){
 if(domain === 'none') return 'domain'
 if(domain === 'used') return 'keep'
 if(goal === 'receive') return 'forward'
 if(goal === 'store') return 'local'
 if(line === 'yes') return 'own'
 if(line === 'no') return 'host'
 return 'check'
}
function selectPlan(){
 const {goal,domain,line} = Object.fromEntries(new FormData(plan))
 sendline.hidden = goal !== 'both' || domain !== 'new'
 const route = getRoute(goal,domain,line)
 const steps = [...document.getElementById('steps-'+route).content.querySelectorAll('li')].map(l=>l.textContent)
 const title = labels[route]
 document.getElementById('recommendation').textContent=title
 const list=document.getElementById('checks')
 list.replaceChildren(...steps.map(s=>{const li=document.createElement('li');li.textContent=s;return li}))
 const link=document.getElementById('details')
 const dest=({forward:'forward',keep:'existing',check:'send',host:'send',own:'local',local:'local',domain:'try'})[route]
 link.href='#'+dest
 link.textContent=document.querySelector('#'+dest+' h3').textContent+' ↓'
 document.getElementById('saved').textContent=''
 return [title,...steps.map(x=>'☐ '+x),location.origin+location.pathname+'#'+dest].join('\n\n')
}
plan.addEventListener('change',selectPlan)
plan.addEventListener('submit',e=>e.preventDefault())
document.getElementById('save').addEventListener('click',()=>{
 const url=URL.createObjectURL(new Blob(['\ufeff',selectPlan()],{type:'text/plain;charset=utf-8'}))
 const link=document.createElement('a')
 link.href=url
 link.download=en?'domain-email-checklist.txt':'도메인-메일-체크리스트.txt'
 link.click()
 setTimeout(()=>URL.revokeObjectURL(url),30000)
 document.getElementById('saved').textContent=choose('저장 요청 완료','Download requested')
})
selectPlan()
document.getElementById("jump").href="#tool"
tool.hidden=false
