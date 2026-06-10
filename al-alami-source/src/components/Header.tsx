import { Link } from "@tanstack/react-router";
import { Menu, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import logo from "@/assets/logo-crest.png";

const nav = [
  { to: "/", label: "الرئيسية" },
  { to: "/services", label: "خدماتنا" },
  { to: "/pricing", label: "الأسعار" },
  { to: "/about", label: "من نحن" },
  { to: "/contact", label: "اتصل بنا" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[var(--navy-deep)]/80 backdrop-blur-xl">
      <div className="hidden md:flex justify-center gap-6 text-xs text-muted-foreground py-2 border-b border-white/5">
        <span className="flex items-center gap-1"><ShieldCheck className="size-3.5 text-gold" /> دعم فني 24/7</span>
        <span>•</span>
        <span>تسليم سريع</span>
        <span>•</span>
        <span>ضمان الجودة</span>
        <span>•</span>
        <span>أمان 100%</span>
      </div>
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <img src={logo} alt="مؤسسة العالمي" width={48} height={48} className="size-12 drop-shadow-[0_0_10px_oklch(0.82_0.15_85/0.35)]" />
          <div className="leading-tight">
            <div className="text-xl font-extrabold text-gradient-gold">العالمي</div>
            <div className="text-[10px] text-muted-foreground tracking-widest">MARKETING · DEV · VERIFICATION</div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="px-4 py-2 text-sm font-medium text-foreground/80 hover:text-gold transition-colors rounded-md"
              activeProps={{ className: "text-gold" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger className="lg:hidden p-2 rounded-md border border-white/10">
            <Menu className="size-5" />
          </SheetTrigger>
          <SheetContent side="right" className="bg-[var(--navy-deep)] border-gold/20">
            <nav className="flex flex-col gap-2 mt-8">
              {nav.map((n) => (
                <Link key={n.to} to={n.to} onClick={() => setOpen(false)}
                  className="px-4 py-3 rounded-lg hover:bg-white/5 text-lg">{n.label}</Link>
              ))}
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
