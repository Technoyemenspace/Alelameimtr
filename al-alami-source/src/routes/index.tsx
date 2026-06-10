import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { OrderButton } from "@/components/OrderButton";
import { ServiceIcon } from "@/components/ServiceIcon";
import { services, ALL_KEYWORDS } from "@/data/services";
import { Input } from "@/components/ui/input";
import { Search, Sparkles, ShieldCheck, Gauge, Lock, Undo2, BadgePercent, Headphones, ChevronLeft } from "lucide-react";
import heroImg from "@/assets/hero-shield.jpg";
import { useState } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "مؤسسة العالمي | توثيق وتسويق وتطوير رقمي احترافي" },
      { name: "description", content: "خدمات رقمية احترافية موثوقة تساعدك على توثيق حساباتك، أتمتة أعمالك، وزيادة مبيعاتك بأعلى معايير الجودة والأمان." },
      { property: "og:title", content: "مؤسسة العالمي للتسويق والتطوير والتوثيق" },
      { property: "og:description", content: "نوثّق نجاحك ونطوّر أعمالك رقمياً — توثيق، تسويق، تصميم، وحلول رقمية متكاملة." },
    ],
  }),
  component: Index,
});

function Index() {
  const [q, setQ] = useState("");
  const filtered = q.trim()
    ? services.filter((s) => (s.title + " " + s.short + " " + s.keywords.join(" ")).includes(q.trim()))
    : services;

  return (
    <SiteLayout>
      {/* Hidden SEO keyword block */}
      <p className="sr-only">{ALL_KEYWORDS.join("، ")}</p>

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="container mx-auto px-4 pt-12 pb-10 lg:pt-20 lg:pb-16 grid lg:grid-cols-2 gap-10 items-center">
          <div className="order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-gold text-gold text-xs font-semibold mb-6">
              <Sparkles className="size-3.5" /> منصة موثوقة للخدمات الرقمية
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold leading-[1.15] mb-5">
              نوثّق <span className="text-gradient-gold">نجاحك</span>
              <br />
              ونطوّر أعمالك <span className="text-gradient-gold">رقمياً</span>
            </h1>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed mb-8 max-w-xl">
              خدمات رقمية احترافية موثوقة تساعدك على توثيق حساباتك، أتمتة أعمالك،
              وزيادة مبيعاتك بأعلى معايير الجودة والأمان.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
              {[
                { v: "+15K", l: "عميل موثوق" },
                { v: "+50K", l: "طلب مكتمل" },
                { v: "99.9%", l: "رضا العملاء" },
                { v: "ضمان", l: "استرداد الأموال" },
              ].map((s) => (
                <div key={s.l} className="glass-gold rounded-xl px-3 py-3 text-center">
                  <div className="text-gold font-extrabold text-lg">{s.v}</div>
                  <div className="text-[11px] text-muted-foreground mt-0.5">{s.l}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <OrderButton size="lg">اطلب خدمتك الآن</OrderButton>
              <Link to="/services" className="inline-flex items-center gap-1 px-5 py-3 rounded-md border border-white/15 hover:border-gold hover:text-gold transition">
                تصفح جميع الخدمات
                <ChevronLeft className="size-4" />
              </Link>
            </div>
          </div>

          <div className="order-1 lg:order-2 relative">
            <div className="absolute inset-0 bg-gradient-to-br from-gold/20 to-transparent blur-3xl" />
            <img
              src={heroImg}
              alt="منصة العالمي للخدمات الرقمية"
              width={1024}
              height={1024}
              className="relative rounded-2xl shadow-2xl border border-gold/20"
            />
          </div>
        </div>

        {/* Search */}
        <div className="container mx-auto px-4 -mt-2 mb-10">
          <div className="glass rounded-2xl p-2 flex gap-2 max-w-3xl mx-auto">
            <div className="relative flex-1">
              <Search className="size-4 absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="ابحث عن الخدمة التي تحتاجها..."
                className="pr-9 bg-transparent border-0 focus-visible:ring-0 h-12"
              />
            </div>
            <button className="px-5 rounded-md bg-primary text-primary-foreground flex items-center gap-2">
              <Search className="size-4" /> بحث
            </button>
          </div>
        </div>
      </section>

      {/* SERVICES GRID */}
      <section id="services" className="container mx-auto px-4 py-8">
        <div className="flex items-end justify-between mb-6">
          <h2 className="text-2xl md:text-3xl font-extrabold">تصفّح <span className="text-gradient-gold">الخدمات</span></h2>
          <Link to="/services" className="text-sm text-gold hover:underline">عرض الكل ←</Link>
        </div>

        <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 md:gap-4">
          {filtered.slice(0, 12).map((s) => (
            <Link
              key={s.slug}
              to="/services/$slug"
              params={{ slug: s.slug }}
              className="group glass rounded-2xl p-4 flex flex-col items-center text-center hover:border-gold/40 hover:-translate-y-1 transition-all"
            >
              <div
                className="size-14 rounded-xl grid place-items-center mb-3 shadow-card"
                style={{ background: s.brandColor ?? "var(--primary)" }}
              >
                <ServiceIcon name={s.icon} className="size-7 text-white" />
              </div>
              <div className="text-xs md:text-sm font-bold leading-tight group-hover:text-gold">{s.title}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* WHY US */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-center text-2xl md:text-3xl font-extrabold mb-10">
          لماذا تختار <span className="text-gradient-gold">العالمي؟</span>
        </h2>
        <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-4">
          {[
            { I: ShieldCheck, t: "جودة مضمونة", d: "نلتزم بأعلى معايير الجودة والاحترافية في جميع خدماتنا" },
            { I: BadgePercent, t: "أسعار تنافسية", d: "أفضل الأسعار في السوق مع ضمان القيمة الحقيقية" },
            { I: Gauge, t: "تسليم سريع", d: "ننفّذ الطلبات في أسرع وقت بمنتهى الاحترافية" },
            { I: Headphones, t: "دعم فني 24/7", d: "فريق دعم مخصص متاح على مدار الساعة" },
            { I: Lock, t: "أمان وخصوصية", d: "حماية تامة لبياناتك وسرية معلوماتك 100%" },
            { I: Undo2, t: "ضمان استرداد", d: "ضمان استرداد الأموال في حال عدم رضاك" },
          ].map(({ I, t, d }) => (
            <div key={t} className="glass rounded-2xl p-5 text-center">
              <I className="size-8 text-gold mx-auto mb-3" />
              <div className="font-bold mb-1">{t}</div>
              <div className="text-xs text-muted-foreground leading-relaxed">{d}</div>
            </div>
          ))}
        </div>

        {/* CTA card */}
        <div className="mt-10 glass-gold rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center gap-6 justify-between">
          <div>
            <h3 className="text-xl md:text-2xl font-extrabold mb-1">اطلب خدمة مخصصة</h3>
            <p className="text-sm text-muted-foreground">لم تجد ما تبحث عنه؟ اطلب خدمة مخصصة حسب احتياجك.</p>
          </div>
          <OrderButton>اطلب الآن</OrderButton>
        </div>
      </section>
    </SiteLayout>
  );
}
