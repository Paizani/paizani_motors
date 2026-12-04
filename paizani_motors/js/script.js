/* =========================================================
   PAIZANI MOTORS — catálogo demonstrativo
   Edite os arrays abaixo para cadastrar seus próprios itens.
   ========================================================= */

// Configure com DDI + DDD + número. Exemplo: 5541999999999
const WHATSAPP_NUMBER = "5541999999999";

const vehicles = [
  {id:1,brand:"Volkswagen",model:"Golf GTI",version:"2.0 TSI DSG",year:2022,category:"Hatch",price:189900,power:"230 cv",transmission:"Automático",fuel:"Gasolina",drive:"Dianteira",tag:"ESPORTIVO",image:"https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=900&q=80",description:"Hatch esportivo com desempenho forte, tecnologia e dirigibilidade envolvente."},
  {id:2,brand:"BMW",model:"M3 Competition",version:"3.0 TwinPower Turbo",year:2023,category:"Sedan",price:689900,power:"510 cv",transmission:"Automático",fuel:"Gasolina",drive:"Traseira",tag:"DESTAQUE",image:"https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=900&q=80",description:"Sedan de alta performance com motor de seis cilindros e acabamento premium."},
  {id:3,brand:"Porsche",model:"911 Carrera",version:"3.0 Boxer Biturbo",year:2022,category:"Esportivo",price:899900,power:"385 cv",transmission:"PDK",fuel:"Gasolina",drive:"Traseira",tag:"ÍCONE",image:"https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80",description:"Um esportivo icônico que combina engenharia, precisão e design atemporal."},
  {id:4,brand:"Toyota",model:"Corolla Cross",version:"2.0 XRE",year:2024,category:"SUV",price:178900,power:"177 cv",transmission:"CVT",fuel:"Flex",drive:"Dianteira",tag:"SUV",image:"https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=900&q=80",description:"SUV versátil com espaço interno, conforto e pacote tecnológico."},
  {id:5,brand:"Chevrolet",model:"Camaro SS",version:"6.2 V8",year:2021,category:"Esportivo",price:425000,power:"461 cv",transmission:"Automático",fuel:"Gasolina",drive:"Traseira",tag:"V8",image:"https://images.unsplash.com/photo-1584345604476-8ec5e12e42dd?auto=format&fit=crop&w=900&q=80",description:"Muscle car com motor V8, presença marcante e personalidade esportiva."},
  {id:6,brand:"Ford",model:"Ranger Limited",version:"3.0 V6 Turbo Diesel",year:2024,category:"Picape",price:319900,power:"250 cv",transmission:"Automático",fuel:"Diesel",drive:"4x4",tag:"4X4",image:"https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=900&q=80",description:"Picape robusta para trabalho, estrada e aventura com tração integral."},
  {id:7,brand:"Audi",model:"RS Q3",version:"2.5 TFSI",year:2023,category:"SUV",price:459900,power:"400 cv",transmission:"S tronic",fuel:"Gasolina",drive:"Quattro",tag:"PERFORMANCE",image:"https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=900&q=80",description:"SUV compacto de alta performance com motor cinco cilindros."},
  {id:8,brand:"Honda",model:"Civic Touring",version:"1.5 Turbo",year:2022,category:"Sedan",price:174900,power:"173 cv",transmission:"CVT",fuel:"Gasolina",drive:"Dianteira",tag:"TURBO",image:"https://images.unsplash.com/photo-1594070319944-7c0cbebb6f58?auto=format&fit=crop&w=900&q=80",description:"Sedan moderno com motor turbo, conforto e bom pacote de equipamentos."},
  {id:9,brand:"Mercedes-Benz",model:"C 300 AMG Line",version:"2.0 Turbo",year:2023,category:"Sedan",price:369900,power:"258 cv",transmission:"Automático",fuel:"Gasolina",drive:"Traseira",tag:"LUXO",image:"https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=900&q=80",description:"Sofisticação, tecnologia e desempenho em um sedan premium."}
];

const parts = [
  {id:101,name:"Turbina T04E",brand:"Master Power",category:"Motor",price:2890,image:"https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=700&q=80",fitment:"Aplicação sob consulta",description:"Componente de indução forçada para projetos preparados. Verifique dimensionamento e aplicação com profissional."},
  {id:102,name:"Jogo de rodas aro 18",brand:"KR",category:"Rodas",price:4290,image:"https://images.unsplash.com/photo-1507136566006-cfc505b114fc?auto=format&fit=crop&w=700&q=80",fitment:"Furação e offset sob consulta",description:"Conjunto de rodas de liga leve. Confirme furação, tala, offset e capacidade de carga."},
  {id:103,name:"Kit suspensão esportiva",brand:"Macau",category:"Suspensão",price:1890,image:"https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=700&q=80",fitment:"Compatibilidade por veículo",description:"Kit para projeto de suspensão. Instalação e geometria devem ser realizadas por profissional."},
  {id:104,name:"Discos de freio",brand:"Fremax",category:"Freios",price:690,image:"https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=700&q=80",fitment:"Diferentes aplicações",description:"Discos de reposição. Confira código da peça e aplicação exata antes de comprar."},
  {id:105,name:"Pneu esportivo",brand:"Michelin",category:"Pneus",price:980,image:"https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=700&q=80",fitment:"Medidas variadas",description:"Pneu de perfil esportivo. Selecione a medida indicada no manual do veículo."},
  {id:106,name:"Filtro de ar inbox",brand:"K&N",category:"Motor",price:520,image:"https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=700&q=80",fitment:"Aplicação por modelo",description:"Filtro de ar de reposição. Verifique referência e dimensões para seu veículo."},
  {id:107,name:"Volante esportivo",brand:"Shutt",category:"Acessórios",price:750,image:"https://images.unsplash.com/photo-1507136566006-cfc505b114fc?auto=format&fit=crop&w=700&q=80",fitment:"Cubo específico necessário",description:"Acessório de personalização. A instalação deve preservar os sistemas de segurança do veículo."},
  {id:108,name:"Escapamento esportivo",brand:"JK",category:"Escapamento",price:1450,image:"https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=700&q=80",fitment:"Diâmetro e aplicação sob consulta",description:"Componente de escapamento. Respeite limites legais de ruído e emissões."}
];

const categories = [
  {name:"Todas",icon:"✦"},{name:"Motor",icon:"⚙"},{name:"Rodas",icon:"◉"},
  {name:"Suspensão",icon:"↕"},{name:"Freios",icon:"▣"},{name:"Pneus",icon:"◌"},
  {name:"Escapamento",icon:"≋"},{name:"Acessórios",icon:"✧"}
];
const brands = ["AUDI","BMW","CHEVROLET","FERRARI","FIAT","FORD","HONDA","HYUNDAI","JEEP","LAMBORGHINI","MERCEDES","MITSUBISHI","NISSAN","PORSCHE","SUBARU","TOYOTA","VOLKSWAGEN","VOLVO"];
const state = {vehicleSearch:"",brand:"",category:"",sort:"featured",partSearch:"",partBrand:"",partSort:"featured",partCategory:"Todas",favorites:loadJSON("pm_favorites",[]),cart:loadJSON("pm_interest",[])};

function loadJSON(key,fallback){try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}}
function saveState(){localStorage.setItem("pm_favorites",JSON.stringify(state.favorites));localStorage.setItem("pm_interest",JSON.stringify(state.cart))}
function money(value){return value.toLocaleString("pt-BR",{style:"currency",currency:"BRL",maximumFractionDigits:0})}
function escapeHTML(value){return String(value).replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]))}
function toast(message){const el=document.querySelector("#toast");el.textContent=message;el.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove("show"),2600)}
function openModal(id){document.getElementById(id).classList.add("open");document.body.classList.add("modal-open")}
function closeModal(id){document.getElementById(id).classList.remove("open");if(!document.querySelector(".modal-backdrop.open"))document.body.classList.remove("modal-open")}

function setupFilters(){
  const vehicleBrands=[...new Set(vehicles.map(v=>v.brand))].sort();
  const partBrands=[...new Set(parts.map(p=>p.brand))].sort();
  document.querySelector("#brandFilter").innerHTML='<option value="">Todas as marcas</option>'+vehicleBrands.map(b=>`<option>${escapeHTML(b)}</option>`).join("");
  document.querySelector("#partBrandFilter").innerHTML='<option value="">Todas as marcas</option>'+partBrands.map(b=>`<option>${escapeHTML(b)}</option>`).join("");
  document.querySelector("#brandChips").innerHTML=['Todas',...vehicleBrands].map(b=>`<button class="chip ${b==="Todas"?"active":""}" data-brand="${b==="Todas"?"":escapeHTML(b)}">${escapeHTML(b)}</button>`).join("");
  document.querySelector("#brandWall").innerHTML=brands.map(b=>`<div class="brand-item">${b}</div>`).join("");
  document.querySelector("#partsCategories").innerHTML=categories.map(c=>`<button class="category-tile ${c.name==="Todas"?"active":""}" data-category="${c.name}"><span>${c.icon}</span><b>${c.name}</b></button>`).join("");
}

function renderVehicles(){
  let list=vehicles.filter(v=>{
    const text=`${v.brand} ${v.model} ${v.version} ${v.category}`.toLowerCase();
    return text.includes(state.vehicleSearch.toLowerCase())&&(!state.brand||v.brand===state.brand)&&(!state.category||v.category===state.category);
  });
  if(state.sort==="price-asc")list.sort((a,b)=>a.price-b.price);
  if(state.sort==="price-desc")list.sort((a,b)=>b.price-a.price);
  if(state.sort==="year-desc")list.sort((a,b)=>b.year-a.year);
  document.querySelector("#vehicleResultCount").textContent=`${list.length} veículo(s) encontrado(s)`;
  document.querySelector("#vehicleGrid").innerHTML=list.length?list.map(v=>`
    <article class="vehicle-card">
      <div class="vehicle-image"><img src="${v.image}" alt="${escapeHTML(v.brand+" "+v.model)}" loading="lazy"><span class="card-tag">${escapeHTML(v.tag)}</span>
      <button class="favorite-toggle ${state.favorites.includes(v.id)?"is-favorite":""}" data-favorite="${v.id}" aria-label="Adicionar aos favoritos">${state.favorites.includes(v.id)?"♥":"♡"}</button></div>
      <div class="vehicle-info"><div class="vehicle-meta"><span>${escapeHTML(v.brand.toUpperCase())}</span><span>${v.year}</span></div>
      <h3>${escapeHTML(v.model)}</h3><div class="vehicle-specs"><span>⚡ ${escapeHTML(v.power)}</span><span>◈ ${escapeHTML(v.transmission)}</span><span>▣ ${escapeHTML(v.category)}</span></div>
      <div class="vehicle-price-row"><div><span class="price-label">VALOR DE REFERÊNCIA</span><strong class="price">${money(v.price)}</strong></div><button class="card-link" data-vehicle="${v.id}">DETALHES ↗</button></div></div>
    </article>`).join(""):'<div class="empty-state">Nenhum veículo encontrado. Tente alterar os filtros.</div>';
  document.querySelectorAll("#brandChips .chip").forEach(chip=>chip.classList.toggle("active",chip.dataset.brand===state.brand));
}
function renderParts(){
  let list=parts.filter(p=>{
    const text=`${p.name} ${p.brand} ${p.category} ${p.fitment}`.toLowerCase();
    return text.includes(state.partSearch.toLowerCase())&&(!state.partBrand||p.brand===state.partBrand)&&(state.partCategory==="Todas"||p.category===state.partCategory);
  });
  if(state.partSort==="price-asc")list.sort((a,b)=>a.price-b.price);
  if(state.partSort==="price-desc")list.sort((a,b)=>b.price-a.price);
  document.querySelector("#partsResultCount").textContent=`${list.length} peça(s) encontrada(s)`;
  document.querySelector("#partsGrid").innerHTML=list.length?list.map(p=>`
    <article class="part-card"><div class="part-image"><img src="${p.image}" alt="${escapeHTML(p.name)}" loading="lazy"><span class="card-tag">${escapeHTML(p.category.toUpperCase())}</span></div>
    <div class="part-info"><div class="vehicle-meta"><span>${escapeHTML(p.brand.toUpperCase())}</span><span>PEÇA</span></div><h3>${escapeHTML(p.name)}</h3><p class="part-fitment">${escapeHTML(p.fitment)}</p>
    <div class="part-bottom"><strong class="price">${money(p.price)}</strong><button class="card-link" data-part="${p.id}">VER PEÇA ↗</button></div></div></article>`).join(""):'<div class="empty-state">Nenhuma peça encontrada nesta categoria.</div>';
  document.querySelectorAll(".category-tile").forEach(tile=>tile.classList.toggle("active",tile.dataset.category===state.partCategory));
}
function renderCounts(){document.querySelector("#favoriteCount").textContent=state.favorites.length;document.querySelector("#cartCount").textContent=state.cart.length}
function showVehicle(id){
  const v=vehicles.find(item=>item.id===Number(id));if(!v)return;
  document.querySelector("#vehicleModalContent").innerHTML=`<div class="detail-layout"><img src="${v.image}" alt="${escapeHTML(v.model)}"><div><p class="eyebrow">${escapeHTML(v.brand.toUpperCase())} / ${v.year}</p><h2 id="modalVehicleTitle">${escapeHTML(v.model)}</h2><p class="detail-description">${escapeHTML(v.description)}</p><strong class="price">${money(v.price)}</strong><div class="detail-list">${[["Versão",v.version],["Potência",v.power],["Câmbio",v.transmission],["Combustível",v.fuel],["Tração",v.drive],["Categoria",v.category]].map(([a,b])=>`<div><small>${a}</small><b>${escapeHTML(b)}</b></div>`).join("")}</div><div class="detail-actions"><button class="button button-gold" data-add-cart="vehicle:${v.id}">Adicionar à lista ↗</button><button class="button button-outline" data-contact="vehicle:${v.id}">Consultar</button></div></div></div>`;
  openModal("vehicleModal");
}
function showPart(id){
  const p=parts.find(item=>item.id===Number(id));if(!p)return;
  document.querySelector("#partModalContent").innerHTML=`<div class="detail-layout"><img src="${p.image}" alt="${escapeHTML(p.name)}"><div><p class="eyebrow">${escapeHTML(p.brand.toUpperCase())} / ${escapeHTML(p.category.toUpperCase())}</p><h2 id="modalPartTitle">${escapeHTML(p.name)}</h2><p class="detail-description">${escapeHTML(p.description)}</p><strong class="price">${money(p.price)}</strong><div class="detail-list"><div><small>Fabricante</small><b>${escapeHTML(p.brand)}</b></div><div><small>Categoria</small><b>${escapeHTML(p.category)}</b></div><div><small>Aplicação</small><b>${escapeHTML(p.fitment)}</b></div><div><small>Disponibilidade</small><b>Consultar</b></div></div><div class="detail-actions"><button class="button button-gold" data-add-cart="part:${p.id}">Adicionar à lista ↗</button><button class="button button-outline" data-contact="part:${p.id}">Consultar</button></div></div></div>`;
  openModal("partModal");
}
function addToCart(type,id){const key=`${type}:${id}`;if(!state.cart.includes(key)){state.cart.push(key);saveState();renderCounts();renderCart();toast("Adicionado à sua lista de interesse.")}else toast("Este item já está na sua lista.")}
function getItem(key){const [type,id]=key.split(":");return type==="vehicle"?vehicles.find(x=>x.id===Number(id)):parts.find(x=>x.id===Number(id))}
function renderCart(){
  const content=document.querySelector("#cartContent");
  content.innerHTML=state.cart.length?state.cart.map(key=>{const item=getItem(key);if(!item)return"";const name=item.model||item.name;return`<div class="drawer-item"><img src="${item.image}" alt=""><div><h4>${escapeHTML(name)}</h4><small>${money(item.price)}</small><br><button data-remove-cart="${key}">REMOVER</button></div></div>`}).join(""):'<div class="drawer-empty">Sua lista está vazia.<br>Adicione veículos ou peças para consultar depois.</div>';
  const message=encodeURIComponent("Olá! Gostaria de consultar estes itens da Paizani Motors:\n"+state.cart.map(key=>{const item=getItem(key);return item?`- ${item.brand} ${item.model||item.name} — ${money(item.price)}`:""}).join("\n"));
  document.querySelector("#cartWhatsapp").href=`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
}
function contactItem(key){const item=getItem(key);if(!item)return;const message=encodeURIComponent(`Olá! Gostaria de mais informações sobre ${item.brand} ${item.model||item.name} na Paizani Motors.`);window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`,"_blank","noopener")}
function bindEvents(){
  document.querySelector("#vehicleSearch").addEventListener("input",e=>{state.vehicleSearch=e.target.value;renderVehicles()});
  document.querySelector("#brandFilter").addEventListener("change",e=>{state.brand=e.target.value;renderVehicles()});
  document.querySelector("#categoryFilter").addEventListener("change",e=>{state.category=e.target.value;renderVehicles()});
  document.querySelector("#sortVehicles").addEventListener("change",e=>{state.sort=e.target.value;renderVehicles()});
  document.querySelector("#partSearch").addEventListener("input",e=>{state.partSearch=e.target.value;renderParts()});
  document.querySelector("#partBrandFilter").addEventListener("change",e=>{state.partBrand=e.target.value;renderParts()});
  document.querySelector("#partSort").addEventListener("change",e=>{state.partSort=e.target.value;renderParts()});
  document.querySelector("#clearVehicleFilters").addEventListener("click",()=>{state.vehicleSearch="";state.brand="";state.category="";state.sort="featured";document.querySelector("#vehicleSearch").value="";document.querySelector("#brandFilter").value="";document.querySelector("#categoryFilter").value="";document.querySelector("#sortVehicles").value="featured";renderVehicles()});
  document.querySelector("#clearPartFilters").addEventListener("click",()=>{state.partSearch="";state.partBrand="";state.partCategory="Todas";state.partSort="featured";document.querySelector("#partSearch").value="";document.querySelector("#partBrandFilter").value="";document.querySelector("#partSort").value="featured";renderParts()});
  document.querySelector("#brandChips").addEventListener("click",e=>{const b=e.target.closest("[data-brand]");if(!b)return;state.brand=b.dataset.brand;document.querySelector("#brandFilter").value=state.brand;renderVehicles()});
  document.querySelector("#partsCategories").addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(!b)return;state.partCategory=b.dataset.category;renderParts()});
  document.querySelector("#vehicleGrid").addEventListener("click",e=>{
    const fav=e.target.closest("[data-favorite]");if(fav){const id=Number(fav.dataset.favorite);state.favorites=state.favorites.includes(id)?state.favorites.filter(x=>x!==id):[...state.favorites,id];saveState();renderVehicles();renderCounts();toast("Favoritos atualizados.");return}
    const detail=e.target.closest("[data-vehicle]");if(detail)showVehicle(detail.dataset.vehicle);
  });
  document.querySelector("#partsGrid").addEventListener("click",e=>{const b=e.target.closest("[data-part]");if(b)showPart(b.dataset.part)});
  document.body.addEventListener("click",e=>{
    const close=e.target.closest("[data-close]");if(close)closeModal(close.dataset.close);
    const add=e.target.closest("[data-add-cart]");if(add){const [type,id]=add.dataset.addCart.split(":");addToCart(type,id)}
    const contact=e.target.closest("[data-contact]");if(contact)contactItem(contact.dataset.contact);
    const remove=e.target.closest("[data-remove-cart]");if(remove){state.cart=state.cart.filter(x=>x!==remove.dataset.removeCart);saveState();renderCart();renderCounts()}
  });
  document.querySelectorAll(".modal-backdrop").forEach(backdrop=>backdrop.addEventListener("click",e=>{if(e.target===backdrop)closeModal(backdrop.id)}));
  document.querySelector("#cartButton").addEventListener("click",()=>{renderCart();document.querySelector("#cartDrawer").classList.add("open");document.querySelector("#cartDrawer").setAttribute("aria-hidden","false")});
  document.querySelector("#closeCart").addEventListener("click",closeDrawer);
  document.querySelector("#favoritesButton").addEventListener("click",()=>{state.brand="";state.category="";state.vehicleSearch="";document.querySelector("#vehicleSearch").value="";document.querySelector("#brandFilter").value="";document.querySelector("#categoryFilter").value="";const saved=vehicles.filter(v=>state.favorites.includes(v.id));document.querySelector("#vehicleGrid").innerHTML=saved.length?saved.map(v=>`<article class="vehicle-card"><div class="vehicle-image"><img src="${v.image}" alt="${escapeHTML(v.model)}"><span class="card-tag">FAVORITO</span></div><div class="vehicle-info"><div class="vehicle-meta">${escapeHTML(v.brand.toUpperCase())} · ${v.year}</div><h3>${escapeHTML(v.model)}</h3><div class="vehicle-price-row"><strong class="price">${money(v.price)}</strong><button class="card-link" data-vehicle="${v.id}">DETALHES ↗</button></div></div></article>`).join(""):'<div class="empty-state">Você ainda não salvou veículos favoritos.</div>';document.querySelector("#vehicleResultCount").textContent=`${saved.length} favorito(s)`;document.querySelector("#veiculos").scrollIntoView()});
  document.querySelector("#menuToggle").addEventListener("click",()=>{const nav=document.querySelector("#mainNav");const open=nav.classList.toggle("open");document.querySelector("#menuToggle").setAttribute("aria-expanded",String(open))});
  document.querySelectorAll(".nav-link").forEach(link=>link.addEventListener("click",()=>{document.querySelector("#mainNav").classList.remove("open");document.querySelector("#menuToggle").setAttribute("aria-expanded","false")}));
  document.querySelector("#whatsappLink").href=`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Olá! Gostaria de conhecer a Paizani Motors.")}`;
  document.addEventListener("keydown",e=>{if(e.key==="Escape"){document.querySelectorAll(".modal-backdrop.open").forEach(m=>closeModal(m.id));closeDrawer()}});
}
function closeDrawer(){document.querySelector("#cartDrawer").classList.remove("open");document.querySelector("#cartDrawer").setAttribute("aria-hidden","true")}

/* Cria um carro 3D estilizado com geometria Three.js.
   Para modelos reais, substitua por arquivos .glb/.gltf de sua propriedade/licenciados. */
async function init3D(){
  const container=document.querySelector("#car3d");
  if(!container)return;
  try{
    // O 3D é carregado separadamente para não impedir o catálogo caso a CDN falhe.
    const THREE = await import("three");
    const { OrbitControls } = await import("three/addons/controls/OrbitControls.js");
    const scene=new THREE.Scene();scene.background=new THREE.Color("#15130f");
    const camera=new THREE.PerspectiveCamera(38,container.clientWidth/container.clientHeight,.1,100);
    camera.position.set(6,3.4,7);
    const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true});
    renderer.setPixelRatio(Math.min(window.devicePixelRatio,2));
    renderer.setSize(container.clientWidth,container.clientHeight);
    renderer.outputColorSpace=THREE.SRGBColorSpace;
    renderer.toneMapping=THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure=1.25;
    container.appendChild(renderer.domElement);
    const controls=new OrbitControls(camera,renderer.domElement);
    controls.enableDamping=true;controls.dampingFactor=.06;controls.minDistance=4;controls.maxDistance=12;controls.maxPolarAngle=Math.PI/2.05;controls.target.set(0,.65,0);
    scene.add(new THREE.HemisphereLight(0xffffff,0x292016,2));
    const key=new THREE.DirectionalLight(0xffe2ae,3.2);key.position.set(4,7,5);scene.add(key);
    const rim=new THREE.DirectionalLight(0xc5d9ff,2);rim.position.set(-5,3,-4);scene.add(rim);
    const floor=new THREE.Mesh(new THREE.CircleGeometry(7,64),new THREE.MeshStandardMaterial({color:0x201d17,roughness:.9,metalness:.1}));
    floor.rotation.x=-Math.PI/2;floor.position.y=-.04;scene.add(floor);
    const grid=new THREE.GridHelper(14,28,0x66512c,0x3a3326);grid.position.y=-.025;scene.add(grid);
    const car=new THREE.Group();scene.add(car);
    const paint=new THREE.MeshPhysicalMaterial({color:0xb68b42,metalness:.72,roughness:.24,clearcoat:1,clearcoatRoughness:.12});
    const glass=new THREE.MeshPhysicalMaterial({color:0x18232a,metalness:.35,roughness:.12,transparent:true,opacity:.88});
    const dark=new THREE.MeshStandardMaterial({color:0x101010,metalness:.5,roughness:.45});
    const rubber=new THREE.MeshStandardMaterial({color:0x080808,roughness:.95});
    const chrome=new THREE.MeshStandardMaterial({color:0xb7b5ad,metalness:.9,roughness:.22});
    const lightMat=new THREE.MeshStandardMaterial({color:0xffe8bd,emissive:0xffc66a,emissiveIntensity:1.5});
    function box(parent,w,h,d,mat,x,y,z,bevel=0){const mesh=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);mesh.position.set(x,y,z);parent.add(mesh);return mesh}
    // Carroceria e capô
    box(car,4.2,.55,1.8,paint,0,.65,0);
    box(car,1.15,.18,1.78,paint,-1.42,1.0,0);
    box(car,.9,.16,1.78,paint,1.55,.96,0);
    // Teto e cabine
    const cabin= new THREE.Mesh(new THREE.BoxGeometry(2.05,.78,1.48),glass);cabin.position.set(-.05,1.28,0);car.add(cabin);
    const roof=box(car,1.25,.12,1.5,paint,-.12,1.72,0);
    // Colunas visuais e para-choques
    box(car,.16,.62,1.52,paint,-1.08,1.31,0);
    box(car,.16,.62,1.52,paint,.98,1.31,0);
    box(car,.18,.35,1.95,dark,2.1,.48,0);
    box(car,.18,.35,1.95,dark,-2.1,.48,0);
    box(car,.08,.17,.48,lightMat,2.21,.78,-.58);
    box(car,.08,.17,.48,lightMat,2.21,.78,.58);
    box(car,.08,.15,.42,new THREE.MeshStandardMaterial({color:0xff2525,emissive:0x8b0000}),-2.2,.76,-.6);
    box(car,.08,.15,.42,new THREE.MeshStandardMaterial({color:0xff2525,emissive:0x8b0000}),-2.2,.76,.6);
    // Rodas com aro e freio
    const wheels=[];
    for(const x of [-1.35,1.35])for(const z of [-.96,.96]){
      const wheel=new THREE.Group();wheel.position.set(x,.48,z);car.add(wheel);wheels.push(wheel);
      const tire=new THREE.Mesh(new THREE.CylinderGeometry(.48,.48,.28,32),rubber);tire.rotation.x=Math.PI/2;wheel.add(tire);
      const rim=new THREE.Mesh(new THREE.CylinderGeometry(.29,.29,.30,12),chrome);rim.rotation.x=Math.PI/2;wheel.add(rim);
      const hub=new THREE.Mesh(new THREE.CylinderGeometry(.09,.09,.32,16),dark);hub.rotation.x=Math.PI/2;wheel.add(hub);
      for(let i=0;i<5;i++){const spoke=box(wheel,.055,.43,.035,chrome,0,0,0);spoke.rotation.z=i*Math.PI*2/5;}
    }
    // Grade frontal e detalhes
    box(car,.08,.35,.75,dark,2.22,.48,0);
    for(let i=0;i<5;i++)box(car,.025,.035,.62,chrome,2.27,.36+i*.065,0);
    box(car,.04,.05,1.5,dark,-1.85,1.02,0);
    // Espelhos
    box(car,.28,.12,.22,paint,.45,1.15,-.88);
    box(car,.28,.12,.22,paint,.45,1.15,.88);
    // Sombra suave
    const shadow=new THREE.Mesh(new THREE.CircleGeometry(2.35,48),new THREE.MeshBasicMaterial({color:0x000000,transparent:true,opacity:.32}));
    shadow.rotation.x=-Math.PI/2;shadow.scale.set(1,.52,1);shadow.position.y=.005;car.add(shadow);
    document.querySelector("#viewerLoading").style.display="none";
    document.querySelector("#reset3d").addEventListener("click",()=>{camera.position.set(6,3.4,7);controls.target.set(0,.65,0);controls.update()});
    const resize=new ResizeObserver(()=>{const w=container.clientWidth,h=container.clientHeight;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h)});
    resize.observe(container);
    function animate(){requestAnimationFrame(animate);controls.update();renderer.render(scene,camera)}
    animate();
  }catch(error){
    document.querySelector("#viewerLoading").textContent="3D indisponível no momento. O catálogo continua funcionando normalmente.";
    console.error("Erro ao iniciar visualizador 3D:",error);
  }
}

function init(){
  try {
    setupFilters();renderVehicles();renderParts();renderCounts();renderCart();bindEvents();
    init3D();
  } catch(error) {
    console.error("Erro ao iniciar o catálogo Paizani Motors:", error);
    const vehicleCount=document.querySelector("#vehicleResultCount");
    const partCount=document.querySelector("#partsResultCount");
    if(vehicleCount) vehicleCount.textContent="Não foi possível carregar o catálogo. Atualize a página.";
    if(partCount) partCount.textContent="Não foi possível carregar as peças.";
  }
}
document.addEventListener("DOMContentLoaded",init);
