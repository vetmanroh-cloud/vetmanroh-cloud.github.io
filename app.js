const one=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
let index=0
function change(step){
 index=(index+step+3)%3
 all('.slide').forEach((slide,i)=>slide.hidden=i!==index)
 one('#count').textContent='0'+(index+1)
 one('.line i').style.width=(index+1)*100/3+'%'
 scheduleSlide()
}
all('.pager button:not(#rotate)').forEach((b,i)=>b.onclick=()=>change(i?1:-1))
let x,y
one('.hero').ontouchstart=e=>{x=e.touches[0].clientX;y=e.touches[0].clientY}
one('.hero').ontouchend=e=>{let dx=e.changedTouches[0].clientX-x;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(e.changedTouches[0].clientY-y))change(dx<0?1:-1)}
all('.filters button').forEach(b=>b.onclick=()=>{
 all('.filters button').forEach(t=>t.setAttribute('aria-pressed',t===b))
 all('.card').forEach(a=>a.hidden=b.textContent!=='전체'&&a.dataset.pet!==b.textContent)
})
const menu=one('#menu'),nav=one('nav')
function toggle(open){nav.classList.toggle('on',open);menu.setAttribute('aria-expanded',open);menu.textContent=open?'×':'☰'}
menu.onclick=()=>toggle(!nav.classList.contains('on'))
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)})
const dog=[
 ['프리미엄','premium','녹용, 당귀, 산수유, 침향, 홍삼, 산약, 지황, 복령, 대추, 하수오','4592751358'],
 ['조인트','joint','녹용, 당귀, 천궁, 작약, 우슬, 오가피, 구기자, 산수유, 모과, 홍화','4592810675'],
 ['유리나리','urinary','연자육, 녹용, 맥문동, 복령, 감초, 황기, 황금, 옥수수수염','4592816678']]
const cat=[['묘진단 프리미엄','pack','참치에 당귀, 녹용, 홍삼, 지황, 산수유 등 한방 원료와 타우린, 오메가3, 유산균 등을 더했습니다.','13628587558']]
const d=one('dialog')
all('[data-id]').forEach(b=>b.onclick=()=>{
 const dogView=b.dataset.id==='0'
 one('#info').innerHTML='<h2 id="name">'+(dogView?'견진단':'묘진단')+'</h2><p>'+(dogView?'공진단에서 착안해 강아지용으로 만든 한방 영양환입니다. 세 가지 제품의 원료를 비교해 보세요.<br>1환 4g · 1환, 10환, 30환 구성':'공진단에서 착안해 고양이가 핥아 먹기 편한 츄르로 만들었습니다.<br>1포 12g · 한 팩 5포')+'</p>'+(dogView?dog:cat).map(([name,img,text,id])=>`<div class="row"><img src="${img}.webp" alt="${name} 포장"><div><h3>${name}</h3><p>${text}</p><a target="_blank" rel="noopener" href="https://smartstore.naver.com/banbogam/products/${id}">${name} 스토어에서 보기 ↗</a></div></div>`).join('')
 const compare=document.createElement('a')
 compare.href=dogView?'gyeonjindan.html#products':'myojindan.html#myo-price'
 compare.textContent=dogView?'견진단 3종 원료 비교하기 →':'묘진단 5포·10포·30포 가격 비교하기 →'
 compare.style.cssText='display:inline-block;padding:12px 0;text-decoration:underline;font-weight:700'
 one('#info').querySelector('p').after(compare)
 one('#info').append(one(dogView?'#feeding .bbshop':'#myo-video .bbshop').cloneNode(true))
 d.showModal();d.scrollTop=0
})
one('.close').onclick=()=>d.close()
d.onclick=e=>{if(e.target===d&&!d.matches(':hover'))d.close()}

const motion=matchMedia('(prefers-reduced-motion: reduce)')
all('video').forEach(v=>{
 const button=v.nextElementSibling
 let stopped=motion.matches, visible=false
 function sync(){
   if(visible&&!document.hidden&&!stopped&&!d.open)v.play().catch(()=>{})
   else v.pause()
 }
 function state(){
  button.textContent=v.paused?'▶':'Ⅱ'
  button.setAttribute('aria-label',v.paused?'영상 재생':'영상 일시 정지')
 }
 v.onplay=v.onpause=state
 button.onclick=()=>{stopped=!v.paused;sync()}
 v.onerror=()=>{button.hidden=true;v.removeAttribute('src');v.load()}
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()}).observe(v)
 document.addEventListener('visibilitychange',sync)
 motion.onchange=null
 motion.addEventListener('change',()=>{stopped=motion.matches;sync()})
 new MutationObserver(sync).observe(d,{attributes:true,attributeFilter:['open']})
})
const visibleOffers=new Set()
const observeOffers=new IntersectionObserver(entries=>{
 for(const e of entries) e.isIntersecting?visibleOffers.add(e.target):visibleOffers.delete(e.target)
 one('.dock').classList.toggle('hide',visibleOffers.size>0)
},{rootMargin:'-64px 0px -68px 0px'})
all('.storeRow .go, .taste .bbshop').forEach(el=>observeOffers.observe(el))

const hero=one('.hero'),rotate=one('#rotate')
let auto=!motion.matches, timer, inView=false, touching=false
function scheduleSlide(){
 clearTimeout(timer)
 const label=auto?'자동 전환 정지':'자동 전환 시작'
 rotate.title=label
 rotate.setAttribute('aria-label',label)
 rotate.textContent=auto?'Ⅱ':'▶'
 hero.querySelector('[aria-live]').setAttribute('aria-live',auto?'off':'polite')
 if(auto && inView && !touching && !document.hidden && !d.open && !hero.querySelector('.slide :focus-visible')){
   timer=setTimeout(()=>change(1),7000)
 }
}
rotate.onclick=()=>{auto=!auto;scheduleSlide()}
motion.addEventListener('change',()=>{auto=!motion.matches;scheduleSlide()})
new IntersectionObserver(([e])=>{inView=e.intersectionRatio>=.25;scheduleSlide()},{threshold:[0,.25]}).observe(hero)
document.addEventListener('visibilitychange',scheduleSlide)
new MutationObserver(scheduleSlide).observe(d,{attributes:true,attributeFilter:['open']})
hero.addEventListener('focusin',scheduleSlide)
hero.addEventListener('focusout',()=>queueMicrotask(scheduleSlide))
for(const type of ['touchstart','touchend','touchcancel'])hero.addEventListener(type,()=>{touching=type==='touchstart';scheduleSlide()},{passive:true})
scheduleSlide()
