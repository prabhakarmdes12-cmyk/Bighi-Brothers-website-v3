const WHATSAPP_NUMBER = "919523180794";

export function generateWhatsAppLink(
  productName: string,
  price: number,
  quantity: number = 1
): string {
  const message = `Hi, I want to order:\n\nProduct: ${productName}\nQuantity: ${quantity}\nPrice: ₹${price}\n\nPlease guide me with payment and delivery.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
