const WHATSAPP_NUMBER = "529514645036";

const defaultMessage = encodeURIComponent(
  "¡Hola Panykanela! Me gustaría hacer un pedido de ",
);

/** Enlace a WhatsApp Business con mensaje prefijado. */
export const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${defaultMessage}`;

export const whatsappDisplay = "+52 951 464 5036";
