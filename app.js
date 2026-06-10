const WA = '50672673240';
let carrito = [];

const categorias = [
  { id:1, nombre:'Pollo Frito', icono:'🍗' },
  { id:2, nombre:'Hamburguesas', icono:'🍔' },
  { id:3, nombre:'Alitas', icono:'🔥' },
  { id:4, nombre:'Extras', icono:'🍟' },
  { id:5, nombre:'Combos', icono:'🎉' },
  { id:6, nombre:'Combos Familiares', icono:'👨‍👩‍👧‍👦' }
];

const productos = [
  {id:1,categoria_id:1,nombre:'Cuarto - Muslo',descripcion:'Porción de muslo de pollo frito crujiente',precio:1650,icono:'🍗'},
  {id:2,categoria_id:1,nombre:'Pechuga - Ala',descripcion:'Porción de pechuga con ala, pollo frito crujiente',precio:1850,icono:'🍗'},
  {id:3,categoria_id:1,nombre:'Super Taco',descripcion:'Taco grande con relleno especial de la casa',precio:1600,icono:'🌮'},
  {id:4,categoria_id:1,nombre:'Doraditas',descripcion:'Doraditas crujientes recién hechas',precio:800,icono:'🍟'},
  {id:5,categoria_id:1,nombre:'Burritos',descripcion:'Burrito relleno con los mejores ingredientes',precio:2000,icono:'🌯'},
  {id:6,categoria_id:1,nombre:'Aros de Cebolla',descripcion:'Aros de cebolla empanizados y fritos',precio:2000,icono:'🧅'},
  {id:7,categoria_id:1,nombre:'Palitos de Queso',descripcion:'Palitos de queso fundido empanizados',precio:1200,icono:'🧀'},
  {id:8,categoria_id:1,nombre:'Salchipapas',descripcion:'Papas fritas con salchicha y salsas',precio:1500,icono:'🌭'},
  {id:9,categoria_id:1,nombre:'Ravioles',descripcion:'Ravioles fritos con salsa especial',precio:1500,icono:'🥟'},
  {id:10,categoria_id:2,nombre:'Hamburguesa Sencilla',descripcion:'Pan · Torta pequeña · Queso',precio:1000,icono:'🍔'},
  {id:11,categoria_id:2,nombre:'Hamburguesa Pollo',descripcion:'Pan · Torta de Pollo · Jamón · Cebolla · Pepino · Queso · Salsas',precio:2000,icono:'🍔'},
  {id:12,categoria_id:2,nombre:'Hamburguesa ¼ Libra',descripcion:'Pan · Torta ¼ Libra · Jamón · Cebolla · Pepino · Queso · Salsas',precio:2000,icono:'🍔'},
  {id:13,categoria_id:2,nombre:'Hamburguesa ½ Libra',descripcion:'Pan · 2 Tortas · 2 Quesos · 2 Jamón · Cebolla · Pepino · Carne Mechada · Salsas',precio:3500,icono:'🍔'},
  {id:14,categoria_id:2,nombre:'Hamburguesa ¼ Libra Bacon',descripcion:'Pan · Torta ¼ Libra · Tocino · Queso · Cebolla · Pepino · Salsas',precio:2500,icono:'🥓'},
  {id:15,categoria_id:3,nombre:'6 Alitas',descripcion:'Salsa a escoger: BBQ · Mostaza Miel · Buffalo',precio:3350,icono:'🔥'},
  {id:16,categoria_id:3,nombre:'12 Alitas',descripcion:'Salsa a escoger: BBQ · Mostaza Miel · Buffalo',precio:6000,icono:'🔥'},
  {id:17,categoria_id:3,nombre:'24 Alitas',descripcion:'Salsa a escoger: BBQ · Mostaza Miel · Buffalo',precio:11500,icono:'🔥'},
  {id:18,categoria_id:4,nombre:'Papas Fritas',descripcion:'Papas fritas crujientes al estilo de la casa',precio:3200,icono:'🍟'},
  {id:19,categoria_id:4,nombre:'Papa Nachos',descripcion:'Papas estilo nachos con salsas especiales',precio:2500,icono:'🥔'},
  {id:20,categoria_id:4,nombre:'Nachos con Carne',descripcion:'Nachos cargados con carne mechada y toppings',precio:1900,icono:'🌽'},
  {id:21,categoria_id:5,nombre:'Combo Pechuga - Ala',descripcion:'Pechuga + Ala · Papas Fritas · Refresco 500ml',precio:3200,icono:'🍗'},
  {id:22,categoria_id:5,nombre:'Combo Muslo - Cuarto',descripcion:'Muslo + Cuarto · Papas Fritas · Refresco 500ml',precio:2750,icono:'🍗'},
  {id:23,categoria_id:5,nombre:'Combo Hamburguesa ¼',descripcion:'Hamb. ¼ Libra · Papas Fritas · Refresco 500ml',precio:3100,icono:'🍔'},
  {id:24,categoria_id:5,nombre:'Combo Taco',descripcion:'Super Taco · Papas Fritas · Refresco 500ml',precio:2300,icono:'🌮'},
  {id:25,categoria_id:5,nombre:'Combo Ravioli',descripcion:'Ravioles · Papas Fritas · Refresco 500ml',precio:2300,icono:'🥟'},
  {id:26,categoria_id:6,nombre:'Combo 8 Piezas',descripcion:'8 piezas de pollo · Papa Grande · Platanitos · Refresco 2L',precio:8900,icono:'🎉'},
  {id:27,categoria_id:6,nombre:'Combo 10 Piezas',descripcion:'10 piezas · Papa Grande · Platanitos · Tortillas · Refresco 2L',precio:13300,icono:'🎉'},
  {id:28,categoria_id:6,nombre:'Combo 16 Piezas',descripcion:'16 piezas · Papas Fritas · Platanitos · Tortillas · Refresco 2L',precio:4450,icono:'👨‍👩‍👧‍👦'},
  {id:29,categoria_id:6,nombre:'Combo Alitas Personal',descripcion:'Alitas · Papas Fritas · Refresco 500ml · Salsa a escoger',precio:13500,icono:'🔥'},
  {id:30,categoria_id:6,nombre:'Combo Alitas Familiar',descripcion:'Alitas · Papas Fritas Grandes · Refresco 2L · Salsa a escoger',precio:13500,icono:'🏆'}
];

document.addEventListener('DOMContentLoaded', function() {
  renderTabs();
  renderCategoria(1);
  initScroll();
  initObserver();
});

function renderTabs() {
  var tabs = document.getElementById('tabs');
  if (!tabs) return;
  tabs.innerHTML = categorias.map(function(cat, i) {
    return '<button class="tab '+(i===0?'on':'')+'" onclick="cambiarTab('+cat.id+',this)">'+cat.icono+' '+cat.nombre+'</button>';
  }).join('');
}

function cambiarTab(catId, btn) {
  document.querySelectorAll('.tab').forEach(function(t) { t.classList.remove('on'); });
  btn.classList.add('on');
  renderCategoria(catId);
}

function renderCategoria(catId) {
  var container = document.getElementById('menuContainer');
  if (!container) return;
  var cat = categorias.find(function(c) { return c.id === catId; });
  var prods = productos.filter(function(p) { return p.categoria_id === catId; });
  container.innerHTML = '<div class="cat show"><div class="mgrid">'+
    prods.map(function(p) {
      return '<div class="mcard" id="card-'+p.id+'">' +
        '<div class="mc-ico">'+p.icono+'</div>' +
        '<div class="mc-tag">'+(cat?cat.nombre:'')+'</div>' +
        '<div class="mc-name">'+p.nombre+'</div>' +
        '<div class="mc-desc">'+p.descripcion+'</div>' +
        '<div class="mc-price">¢'+p.precio.toLocaleString('es-CR')+'</div>' +
        '<button class="mc-btn" id="btn-'+p.id+'" onclick="agregarCarrito('+p.id+')">🛒 Agregar al pedido</button>' +
        '</div>';
    }).join('') +
  '</div></div>';
}

function agregarCarrito(prodId) {
  var prod = productos.find(function(p) { return p.id === prodId; });
  if (!prod) return;
  var existe = carrito.find(function(i) { return i.id === prodId; });
  if (existe) {
    existe.cantidad++;
  } else {
    carrito.push({ id:prod.id, nombre:prod.nombre, precio:prod.precio, cantidad:1 });
  }
  actualizarCarrito();
  mostrarToast('✅ '+prod.nombre+' agregado');
  var btn = document.getElementById('btn-'+prodId);
  if (btn) {
    var cant = carrito.find(function(i){return i.id===prodId;}).cantidad;
    btn.textContent = '✅ En tu pedido ('+cant+')';
    btn.classList.add('added');
    setTimeout(function() {
      btn.textContent = '🛒 Agregar al pedido';
      btn.classList.remove('added');
    }, 2000);
  }
}

function actualizarCarrito() {
  var badge = document.getElementById('cbadge');
  var cart = document.getElementById('floatCart');
  var total = carrito.reduce(function(s,i){return s+i.cantidad;},0);
  if (badge) badge.textContent = total;
  if (cart) cart.classList.toggle('show', total > 0);
}

function limpiarCarrito() {
  carrito = [];
  actualizarCarrito();
  mostrarToast('🗑️ Carrito limpiado');
}

function enviarPedido() {
  if (!carrito.length) return;
  var msg = 'Hola!%20Quiero%20hacer%20un%20pedido%20%F0%9F%8D%97%0A%0A';
  var total = 0;
  carrito.forEach(function(item, i) {
    var sub = item.precio * item.cantidad;
    total += sub;
    msg += (i+1)+'.%20'+encodeURIComponent(item.nombre)+'%20x'+item.cantidad+'%20-%20%C2%A2'+sub.toLocaleString('es-CR')+'%0A';
  });
  msg += '%0A%F0%9F%92%B0%20Total%3A%20%C2%A2'+total.toLocaleString('es-CR')+'%0A%0A%C2%A1Gracias!';
  window.open('https://wa.me/'+WA+'?text='+msg,'_blank');
}

function sendWA() {
  var name = document.getElementById('cname').value.trim();
  var tel = document.getElementById('ctel').value.trim();
  var dir = document.getElementById('cdir').value.trim();
  var msg = document.getElementById('cmsg').value.trim();
  if (!name || !msg) { alert('Por favor completá tu nombre y pedido'); return; }
  var text = 'Hola%20Pollos%20El%20Pueblo!%20%F0%9F%8D%97%0A%0ANombre%3A%20'+encodeURIComponent(name)+'%0ATel%3A%20'+encodeURIComponent(tel)+'%0ADirecci%C3%B3n%3A%20'+encodeURIComponent(dir)+'%0A%0APedido%3A%0A'+encodeURIComponent(msg)+'%0A%0A%C2%A1Gracias!';
  window.open('https://wa.me/'+WA+'?text='+text,'_blank');
}

function toggleMenu() {
  var m = document.getElementById('mobileMenu');
  if (m) m.classList.toggle('open');
}

function mostrarToast(msg) {
  var t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(function(){t.classList.remove('show');},2500);
}

function initScroll() {
  window.addEventListener('scroll', function() {
    var nav = document.getElementById('navbar');
    if (nav) nav.style.boxShadow = window.scrollY > 50 ? '0 4px 20px rgba(230,48,0,0.3)' : 'none';
  });
}

function initObserver() {
  if (!window.IntersectionObserver) return;
  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(e) { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.1 });
  document.querySelectorAll('.why-card,.citem').forEach(function(el) {
    el.classList.add('fade-in');
    observer.observe(el);
  });
}
