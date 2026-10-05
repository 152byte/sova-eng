/* ===== BALI MAP ===== */
const BALI_BUDGET=4500000;
const CAT={
  attraction:{emoji:'⭐',color:'#2b52dd',label:'Достопримечательность'},
  hotel:{emoji:'🛏',color:'#7a4de8',label:'Отель'},
  restaurant:{emoji:'🍴',color:'#e8524a',label:'Ресторан'},
  transport:{emoji:'✈',color:'#2fa36b',label:'Транспорт'}
};
const BALI_PLACES=[
  {id:'uluwatu',name:'Uluwatu Temple',cat:'attraction',lat:-8.8292,lng:115.0849,price:'IDR 50,000 / чел (~100,000 на двоих)',cost:100000,desc:'Храм на скалах над океаном. Закат. 1.5–2 часа.',wiki:'Uluwatu Temple',commons:'Uluwatu Temple Bali'},
  {id:'tanahlot',name:'Tanah Lot Temple',cat:'attraction',lat:-8.6212,lng:115.0868,price:'IDR 60,000–75,000 / чел (~150,000 на двоих)',cost:150000,desc:'Храм на скале в море, символ Бали. Закат.',wiki:'Tanah Lot',commons:'Tanah Lot temple'},
  {id:'gwk',name:'GWK Cultural Park',cat:'attraction',lat:-8.8022,lng:115.1622,price:'IDR 150,000 / чел (300,000 на двоих)',cost:300000,desc:'Парк со статуей Гаруда Вишну Кенкана. Шоу и перформансы.',wiki:'Garuda Wisnu Kencana',commons:'Garuda Wisnu Kencana'},
  {id:'monkey',name:'Sacred Monkey Forest, Ubud',cat:'attraction',lat:-8.5185,lng:115.2588,price:'IDR 130,000 / чел (260,000 на двоих)',cost:260000,desc:'~1030 обезьян, 186 видов деревьев. 09:00–18:00.',wiki:'Sacred Monkey Forest Sanctuary',commons:'Ubud Monkey Forest'},
  {id:'tegallalang',name:'Tegallalang Rice Terrace',cat:'attraction',lat:-8.4315,lng:115.2783,price:'IDR 50,000–100,000 (план)',cost:100000,desc:'Рисовые террасы к северу от Убуда. Фото, прогулки.',wiki:'Tegallalang',commons:'Tegallalang rice terrace'},
  {id:'tirta',name:'Tirta Empul Temple',cat:'attraction',lat:-8.4153,lng:115.3153,price:'IDR 50,000 / чел (~100,000 на двоих)',cost:100000,desc:'Храм со священными источниками, ритуал очищения.',wiki:'Tirta Empul',commons:'Tirta Empul'},
  {id:'ulundanu',name:'Ulun Danu Beratan',cat:'attraction',lat:-8.2753,lng:115.1657,price:'IDR 75,000 / чел (~150,000 на двоих)',cost:150000,desc:'Храм на озере Братан в высокогорье. Далеко от юга.',wiki:'Pura Ulun Danu Beratan',commons:'Ulun Danu Beratan'},
  {id:'seminyakbeach',name:'Seminyak Beach',cat:'attraction',lat:-8.6918,lng:115.1726,price:'Бесплатно',cost:0,desc:'Закат, кафе, бич-клабы. Выручает при низком бюджете.',wiki:'Seminyak',commons:'Seminyak beach'},
  {id:'kutabeach',name:'Kuta Beach',cat:'attraction',lat:-8.7185,lng:115.1686,price:'Бесплатно',cost:0,desc:'Популярный пляж юга: серфинг, закаты.',wiki:'Kuta',commons:'Kuta beach Bali'},
  {id:'sanurbeach',name:'Sanur Beach',cat:'attraction',lat:-8.7052,lng:115.2620,price:'Бесплатно',cost:0,desc:'Спокойный пляж востока: рассветы, набережная.',wiki:'Sanur',commons:'Sanur beach'},
  {id:'generator',name:'Generator Ubud (budget)',cat:'hotel',lat:-8.5069,lng:115.2625,price:'IDR 500,000–700,000 / ночь',cost:600000,desc:'Бюджетный хостел: «только поспать».',wiki:'',commons:'Generator hostel Ubud'},
  {id:'haven',name:'The HAVEN Bali Seminyak',cat:'hotel',lat:-8.6945,lng:115.1735,price:'IDR 1,000,000–1,300,000 / ночь',cost:1150000,desc:'Сбалансированный 4* в Семиньяке.',wiki:'',commons:'The HAVEN Bali Seminyak'},
  {id:'indigo',name:'Hotel Indigo Seminyak Beach',cat:'hotel',lat:-8.6820,lng:115.1710,price:'IDR 1,200,000–1,800,000 / ночь',cost:1500000,desc:'Популярный отель Семиньяка у пляжа.',wiki:'',commons:'Hotel Indigo Seminyak Bali'},
  {id:'seminyakresort',name:'The Seminyak Beach Resort & Spa',cat:'hotel',lat:-8.6900,lng:115.1700,price:'IDR 1,200,000–1,800,000 / ночь',cost:1500000,desc:'Курорт на пляже Семиньяк со спа.',wiki:'',commons:'Seminyak Beach Resort Spa'},
  {id:'alaya',name:'Alaya Resort Ubud',cat:'hotel',lat:-8.5060,lng:115.2600,price:'IDR 2,100,000 / ночь',cost:2100000,desc:'Резорт в центре Убуда. «Красиво, но меньше активностей».',wiki:'',commons:'Alaya Resort Ubud'},
  {id:'kayon',name:'The Kayon Resort Ubud',cat:'hotel',lat:-8.4900,lng:115.2700,price:'IDR 2,500,000–2,700,000 / ночь',cost:2600000,desc:'Джангл-резорт. Реалистичный «люкс-компромисс».',wiki:'',commons:'Kayon Resort Ubud'},
  {id:'legian',name:'The Legian Seminyak (luxury)',cat:'hotel',lat:-8.6930,lng:115.1690,price:'IDR 12,000,000+ / ночь',cost:12000000,desc:'Люкс выше бюджета: выбрав его, остальное не потянуть.',wiki:'',commons:'The Legian Seminyak'},
  {id:'donna',name:'Donna (Ubud) $',cat:'restaurant',lat:-8.5085,lng:115.2615,price:'IDR 100,000–200,000 / чел',cost:300000,desc:'Убуд, Jl. Goutama. Балийская еда и десерты.',wiki:'',commons:'Donna Ubud'},
  {id:'warnia',name:'Warung Nia (Seminyak) $',cat:'restaurant',lat:-8.6900,lng:115.1720,price:'IDR 300,000–600,000 на двоих',cost:450000,desc:'Традиционная кухня и свиные рёбрышки.',wiki:'',commons:'Warung Nia Seminyak'},
  {id:'kilo',name:'Kilo Kitchen Bali (Seminyak) $$',cat:'restaurant',lat:-8.6880,lng:115.1730,price:'IDR 500,000–900,000 на двоих',cost:700000,desc:'Фьюжн: shakshuka, burrito, wagyu.',wiki:'',commons:'Kilo Kitchen Bali'},
  {id:'casaluna',name:'Casa Luna (Ubud) $$',cat:'restaurant',lat:-8.5050,lng:115.2620,price:'IDR 400,000–700,000 на двоих',cost:550000,desc:'Убуд с 1992 г.: nasi campur, карри.',wiki:'',commons:'Casa Luna Ubud'},
  {id:'kayonrest',name:'The Kayon Restaurant (Ubud) $$',cat:'restaurant',lat:-8.4905,lng:115.2705,price:'IDR 400,000–700,000 на двоих',cost:550000,desc:'Ресторан при резорте Kayon.',wiki:'',commons:'Kayon Restaurant Ubud'},
  {id:'plantation',name:'The Plantation Grill (Seminyak) $$$',cat:'restaurant',lat:-8.6940,lng:115.1700,price:'IDR 1,500,000–2,500,000+ на двоих',cost:2000000,desc:'Стейкхаус: wagyu до 1,475,000. +налог/сервис.',wiki:'',commons:'Plantation Grill Seminyak'},
  {id:'kudeta',name:'KU DE TA (Seminyak) $$$',cat:'restaurant',lat:-8.6890,lng:115.1680,price:'IDR 800,000–1,500,000 на двоих',cost:1150000,desc:'Бич-фронт: завтраки, коктейли, закаты.',wiki:'Ku De Ta',commons:'Ku De Ta Seminyak'},
  {id:'pasir',name:'PASIR Restaurant (Ubud) $$$',cat:'restaurant',lat:-8.5070,lng:115.2630,price:'IDR 600,000–1,000,000 на двоих',cost:800000,desc:'Современный Убуд, рейтинг 4.8.',wiki:'',commons:'PASIR restaurant Ubud'},
  {id:'airport',name:'Ngurah Rai International Airport',cat:'transport',lat:-8.7467,lng:115.1671,price:'точка старта маршрута',cost:0,info:true,desc:'Сюда прилетаешь. Это старт маршрута. Транспорт выбирай в панели под картой (можно несколько поездок).',wiki:'Ngurah Rai International Airport',commons:'Ngurah Rai airport'}
];
const BALI_TRANSPORT=[
  {id:'tr-scooter',name:'Аренда скутера',price:'IDR 70,000–180,000 / день',cost:150000,unit:'дней',desc:'Самый дешёвый способ. Budget ~70–115k/день, NMAX ~180k. Шлем обязателен!'},
  {id:'tr-grab',name:'Grab / Gojek',price:'IDR 150,000–300,000 / поездка',cost:250000,unit:'поездок',desc:'Трансфер из аэропорта и короткие поездки.'},
  {id:'tr-driver',name:'Личный водитель',price:'IDR 600,000–1,000,000 / день',cost:800000,unit:'дней',desc:'Машина с водителем на день — для sightseeing.'},
  {id:'tr-taxi',name:'Такси',price:'IDR 100,000–300,000 / поездка',cost:200000,unit:'поездок',desc:'Обычные такси (Blue Bird).'}
];

let baliMap=null,baliPlan=[],baliTransport={},baliCurrent=null,routeLayer=null;
let tileLayer=null,tileIdx=0;
const fmtIDR=n=>'IDR '+n.toLocaleString('ru-RU');

const TILE_SOURCES=[
  {url:'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',attr:'Tiles &copy; Esri',opts:{maxZoom:19}},
  {url:'https://mt{s}.google.com/vt/lyrs=m&x={x}&y={y}&z={z}',attr:'Map data &copy; Google',opts:{subdomains:['0','1','2','3'],maxZoom:20}},
  {url:'https://tile.openstreetmap.org/{z}/{x}/{y}.png',attr:'&copy; OpenStreetMap contributors',opts:{maxZoom:19}}
];
function addTiles(){
  const s=TILE_SOURCES[tileIdx];
  tileLayer=L.tileLayer(s.url,Object.assign({attribution:s.attr},s.opts)).addTo(baliMap);
  let errored=false;
  tileLayer.on('tileerror',()=>{if(errored)return;errored=true;if(tileIdx<TILE_SOURCES.length-1){tileIdx++;baliMap.removeLayer(tileLayer);addTiles();}});
}

async function gatherUrls(p){
  const urls=[];
  if(p.wiki){
    try{const r=await fetch('https://en.wikipedia.org/api/rest_v1/page/summary/'+encodeURIComponent(p.wiki));
      if(r.ok){const j=await r.json();
        if(j.thumbnail&&j.thumbnail.source)urls.push(j.thumbnail.source.replace(/\/\d+px-/,'/640px-'));
        if(j.originalimage&&j.originalimage.source)urls.push(j.originalimage.source);}}catch(e){}
  }
  try{
    const q=encodeURIComponent(p.commons||p.name+' Bali');
    const r=await fetch('https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrsearch='+q+'&gsrnamespace=6&gsrlimit=8&prop=imageinfo&iiprop=url&iiurlwidth=640');
    if(r.ok){const j=await r.json();const pages=j.query&&j.query.pages;
      if(pages){Object.values(pages).forEach(pg=>{if(pg.imageinfo&&pg.imageinfo[0]&&pg.imageinfo[0].thumburl)urls.push(pg.imageinfo[0].thumburl);});}}
  }catch(e){}
  return urls;
}
function loadPhotos(p,box){
  box.innerHTML='';
  const ph=document.createElement('div');ph.className='bali-nophoto';ph.textContent=CAT[p.cat].emoji;box.appendChild(ph);
  gatherUrls(p).then(urls=>{
    urls.slice(0,4).forEach(u=>{
      const img=document.createElement('img');
      img.src=u;
      img.onload=()=>{if(ph.parentNode)ph.remove();};
      img.onerror=()=>img.remove();
      box.appendChild(img);
    });
  });
}

function initBaliMap(){
  baliMap=L.map('baliMap',{scrollWheelZoom:true}).setView([-8.62,115.19],10);
  addTiles();
  BALI_PLACES.forEach(p=>{
    const c=CAT[p.cat];
    const icon=L.divIcon({className:'bali-pin',html:'<span>'+c.emoji+'</span>',iconSize:[34,34],iconAnchor:[17,17]});
    L.marker([p.lat,p.lng],{icon,title:p.name}).addTo(baliMap).on('click',()=>openBali(p));
  });
}
function showBali(){
  show('#screen-bali');
  if(!baliMap)initBaliMap();
  setTimeout(()=>{if(baliMap)baliMap.invalidateSize();},120);
  renderTransport();updateBaliBudget();renderBaliPlan();
}
function openBali(p){
  baliCurrent=p;
  const c=CAT[p.cat];
  $('#baliName').textContent=p.name;
  const catEl=$('#baliCat');catEl.textContent=c.label;catEl.style.background=c.color;
  $('#baliPrice').textContent=p.price;
  $('#baliDesc').textContent=p.desc;
  const add=$('#baliAdd');
  if(p.info){add.style.display='none';}
  else{
    add.style.display='';
    const inPlan=baliPlan.includes(p.id);
    add.textContent=inPlan?'Уже в плане':'Добавить в план (+'+fmtIDR(p.cost)+')';
    add.disabled=inPlan;
  }
  $('#baliModal').hidden=false;
  loadPhotos(p,$('#baliPhotos'));
}
function addBali(p){if(baliPlan.includes(p.id))return;baliPlan.push(p.id);updateBaliBudget();renderBaliPlan();}
function removeBali(id){baliPlan=baliPlan.filter(x=>x!==id);updateBaliBudget();renderBaliPlan();}
function transportCost(){return BALI_TRANSPORT.reduce((s,t)=>s+(baliTransport[t.id]||0)*t.cost,0);}
function changeTransport(id,d){const q=(baliTransport[id]||0)+d;if(q<=0)delete baliTransport[id];else baliTransport[id]=q;renderTransport();updateBaliBudget();renderBaliPlan();}
function updateBaliBudget(){
  const spent=baliPlan.reduce((s,id)=>{const p=BALI_PLACES.find(x=>x.id===id);return s+(p?p.cost:0);},0)+transportCost();
  const over=spent>BALI_BUDGET;
  $('#baliBudgetText').innerHTML='Бюджет: '+fmtIDR(BALI_BUDGET)+' · Потрачено: <b style="color:'+(over?'var(--red)':'var(--green)')+'">'+fmtIDR(spent)+'</b>'+(over?' — ПРЕВЫШЕНИЕ!':'');
  const bar=$('#baliBar');bar.style.width=Math.min(100,spent/BALI_BUDGET*100)+'%';bar.style.background=over?'var(--red)':'var(--green)';
}
function renderTransport(){
  const box=$('#baliTransport');box.innerHTML='';
  BALI_TRANSPORT.forEach(t=>{
    const qty=baliTransport[t.id]||0;
    const card=document.createElement('div');
    card.className='tr-card'+(qty>0?' sel':'');
    card.innerHTML='<div class="tr-name">'+t.name+'</div><div class="tr-price">'+t.price+'</div><div class="tr-desc">'+t.desc+'</div>'+
      '<div class="tr-qty"><button data-dec="'+t.id+'">−</button><span>'+qty+' '+t.unit+'</span><button data-inc="'+t.id+'">+</button></div>';
    box.appendChild(card);
  });
}
function renderBaliPlan(){
  const box=$('#baliPlan');box.innerHTML='';
  let any=false;
  Object.keys(baliTransport).forEach(id=>{const q=baliTransport[id];if(q>0){any=true;const t=BALI_TRANSPORT.find(x=>x.id===id);
    const chip=document.createElement('span');chip.className='bali-chip';
    chip.innerHTML=esc(t.name)+' ×'+q+' <b>'+fmtIDR(t.cost*q)+'</b> <button data-trzero="'+id+'">✕</button>';
    box.appendChild(chip);}});
  baliPlan.forEach(id=>{const p=BALI_PLACES.find(x=>x.id===id);if(!p)return;any=true;
    const chip=document.createElement('span');chip.className='bali-chip';
    chip.innerHTML=esc(p.name)+' <b>'+fmtIDR(p.cost)+'</b> <button data-rm="'+id+'">✕</button>';
    box.appendChild(chip);});
  if(!any)box.innerHTML='<span style="font-family:Caveat,cursive;font-size:1.3rem;color:rgba(34,48,77,.6)">план пуст — тыкай на карту и выбирай транспорт</span>';
}
function buildRoute(){
  if(routeLayer){baliMap.removeLayer(routeLayer);routeLayer=null;}
  const pts=[];
  const ap=BALI_PLACES.find(x=>x.id==='airport');
  if(ap)pts.push([ap.lat,ap.lng]);
  baliPlan.forEach(id=>{const p=BALI_PLACES.find(x=>x.id===id);if(p)pts.push([p.lat,p.lng]);});
  if(pts.length<2)return;
  routeLayer=L.polyline(pts,{color:'#e8524a',weight:4,dashArray:'10 8'}).addTo(baliMap);
  baliMap.fitBounds(routeLayer.getBounds(),{padding:[40,40]});
}
$('#baliClose').addEventListener('click',()=>{$('#baliModal').hidden=true;});
$('#baliModal').addEventListener('click',e=>{if(e.target.id==='baliModal')$('#baliModal').hidden=true;});
$('#baliAdd').addEventListener('click',()=>{if(baliCurrent&&!baliCurrent.info){addBali(baliCurrent);$('#baliModal').hidden=true;}});
$('#baliRoute').addEventListener('click',buildRoute);
$('#baliRouteClear').addEventListener('click',()=>{if(routeLayer){baliMap.removeLayer(routeLayer);routeLayer=null;}});
$('#baliTransport').addEventListener('click',e=>{
  const inc=e.target.closest('[data-inc]');if(inc){changeTransport(inc.dataset.inc,1);return;}
  const dec=e.target.closest('[data-dec]');if(dec){changeTransport(dec.dataset.dec,-1);return;}
});
$('#baliPlan').addEventListener('click',e=>{
  const rm=e.target.closest('[data-rm]');if(rm){removeBali(rm.dataset.rm);return;}
  const tz=e.target.closest('[data-trzero]');if(tz){delete baliTransport[tz.dataset.trzero];renderTransport();updateBaliBudget();renderBaliPlan();}
});