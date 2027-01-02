const $=s=>document.getElementById(s), mobile=matchMedia('(max-width:850px),(max-height:590px)')
const apps={home:['My Computer','my-computer','izz ♡ - Internet Explorer'],links:['My Socials','internet-explorer','My Socials'],player:['My Music','media-player','My Music'],photos:['My Pictures','image-jpeg','My Pictures'],notes:['Notepad','notepad','untitled.txt - Notepad'],game:['Match.exe','minesweeper','Match.exe'],secrets:['Secrets','favorites-folder','Secret collection'],bin:['Recycle Bin','recycle-bin-full','Recycle Bin'],reward:['Surprise','msn','Izz says...']}
const icon=id=>'<img alt="" src="media/'+apps[id][1]+'.png">'
let topZ=10,active,drag
function front(id){
 active=id;$(id).style.zIndex=++topZ
 document.querySelectorAll('#tasks button').forEach(b=>b.classList.toggle('current',b.id==='t'+id))
}
function locate(id,x,y){
 let el=$(id)
 el.style.left=Math.max(0,Math.min(innerWidth-el.offsetWidth,x))+'px'
 el.style.top=Math.max(0,Math.min(innerHeight-el.offsetHeight-45,y))+'px'
}
function place(id){
 const el=$(id),h=innerHeight-42,w=innerWidth,L=Math.max(116,(w-1060)/2),R=L+$('home').offsetWidth+16
 const right=Math.max(R,(w+Math.min(w*.46,600)-Math.min(w*.33,428)+110)/2)
 let total=$('links').offsetHeight+$('player').offsetHeight+15
 let pos={home:[L,(h-el.offsetHeight)/2],links:[right,Math.max(8,(h-total)/2)],player:[right,Math.max($('links').offsetHeight+19,(h-total)/2+$('links').offsetHeight+15)]}
 locate(id,...(pos[id]||[(w-el.offsetWidth)/2,(h-el.offsetHeight)/2]))
}
function show(id,scroll=true){
 const el=$(id);el.hidden=false;$('menu').hidden=true
 if(!$('t'+id)){
 let b=document.createElement('button');b.id='t'+id;b.innerHTML=icon(id)+apps[id][0];b.title=apps[id][0];$('tasks').append(b)
 b.onclick=()=>!mobile.matches&&active===id&&!el.hidden?hide(id):show(id)
 }
 if(!el.style.left)place(id);else if(!mobile.matches)locate(id,el.offsetLeft,el.offsetTop)
 front(id)
 if(scroll&&mobile.matches)el.scrollIntoView({block:'start'})
}
function hide(id,close=false){
 $(id).hidden=true;if(close)$('t'+id)?.remove()
 if(id==='reward')$('surprise').innerHTML=''
}
for(let [id,[name,pic,title]] of Object.entries(apps)){
 let el=$(id)
 if(id!=='reward')for(let dest of ['icons','menu'])$(dest).insertAdjacentHTML('beforeend','<button data-go="'+id+'">'+icon(id)+name+'</button>')
 el.insertAdjacentHTML('afterbegin','<div class=title>'+icon(id)+'<span>'+title+'</span><button aria-label="Minimise"></button><button aria-label="Close"></button></div>')
 let bar=el.firstChild
 bar.children[2].onclick=()=>hide(id);bar.children[3].onclick=()=>hide(id,true)
 el.onpointerdown=()=>front(id)
 bar.onpointerdown=e=>{if(!mobile.matches&&!e.target.closest('button')){bar.setPointerCapture(e.pointerId);drag=[id,e.clientX-el.offsetLeft,e.clientY-el.offsetTop]}}
 bar.onpointermove=e=>{if(drag)locate(id,e.clientX-drag[1],e.clientY-drag[2])}
 bar.onlostpointercapture=()=>drag=null
 el.hidden=!['home','links','player'].includes(id)
}
$('menu').insertAdjacentHTML('beforeend','<button id=reset>Arrange windows</button><a href="index.html">Log off Izz…</a>')
$('start').onclick=()=>$('menu').hidden=!$('menu').hidden
document.addEventListener('click',e=>{if(!e.target.closest('#start,#menu'))$('menu').hidden=true;let go=e.target.closest('[data-go]');if(go)show(go.dataset.go)})
function arrange(){for(let id in apps){$(id).style.left='';if(!$(id).hidden)place(id)}}
$('reset').onclick=()=>{$('menu').hidden=true;['links','player','home'].forEach(id=>show(id,false));arrange()}
window.onresize=arrange
$('bio').textContent=IZZ.bio;$('away').textContent=IZZ.away
let online=0
for(let [label,url] of Object.entries(IZZ.socials)){
 let live=/^https?:\/\//i.test(url),a=document.createElement(live?'a':'button')
 if(live){a.href=url;a.target='_blank';a.rel='noopener noreferrer';online++}
 else a.onclick=()=>$('linkinfo').textContent=label+' is offline. Check back later ♡'
 let img=new Image();img.alt='';img.onerror=()=>{img.onerror=null;img.src='media/internet-explorer.png'};img.src='media/'+label.toLowerCase()+'.svg'
 a.className='network';a.append(img,label);$('networks').append(a)
}
$('count').textContent=online+' online';$('linkinfo').textContent=online?'Pick a profile ♡':'Links coming soon ♡'
let photos=['izz.jpg','peace.jpg','poster.jpg'],index=0
function view(){let img=new Image();img.alt='Izz — photo '+(index+1);img.src='media/'+photos[index];$('viewer').replaceChildren(img);$('which').textContent=(index+1)+' / '+photos.length}
$('prev').onclick=()=>{index=(index+photos.length-1)%photos.length;view()}
$('next').onclick=()=>{index=(index+1)%photos.length;view()}
$('portrait').onclick=()=>show('photos');view()
const get=k=>{try{return localStorage.getItem('izz:'+k)||''}catch{return ''}}
function save(k,v){try{localStorage.setItem('izz:'+k,v);return true}catch{return false}}
const note=document.querySelector('textarea');note.value=get('note')
note.oninput=()=>$('saved').textContent=save('note',note.value)?'Saved on this device ♡':'Temporary note • storage unavailable'
const clues=['Something fluffy got deleted.','What happens when you click the clock?','Three hearts are better than one.','Type my name in the address bar.','Find every pair in Match.exe.']
const prizes=['paws restored :3','after hours ♡','heartbreaker','izz.exe activated','perfect match!']
let found=new Set(get('secrets').split(',').filter(Boolean).map(Number)),hearts=0,letters=''
function tally(){$('clues').innerHTML='<h3>'+found.size+' / 5 found</h3>'+clues.map((c,i)=>'<p>'+(found.has(i)?'♥ '+prizes[i]:'☆ '+c)+'</p>').join('')}
function unlock(i){
 found.add(i);save('secrets',[...found]);tally()
 $('surprise').innerHTML='<h3>'+prizes[i]+'</h3>'+['<video autoplay muted loop playsinline controls src="media/paws.mp4"></video>','Click the clock again to switch the lights back.','+1 imaginary boyfriend point ♡','honk-uuu! <br>you found the secret keyboard shortcut :3','Your prize is a very enthusiastic high five ✋'][i]
 show('reward')
}
tally()
$('restore').onclick=()=>unlock(0)
$('heart').onclick=()=>{hearts++;$('heart').textContent='♥'.repeat(hearts%3||3);if(hearts%3===0)unlock(2)}
$('clock').onclick=()=>{document.body.classList.toggle('night');if(!found.has(1))unlock(1)}
function tick(){$('clock').textContent=new Date().toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'})}tick();setInterval(tick,10000)
onkeydown=e=>{if(e.key==='Escape'){$('menu').hidden=true;if(active)hide(active);return}
if(e.target.closest('textarea,select,input')||e.ctrlKey||e.metaKey)return
letters=(letters+e.key.toLowerCase()).slice(-3);if(letters==='izz')unlock(3)}
let pending,first
function game(){
 clearTimeout(pending);first=null;pending=0;let turns=0,pairs=0
 $('cards').replaceChildren();$('moves').textContent='Find all six pairs'
 let deck=[...'★♬☀♥☂☾★♬☀♥☂☾']
 while(deck.length){
 let v=deck.splice(Math.floor(Math.random()*deck.length),1)[0],b=document.createElement('button')
 b.textContent='?';$('cards').append(b)
 b.onclick=()=>{if(pending)return;b.disabled=true;b.textContent=v
 if(!first){first=b;return}
 $('moves').textContent=++turns+' turns'
 if(first.textContent===v){first=null;if(++pairs===6){$('moves').textContent='You won in '+turns+' turns';unlock(4)}}
 else pending=setTimeout(()=>{for(let card of [first,b]){card.disabled=false;card.textContent='?'}first=null;pending=0},650)}
 }}
$('again').onclick=game;game()
const audio=$('audio'),files=$('files'),queue=$('list')
let tracks=IZZ.tracks.slice(),pos=0,shuffle=false
function refresh(){
 queue.replaceChildren()
 tracks.forEach((t,i)=>queue.add(new Option(t.title,i)))
 if(!tracks.length)queue.add(new Option('Playlist empty',''))
 queue.selectedIndex=pos
}
function play(){if(!tracks.length)return files.click()
 audio.play().catch(e=>{if(e.name!=='AbortError')$('songinfo').textContent='Can’t play this file. Check the format or path.'})}
function load(i,auto=true){
 if(!tracks.length)return files.click()
 pos=(i+tracks.length)%tracks.length;queue.selectedIndex=pos
 audio.src=tracks[pos].src;$('track').textContent=tracks[pos].title;$('songinfo').textContent=tracks[pos].title
 if(auto)play()
}
function skip(){load(shuffle&&tracks.length>1?pos+1+Math.floor(Math.random()*(tracks.length-1)):pos+1)}
function addFiles(items){
 let n=tracks.length
 for(let f of items)if(f.type.startsWith('audio/')||/\.mp3$/i.test(f.name))tracks.push({title:f.name.replace(/\.[^.]+$/,''),src:URL.createObjectURL(f),local:true})
 if(n===tracks.length){$('songinfo').textContent='Choose an audio file';return}
 refresh();load(n)
}
$('add').onclick=()=>files.click()
files.onchange=()=>{addFiles(files.files);files.value=''}
$('player').ondragover=e=>e.preventDefault()
$('player').ondrop=e=>{e.preventDefault();addFiles(e.dataTransfer.files)}
$('clear').onclick=()=>{
 audio.pause();audio.removeAttribute('src');audio.load()
 tracks.filter(t=>t.local).forEach(t=>URL.revokeObjectURL(t.src));tracks=IZZ.tracks.slice();pos=0;refresh()
 if(tracks.length)load(0,false);else{$('track').textContent='Open an MP3 ♫';$('songinfo').textContent='Drop MP3s here or click + MP3s'}
}
queue.onchange=()=>load(queue.selectedIndex)
audio.volume=.7
$('volume').oninput=e=>audio.volume=e.target.value/100
$('mute').onclick=()=>{audio.muted=!audio.muted;$('mute').style.opacity=audio.muted?.45:1}
$('seek').oninput=e=>{if(isFinite(audio.duration))audio.currentTime=e.target.value*audio.duration/1000}
audio.ontimeupdate=()=>{let t=audio.currentTime;$('elapsed').textContent=Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');$('seek').value=t/audio.duration*1000||0}
audio.onended=skip
function control(label,x,w,fn,y=173,h=40){
 let b=document.createElement('button');b.title=label;b.setAttribute('aria-label',label)
 b.style.cssText='left:'+x/5.5+'%;width:'+w/5.5+'%;top:'+y/2.32+'%;height:'+h/2.32+'%'
 b.onclick=()=>fn(b);$('buttons').append(b);return b
}
control('Previous',28,49,()=>load(pos-1))
const pp=control('Play',77,46,play)
audio.onplay=()=>pp.classList.add('active');audio.onpause=()=>pp.classList.remove('active')
control('Pause',123,46,()=>audio.pause())
control('Stop',169,46,()=>{audio.pause();audio.currentTime=0})
control('Next',215,46,skip)
control('Open files',268,52,()=>files.click())
control('Shuffle',327,94,b=>b.classList.toggle('active',shuffle=!shuffle))
control('Repeat track',421,55,b=>b.classList.toggle('active',audio.loop=!audio.loop))
control('Speed',437,46,()=>{$('eq').hidden=!$('eq').hidden},114,26).className='speed'
control('Playlist',483,46,()=>{queue.focus();queue.size=queue.size>1?1:4},114,26)
control('Hide player',525,23,()=>hide('player'),2,24)
control('Minimise player',485,39,()=>hide('player'),2,24)
control('Player menu',8,28,()=>files.click(),2,24)
refresh();if(tracks.length)load(0,false)
$('reset').click()
$('urlbox').onfocus=e=>e.target.select()
$('urlbox').oninput=e=>{if(e.target.value.toLowerCase().endsWith("izz")){unlock(3);e.target.value="izz://home/♡";e.target.blur()}}
