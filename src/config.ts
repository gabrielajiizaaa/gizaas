export const sitio = {
  nombre: 'gizaas',
  autor: 'Gabriel Ajin',
  portafolio: 'https://miportafolio.gabrielajin-26.workers.dev',
  titulo: 'gizaas | Páginas web para negocios en Guatemala',
  descripcion:
    'Hago páginas web para negocios pequeños en Guatemala. Mira mi trabajo, los precios y escríbeme por WhatsApp.',
};

// Con código de país, sin "+" ni espacios.
export const whatsapp = '50231638394';

// Déjalo vacío para no cargar el Pixel de Meta.
export const pixelId = '';

export const cuotaIncluye =
  'Cubre mantener tu página en línea, revisarla y arreglar lo que falle. La Landing y el catálogo incluyen además dos cambios pequeños al año, y la página con panel, ayuda para usarlo.';
export const tiempoEntrega =
  'De 3 a 4 semanas desde que recibo el 50% y tu información.';
export const costoDominio =
  'Se paga aparte del plan: el .com cuesta Q250 al año, desde el primer año. Si prefieres otro, como .com.gt o .gt, te lo cotizo.';
export const costoCambios =
  'Antes de publicar tienes dos rondas de cambios. Después, si tu plan incluye panel, cambias textos, precios y fotos por tu cuenta. Si no, me escribes y yo lo hago: desde el segundo año, tu cuota incluye dos cambios pequeños al año, como un precio, un horario o unas fotos. Los demás te los cotizo antes de hacerlos.';

export const planes = [
  {
    id: 'landing',
    nombre: 'Landing',
    desde: false,
    precio: 'Q2,500',
    cuota: 'Q1,000',
    resumen: 'Una página con lo que tus clientes necesitan para escribirte.',
    incluye: [
      'Una página, adaptada a celular',
      'Botón de WhatsApp',
      'Ubicación y horarios',
      'Galería de fotos',
      'Dos rondas de cambios antes de publicar',
    ],
    boton: 'Quiero la Landing',
  },
  {
    id: 'panel',
    nombre: 'Con panel',
    desde: false,
    precio: 'Q4,500',
    cuota: 'Q1,500',
    resumen: 'Para cambiar tu página cuando quieras, sin depender de mí.',
    incluye: [
      'Todo lo de la Landing',
      'Un panel para cambiar textos, precios y fotos',
    ],
    boton: 'Quiero la página con panel',
  },
  {
    id: 'catalogo',
    nombre: 'Catálogo',
    desde: true,
    precio: 'Q6,000',
    cuota: 'Q1,800',
    resumen: 'Para mostrar muchos productos, como la página de DIGESA.',
    incluye: [
      'Todo lo de la Landing',
      'Productos por categorías',
      'Buscador de productos',
      'Tus clientes arman su cotización solos',
    ],
    boton: 'Quiero un catálogo',
  },
];

export const mensajes = {
  general: 'Hola Gabriel, vi tu página. Quiero una página web para mi negocio.',
  plan: (nombre: string) =>
    `Hola Gabriel, vi tu página. Me interesa el plan ${nombre}.`,
  cotizar:
    'Hola Gabriel, vi tu página. Necesito una app o un sistema. ¿Me lo cotizas?',
};
