const main=document.querySelector('main'), modal=document.querySelector('dialog')
const paths=['M2 6h8l2 3h10v12H2z','M15 21v-3a6 5 0 0 0-12 0v3M13 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M17 4q6 4 0 8M18 14q4 1 4 7','M3 5h18v15H3zM3 10h18M6 16h4','M16 21v-3a6 5 0 0 0-12 0v3M14 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M19 7v6m-3-3h6','M2 18l7-8 5 4 8-9M15 5h7v7','M3 10l9-8 9 8v11h-7v-7h-4v7H3z','M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z']
const colors=['#eae6ff','#d6eefb','#d8f4df','#ffe6d7','#ffe2ef']
const icon=i=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="${paths[i]}"/></svg>`
let editor=false,filter=0,query='',items=[]
const done=new Set()
const tag=c=>`<span class="tag ${c?'client':''}">Waiting on ${c?'client':'us'}</span>`
const empty='<div class="card">No matching tasks. Try another filter.</div>'
const input='<input type="search" placeholder="Search tasks or clients" aria-label="Search tasks or clients" oninput="query=this.value;refresh()">'
function row(t){
 const [a,c,title,owner,time]=t,id=tasks.indexOf(t)
 return `<button class="row" onclick="detail(${id})"><span class="icon" style="background:${colors[a]}">${icon(a)}</span><span class="grow"><b>${title}</b><small>${clients[c][0]} · ${areas[a]}</small></span>${done.has(id)?'<span class="tag">Done</span>':tag(owner)}<time>${time}</time> ›</button>`
}
function refresh(){
 const groups=[0,1,2,3].map(i=>items.filter(t=>done.has(tasks.indexOf(t))?i===3:i===0||i===t[3]+1))
 document.querySelector('.tabs').innerHTML=['Open','On us','On client','Done'].map((s,i)=>`<button aria-pressed="${filter===i}" class="${filter===i?'active':''}" onclick="filter=${i};refresh()">${s} · ${groups[i].length}</button>`).join('')
 const results=groups[filter].filter(t=>[t[2],clients[t[1]][0],areas[t[0]]].join(' ').toLowerCase().includes(query.trim().toLowerCase()))
 document.querySelector('#results').innerHTML=results.length?'<div class="card list">'+results.map(row).join('')+'</div>':empty
}
function detail(id){
 const [a,c,title,owner,time,note]=tasks[id]
 modal.innerHTML=`<div class="flex spread"><b>${areas[a]} · ${time}</b><button aria-label="Close" onclick="modal.close()">✕</button></div><h2>${title}</h2>${done.has(id)?'Done':tag(owner)}<p>${note}</p><div class="flex spread"><a href="#brief${c}" onclick="modal.close()">${clients[c][0]} →</a><button class="primary" onclick="toggle(${id})">${done.has(id)?'Reopen':'Mark done'}</button></div>`
 modal.showModal()
}
function toggle(id){
 if(done.has(id))done.delete(id)
 else done.add(id)
 modal.close()
 refresh()
}
function message(id,home){
 const [name,person,time,quote]=clients[id]
 return `<section class="card hero flex spread" role="status"><div><div class="label" role="status">${id===0?'● Call in 10 min · 10:00 AM':'Latest message'}</div><h2>${home?name+' review':person}</h2><p>“${quote}”</p><div style="margin-top:10px">${person} · Today at ${time}</div></div>${home?'<a class="primary" href="#brief0">Prepare for call &nbsp; →</a>':''}</section>`
}
function render(){
 window.scrollTo(0,0)
 modal.close()
 query='';filter=0
 const available=areas.slice(0,editor?2:5)
 let page=location.hash.slice(1)||'Home'
 const brief=/^brief[012]$/.test(page),id=Number(page.at(-1))
 if(!brief && !['Home','System',...available].includes(page))page='Home'
 const link=(p,i)=>`<a class="${(brief?'Clients':page)===p?'active':''}" href="#${p}">${icon(i)}${p==='System'?'Design system':p}</a>`
 document.querySelector('aside').innerHTML=`<div class="logo"><i>✳</i>wyrd.</div><nav>${link('Home',5)}<div class="label">Workspace</div>${available.map(link).join('')}<div class="label">Resources</div>${link('System',6)}</nav><footer><select aria-label="View as" onchange="editor=this.selectedIndex===1;location.hash='Home';render()"><option>Studio lead</option><option ${editor?'selected':''}>Editor</option></select></footer>`
 document.title=(brief?clients[id][0]:page)+' · Wyrd'
 items=tasks.filter(t=>available[t[0]]&&(brief?t[1]===id:page==='Home'||page==='System'||areas[t[0]]===page))
 const home=page==='Home',system=page==='System'
 main.innerHTML=`<div class="label">${brief?'<a href="#Clients">‹ Clients</a> / Call brief':'Wyrd Media · '+(editor?'Editor':'Studio lead')}</div><h1>${brief?clients[id][0]:home?'Today at Wyrd':system?'Design system':page}</h1>`
 if(home||brief)main.innerHTML+=message(brief?id:0,home)
 if(page==='Clients')main.innerHTML+='<div class="card list">'+clients.map(([n,p],i)=>`<a class="row" href="#brief${i}"><b class="grow">${n}<small>${p}</small></b>Open brief →</a>`).join('')+'</div>'
 if(system)main.innerHTML+=guide()
 main.innerHTML+=`<div class="flex spread queue"><h2>${system?'Input, tabs, table row & status tag':brief?'Call agenda':home?'Needs attention':'Today’s tasks'}</h2>${input}</div><div class="tabs"></div><div id="results"></div>`
 refresh()
}
addEventListener('hashchange',render)
render()
function guide(){
 const palette=['ink','green','line','paper','mint','amber'].map(k=>{
 const value=getComputedStyle(document.documentElement).getPropertyValue('--'+k)
 return `<div class="swatch" style="background:${value};color:${['green','ink'].includes(k)?'white':'var(--ink)'}">${k} · ${value}</div>`
 }).join('')
 return `<section class="card"><h2>Colours</h2><div class="flex spread notice" style="background:white;padding:0">${palette}</div><p>Mint indicates our team. Amber indicates the client. Each status includes a text label.</p></section>
 <section class="card"><h2>Type scale · Arial</h2><h1>Page title · 34</h1><h2>Section · 21</h2><h3>Heading · 16</h3><p>Body · 14</p><small>Metadata · 12</small>
 <h2 class="queue">Spacing · px</h2><div class="flex spread">${[4,8,12,16,20,24,32,40].map(n=>`<div><div style="width:${n}px;height:12px;background:var(--green)"></div>${n}</div>`).join('')}</div></section>
 <section class="card"><h2>Card, alert & button</h2><div class="notice">Client review in 10 minutes.</div><a class="primary" href="#brief0">Prepare for call →</a><h3 class="queue">Empty state</h3>${empty}</section>`
}
