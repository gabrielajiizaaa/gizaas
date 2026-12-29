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

export const cuotaIncluye = 'Cubre mantener tu página en línea, revisarla y arreglar lo que falle. La Landing incluye además dos cambios pequeños al año, y la página con panel, ayuda para usarlo.';
export const tiempoEntrega =
  'De 3 a 4 semanas desde que recibo el 50% y tu información.';
export const costoDominio = 'Se paga aparte del plan.';
export const costoCambios = 'Desde el segundo año, tu cuota incluye dos cambios pequeños al año, como un precio, un horario o unas fotos. Los demás te los cotizo antes de hacerlos.';

export const planes = [
  {
    id: 'landing',
    nombre: 'Landing',
    precio: 'Q2,500',
    cuota: 'Q1,000',
    resumen: 'Una página con lo que tus clientes necesitan para escribirte.',
    incluye: [
      'Una página, adaptada a celular',
      'Botón de WhatsApp',
      'Ubicación y horarios',
      'Galería de fotos',
    ],
    boton: 'Quiero la Landing',
  },
  {
    id: 'panel',
    nombre: 'Con panel',
    precio: 'Q4,000',
    cuota: 'Q1,500',
    resumen: 'Para cambiar tu página cuando quieras, sin depender de mí.',
    incluye: [
      'Todo lo de la Landing',
      'Un panel para cambiar textos, precios y fotos',
    ],
    boton: 'Quiero la página con panel',
  },
];

export const mensajes = {
  general: 'Hola Gabriel, vi tu página. Quiero una página web para mi negocio.',
  plan: (nombre: string) =>
    `Hola Gabriel, vi tu página. Me interesa el plan ${nombre}.`,
  cotizar:
    'Hola Gabriel, vi tu página. Necesito catálogo, pedidos o algo más. ¿Me lo cotizas?',
};
