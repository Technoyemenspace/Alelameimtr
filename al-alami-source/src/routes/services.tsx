import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { services } from "@/data/services";
import { ServiceIcon } from "@/components/ServiceIcon";
import { ChevronLeft } from "lucide-react";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "جميع الخدمات | مؤسسة العالمي للتسويق والتطوير والتوثيق" },
      { name: "description", content: "تصفّح جميع خدمات مؤسسة العالمي: توثيق واتساب وفيسبوك وإنستجرام، WhatsApp Business API، برامج تسويقية، شات بوت، تصميم مواقع ومتاجر، إعلانات ممولة، Google Maps، وأكثر." },
    ],
  }),
  component: AllServices,
});

function AllServices() {
  const categories = Array.from(new Set(services.map((s) => s.category)));
  return (
    <SiteLayout>
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-3xl md:text-5xl font-extrabold mb-3 text-center">
          جميع <span className="text-gradient-gold">خدماتنا</span>
        </h1>
        <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-12">
          باقة شاملة من الخدمات الرقمية لكل ما يحتاجه نشاطك التجاري — اختر خدمتك وابدأ الطلب فوراً.
        </p>

        {categories.map((cat) => (
          <section key={cat} className="mb-12">
            <h2 className="text-xl md:text-2xl font-extrabold mb-5 flex items-center gap-2">
              <span className="text-gradient-gold">{cat}</span>
              <span className="h-px flex-1 bg-gold/20" />
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {services.filter((s) => s.category === cat).map((s) => (
                <Link
                  key={s.slug}
                  to="/services/$slug"
                  params={{ slug: s.slug }}
                  className="group glass rounded-2xl p-6 hover:border-gold/40 hover:-translate-y-1 transition-all flex flex-col"
                >
                  <div
                    className="size-14 rounded-xl grid place-items-center mb-4 shadow-card"
                    style={{ background: s.brandColor ?? "var(--primary)" }}
                  >
                    <ServiceIcon name={s.icon} className="size-7 text-white" />
                  </div>
                  <h3 className="font-extrabold text-lg mb-2 group-hover:text-gold">{s.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">{s.short}</p>
                  <div className="text-gold text-sm font-semibold flex items-center gap-1">
                    عرض التفاصيل <ChevronLeft className="size-4" />
                  </div>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </SiteLayout>
  );
}
