/* CARTA: arma los productos desde js/datos.js, lleva la cuenta del pedido y lo envía por WhatsApp. */
(function () {
  var D = window.DMISKY;
  var TAMANOS = ['Personal', 'Mediana', 'Familiar'];
  var soles = function (n) { return n.toFixed(2); };
  var foto = function (nombre) { return 'img/' + nombre + '.webp'; };
  var porId = function (id) { return document.getElementById(id); };
  var dosCifras = function (n) { return (n < 10 ? '0' : '') + n; };

  function crear(etiqueta, clase, texto) {
    var el = document.createElement(etiqueta);
    if (clase) { el.className = clase; }
    if (texto !== undefined) { el.textContent = texto; }
    return el;
  }
  function icono(camino, tamano, caja) {
    return '<svg aria-hidden="true" width="' + tamano + '" height="' + tamano + '" viewBox="0 0 ' + caja + ' ' + caja + '" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="' + camino + '"/></svg>';
  }
  var MAS = 'M8 2v12M2 8h12', MENOS = 'M2 8h12', ARRIBA = 'M5 15l7-7 7 7', ABAJO = 'M5 9l7 7 7-7';

  /* ---------- 1. Lista única de productos, en el orden de las categorías ---------- */
  var productos = [];
  D.categorias.forEach(function (cat) {
    (D[cat.id] || []).forEach(function (x, i) {
      var esPizza = cat.id === 'pizzas', esPromo = cat.id === 'promos';
      productos.push({
        cat: cat, datos: x, esPizza: esPizza,
        ancla: esPromo ? 'promo-' + (i + 1) : (esPizza ? 'pizza-' + x.nombre : ''),
        etiqueta: esPromo ? 'Oferta flash · Promo ' + (i + 1) : (x.etiqueta || (esPizza ? 'Pizza' : cat.nombre.replace(/s$/, ''))),
        enPedido: esPromo ? 'Promo ' + (i + 1) + ': ' + x.nombre : x.nombre,
        posicion: dosCifras(i + 1) + ' / ' + dosCifras(D[cat.id].length),
        tamano: 'Familiar'
      });
    });
  });
  var primeroDe = {};
  productos.forEach(function (p, i) { if (primeroDe[p.cat.id] === undefined) { primeroDe[p.cat.id] = i; } });

  function precioDe(p) { return p.esPizza ? p.datos.precios[TAMANOS.indexOf(p.tamano)] : p.datos.precio; }

  /* ---------- 2. Estado ---------- */
  var actual = 0;                 // producto que se está viendo
  var pedido = {};                // clave -> { nombre, precio, cantidad }
  var tipo = 'Delivery';
  try { pedido = JSON.parse(sessionStorage.getItem('nuvoloni-pedido')) || {}; } catch (e) { pedido = {}; }
  function guardar() { try { sessionStorage.setItem('nuvoloni-pedido', JSON.stringify(pedido)); } catch (e) { /* sin guardado, igual funciona */ } }

  /* ---------- 3. Pizza dibujada (cuando no hay foto) ---------- */
  function dibujo(a, b) {
    var punto = function (x, y, c, r) { return 'radial-gradient(circle at ' + x + '% ' + y + '%, ' + c + ' 0 ' + r + '%, transparent ' + (r + 1) + '%)'; };
    return [punto(32, 34, a, 8), punto(64, 30, a, 7), punto(52, 58, a, 8), punto(30, 66, b, 5), punto(70, 62, b, 5), punto(48, 28, b, 4), punto(44, 76, a, 6),
      'radial-gradient(circle, #F6C95F 0 60%, #C8421F 60% 67%, #DDA35C 67% 100%)'].join(', ');
  }

  /* ---------- 4. Pantallas de producto ---------- */
  var cajaProductos = porId('productos');
  productos.forEach(function (p, i) {
    var x = p.datos;
    var sec = crear('section', 'producto');
    sec.style.background = p.cat.color;
    sec.appendChild(crear('div', 'producto__brillo'));
    sec.appendChild(crear('div', 'producto__sombra'));

    var escena = crear('div', 'producto__escena');
    var gigante = crear('div', 'producto__gigante', x.nombre);
    gigante.setAttribute('aria-hidden', 'true');
    var entra = Math.min(25, 185 / x.nombre.length).toFixed(1);   // tamaño para que el nombre entre a lo ancho
    gigante.style.setProperty('--ancho', entra + 'vw');
    gigante.style.setProperty('--ancho-caja', entra + 'cqw');
    escena.appendChild(gigante);

    var visual = crear('div', 'producto__visual');
    if (x.foto) {
      var img = crear('img', 'producto__foto' + (x.redonda ? ' producto__foto--redonda' : ''));
      img.src = foto(x.foto); img.alt = ''; if (i > 1) { img.loading = 'lazy'; }
      visual.appendChild(img);
    } else if (p.esPizza) {
      var d = crear('div', 'producto__dibujo'); d.style.background = dibujo(x.colores[0], x.colores[1]);
      visual.appendChild(d);
    } else {
      visual.appendChild(crear('div', 'producto__hueco', 'Foto del producto'));
    }
    var flechas = crear('div', 'flechas');
    var arriba = crear('button', 'flecha'); arriba.type = 'button'; arriba.setAttribute('aria-label', 'Producto anterior'); arriba.innerHTML = icono(ARRIBA, 18, 24);
    var abajo = crear('button', 'flecha'); abajo.type = 'button'; abajo.setAttribute('aria-label', 'Producto siguiente'); abajo.innerHTML = icono(ABAJO, 18, 24);
    arriba.addEventListener('click', function () { irA((i + productos.length - 1) % productos.length); });
    abajo.addEventListener('click', function () { irA((i + 1) % productos.length); });
    flechas.appendChild(arriba); flechas.appendChild(abajo);
    visual.appendChild(flechas);

    // Botón que esconde la ficha para ver la foto en grande
    var verFoto = crear('button', 'ver-foto'); verFoto.type = 'button';
    verFoto.innerHTML = icono(ABAJO, 20, 24);
    verFoto.addEventListener('click', alternarFicha);
    visual.appendChild(verFoto);
    escena.appendChild(visual);
    sec.appendChild(escena);

    var ficha = crear('div', 'ficha');
    var fila = crear('div', 'ficha__fila');
    fila.appendChild(crear('span', 'ficha__etiqueta', p.etiqueta));
    var der = crear('span', 'ficha__derecha');
    der.appendChild(crear('span', 'ficha__posicion', p.posicion));
    var verTodo = crear('button', 'ficha__ver-todo', 'Ver todo'); verTodo.type = 'button';
    verTodo.addEventListener('click', abrirLista);
    der.appendChild(verTodo);
    fila.appendChild(der);
    ficha.appendChild(fila);
    ficha.appendChild(crear('h2', 'titulo ficha__nombre', x.nombre));
    if (x.desc) { ficha.appendChild(crear('p', 'ficha__desc', x.desc)); }

    var precio = crear('span', 'compra__precio', 'S/ ' + soles(precioDe(p)));
    if (p.esPizza) {
      var tamanos = crear('div', 'tamanos');
      TAMANOS.forEach(function (t, k) {
        var b = crear('button', 'tamano'); b.type = 'button';
        b.setAttribute('aria-pressed', t === p.tamano ? 'true' : 'false');
        b.appendChild(crear('span', 'tamano__nombre', t));
        b.appendChild(crear('span', 'tamano__precio', 'S/ ' + x.precios[k]));
        b.addEventListener('click', function () {
          p.tamano = t;
          Array.prototype.forEach.call(tamanos.children, function (o) { o.setAttribute('aria-pressed', o === b ? 'true' : 'false'); });
          precio.textContent = 'S/ ' + soles(precioDe(p));
        });
        tamanos.appendChild(b);
      });
      ficha.appendChild(tamanos);
    }
    sec.appendChild(ficha);

    var compra = crear('div', 'compra');
    var caja = crear('div', 'compra__caja');
    caja.appendChild(precio);
    var agregar = crear('button', 'boton boton--amarillo compra__agregar'); agregar.type = 'button';
    agregar.innerHTML = icono(MAS, 18, 16) + '<span>Agregar al pedido</span>';
    agregar.addEventListener('click', function () {
      var clave = p.esPizza ? 'pizza|' + x.nombre + '|' + p.tamano : p.cat.id + '|' + p.enPedido;
      var nombre = p.esPizza ? 'Pizza ' + x.nombre + ' (' + p.tamano + ')' : p.enPedido;
      cambiar(clave, nombre, precioDe(p), 1);
      agregar.classList.add('agregado');
      agregar.lastChild.textContent = 'Agregado';
      setTimeout(function () { agregar.classList.remove('agregado'); agregar.lastChild.textContent = 'Agregar al pedido'; }, 900);
    });
    caja.appendChild(agregar);
    compra.appendChild(caja);
    sec.appendChild(compra);

    p.seccion = sec;
    cajaProductos.appendChild(sec);
  });

  /* ---------- 4b. Ocultar o mostrar la ficha ---------- */
  var pantalla = document.querySelector('.pantalla');
  var fichaOculta = false;
  function pintarBotonesFoto() {
    Array.prototype.forEach.call(document.querySelectorAll('.ver-foto'), function (b) {
      b.setAttribute('aria-pressed', fichaOculta ? 'true' : 'false');
      b.setAttribute('aria-label', fichaOculta ? 'Mostrar detalles del producto' : 'Ocultar detalles para ver la foto en grande');
    });
  }
  function alternarFicha() {
    fichaOculta = !fichaOculta;
    pantalla.classList.toggle('ficha-oculta', fichaOculta);
    pintarBotonesFoto();
  }
  pintarBotonesFoto();

  /* ---------- 5. Categorías y moverse por la carta ---------- */
  var cajaChips = porId('categorias');
  var chips = {};
  D.categorias.forEach(function (c) {
    if (primeroDe[c.id] === undefined) { return; }
    var b = crear('button', 'chip', c.nombre); b.type = 'button';
    b.addEventListener('click', function () { irA(primeroDe[c.id]); });
    chips[c.id] = b;
    cajaChips.appendChild(b);
  });

  function marcar(i) {
    actual = i;
    var id = productos[i].cat.id;
    Object.keys(chips).forEach(function (k) { chips[k].setAttribute('aria-pressed', k === id ? 'true' : 'false'); });
    var chip = chips[id];
    cajaChips.scrollLeft = Math.max(0, chip.offsetLeft - 16);
  }
  function irA(i) {
    cerrarPaneles();
    cajaProductos.scrollTop = i * cajaProductos.clientHeight;
    marcar(i);
  }
  cajaProductos.addEventListener('scroll', function () {
    var i = Math.max(0, Math.min(productos.length - 1, Math.round(cajaProductos.scrollTop / cajaProductos.clientHeight)));
    if (i !== actual) { marcar(i); }
  });
  window.addEventListener('resize', function () { cajaProductos.scrollTop = actual * cajaProductos.clientHeight; });

  /* ---------- 6. Lista "Ver todo" ---------- */
  var panelLista = porId('panel-lista'), panelPedido = porId('panel-pedido');
  function abrirLista() {
    var cat = productos[actual].cat;
    porId('lista-titulo').textContent = cat.nombre;
    var cajaItems = porId('lista-items');
    cajaItems.textContent = '';
    productos.forEach(function (p, i) {
      if (p.cat.id !== cat.id) { return; }
      var b = crear('button', 'lista__item'); b.type = 'button';
      b.appendChild(crear('span', 'lista__nombre', p.datos.nombre));
      b.appendChild(crear('span', 'lista__precio', p.esPizza ? 'desde S/ ' + Math.min.apply(null, p.datos.precios) : 'S/ ' + soles(p.datos.precio)));
      b.addEventListener('click', function () { irA(i); });
      cajaItems.appendChild(b);
    });
    panelLista.hidden = false;
    panelLista.scrollTop = 0;
  }
  function cerrarPaneles() { panelLista.hidden = true; panelPedido.hidden = true; }
  Array.prototype.forEach.call(document.querySelectorAll('[data-cerrar]'), function (b) { b.addEventListener('click', cerrarPaneles); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { cerrarPaneles(); } });

  /* ---------- 7. Pedido ---------- */
  function cambiar(clave, nombre, precio, cuanto) {
    var linea = pedido[clave] || { nombre: nombre, precio: precio, cantidad: 0 };
    linea.cantidad += cuanto;
    if (linea.cantidad <= 0) { delete pedido[clave]; } else { pedido[clave] = linea; }
    guardar();
    pintarPedido();
  }
  function pintarPedido() {
    var claves = Object.keys(pedido);
    var total = 0, unidades = 0;
    var cajaLineas = porId('pedido-lineas');
    cajaLineas.textContent = '';
    claves.forEach(function (k) {
      var l = pedido[k];
      total += l.precio * l.cantidad; unidades += l.cantidad;
      var fila = crear('div', 'linea');
      var texto = crear('div', 'linea__texto');
      texto.appendChild(crear('span', 'linea__nombre', l.nombre));
      texto.appendChild(crear('span', 'linea__sub', 'S/ ' + soles(l.precio * l.cantidad)));
      fila.appendChild(texto);
      var menos = crear('button', 'linea__boton'); menos.type = 'button'; menos.setAttribute('aria-label', 'Quitar uno'); menos.innerHTML = icono(MENOS, 16, 16);
      var mas = crear('button', 'linea__boton'); mas.type = 'button'; mas.setAttribute('aria-label', 'Agregar uno'); mas.innerHTML = icono(MAS, 16, 16);
      menos.addEventListener('click', function () { cambiar(k, l.nombre, l.precio, -1); });
      mas.addEventListener('click', function () { cambiar(k, l.nombre, l.precio, 1); });
      fila.appendChild(menos);
      fila.appendChild(crear('span', 'linea__cantidad', String(l.cantidad)));
      fila.appendChild(mas);
      cajaLineas.appendChild(fila);
    });
    porId('contador').textContent = unidades;
    porId('pedido-total').textContent = soles(total);
    porId('pedido-vacio').hidden = unidades > 0;

    // Mensaje que se abre en WhatsApp
    var nombre = porId('nombre').value.trim();
    var lineas = ['Hola, ' + D.negocio.nombre + '. Quiero hacer este pedido:', ''];
    claves.forEach(function (k) { var l = pedido[k]; lineas.push('- ' + l.cantidad + ' x ' + l.nombre + ' (S/ ' + soles(l.precio * l.cantidad) + ')'); });
    lineas.push('', 'Total: S/ ' + soles(total), 'Entrega: ' + tipo);
    if (nombre) { lineas.push('Nombre: ' + nombre); }
    var mensaje = unidades ? lineas.join('\n') : 'Hola, ' + D.negocio.nombre + '. Quiero hacer un pedido.';
    var enviar = porId('enviar');
    enviar.href = 'https://wa.me/' + D.negocio.whatsapp + '?text=' + encodeURIComponent(mensaje);
    enviar.setAttribute('aria-disabled', unidades ? 'false' : 'true');
  }
  porId('abrir-pedido').addEventListener('click', function () { panelLista.hidden = true; panelPedido.hidden = false; panelPedido.scrollTop = 0; });
  porId('nombre').addEventListener('input', pintarPedido);
  Array.prototype.forEach.call(document.querySelectorAll('.tipo'), function (b) {
    b.addEventListener('click', function () {
      tipo = b.dataset.tipo;
      Array.prototype.forEach.call(document.querySelectorAll('.tipo'), function (o) { o.setAttribute('aria-pressed', o === b ? 'true' : 'false'); });
      pintarPedido();
    });
  });

  /* ---------- 8. Arranque: abrir en la categoría o producto que pide el enlace ---------- */
  function desdeEnlace() {
    var ancla = decodeURIComponent(location.hash.replace('#', ''));
    if (!ancla) { return 0; }
    if (primeroDe[ancla] !== undefined) { return primeroDe[ancla]; }
    for (var i = 0; i < productos.length; i++) { if (productos[i].ancla === ancla) { return i; } }
    return 0;
  }
  pintarPedido();
  irA(desdeEnlace());
  window.addEventListener('hashchange', function () { irA(desdeEnlace()); });
})();
