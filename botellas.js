/* Botellas de 1 L (y 500 ml): precio que se usa si el panel no tiene uno.
   En admin.html (Precios Base o el precio de cada cliente) se pueden cambiar.
   La clave es id_tamaño, igual que en el panel. */
window.PRECIOS_BOTELLA = {
  'mulcit_1L': 109,
  'limpiavidrios_1L': 229,
  'lavandina_1L': 79,
  'desengrasante_1L': 259,
  'vinagre_1L': 69,
  'jabon-ropa_1L': 99,
  'jabon-liquido-economico_1L': 89,
  'ideal_1L': 229,
  'jabon-manos_500ml': 249,
  'desodorante_1L': 119
};

/* Fotos de las botellas: al tocar ese tamaño, la tarjeta muestra esta foto.
   Si la foto tiene fondo de color: { img: '...', fondo: '<mismo color o degradado>' }
   y se ve entera sobre ese fondo. */
window.FOTOS_BOTELLA = (function (F) { return {
  'mulcit_1L': F + 'Mulcit_1L.jpg',
  'lavandina_1L': F + 'Lavandina_1L.jpg',
  'desengrasante_1L': { img: F + 'Desengrasante_1L.jpg', fondo: 'linear-gradient(#B8D5E3, #BBD7E5 16%, #BEDAE5 31%, #C9E1ED 50%, #BED8E5 70%, #BBD5E6 86%, #B9D5E1)' },
  'vinagre_1L': F + 'Vinagre_1L.jpg',
  'jabon-ropa_1L': F + 'Shampoo_industrial_1L.jpg',
  'jabon-liquido-economico_1L': F + 'Shampoo_industrial_1L.jpg',
  'ideal_1L': F + 'Ideal_1L.jpg',
  'jabon-manos_500ml': F + 'Shampoo_manos_500ml.jpg',
  'desodorante_1L': F + 'Desodorante_1L.jpg'
}; })('Fotos%20Dona%20sol/');

/* Kits: precio por defecto (el mismo que la web). El panel lo puede cambiar. */
window.PRECIOS_KITS = {
  'kit-cocina': 450,
  'kit-bano-ropa': 690,
  'kit-los-dos': 1050,
  'kit-5-colores': 990,
  'kit-gondola': 1010
};

/* Precio sugerido (botella o kit) para una clave del panel */
window.precioSugerido = function (key) {
  var a = window.PRECIOS_BOTELLA || {}, b = window.PRECIOS_KITS || {};
  return key in a ? a[key] : (key in b ? b[key] : undefined);
};
