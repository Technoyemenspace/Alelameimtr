export const WHATSAPP_NUMBER = "967736198266";
export const WHATSAPP_NUMBERS = ["967736198266", "967718739690", "967735477810"];
export const WHATSAPP_CHANNEL = "https://whatsapp.com/channel/0029VaDXzYKId7nMlju3nC0q";

export function buildWhatsappLink(message: string, number = WHATSAPP_NUMBER) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function buildOrderMessage(opts: {
  name: string;
  phone: string;
  service: string;
  notes?: string;
}) {
  const lines = [
    "🌟 *طلب خدمة جديد من موقع العالمي* 🌟",
    "",
    `👤 الاسم / النشاط: ${opts.name}`,
    `📞 رقم الهاتف: ${opts.phone}`,
    `🛒 الخدمة المطلوبة: ${opts.service}`,
  ];
  if (opts.notes) lines.push(`📝 ملاحظات: ${opts.notes}`);
  lines.push("", "📩 يرجى التواصل معي لتزويدي بالسعر والتفاصيل. شكراً لكم.");
  return lines.join("\n");
}
