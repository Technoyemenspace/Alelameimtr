import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { OrderButton } from "@/components/OrderButton";
import { Award, Target, Eye } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "من نحن | مؤسسة العالمي للتسويق والتطوير والتوثيق" },
      { name: "description", content: "تعرّف على مؤسسة العالمي للتسويق والتطوير والتوثيق — قصتنا ورؤيتنا ورسالتنا في تقديم خدمات رقمية موثوقة." },
    ],
  }),
  component: () => (
    <SiteLayout>
      <div className="container mx-auto px-4 py-14 max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-6 text-center">
          من <span className="text-gradient-gold">نحن</span>
        </h1>
        <p className="text-lg text-muted-foreground leading-loose text-center mb-12">
          مؤسسة العالمي للتسويق والتطوير والتوثيق هي منصة عربية رائدة تقدّم باقة متكاملة من الخدمات الرقمية الموثوقة:
          توثيق رسمي لمنصات التواصل، برامج تسويقية متقدمة، تصميم وبرمجة مواقع ومتاجر وتطبيقات، وحملات إعلانية احترافية —
          بهدف تمكين أصحاب الأعمال ورواد الأعمال من تحقيق نمو حقيقي ومستدام.
        </p>

        <div className="grid md:grid-cols-3 gap-5 mb-12">
          {[
            { I: Target, t: "رسالتنا", d: "تقديم خدمات رقمية موثوقة تساعد عملاءنا على النمو والتميّز." },
            { I: Eye, t: "رؤيتنا", d: "أن نكون المنصة العربية الأولى للخدمات الرقمية الاحترافية." },
            { I: Award, t: "قيمنا", d: "الجودة، الأمان، الالتزام، والاحترافية في كل ما نقدمه." },
          ].map(({ I, t, d }) => (
            <div key={t} className="glass-gold rounded-2xl p-6 text-center">
              <I className="size-10 text-gold mx-auto mb-3" />
              <h3 className="font-bold text-lg mb-2">{t}</h3>
              <p className="text-sm text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <OrderButton>ابدأ مشروعك معنا</OrderButton>
        </div>
      </div>
    </SiteLayout>
  ),
});
