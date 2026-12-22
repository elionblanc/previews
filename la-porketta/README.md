# La Porketta Pizzería – demo de web carta

**Es una vista previa.** Solo el nombre y las dos promos de pasta son del local; las pizzas, pastas, bebidas y sus precios son de ejemplo, y falta la dirección (ver `js/datos.js`).

Web de dos páginas: **Inicio** (la cara del negocio) y **Carta** (un producto por pantalla, con pedido por WhatsApp).
Es HTML, CSS y JavaScript simples: no hay nada que instalar ni compilar. Se abre con doble clic en `index.html`.

## Dónde tocar cada cosa

| Quiero cambiar…                                   | Archivo            |
|---------------------------------------------------|--------------------|
| Precios, productos, promos, fotos de cada producto | `js/datos.js`      |
| Teléfono, WhatsApp, dirección, distrito            | `js/datos.js` (bloque `negocio`) |
| Textos del Inicio (titular, beneficios, historia)  | `index.html`       |
| Colores y tipos de letra de toda la web            | `css/base.css` (bloque `:root`) |
| Diseño del Inicio                                  | `css/inicio.css`   |
| Diseño de la Carta                                 | `css/carta.css`    |
| Cómo se arma el pedido y el mensaje de WhatsApp    | `js/carta.js`      |

## Carpetas

```
pizza-dmisky/
├── index.html        Inicio
├── carta.html        Carta
├── css/
│   ├── base.css      colores, letras y botones compartidos
│   ├── inicio.css
│   └── carta.css
├── js/
│   ├── datos.js      ← todo el contenido del negocio
│   ├── inicio.js     llena el Inicio con los datos
│   └── carta.js      arma la carta y el pedido
├── img/              fotos (.webp)
└── video/            videos de la portada (.mp4)
```

## Tareas comunes

**Cambiar un precio:** abrir `js/datos.js`, buscar el producto y cambiar el número. En las pizzas el orden es `[personal, mediana, familiar]`.

**Agregar un producto:** copiar una línea de su categoría en `js/datos.js`, pegarla debajo y cambiar los datos.

**Poner la foto de un producto:** guardar la foto en `img/` como `.webp` (cuadrada, unos 720 × 720 px) y escribir su nombre, sin `.webp`, en `foto:`. Si la foto es una pizza entera vista desde arriba, poner `redonda: true`.

**Cambiar la promo de la franja roja del Inicio:** es siempre la primera de la lista `promos`.

**Cambiar el video de portada:** reemplazar `video/portada-movil.mp4` (vertical, celular) y `video/portada-grande.mp4` (horizontal), y sus imágenes de espera `img/portada-movil.webp` y `img/portada-grande.webp`, con los mismos nombres.

## Para usarla con otro negocio

Copiar la carpeta, cambiar `js/datos.js`, las fotos y videos, los textos de `index.html` y los colores de `css/base.css`.

## Pendiente antes de publicar la versión final

- Texto real de la historia del negocio (en `index.html`, sección 04).
- Poner la dirección y la carta real del local en `js/datos.js`, y cambiar el WhatsApp de prueba (Elion Blanc) por el del local, 946-027-327, confirmando antes que recibe WhatsApp.
- Quitar el aviso amarillo de vista previa de `index.html`.
- Confirmar precios de vinos y cervezas (se leyeron de una foto borrosa).
- Fotos reales de los productos (ahora son de bancos gratuitos: Pexels y Pixabay).
- Quitar la línea `<meta name="robots" content="noindex, nofollow">` de `index.html` y `carta.html` para que Google muestre la web.
