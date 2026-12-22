/* INICIO: llena la página con lo que hay en js/datos.js. */
(function () {
  var D = window.DMISKY;
  var soles = function (n) { return n.toFixed(2); };
  var foto = function (nombre) { return 'img/' + nombre + '.webp'; };
  var porId = function (id) { return document.getElementById(id); };

  // Crea una etiqueta HTML con su clase y su texto (el texto nunca se interpreta como código).
  function crear(etiqueta, clase, texto) {
    var el = document.createElement(etiqueta);
    if (clase) { el.className = clase; }
    if (texto !== undefined) { el.textContent = texto; }
    return el;
  }

  /* ---- Video de portada: vertical en celular, horizontal en pantallas grandes ---- */
  var video = porId('portada-video');
  var grande = window.matchMedia('(min-width: 700px)');
  function ponerVideo() {
    var cual = grande.matches ? 'portada-grande' : 'portada-movil';
    if (video.dataset.cual === cual) { return; }
    video.dataset.cual = cual;
    video.poster = 'img/' + cual + '.webp';
    video.src = 'video/' + cual + '.mp4';
  }
  ponerVideo();
  grande.addEventListener('change', ponerVideo);

  /* ---- Categorías con foto ---- */
  var cajaCategorias = porId('lista-categorias');
  D.categorias.forEach(function (c) {
    var a = crear('a', 'categoria');
    a.href = 'carta.html#' + c.id;
    var img = crear('img'); img.src = foto(c.foto); img.alt = ''; img.loading = 'lazy';
    a.appendChild(img);
    a.appendChild(crear('span', 'categoria__sombra'));
    a.appendChild(crear('span', 'titulo categoria__nombre', c.nombre));
    cajaCategorias.appendChild(a);
  });

  /* ---- Oferta flash: la primera promo ---- */
  var flash = D.promos[0];
  porId('flash-nombre').textContent = flash.nombre;
  porId('flash-desc').textContent = flash.desc;
  porId('flash-precio').textContent = 'S/ ' + soles(flash.precio);
  porId('flash-sello').textContent = 'S/ ' + (Number.isInteger(flash.precio) ? flash.precio : soles(flash.precio));
  if (!Number.isInteger(flash.precio)) { porId('flash-sello').style.fontSize = '21px'; }   // precio con céntimos: letra más chica para que entre en el sello
  porId('flash-img').src = foto(flash.foto);
  porId('flash-img').alt = flash.nombre;

  /* ---- Las clásicas ---- */
  var cajaClasicas = porId('lista-clasicas');
  D.clasicas.forEach(function (nombre) {
    var p = D.pizzas.filter(function (x) { return x.nombre === nombre; })[0];
    if (!p) { return; }
    var art = crear('article', 'clasica');
    var img = crear('img'); img.src = foto(p.foto); img.alt = ''; img.loading = 'lazy';
    art.appendChild(img);
    var cuerpo = crear('div', 'clasica__cuerpo');
    var fila = crear('div', 'clasica__fila');
    fila.appendChild(crear('h3', 'titulo clasica__nombre', p.nombre));
    fila.appendChild(crear('p', 'titulo clasica__desde', 'Desde S/ ' + Math.min.apply(null, p.precios)));
    cuerpo.appendChild(fila);
    cuerpo.appendChild(crear('p', 'clasica__desc', p.desc));
    var boton = crear('a', 'boton boton--oscuro', 'Pedir en la carta');
    boton.href = 'carta.html#' + encodeURIComponent('pizza-' + p.nombre);
    cuerpo.appendChild(boton);
    art.appendChild(cuerpo);
    cajaClasicas.appendChild(art);
  });
  porId('ver-todas').textContent = 'Ver las ' + D.pizzas.length + ' pizzas';

  /* ---- Promos ---- */
  var cajaPromos = porId('lista-promos');
  D.promos.forEach(function (p, i) {
    var art = crear('article', 'promo');
    var fila = crear('div', 'promo__fila');
    var izq = crear('div');
    izq.appendChild(crear('p', 'promo__etiqueta', 'PROMO ' + (i + 1)));
    izq.appendChild(crear('h3', 'titulo promo__nombre', p.nombre));
    fila.appendChild(izq);
    fila.appendChild(crear('p', 'titulo promo__precio', 'S/ ' + soles(p.precio)));
    art.appendChild(fila);
    art.appendChild(crear('p', 'promo__desc', p.desc));
    var boton = crear('a', 'boton boton--oscuro', 'Pedir en la carta');
    boton.href = 'carta.html#' + encodeURIComponent('promo-' + (i + 1));
    art.appendChild(boton);
    cajaPromos.appendChild(art);
  });

  /* ---- Contacto ---- */
  // Solo se muestra lo que esté lleno en js/datos.js
  var lugar = [D.negocio.direccion, D.negocio.distrito].filter(Boolean).join(', ');
  var lineas = [];
  if (lugar) { lineas.push(lugar); }
  lineas.push(D.negocio.telefono ? 'Pedidos y delivery: ' + D.negocio.telefono : 'Pedidos y delivery por WhatsApp');
  porId('pie-texto').textContent = lineas.join(' · ');
  porId('pie-whatsapp').href = 'https://wa.me/' + D.negocio.whatsapp;
  if (D.negocio.mapa) { porId('pie-mapa').href = D.negocio.mapa; } else { porId('pie-mapa').hidden = true; }
})();
