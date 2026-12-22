(() => {
 const select=document.querySelector('#material')
 if(select){
   const rows=[...document.querySelectorAll('.formulas tbody tr')]
   const spans=rows.flatMap(row=>[...row.querySelectorAll('td span')])
   const names=[...new Set(spans.map(s=>s.textContent))].sort((a,b)=>a.localeCompare(b,'ko'))
   names.forEach(name=>select.add(new Option(name,name)))
   const lookup=select.closest('.lookup')
   function show(){
     const term=select.value
     spans.forEach(s=>s.classList.toggle('hit',s.textContent===term))
     const found=rows.filter(row=>row.querySelector('.hit')).map(row=>row.querySelector('a').textContent.replace(' ↓',''))
     lookup.querySelector('output').textContent=term? term+' 표기 제품 · '+found.join(', '):'세 제품을 한눈에 비교하세요.'
   }
   select.addEventListener('change',show)
   show()
   lookup.hidden=false
 }
 const area=document.querySelector('#area')
 if(area){
   const money=n=>n.toLocaleString('ko-KR')+'원'
   const options=[...document.querySelectorAll('#myo-price .bbpack')].map(card=>({
     card, quantity:parseInt(card.querySelector('.bbqty').textContent),
     price:parseInt(card.querySelector('.bbsub').textContent.replaceAll(',','')),
     total:parseInt(card.querySelector('strong').textContent.replaceAll(',',''))
   }))
   function calculate(){
     const extra=Number(area.value)
     for(const {card,quantity,price,total} of options){
       const cost=total+extra, shipping=cost-price
       card.querySelector('strong').textContent=money(cost)
       card.querySelector('.bbsub').textContent=money(price)+(shipping?' + 배송비 '+money(shipping):' · 무료배송')
       card.querySelector('.bbeach').textContent='포당 '+(cost%quantity?'약 ':'')+money(Math.round(cost/quantity))
       card.setAttribute('aria-label','묘진단 '+quantity+'포 배송비 포함 '+money(cost)+', 스마트스토어에서 보기 (새 창)')
     }
     document.querySelector('#ship-note').textContent=(extra?'제주·도서 지역 추가 배송비 2,800원을 반영했습니다.':'기본 배송비를 포함했습니다.')+' 각 구성을 한 개씩 따로 주문할 때의 금액입니다.'
   }
   area.addEventListener('change',calculate)
   calculate()
   area.closest('.ship').hidden=false
 }
})()
