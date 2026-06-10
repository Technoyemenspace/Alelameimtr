import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { OrderButton } from "@/components/OrderButton";
import { ServiceIcon } from "@/components/ServiceIcon";
import { getService, services, type Service } from "@/data/services";
import { Check, ShieldCheck, Sparkles, ChevronLeft, MessageCircle } from "lucide-react";
import { buildWhatsappLink } from "@/lib/whatsapp";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }): Service => {
    const s = getService(params.slug);
    if (!s) throw notFound();
    return s;
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [] };
    return {
      meta: [
        { title: `${loaderData.title} | مؤسسة العالمي` },
        { name: "description", content: loaderData.short },
        { name: "keywords", content: loaderData.keywords.join(", ") },
        { property: "og:title", content: loaderData.title },
        { property: "og:description", content: loaderData.short },
        { property: "og:type", content: "product" },
      ],
    };
  },
  errorComponent: ({ error }) => <div className="p-8">{error.message}</div>,
  notFoundComponent: () => (
    <SiteLayout>
      <div className="container mx-auto px-4 py-24 text-center">
        <h1 className="text-3xl font-bold mb-4">الخدمة غير موجودة</h1>
        <Link to="/services" className="text-gold">عرض جميع الخدمات</Link>
      </div>
    </SiteLayout>
  ),
  component: ServicePage,
});

function ServicePage() {
  const s = Route.useLoaderData();
  const related = services.filter((x) => x.category === s.category && x.slug !== s.slug).slice(0, 3);

  return (
    <SiteLayout>
      {/* hidden SEO keywords */}
      <p className="sr-only">{s.keywords.join("، ")}</p>

      {/* Breadcrumb */}
      <div className="container mx-auto px-4 pt-6 text-xs text-muted-foreground">
        <Link to="/" className="hover:text-gold">الرئيسية</Link>
        <span className="mx-2">/</span>
        <Link to="/services" className="hover:text-gold">الخدمات</Link>
        <span className="mx-2">/</span>
        <span className="text-foreground">{s.title}</span>
      </div>

      {/* Hero */}
      <section className="container mx-auto px-4 py-10 grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-gold text-gold text-xs font-semibold mb-4">
            <Sparkles className="size-3.5" /> {s.category}
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold leading-tight mb-5">{s.title}</h1>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed mb-7">{s.description}</p>

          <div className="glass-gold rounded-xl px-5 py-4 mb-6 flex items-center gap-3">
            <ShieldCheck className="size-5 text-gold shrink-0" />
            <p className="text-sm">
              <span className="font-bold text-gold">سعر مخصص حسب الطلب —</span>{" "}
              <span className="text-muted-foreground">سيتم إخبارك بالسعر فور التواصل معنا.</span>
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <OrderButton defaultService={s.title}>اطلب الخدمة الآن</OrderButton>
            <a
              href={buildWhatsappLink(`السلام عليكم، أرغب بالاستفسار عن خدمة: ${s.title}`)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-md border border-white/15 hover:border-gold hover:text-gold transition"
            >
              <MessageCircle className="size-4" /> استفسار عبر الواتساب
            </a>
          </div>
        </div>

        <div className="relative">
          <div className="absolute inset-0 blur-3xl opacity-50" style={{ background: s.brandColor }} />
          <div className="relative glass rounded-3xl p-10 grid place-items-center aspect-square max-w-md mx-auto">
            <div
              className="size-44 rounded-3xl grid place-items-center shadow-gold"
              style={{ background: s.brandColor ?? "var(--primary)" }}
            >
              <ServiceIcon name={s.icon} className="size-24 text-white" />
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="container mx-auto px-4 py-10">
        <h2 className="text-2xl md:text-3xl font-extrabold mb-8">
          🎯 فوائد <span className="text-gradient-gold">الخدمة</span>
        </h2>
        <div className="grid md:grid-cols-2 gap-4">
          {s.benefits.map((b: string, i: number) => (
            <div key={i} className="glass rounded-xl p-5 flex items-start gap-3">
              <div className="size-9 shrink-0 rounded-lg bg-gradient-gold grid place-items-center text-[var(--navy-deep)]">
                <Check className="size-5" />
              </div>
              <p className="text-sm leading-relaxed pt-1">{b}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 py-10">
        <h2 className="text-2xl md:text-3xl font-extrabold mb-8">
          ✨ ما تشمله <span className="text-gradient-gold">الخدمة</span>
        </h2>
        <div className="grid md:grid-cols-3 gap-4">
          {s.features.map((f: string, i: number) => (
            <div key={i} className="glass-gold rounded-xl p-5">
              <div className="text-gold font-extrabold mb-2">{String(i + 1).padStart(2, "0")}</div>
              <p className="text-sm leading-relaxed">{f}</p>
            </div>
          ))}
        </div>
      </section>

      {/* For Who */}
      <section className="container mx-auto px-4 py-10">
        <h2 className="text-2xl md:text-3xl font-extrabold mb-6">
          🎯 الخدمة <span className="text-gradient-gold">مناسبة لـ</span>
        </h2>
        <div className="flex flex-wrap gap-2">
          {s.forWho.map((f: string) => (
            <span key={f} className="px-4 py-2 rounded-full glass text-sm">{f}</span>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 py-12">
        <div className="glass-gold rounded-3xl p-8 md:p-12 text-center">
          <h3 className="text-2xl md:text-3xl font-extrabold mb-3">
            جاهز للانطلاق مع <span className="text-gradient-gold">{s.title}</span>؟
          </h3>
          <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
            اضغط على الزر وسنرسل بياناتك مباشرة على الواتساب لنتواصل معك بالسعر والتفاصيل.
          </p>
          <OrderButton defaultService={s.title}>اطلب الخدمة الآن</OrderButton>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="container mx-auto px-4 py-12">
          <h2 className="text-2xl font-extrabold mb-6">خدمات ذات صلة</h2>
          <div className="grid md:grid-cols-3 gap-5">
            {related.map((r) => (
              <Link key={r.slug} to="/services/$slug" params={{ slug: r.slug }}
                className="glass rounded-2xl p-5 hover:border-gold/40 transition-all group">
                <div className="size-12 rounded-xl grid place-items-center mb-3"
                  style={{ background: r.brandColor ?? "var(--primary)" }}>
                  <ServiceIcon name={r.icon} className="size-6 text-white" />
                </div>
                <h3 className="font-bold mb-1 group-hover:text-gold">{r.title}</h3>
                <p className="text-xs text-muted-foreground">{r.short}</p>
                <div className="text-gold text-sm mt-3 flex items-center gap-1">
                  التفاصيل <ChevronLeft className="size-4" />
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </SiteLayout>
  );
}
