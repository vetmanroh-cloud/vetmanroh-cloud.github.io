(() => {
 const cfg=window.banbogamNotice, pane=document.getElementById('bbnotice'),reopen=document.getElementById('bbnoticeOpen')
 if(!cfg?.enabled||!pane||!reopen)return
 const day=()=>new Date(Date.now()+9*3600000).toISOString().slice(0,10)
 const active=()=>day()>=cfg.start&&day()<=cfg.end
 if(!active())return
 const key='bbnotice:'+cfg.id
 const hide=(remember=false)=>{
   pane.hidden=true
   if(remember){try{localStorage.setItem(key,day())}catch{}}
 }
 const open=()=>{if(active())pane.hidden=false}
 reopen.hidden=false
 reopen.textContent=cfg.label+' ↗'
 reopen.onclick=()=>{open();pane.querySelector('button').focus({preventScroll:true})}
 pane.querySelector('small').textContent=cfg.label
 pane.querySelector('h2').textContent=cfg.headline
 if(cfg.price){
   const price=document.createElement('strong')
   price.className='gift-price';price.textContent=cfg.price
   pane.querySelector('h2').after(price)
 }
 pane.querySelector('.gift-art').hidden=!cfg.price
 pane.querySelector('p').textContent=cfg.message
 for(const item of cfg.actions){
   const url=new URL(item.url,location.href)
   if(!['http:','https:'].includes(url.protocol))continue
   const a=document.createElement('a')
   if(url.origin!==location.origin){a.target='_blank';a.rel='noopener noreferrer'}
   a.href=url.href;a.textContent=item.text;a.onclick=()=>hide()
   pane.querySelector('.bbpaths').append(a)
 }
 pane.querySelector('.bbdismiss').onclick=()=>{hide();reopen.focus({preventScroll:true})}
 pane.querySelector('.bbday').onclick=()=>{hide(true);reopen.focus({preventScroll:true})}
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!pane.hidden)hide()})
 document.addEventListener('click',e=>{if(!pane.hidden&&!pane.contains(e.target)&&e.target!==reopen)hide()})
 document.addEventListener('visibilitychange',()=>{if(!active()){hide();reopen.hidden=true}})
 const remaining=Date.parse(cfg.end+'T23:59:59.999+09:00')-Date.now()+1
 if(remaining>0&&remaining<2147483647)setTimeout(()=>{hide();reopen.hidden=true},remaining)
 let show=(!location.hash||location.hash==='#top') && window.scrollY<100
 try{show=show&&localStorage.getItem(key)!==day()&&!sessionStorage.getItem(key)}catch{}
 if(show){open();try{sessionStorage.setItem(key,'shown')}catch{}}
})()
