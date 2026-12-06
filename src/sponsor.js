// Patrocinador de la Orden de Mérito.
//
// Para ACTIVARLO: rellena los campos y cambia `activo` a true.
// Para OCULTARLO (sin patrocinador): `activo: false`. No queda ningún hueco en la web.
//
// - nombre:  texto que se muestra (y alt del logo).
// - logo:    ruta a la imagen. Sube el archivo a la carpeta `public/patrocinador/` y pon, por ejemplo,
//            '/patrocinador/logo.png' (mejor SVG o PNG con fondo transparente, unos 400 px de ancho).
//            Si lo dejas vacío, se muestra solo el nombre.
// - url:     enlace al hacer clic (vacío = sin enlace).
// - mensaje: frase corta opcional, p. ej. 'Con el apoyo de'. Por defecto 'Patrocinador'.
export const SPONSOR = {
  activo: false,
  nombre: '',
  logo: '',
  url: '',
  mensaje: 'Patrocinador',
}

// En el modo demo (?demo=1) se enseña un ejemplo para ver cómo quedará.
export const SPONSOR_DEMO = {
  activo: true,
  nombre: 'Tu empresa aquí',
  logo: '',
  url: '',
  mensaje: 'Patrocinador',
}
