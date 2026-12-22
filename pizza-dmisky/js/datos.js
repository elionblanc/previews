/*
  DATOS DE PIZZA D'MISKY
  ----------------------
  Aquí se cambia todo lo que es del negocio: teléfono, dirección,
  productos, precios, promos y fotos. No hace falta tocar nada más.

  - Precios: números, sin "S/". Ejemplo: 34.99
  - foto: nombre del archivo dentro de la carpeta img/ (sin ".webp").
          Si se deja vacío (''), se muestra un espacio de "Foto del producto"
          o, en las pizzas, una pizza dibujada.
  - redonda: true si la foto es una pizza entera vista desde arriba.
*/
window.DMISKY = {

  negocio: {
    nombre: "Pizza D'Misky",
    whatsapp: '51978328453',            // código de país + número, sin espacios
    telefono: '978-328-453',
    direccion: 'Avenida Eucaliptos 825',
    distrito: 'Ate',
    mapa: 'https://www.google.com/maps/search/?api=1&query=Avenida+Eucaliptos+825'
  },

  // Categorías, en el orden en que aparecen en la carta.
  categorias: [
    { id: 'promos',       nombre: 'Promos',       color: '#C62828', foto: 'surtida' },
    { id: 'pizzas',       nombre: 'Pizzas',       color: '#7A1F1F', foto: 'jamon' },
    { id: 'pastas',       nombre: 'Pastas',       color: '#8A4B14', foto: 'lasana' },
    { id: 'complementos', nombre: 'Complementos', color: '#7A5212', foto: 'pan' },
    { id: 'bebidas',      nombre: 'Bebidas',      color: '#5B1F4A', foto: 'chicha' },
    { id: 'tragos',       nombre: 'Tragos',       color: '#2F5D3A', foto: 'pisco' }
  ],

  // La primera promo es la que sale en la franja roja del Inicio.
  promos: [
    { nombre: '1 Pizza familiar',       precio: 30,    foto: 'hawaiana',  redonda: true,  desc: 'Americana o Hawaiana + pan al ajo + Pepsi 750 ml.' },
    { nombre: 'Combo lasaña',           precio: 34.99, foto: 'lasana',    redonda: false, desc: '2 lasañas tradicionales + pan al ajo + Pepsi 1 L o jarra de chicha.' },
    { nombre: 'Pizza familiar',         precio: 39.99, foto: 'pepperoni', redonda: false, desc: 'Hawaiana Especial o Pepperoni + gaseosa Pepsi 1 L o jarra de chicha.' },
    { nombre: 'Combo familiar clásico', precio: 48,    foto: 'jamon',     redonda: true,  desc: '1 pizza familiar clásica (Americana, Napolitana, Hawaiana, Francesa o Española) + lasaña tradicional + pan al ajo + Pepsi 1 L o jarra de chicha.' },
    { nombre: '2 Pizzas clásicas',      precio: 55,    foto: 'hawaiana',  redonda: true,  desc: 'Americana y Hawaiana + pan al ajo + jarra de chicha o Pepsi 750 ml.' },
    { nombre: '3 Pizzas clásicas',      precio: 74.99, foto: 'surtida',   redonda: true,  desc: 'Americana + Hawaiana + Española.' }
  ],

  // Pizzas que se destacan en el Inicio ("Las clásicas de la casa").
  clasicas: ['Hawaiana', 'Americana', 'Pepperoni'],

  // precios: [personal, mediana, familiar]
  // colores: solo se usan para dibujar la pizza cuando no hay foto.
  pizzas: [
    { nombre: 'Hawaiana',           precios: [10, 15, 30], foto: 'hawaiana',  redonda: true,  colores: ['#E88F8F', '#FFF0A6'], desc: 'Queso, mozarella, jamón, piña, aceitunas verdes, pimientos y salsa pizzera.' },
    { nombre: 'Americana',          precios: [10, 15, 30], foto: 'jamon',     redonda: true,  colores: ['#E88F8F', '#5E7A2E'], desc: 'Queso, mozarella, jamón, aceitunas verdes, pimientos y salsa pizzera.' },
    { nombre: 'Pepperoni',          precios: [10, 19, 34], foto: 'pepperoni', redonda: false, colores: ['#A8231B', '#5E7A2E'], desc: 'Queso, mozarella, pepperoni, aceitunas verdes, pimientos y salsa pizzera.' },
    { nombre: 'Napolitana',         precios: [10, 14, 26], foto: '',          redonda: true,  colores: ['#D7342A', '#5E7A2E'], desc: 'Queso, mozarella, salsa pizzera, tomate, pimientos y aceitunas verdes.' },
    { nombre: 'Francesa',           precios: [10, 14, 27], foto: 'champi',    redonda: true,  colores: ['#EFE3D0', '#5E7A2E'], desc: 'Queso, mozarella, champiñones, aceitunas, pimientos y salsa pizzera.' },
    { nombre: 'Española',           precios: [10, 15, 28], foto: '',          redonda: true,  colores: ['#9C3A1C', '#5E7A2E'], desc: 'Queso, mozarella, chorizo, aceitunas, pimientos y salsa pizzera.' },
    { nombre: 'Peruana',            precios: [10, 15, 26], foto: '',          redonda: true,  colores: ['#E88F8F', '#D7342A'], desc: 'Queso, mozarella, hot dog, aceitunas, pimientos y salsa pizzera.' },
    { nombre: 'Italiana',           precios: [10, 15, 30], foto: '',          redonda: true,  colores: ['#A8231B', '#5E7A2E'], desc: 'Queso, mozarella, salame, aceitunas verdes, pimientos y salsa pizzera.' },
    { nombre: 'Brasilera',          precios: [10, 15, 30], foto: '',          redonda: true,  colores: ['#E88F8F', '#9C3A1C'], desc: 'Queso, mozarella, jamón ahumado, tocino, aceitunas verdes, pimientos y salsa pizzera.' },
    { nombre: 'Platanito',          precios: [10, 13, 24], foto: '',          redonda: true,  colores: ['#F2D46B', '#5E7A2E'], desc: 'Queso, mozarella, plátano, aceituna y pimientos.' },
    { nombre: 'Hawaiana Especial',  precios: [10, 18, 35], foto: '',          redonda: true,  colores: ['#FFF0A6', '#E88F8F'], desc: 'Queso, mozarella, jamón, piña, durazno, aceitunas verdes, pimientos, salsa pizzera y doble queso.' },
    { nombre: 'Americana Especial', precios: [10, 18, 35], foto: '',          redonda: true,  colores: ['#E88F8F', '#5E7A2E'], desc: 'Doble queso mozarella, jamón, aceituna verde, pimientos y salsa pizzera.' },
    { nombre: 'Argentina',          precios: [10, 18, 35], foto: '',          redonda: true,  colores: ['#7A4A2B', '#D7342A'], desc: 'Queso, mozarella, jamón, carne de res, cebolla blanca, tomate, aceitunas verdes, pimientos y salsa pizzera.' },
    { nombre: 'Primavera',          precios: [10, 19, 35], foto: '',          redonda: true,  colores: ['#FFE36B', '#EFE3D0'], desc: 'Jamón, queso mozarella, tocino, maíz, champiñones, pimiento, aceitunas verdes y salsa pizzera.' },
    { nombre: 'Venezolana',         precios: [10, 19, 37], foto: '',          redonda: true,  colores: ['#E88F8F', '#FFE36B'], desc: 'Queso mozarella, jamón, tocino, maíz, salsa pizzera, pimiento y aceitunas verdes.' },
    { nombre: 'De la Casa',         precios: [10, 19, 37], foto: '',          redonda: true,  colores: ['#9C3A1C', '#FFF0A6'], desc: 'Queso, mozarella, jamón, cabanosi, piña, chorizo español, aceitunas, pollo, pimientos y salsa pizzera.' },
    { nombre: 'Cinco Naciones',     precios: [10, 19, 37], foto: 'surtida',   redonda: true,  colores: ['#A8231B', '#EFE3D0'], desc: 'Queso, mozarella, jamón inglés, salame, chorizo, tocino, champiñones, aceitunas verdes, pimientos, doble queso y salsa pizzera.' },
    { nombre: '4 Sabores',          precios: [10, 19, 37], foto: '',          redonda: true,  colores: ['#A8231B', '#FFF0A6'], desc: 'Americana, Pepperoni, Venezolana y Hawaiana clásica.' }
  ],

  pastas: [
    { nombre: 'Lasagna',                  precio: 15, foto: 'lasana', desc: 'Jamón y queso.' },
    { nombre: 'Lasagna Tradicional',      precio: 16, foto: 'lasana', desc: 'Carne en salsa bolognesa y queso.' },
    { nombre: 'Lasagna a lo Alfredo',     precio: 18, foto: 'lasana', desc: 'Jamón, salsa Alfredo y más queso.' },
    { nombre: 'Lasagna Especial',         precio: 20, foto: 'lasana', desc: 'Jamón, salsa bolognesa, champiñones y doble queso.' },
    { nombre: 'Canelones',                precio: 17, foto: '',       desc: 'Rellenos de jamón y queso en salsa ragú.' },
    { nombre: 'Canelones de Carne',       precio: 18, foto: '',       desc: 'Rellenos de jamón y queso.' },
    { nombre: 'Canelones de Alfredo',     precio: 19, foto: '',       desc: 'Rellenos de jamón, en salsa Alfredo.' },
    { nombre: 'Fetuccini a lo Alfredo',   precio: 18, foto: '',       desc: 'En salsa Alfredo, jamón y queso parmesano.' },
    { nombre: 'Fetuccini a la Bolognesa', precio: 20, foto: '',       desc: 'En salsa bolognesa con carne, salsa bechamel y queso parmesano.' },
    { nombre: 'Fetuccini Mixto',          precio: 22, foto: '',       desc: 'En salsa bolognesa, salsa Alfredo, jamón y queso parmesano.' }
  ],

  complementos: [
    { nombre: 'Pan al ajo',          precio: 3, foto: 'pan', desc: '' },
    { nombre: 'Pan con queso',       precio: 4, foto: 'pan', desc: '' },
    { nombre: 'Pan al ajo especial', precio: 5, foto: 'pan', desc: '' },
    { nombre: 'Pan al ajo premium',  precio: 6, foto: 'pan', desc: '' },
    { nombre: 'Queso extra',         precio: 5, foto: '',    desc: 'Porción adicional.' },
    { nombre: 'Otros ingredientes',  precio: 6, foto: '',    desc: 'Porción adicional.' }
  ],

  bebidas: [
    { nombre: 'Chicha morada 1 L', precio: 12, foto: 'chicha', desc: '' },
    { nombre: 'Chicha morada ½ L', precio: 6,  foto: 'chicha', desc: '' },
    { nombre: 'Limonada frozen',   precio: 12, foto: '',       desc: '' },
    { nombre: 'Gaseosa 1.5 L',     precio: 9,  foto: '',       desc: '' },
    { nombre: 'Gaseosa gordita',   precio: 6,  foto: '',       desc: '' },
    { nombre: 'Gaseosa 450 ml',    precio: 4,  foto: '',       desc: '' },
    { nombre: 'Agua',              precio: 2,  foto: '',       desc: '' }
  ],

  // etiqueta: lo que se lee encima del nombre (Trago, Vino, Cerveza).
  // OJO: los precios de vinos y cervezas se leyeron de una foto borrosa. Confirmar con el cliente.
  tragos: [
    { nombre: 'Pisco sour',                precio: 15,  etiqueta: 'Trago',   foto: 'pisco', desc: '' },
    { nombre: 'Maracuyá sour',             precio: 18,  etiqueta: 'Trago',   foto: '',      desc: '' },
    { nombre: 'Chilcano',                  precio: 15,  etiqueta: 'Trago',   foto: '',      desc: '' },
    { nombre: 'Mojito',                    precio: 12,  etiqueta: 'Trago',   foto: '',      desc: '' },
    { nombre: 'Daiquiri',                  precio: 15,  etiqueta: 'Trago',   foto: '',      desc: '' },
    { nombre: 'Coctel Machu Picchu',       precio: 18,  etiqueta: 'Trago',   foto: '',      desc: '' },
    { nombre: 'Piña colada',               precio: 18,  etiqueta: 'Trago',   foto: '',      desc: '' },
    { nombre: 'Sangría 1 L',               precio: 18,  etiqueta: 'Trago',   foto: '',      desc: '' },
    { nombre: 'Sangría ½ L',               precio: 9,   etiqueta: 'Trago',   foto: '',      desc: '' },
    { nombre: 'Santiago Queirolo Borgoña', precio: 35,  etiqueta: 'Vino',    foto: '',      desc: '' },
    { nombre: 'Tacama',                    precio: 30,  etiqueta: 'Vino',    foto: '',      desc: '' },
    { nombre: 'Viña Cruz Blanca Borgoña',  precio: 50,  etiqueta: 'Vino',    foto: '',      desc: '' },
    { nombre: 'Red Label + 2 guaranás',    precio: 100, etiqueta: 'Trago',   foto: '',      desc: 'Guaranás de 500 ml.' },
    { nombre: 'Cerveza negra',             precio: 8,   etiqueta: 'Cerveza', foto: '',      desc: '' },
    { nombre: 'Cerveza dorada',            precio: 7,   etiqueta: 'Cerveza', foto: '',      desc: '' },
    { nombre: 'Corona',                    precio: 8,   etiqueta: 'Cerveza', foto: '',      desc: '' },
    { nombre: 'Malta',                     precio: 7,   etiqueta: 'Cerveza', foto: '',      desc: '' },
    { nombre: 'Pilsen',                    precio: 6,   etiqueta: 'Cerveza', foto: '',      desc: '' }
  ]
};
