import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { OrderButton } from "@/components/OrderButton";
import { services } from "@/data/services";
import { ServiceIcon } from "@/components/ServiceIcon";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "الأسعار | مؤسسة العالمي" },
      { name: "description", content: "أسعار خدمات مؤسسة العالمي — احصل على عرض سعر مخصّص لخدمتك خلال دقائق عبر الواتساب." },
    ],
  }),
  component: () => (
    <SiteLayout>
      <div className="container mx-auto px-4 py-14">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-center">
          الأسعار <span className="text-gradient-gold">والباقات</span>
        </h1>
        <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-12">
          نقدّم أسعاراً تنافسية ومخصّصة حسب احتياج كل عميل. اضغط على «طلب عرض سعر»
          وسنتواصل معك فوراً على الواتساب لتزويدك بالسعر والتفاصيل.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s) => (
            <div key={s.slug} className="glass rounded-2xl p-6 flex flex-col">
              <div className="flex items-center gap-3 mb-4">
                <div className="size-12 rounded-xl grid place-items-center"
                  style={{ background: s.brandColor ?? "var(--primary)" }}>
                  <ServiceIcon name={s.icon} className="size-6 text-white" />
                </div>
                <h3 className="font-extrabold leading-tight">{s.title}</h3>
              </div>
              <p className="text-sm text-muted-foreground mb-4 flex-1">{s.short}</p>
              <div className="text-center py-4 border-y border-white/10 mb-4">
                <div className="text-2xl font-extrabold text-gradient-gold">حسب الطلب</div>
                <div className="text-[11px] text-muted-foreground">السعر يحدّد بعد التواصل</div>
              </div>
              <div className="flex gap-2">
                <OrderButton className="flex-1" defaultService={s.title}>طلب عرض سعر</OrderButton>
                <Link to="/services/$slug" params={{ slug: s.slug }}
                  className="px-3 py-2 rounded-md border border-white/15 text-sm hover:border-gold hover:text-gold transition">
                  التفاصيل
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SiteLayout>
  ),
});
