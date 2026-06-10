import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Linkedin, Youtube } from "lucide-react";
import logo from "@/assets/logo-crest.png";
import { services } from "@/data/services";

export function Footer() {
  return (
    <footer className="bg-[var(--navy-deep)] border-t border-white/10 mt-24">
      <div className="container mx-auto px-4 py-14 grid md:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <img src={logo} alt="" width={48} height={48} className="size-12" />
            <div>
              <div className="text-xl font-extrabold text-gradient-gold">العالمي</div>
              <div className="text-[10px] text-muted-foreground tracking-widest">MARKETING · DEV · VERIFICATION</div>
            </div>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            منصة عربية رائدة في تقديم الخدمات الرقمية الموثوقة لتطوير وتنمية أعمالك على الإنترنت.
          </p>
        </div>

        <div>
          <h4 className="text-gold font-bold mb-4">روابط سريعة</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/" className="hover:text-gold">الرئيسية</Link></li>
            <li><Link to="/services" className="hover:text-gold">جميع الخدمات</Link></li>
            <li><Link to="/pricing" className="hover:text-gold">الأسعار</Link></li>
            <li><Link to="/about" className="hover:text-gold">من نحن</Link></li>
            <li><Link to="/contact" className="hover:text-gold">تواصل معنا</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-gold font-bold mb-4">خدماتنا</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {services.slice(0, 6).map((s) => (
              <li key={s.slug}>
                <Link to="/services/$slug" params={{ slug: s.slug }} className="hover:text-gold">{s.title}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-gold font-bold mb-4">تابعنا</h4>
          <div className="flex gap-3">
            {[Facebook, Instagram, Linkedin, Youtube].map((Icon, i) => (
              <a key={i} href="#" aria-label="social" className="size-10 grid place-items-center rounded-lg border border-white/10 hover:border-gold hover:text-gold transition-colors">
                <Icon className="size-4" />
              </a>
            ))}
          </div>
          <p className="text-xs text-muted-foreground mt-6">
            واتساب: <span dir="ltr">+967 736 198 266</span>
          </p>
        </div>
      </div>
      <div className="border-t border-white/5 py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} مؤسسة العالمي للتسويق والتطوير والتوثيق — جميع الحقوق محفوظة
      </div>
    </footer>
  );
}
