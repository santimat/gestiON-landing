// Datos compartidos por varias secciones de la landing.

// WhatsApp de contacto (formato internacional, sin "+" ni espacios).
const WHATSAPP_NUMBER = '5492346509733';
const WHATSAPP_MESSAGE = 'Hola, tengo una consulta sobre GestiON.';

// Destino de "Hacer una consulta" (FAQ) y "Contacto" (footer).
// Si se pone en `null`, esos links dejan de mostrarse (en vez de apuntar a "#").
export const CONTACT_URL: string | null = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

// Los links externos (como WhatsApp) se abren en otra pestaña.
export const externalLinkProps = (href: string) =>
  /^https?:\/\//.test(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {};

// Etiqueta única para las acciones que llevan al plan (header, hero, vista del sistema).
export const PLAN_CTA_LABEL = 'Elegir plan';
