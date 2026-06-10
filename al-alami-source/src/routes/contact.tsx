import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { OrderButton } from "@/components/OrderButton";
import { buildWhatsappLink, WHATSAPP_NUMBERS, WHATSAPP_CHANNEL } from "@/lib/whatsapp";
import { MessageCircle, Radio } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "اتصل بنا | مؤسسة العالمي" },
      { name: "description", content: "تواصل مع مؤسسة العالمي عبر الواتساب أو قناتنا الرسمية للاستفسار وطلب الخدمات." },
    ],
  }),
  component: () => (
    <SiteLayout>
      <div className="container mx-auto px-4 py-14 max-w-3xl">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-center">
          تواصل <span className="text-gradient-gold">معنا</span>
        </h1>
        <p className="text-center text-muted-foreground mb-10">
          نحن متاحون على مدار الساعة عبر الواتساب لخدمتك والإجابة على استفساراتك.
        </p>

        <div className="grid gap-4 mb-10">
          {WHATSAPP_NUMBERS.map((n, i) => (
            <a
              key={n}
              href={buildWhatsappLink("مرحباً، أرغب بالاستفسار عن خدماتكم")}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-gold rounded-xl p-5 flex items-center justify-between hover:scale-[1.01] transition"
            >
              <div className="flex items-center gap-3">
                <div className="size-12 rounded-xl bg-[var(--whatsapp)] grid place-items-center">
                  <MessageCircle className="size-6 text-white" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">رقم {i + 1}</div>
                  <div className="font-bold" dir="ltr">+{n}</div>
                </div>
              </div>
              <span className="text-gold text-sm font-semibold">فتح المحادثة ←</span>
            </a>
          ))}

          <a href={WHATSAPP_CHANNEL} target="_blank" rel="noopener noreferrer"
            className="glass rounded-xl p-5 flex items-center justify-between hover:border-gold/40 transition">
            <div className="flex items-center gap-3">
              <div className="size-12 rounded-xl bg-[var(--whatsapp)]/20 grid place-items-center">
                <Radio className="size-6 text-[var(--whatsapp)]" />
              </div>
              <div>
                <div className="text-xs text-muted-foreground">قناة العالمي</div>
                <div className="font-bold">اشترك في قناتنا على واتساب</div>
              </div>
            </div>
            <span className="text-gold text-sm font-semibold">انضم ←</span>
          </a>
        </div>

        <div className="text-center">
          <OrderButton>أو أرسل طلبك مباشرة</OrderButton>
        </div>
      </div>
    </SiteLayout>
  ),
});
