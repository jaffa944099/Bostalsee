'use strict';
const SERVICE='https://winter-miles-packing-xq47.quirkydormouse1.chatgpt.site/sync';
const $=id=>document.getElementById(id);
const art={
  wallet:'<rect x="3" y="6" width="18" height="15" rx="3"/><path d="M3 9V6c0-1.6 1-2.6 3-2.9L17 2v4M21 11h-5a2.5 2.5 0 0 0 0 5h5"/><circle cx="16.5" cy="13.5" r=".6"/>',
  arrow:'<path d="M5 12h14m-6-6 6 6-6 6"/>',
  eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
  hide:'<path d="M3 3l18 18M10 5h2c6 0 10 7 10 7l-3 4m-3 2q-2 1-4 1C6 19 2 12 2 12s1-2 4-5m3 3a3 3 0 0 0 5 5"/>',
  lock:'<rect x="5" y="10" width="14" height="11" rx="3"/><path d="M8 10V7a4 4 0 1 1 8 0v3M12 14v3"/>',
  key:'<circle cx="7.5" cy="15.5" r="5"/><path d="m11 12 10-10m-3 3 3 3m-6 0 2 2"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4m8-4v4M3 10h18M8 14h2m4 0h2m-8 3h2"/>',
  bag:'<rect x="4" y="6" width="16" height="15" rx="3"/><path d="M9 6V3h6v3m-6 4v7m6-7v7M8 21v1m8-1v1"/>',
  people:'<circle cx="9" cy="8" r="4"/><path d="M2 21v-2a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v2m1-16a4 4 0 0 1 0 7m2 3q3 1 3 6"/>',
  home:'<path d="M2 11 12 3l10 8M5 9v12h14V9M10 21v-8h4v8"/>',
  car:'<path d="m4 10 2-5h12l2 5M3 18v2m18-2v2M7 14h1m8 0h1"/><rect x="2" y="10" width="20" height="8" rx="2.5"/>',
  pin:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  tree:'<path d="M12 2 6 10h3l-5 8h16l-5-8h3zM12 18v4"/>',
  walk:'<circle cx="14" cy="4" r="2"/><path d="m6 22 3-5 2-6 2-3 3 4 4 1m-15 0 2-4 6-1m-3 7 5 2 2 5"/>',
  spark:'<path d="m9 6 2.3 5.7L17 14l-5.7 2.3L9 22l-2.3-5.7L1 14l5.7-2.3ZM18 2l1.2 3.8L23 7l-3.8 1.2L18 12l-1.2-3.8L13 7l3.8-1.2Z"/>',
  gear:'<circle cx="12" cy="12" r="8"/><path d="M12 1v5m0 12v5M1 12h5m12 0h5"/>',
  meal:'<path d="M4 3v6q0 3 3 3t3-3V3m-3 0v18m12 0V3q-5 3-4 11h4"/>',
  pool:'<path d="M2 16q2 2 5 0 2-2 5 0 2 2 5 0 2-2 5 0M2 21q2 2 5 0 2-2 5 0 2 2 5 0 2-2 5 0M6 13V5a2 2 0 0 1 4 0m4 8V5a2 2 0 0 1 4 0M6 9h8"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  game:'<path d="M8 6q-4 0-5 5l-1 6a2 2 0 0 0 4 1l2-3h8l2 3a2 2 0 0 0 4-1l-1-6q-1-5-5-5zM6 11h4M8 9v4m7-2h.1m2.8-1.5h.2"/>',
  bowl:'<circle cx="12" cy="12" r="9"/><circle cx="9" cy="9" r="1"/><circle cx="14" cy="8" r="1"/><circle cx="12" cy="13" r="1"/>',
  bus:'<rect x="4" y="3" width="16" height="16" rx="3"/><path d="M4 12h16M8 16h1m6 0h1M7 19v2m10-2v2M4 7h16"/>',
  cloud:'<path d="M7 18H6a4.5 4.5 0 0 1-1-9 7 7 0 0 1 13-1 5 5 0 0 1 1 10h-2m-8-3 3 3 5-6"/>',
  map:'<path d="m3 5 6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16m6-14v16"/>',
  check:'<path d="m5 12 4 4L19 6" stroke-width="2.7"/>',
  share:'<circle cx="18" cy="5" r="3"/><circle cx="18" cy="19" r="3"/><circle cx="6" cy="12" r="3"/><path d="m9 10 6-4m-6 8 6 4"/>',
  x:'<path d="M5 5 19 19M5 19 19 5"/>',
  list:'<path d="M10 6h11M10 12h11M10 18h11M2 6l1.5 1.5L6 4.5M2 12l1.5 1.5L6 10.5M3 18h1"/>',
  plus:'<path d="M12 5v14M5 12h14"/>'
};
function icon(k){return '<svg aria-hidden="true" focusable="false" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+(art[k]||art.pin)+'</svg>'}
document.querySelectorAll('[data-icon]').forEach(n=>n.innerHTML=icon(n.dataset.icon));
const h=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const link=([label,url],cls='chip')=>'<a class="'+cls+'" href="'+h(url)+'" target="_blank" rel="noopener noreferrer">'+(url.includes('google.com/maps')?icon('pin'):'')+h(label)+'</a>';

let trip,acc,ticket='',activeDay=0,mode='all',outstanding=false,selected=1,cache={1:[],2:[]},status='Connecting',page='plan',generation=0,interval=0,flying=false,mem={},temp=false,toastTimer,delay=0;
const group='winter-miles:v1:',storeKey=group+'session';
function read(k,session=false){try{return (session?sessionStorage:localStorage).getItem(k)??mem[k]}catch{return mem[k]}}
function save(k,value,session=false){
  try{const s=session?sessionStorage:localStorage; if(value==null)s.removeItem(k);else s.setItem(k,value);delete mem[k]}
  catch{temp=true;if(value==null)delete mem[k];else mem[k]=value}
}
function msg(s){$('toast').hidden=false;$('toast').textContent=s;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').hidden=true,3300)}
function familyName(id){return trip.families?.[id] || (id===acc.family?'My family':'Other family')}
function unpack(s){return Uint8Array.from(atob(s.replaceAll('-','+').replaceAll('_','/')),c=>c.charCodeAt(0))}
const enc=new TextEncoder(),dec=new TextDecoder();
async function openBox(key,s){
  const buf=unpack(s);
  return JSON.parse(dec.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:buf.slice(0,12),additionalData:enc.encode('WinterMiles-v1')},key,buf.slice(12))));
}
async function authorize(code){
  const resp=await fetch('./itinerary.json?v=5',{cache:'no-cache'});
  if(!resp.ok)throw Error('load');
  const data=await resp.json();
  const base=await crypto.subtle.importKey('raw',enc.encode(code),'PBKDF2',false,['deriveKey']);
  for(const [salt,wrapped] of data.cards){
    const key=await crypto.subtle.deriveKey({name:'PBKDF2',salt:unpack(salt),hash:'SHA-256',iterations:600000},base,{name:'AES-GCM',length:256},false,['decrypt']);
    let user;
    try{user=await openBox(key,wrapped)}catch{continue}
    const aes=await crypto.subtle.importKey('raw',unpack(user.key),'AES-GCM',false,['decrypt']);
    return [user,await openBox(aes,data.book)];
  }
  throw Error('code');
}
function report(s){$('error').hidden=!s;$('error').textContent=s}
async function signIn(raw,remember){
  if($('submit').disabled)return;
  report('');
  const code=raw.toUpperCase().replace(/[\s-]/g,'');
  if(!/^[A-Z2-9]{20}$/.test(code))return report('Enter the 20 characters from your family invitation.');
  $('submit').disabled=true;$('submit').textContent='Opening your trip…';
  try{
    if(!window.crypto?.subtle)throw Error('https');
    [acc,trip]=await authorize(code);ticket=code;generation++;
    save(storeKey,remember?code:null); save(storeKey,code,true);
    selected=acc.family;ownRoom=null;readChoices();
    try{cache=JSON.parse(read(group+'lists')||'null')||{1:[],2:[]}}catch{cache={1:[],2:[]}}
    $('login').reset();$('code').type='password';$('reveal').innerHTML=icon('eye');$('reveal').setAttribute('aria-label','Show code');
    $('gate').hidden=true;$('inside').hidden=false;
    const date=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Berlin'}).format(new Date());
    activeDay=Math.max(trip.defaultDay||0,trip.days.findIndex(day=>day.iso===date));
    $('who').textContent=familyName(selected);
    $('account').setAttribute('aria-label',familyName(selected)+', sync and sign out');
    switchPage();setStatus('Connecting');flush();
    clearInterval(interval);interval=setInterval(()=>{if(!document.hidden)flush()},8500);
  }catch(e){
    if(e.message==='code'){save(storeKey,null);save(storeKey,null,true);report('This code did not unlock the trip. Check your invitation and try again.')}
    else report('Unable to open the trip. Check your internet connection and open the secure website again.');
  }finally{$('submit').disabled=false;$('submit').innerHTML=icon('key')+' Open our trip'}
}
function logOut(){
  if(pending().length&&!confirm('Some items are still waiting to sync. Sign out and send them next time this family signs in?'))return;
  clearInterval(interval);clearTimeout(delay);generation++;flying=false;
  acc=null;trip=null;ticket='';ownRoom=null;choices={};clearTimeout(toastTimer);$('toast').hidden=true;$('toast').textContent='';mode='all';outstanding=false;cache={1:[],2:[]};
  save(storeKey,null);save(storeKey,null,true);
  $('dialog').close();$('dialogBody').replaceChildren();$('view').replaceChildren();
  $('gate').hidden=false;$('inside').hidden=true;$('remember').checked=false;
  $('who').textContent='';$('account').setAttribute('aria-label','Family, sync and sign out');
  $('connection').hidden=true;history.replaceState(null,'',location.pathname);window.scrollTo(0,0);
}
$('login').onsubmit=e=>{e.preventDefault();signIn($('code').value,$('remember').checked)};
$('reveal').onclick=()=>{const show=$('code').type==='password';$('code').type=show?'text':'password';$('reveal').innerHTML=icon(show?'hide':'eye');$('reveal').setAttribute('aria-label',show?'Hide code':'Show code')};
function pendKey(f,id){return group+'pending:'+f+':'+id}
function pending(){
  if(!acc)return [];
  const out=[];
  for(const p of trip.packing){const val=read(pendKey(acc.family,p.id));if(val)out.push([p.id,val[0]==='1',val])}
  return out;
}
function state(f,id){
  const v=read(pendKey(f,id));return v?v[0]==='1':cache[f].includes(id)
}
function setStatus(s){
  status=s;$('status').textContent=s;
  $('account').className='profile '+(s==='Synced'?'good':'wait');
  let note=temp?'Device storage unavailable. Keep this page open until your changes sync.':
    (s==='Offline'||s==='Retrying')?'Changes stay on this device until we reconnect.':
    s==='Sign in again'?'Sync needs a new sign-in. Please open your family invitation again.':'';
  $('connection').hidden=!note;$('connection').textContent=note;
  if($('syncText'))$('syncText').textContent=s;
}
function tick(id,checked){
  save(pendKey(acc.family,id),(checked?'1':'0')+':'+crypto.randomUUID());
  refresh();setStatus(navigator.onLine?'Saving…':'Offline');clearTimeout(delay);delay=setTimeout(flush,250);
}
async function flush(){
  if(flying||!acc)return;
  if(!navigator.onLine){setStatus('Offline');return}
  const sid=generation, batch=pending(), input={token:acc.token,changes:batch.map(r=>r.slice(0,2))};
  flying=true;let done=false;
  const abort=new AbortController(),timeout=setTimeout(()=>abort.abort(),12500);
  try{
    const resp=await fetch(SERVICE,{method:'POST',body:JSON.stringify(input),credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer',signal:abort.signal,headers:{'Content-Type':'text/plain;charset=UTF-8'}});
    if(sid!==generation)return;
    if(resp.status===401){setStatus('Sign in again');return}
    if(!resp.ok)throw Error('sync');
    const data=await resp.json();
    if(sid!==generation)return;
    if(data.family!==acc.family||![1,2].every(i=>Array.isArray(data.lists?.[i])&&data.lists[i].every(Number.isInteger)))throw Error('data');
    const current=JSON.stringify(data.lists);
    if(read(group+'lists')!==current)save(group+'lists',current);
    cache=data.lists;
    for(const [id,,v] of batch){const key=pendKey(acc.family,id);if(read(key)===v)save(key,null)}
    done=true;refresh();setStatus(pending().length?'Saving…':'Synced');
  }catch{if(generation===sid)setStatus(navigator.onLine?'Retrying':'Offline')}
  finally{clearTimeout(timeout);if(generation===sid){flying=false;if(done&&pending().length)delay=setTimeout(flush,100)}}
}
addEventListener('online',flush);
addEventListener('offline',()=>{if(acc)setStatus('Offline')});
document.addEventListener('visibilitychange',()=>{if(acc&&!document.hidden)flush()});
addEventListener('storage',e=>{if(!acc)return;if(e.key===group+'lists'&&e.newValue)cache=JSON.parse(e.newValue);if(e.key?.startsWith(group))refresh()});
function stats(f){
  const counts=[0,0,0,0];
  for(const p of trip.packing){const i=p.required?0:2;counts[i+1]++;if(state(f,p.id))counts[i]++}
  return counts
}
function progress(f){
  const [yes,total,opt,count]=stats(f);
  return '<div class="stats"><strong>'+yes+' / '+total+' mandatory</strong><span>'+opt+' / '+count+' optional</span></div><progress value="'+yes+'" max="'+total+'" aria-label="'+h(familyName(f))+' mandatory items"></progress>';
}
function refresh(){
  if(!acc)return;
  document.querySelectorAll('[data-progress]').forEach(n=>n.innerHTML=progress(+n.dataset.progress));
  if(page!=='packing')return;
  let shown=0;
  document.querySelectorAll('.group').forEach(section=>{
    let total=0,yes=0,visible=0;
    section.querySelectorAll('[data-item]').forEach(row=>{
      const check=row.querySelector('input'),id=+row.dataset.item;
      check.checked=state(selected,id);
      const req=row.dataset.req==='true';
      const valid=mode==='all'||(mode==='mandatory'&&req)||(mode==='optional'&&!req);
      row.hidden=!valid||(outstanding&&check.checked);
      if(valid){total++;yes+=Number(check.checked)}
      if(!row.hidden)visible++;
    });
    section.hidden=visible===0;shown+=visible;
    section.querySelector('.tally').textContent=yes+' / '+total;
  });
  $('completed').hidden=shown!==0;
}

// All amounts are integer cents per household. Only non-identifying menu keys
// are retained between visits. A personal room amount is never sent with packing.
let choices={},ownRoom=null;
function readChoices(reset=false){
  const menu=trip.budget?.choices||{};
  let prior={};
  if(!reset){try{prior=JSON.parse(read(group+'options5:'+acc.family)||'{}')||{}}catch{}}
  choices=Object.fromEntries(Object.entries(menu).map(([id,c])=>
    [id,c.options.some(([key])=>key===prior[id])?prior[id]:c.initial]));
}
const money=n=>'€'+(n/100).toFixed(n%100?2:0);
function spanCost([a,b],mul=1){
  const first=money(a*mul),last=money(b*mul);
  return a===b?first:first+'–'+last;
}
function applies(item){
  return Object.entries(item.when||{}).every(([k,v])=>Array.isArray(v)?v.includes(choices[k]):choices[k]===v);
}
function ledger(n=null){
  return Object.values(trip.budget.lines).filter(line=>(n===null||line.day===n)&&applies(line));
}
function sumLines(lines){
  return lines.reduce((s,l)=>[s[0]+l.value[0],s[1]+l.value[1]],[0,0]);
}
function familyAmount(){
  const price=acc.room?.cost??ownRoom;
  return price==null?'Room extra':spanCost(sumLines(ledger()).map(v=>v+price));
}
function costLine(label,values,extra=''){
  return '<div class="costline '+extra+'"><span>'+h(label)+'</span><b>'+spanCost(values)+'</b><span>'+spanCost(values,2)+'</span></div>';
}
function notice(label,detail=''){
  return '<span class="rate">'+h(label)+(detail?' <small>'+h(detail)+'</small>':'')+'</span>';
}
function costNote(ev){
  const rows=(ev.prices||[]).map(id=>trip.budget.lines[id]).filter(applies);
  const a=rows.length?sumLines(rows):null;
  const desc=ev.note?'<span class="eventnote">'+h(ev.note)+'</span>':'';
  return a||desc?'<div class="rates">'+desc+(a?notice(spanCost(a),'per family')+notice(spanCost(a,2),'all six'):'')+'</div>':'';
}
function priceChoice(id){
  const config=trip.budget.choices[id];
  const info='help-'+id;
  return '<div class="chooser"><label for="choice-'+id+'">'+h(config.label)+'</label>'+
    '<select aria-describedby="'+info+'" id="choice-'+id+'" data-choice="'+id+'">'+
    config.options.map(([k,label])=>'<option value="'+h(k)+'"'+(choices[id]===k?' selected':'')+'>'+h(label)+'</option>').join('')+
    '</select><p id="'+info+'">'+h(config.help)+'</p></div>';
}
function showMore(m){
  if(!m)return '';
  return '<details class="learn"><summary>'+h(m.title)+'</summary><p>'+h(m.desc)+'</p>'+
    (m.links?.length?'<div class="links">'+m.links.map(l=>link(l)).join('')+'</div>':'')+'</details>';
}
function showEvent(ev){
  if(ev.skip&&choices[ev.control]==='no')ev={...ev,name:ev.skip[0],desc:ev.skip[1],note:'Free'};
  return '<li><time>'+h(ev.time)+'</time><div class="pict">'+icon(ev.icon)+'</div><div class="event"><h3>'+
    h(ev.name)+'</h3><p>'+h(ev.desc)+'</p>'+costNote(ev)+(ev.control?priceChoice(ev.control):'')+
    (ev.links.length?'<div class="links">'+ev.links.map(l=>link(l)).join('')+'</div>':'')+showMore(ev.more)+'</div></li>';
}
function dayPrice(){
  if(!activeDay)return '<a class="arrival" href="#budget">'+icon('wallet')+' View the remaining budget</a>';
  const total=sumLines(ledger(activeDay));
  return '<a href="#budget" class="dayprice"><div><small>Per family</small><strong>'+spanCost(total)+'</strong></div>'+
    '<div><small>All six</small><strong>'+spanCost(total,2)+'</strong></div><b>'+icon('wallet')+' Budget '+icon('arrow')+'</b></a>'+
    '<div class="pricehint">Estimates include meals'+(ledger(activeDay).some(x=>x.kind==='ev')?' and driving':'')+
    (activeDay===4?'. Rooms are separate.':'.')+(Object.values(trip.days[activeDay].events).some(ev=>ev.control)?' Choose options below.':'')+'</div>';
}
function actions(){
  const entries=(trip.checks||[]).filter((_,idx)=>activeDay<3||activeDay===3&&idx!==1||idx===2);
  if(activeDay>4||!entries.length)return '';
  return '<section class="card side checks"><div class="topline">'+icon('list')+'<h3>'+(activeDay===4?'Before arrival':'Before Monday')+'</h3></div>'+
    entries.filter(([ic])=>ic!=='bowl'||choices.lane!=='no').map(([,title,desc,action],i)=>'<details class="learn"'+(i===0?' open':'')+'><summary>'+h(title)+'</summary><p>'+h(desc)+'</p>'+
    (action?link(action):'<a class="chip" href="#packing">Open list</a>')+'</details>').join('')+'</section>';
}
function stayPrice(){
  const details=acc.room?'<p>'+h(acc.room.note)+'</p>':
    '<p>Your room rate and breakfast are unconfirmed here. Check your own booking and reserve breakfast. Add your total with tax to see your full estimate.</p>'+
    '<label class="roominput">Room with tax (€)<input id="myRoom" type="number" step="0.01" min="0" max="9999" placeholder="Enter amount" inputmode="decimal" value="'+(ownRoom==null?'':(ownRoom/100).toFixed(2))+'"></label><small>Only for this visit. The amount clears on reload or sign-out.</small>';
  return '<section class="card side stay"><div class="topline">'+icon('home')+'<h3>'+h(familyName(acc.family))+' · '+h(trip.days[4].night)+'</h3></div>'+
    (acc.room?'<div class="roomrate"><span>One night with tax</span><strong>'+money(acc.room.cost)+'</strong></div>':'')+details+
    '<div class="yourcost"><small>Your family with room</small><strong id="ownTotal" aria-live="polite">'+familyAmount()+'</strong></div>'+
    '<p>'+h(trip.days[4].stop)+'</p>'+link(trip.days[4].stopLink)+link(trip.checks[2][3])+'</section>';
}
function renderBudget(){
  const b=trip.budget,lines=ledger(),all=sumLines(lines);
  const heads='<div class="costline costkey"><span>Estimate</span><span>Per family</span><span>All six</span></div>';
  $('view').innerHTML='<div class="pageTitle budget-title"><div class="kicker">'+icon('wallet')+' '+h(b.title)+'</div>'+
    '<h1>Trip budget</h1><p>Two adults and one child per family. One car per family. Split shared activities evenly.</p></div>'+
    '<section class="billboard" aria-label="Estimated costs without rooms"><div><small>Per family</small><strong id="famPrice" class="'+(all[0]%100?'wideprice':'')+'">'+spanCost(all)+'</strong></div><div><small>All six</small><strong id="groupPrice">'+spanCost(all,2)+'</strong></div>'+
    '<p>Meals, activities, parking and charging. Room costs are separate.</p></section>'+
    '<div class="columns budget-layout"><div class="budget-main">'+
    '<section class="card breakdown"><div class="topline">'+icon('calendar')+'<h2>Daily costs</h2></div><p>Open a day to see each amount.</p>'+heads+
    trip.days.slice(1).map((d,j)=>{
      const rows=ledger(j+1),total=sumLines(rows);
      return '<details class="bill" data-bill="'+(j+1)+'"><summary><div class="costline"><span><small>'+h(d.dow)+' '+d.num+' '+h(d.abbr)+'</small>'+h(d.place)+'</span><b>'+spanCost(total)+'</b><span>'+spanCost(total,2)+'</span></div></summary>'+
        rows.map(l=>costLine(l.label,l.value)).join('')+'<button class="linkish" data-jump="'+(j+1)+'">See '+h(d.dow)+'’s plan '+icon('arrow')+'</button></details>';
    }).join('')+costLine('Total',all,'total')+'</section>'+
    '<section class="card breakdown"><div class="topline">'+icon('list')+'<h2>What it covers</h2></div>'+heads+
    Object.entries(b.labels).map(([id,label])=>{
      const items=lines.filter(x=>x.kind===id);return items.length?costLine(label,sumLines(items)):'';
    }).join('')+'</section>'+
    '<section class="card breakdown options"><div class="topline">'+icon('gear')+'<h2>Compare options</h2></div>'+
    '<p>Selections adjust this family’s view on this device. They do not book anything or change the other family’s plan.</p>'+
    Object.keys(b.choices).map(priceChoice).join('')+
    '<div class="adjusted"><span>Per family, before room</span><b>'+spanCost(all)+'</b></div>'+
    '<button class="linkish" id="resetOptions">Restore suggested plan</button></section></div>'+
    '<aside>'+stayPrice()+
    '<section class="card side assumptions"><div class="topline">'+icon('list')+'<h3>How we estimated</h3></div>'+
    b.foot.map(([,title,desc])=>showMore({title,desc})).join('')+'</section>'+
    '<section class="card side"><div class="topline">'+icon('map')+'<h3>Check prices</h3></div>'+b.sources.map(l=>link(l)).join('')+'</section></aside></div>';
}
function changeOptions(input,reset=false){
  const rect=input.getBoundingClientRect();
  const expanded=[...document.querySelectorAll('#view details[open]')].map(e=>e.dataset.bill||e.querySelector('summary').textContent);
  if(reset)readChoices(true);else choices[input.dataset.choice]=input.value;
  save(group+'options5:'+acc.family,JSON.stringify(choices));
  if(page==='plan')renderPlan();else renderBudget();
  document.querySelectorAll('#view details').forEach(e=>{e.open=expanded.includes(e.dataset.bill||e.querySelector('summary').textContent)});
  const replacement=$(input.id);
  if(replacement){
    replacement.focus({preventScroll:true});
    window.scrollBy(0,replacement.getBoundingClientRect().top-rect.top);
  }
  msg((reset?'Suggested plan restored · ':'')+spanCost(sumLines(ledger(page==='plan'?activeDay:null)))+' per family before room');
}
$('view').addEventListener('input',e=>{
  if(e.target.id!=='myRoom')return;
  const inp=e.target;
  ownRoom=inp.validity.valid&&inp.value!==''?Math.round(inp.valueAsNumber*100):null;
  $('ownTotal').textContent=familyAmount();
});

function sideCard(){
  return `<aside>
    <section class="note"><div class="topline">${icon('spark')}<h3>${h(trip.days[activeDay].tip)}</h3></div><p>${h(trip.days[activeDay].more)}</p></section>
    ${actions()}
    <section class="card side">
      <div class="topline">${icon('bag')}<h3>Packing progress</h3></div>
      ${[acc.family,3-acc.family].map(f=>`<div class="familyrow"><b>${h(familyName(f))}</b>${f===acc.family?'<small>You</small>':''}</div><div data-progress="${f}"></div>`).join('')}
      <a href="#packing" class="primary">Open packing list</a>
    </section>
    <section class="card side"><div class="topline">${icon('home')}<h3>${activeDay===5?'Journey ends':'Tonight'}</h3></div>
      <p>${h(trip.days[activeDay].stop)}</p>
      ${activeDay<4?link(['Park map',trip.map])+link(['My booking',trip.booking]):trip.days[activeDay].stopLink?link(trip.days[activeDay].stopLink):''}</section></aside>`
}
function renderPlan(){
  const d=trip.days[activeDay];
  $('view').innerHTML=`
  <section class="hero"><div>
    <div class="heroDate">${icon('calendar')} ${h(trip.dates)}</div>
    <h1>${trip.heading.map(h).join('<br>')}</h1>
    <div class="tripParty">
      <div class="meta">${icon('people')} <strong>${h(familyName(1))} &amp; ${h(familyName(2))}</strong></div>
      <div class="meta tripCounts"><i></i> ${trip.numbers.slice(1).map(h).join(' <i></i> ')}</div>
    </div>
  </div></section>
  <div class="days" role="group" aria-label="Select trip day">
    ${trip.days.map((x,i)=>`<button class="day" data-day="${i}" aria-label="${h(x.dow)} ${x.num} ${h(x.month)}, ${h(x.place)}" aria-pressed="${activeDay===i}"><span>${h(x.dow)}<em> ${x.num} ${h(x.abbr)}</em></span><b>${x.num}</b><strong>${h(x.place)}</strong></button>`).join('')}
  </div>
  <div class="columns"><div>
    <section class="card dayPlan">
      <div class="dayHeader">
        <div><div class="kicker">Day ${activeDay+1} of 6 &nbsp;·&nbsp; ${h(d.dow)} ${d.num} ${h(d.abbr)}</div><h2>${h(d.title)}</h2>
        <p>${h(d.sub)}</p></div>
        <a class="route" href="${h(d.route)}" target="_blank" rel="noopener noreferrer">${icon('map')}${[1,3].includes(activeDay)?'Walk':'Route'}</a>
      </div>
      ${trip.budget?dayPrice():''}
      <ol class="timeline">${d.events.filter(applies).map(showEvent).join('')}</ol>
      <div class="dayControls">
        ${activeDay?`<button class="chip" data-day="${activeDay-1}" data-move="true">Previous day</button>`:'<span></span>'}
        ${activeDay<5?`<button class="chip" data-day="${activeDay+1}" data-move="true">Next day · ${h(trip.days[activeDay+1].place)}</button>`:''}
      </div>
    </section>
  </div>${sideCard()}</div>`;
  refresh();
}
function renderPacking(){
  const mine=selected===acc.family;
  $('view').innerHTML=`
    <div class="pageTitle"><div class="kicker">${icon('bag')} Ready for the road</div><h1>Packing list</h1><p>Tick items on ${h(familyName(acc.family))}’s list. Select ${h(familyName(3-acc.family))} to see what they’ve packed.</p></div>
    <div class="houseTabs" role="group" aria-label="Choose a family list">${[1,2].map(f=>`<button class="card household" data-fam="${f}" aria-pressed="${selected===f}"><span class="familyrow">${icon('people')}<b>${h(familyName(f))}</b><small>${acc.family===f?'You':'View only'}</small></span><div data-progress="${f}"></div></button>`).join('')}</div>
    ${mine?'':`<div class="readonly">${icon('lock')} Viewing ${h(familyName(selected))}’s progress. <button data-fam="${acc.family}" class="linkish">Edit my list</button></div>`}
    <div class="filterrow"><div role="group" aria-label="Item type" class="filters">${['all','mandatory','optional'].map((m,i)=>`<button data-mode="${m}" aria-pressed="${m===mode}">${['All','Mandatory','Optional'][i]}</button>`).join('')}</div>
      <label class="remember"><input id="outstanding" type="checkbox" ${outstanding?'checked':''}>Hide packed</label></div>
    <div id="completed" class="card done" hidden>${icon('check')} Everything in this view is packed.</div>
    <div class="groups">${[...new Set(trip.packing.map(x=>x.group))].map(group=>{
      const list=trip.packing.filter(x=>x.group===group);
      return `<section class="group card">
        <div class="topline">${icon(list[0].icon)}<h2>${h(group)}</h2><span class="tally"></span></div>
        ${list.map(p=>`<label class="item" data-item="${p.id}" data-req="${p.required}">
           <input type="checkbox" ${mine?'':'disabled'} name="item-${p.id}" aria-label="${h(p.name)}">
           <span><b>${h(p.name)}</b>${p.note?`<small>${h(p.note)}</small>`:''}</span>
           <span class="tag ${p.required?'req':''}">${p.required?'Mandatory':'Optional'}</span>
        </label>`).join('')}
      </section>`
    }).join('')}</div>`;
  refresh()
}
function renderPark(){
  $('view').innerHTML=`<div class="pageTitle"><div class="kicker">${icon('home')} ${h(trip.park)}</div>
  <h1>Park essentials</h1><p>${h(trip.essentialTitle)}</p></div>
  <div class="columns parkLayout"><div class="card facts">${trip.essentials.map(([ic,title,copy,actions])=>`<section class="fact"><div class="topline">${icon(ic)}<h2>${h(title)}</h2></div><p>${h(copy)}</p><div class="links">${actions.map(l=>link(l)).join('')}</div></section>`).join('')}</div>
  <aside><section class="card side"><div class="topline">${icon('pool')}<h3>${h(trip.poolName)} hours</h3></div><table><tbody>${trip.pool.map((a,i)=>`<tr><th>${h(trip.days[i].dow)} ${trip.days[i].num} ${h(trip.days[i].abbr)}</th><td>${h(a)}</td></tr>`).join('')}</tbody></table>
  <p>${h(trip.poolNote)}</p>
  ${link(trip.essentials[1][3][0])}</section>
  <div class="note"><div class="topline">${icon('clock')}<h3>Before you book</h3></div><p>Times are local. Plans are suggestions. Verify activity slots, prices and changes in the park app.</p>${link([trip.account,trip.booking])}</div></aside></div>`;
}
function switchPage(){
  if(!acc)return;
  page=location.hash==='#budget'&&trip.budget?'budget':location.hash==='#packing'?'packing':location.hash==='#park'?'park':'plan';
  document.querySelectorAll('nav a').forEach(el=>{if(el.dataset.tab===page)el.setAttribute('aria-current','page');else el.removeAttribute('aria-current')});
  if(page==='plan')renderPlan();else if(page==='budget')renderBudget();else if(page==='packing')renderPacking();else renderPark();
  window.scrollTo(0,0);
}
$('view').addEventListener('click',event=>{
  const btn=event.target.closest('button');
  if(!btn)return;
  if(btn.id==='resetOptions'){changeOptions(btn,true);return}
  if(btn.dataset.jump){activeDay=+btn.dataset.jump;location.hash='#plan';return}
  const {day,mode:filter,fam,move}=btn.dataset;
  if(day!=null){
    activeDay=+day; renderPlan();
    const active=document.querySelector('[data-day][aria-pressed="true"]');
    active.focus({preventScroll:true});
    if(move)document.querySelector('.days').scrollIntoView({block:'start'});
  }
  if(filter){mode=filter;document.querySelectorAll('[data-mode]').forEach(x=>x.setAttribute('aria-pressed',x===btn));refresh()}
  if(fam){selected=+fam;renderPacking();document.querySelector('[data-fam][aria-pressed="true"]').focus({preventScroll:true})}
});
$('view').addEventListener('change',e=>{
  if(e.target.dataset.choice){changeOptions(e.target);return}
  if(e.target.id==='outstanding'){outstanding=e.target.checked;refresh();return}
  const label=e.target.closest('[data-item]');
  if(label&&selected===acc.family)tick(+label.dataset.item,e.target.checked);
});
function account(){
  if(!acc)return;
  $('dialogBody').innerHTML=`<div class="kicker">${icon('people')} Your sign-in</div><h2 id="dialogTitle">${h(familyName(acc.family))}</h2>
    <div class="connection">${icon('cloud')}<b id="syncText">${h(status)}</b><button class="linkish" id="retry">Sync now</button></div>
    <p>Both families can see the lists. Only someone with this family’s invitation can change your items.</p>
    <p>Share this link only within ${h(familyName(acc.family))}’s family. ${h(familyName(3-acc.family))}’s family has its own invitation.</p>
    <button id="copy" class="primary">${icon('share')} Copy my private link</button>
    <div id="fallback"></div><button id="exit" class="textOnly">Sign out</button>`;
  $('dialog').showModal();
  $('retry').onclick=()=>{setStatus('Connecting');flush()};
  $('exit').onclick=logOut;
  $('copy').onclick=async()=>{
    const url=location.origin+location.pathname+'#join='+ticket;
    try{await navigator.clipboard.writeText(url);$('copy').textContent='Private link copied'}
    catch{const input=document.createElement('input');input.readOnly=true;input.value=url;input.setAttribute('aria-label','Select and copy your private link');$('fallback').replaceChildren(input);input.select()}
  }
}
$('close').onclick=()=>$('dialog').close();
$('dialog').addEventListener('close',()=>$('dialogBody').replaceChildren());
$('account').onclick=$('statusButton').onclick=account;
function launch(){
  const invited=new URLSearchParams(location.hash.slice(1)).get('join');
  if(invited){history.replaceState(null,'',location.pathname);signIn(invited,false);return}
  if(!acc){
    const remembered=read(storeKey);
    const code=read(storeKey,true)||remembered;
    if(code)signIn(code,remembered===code);
  }else switchPage()
}
addEventListener('hashchange',launch);
launch();
if('serviceWorker' in navigator && location.protocol==='https:')navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'}).catch(()=>{});

