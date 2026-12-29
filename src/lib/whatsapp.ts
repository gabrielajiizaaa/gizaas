import { whatsapp } from '../config';

export function enlaceWhatsApp(mensaje: string): string {
  return `https://wa.me/${whatsapp}?text=${encodeURIComponent(mensaje)}`;
}
