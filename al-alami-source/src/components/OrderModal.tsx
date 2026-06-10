import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MessageCircle } from "lucide-react";
import { services } from "@/data/services";
import { buildOrderMessage, buildWhatsappLink } from "@/lib/whatsapp";

export function OrderModal({
  open,
  onOpenChange,
  defaultService,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  defaultService?: string;
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(defaultService ?? services[0].title);
  const [notes, setNotes] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    const msg = buildOrderMessage({ name, phone, service, notes });
    window.open(buildWhatsappLink(msg), "_blank", "noopener,noreferrer");
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg border-gold/30 bg-card">
        <DialogHeader>
          <DialogTitle className="text-2xl text-gradient-gold">طلب خدمة</DialogTitle>
          <DialogDescription className="text-muted-foreground">
            املأ بياناتك وسنتواصل معك على الواتساب فوراً لتزويدك بالسعر والتفاصيل.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={submit} className="grid gap-4 mt-2">
          <div className="grid gap-2">
            <Label htmlFor="name">الاسم أو اسم النشاط التجاري *</Label>
            <Input id="name" value={name} onChange={(e) => setName(e.target.value)} required placeholder="مثال: متجر النجاح" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="phone">رقم الهاتف / واتساب *</Label>
            <Input id="phone" value={phone} onChange={(e) => setPhone(e.target.value)} required type="tel" placeholder="+9677xxxxxxxx" dir="ltr" />
          </div>
          <div className="grid gap-2">
            <Label>الخدمة المطلوبة *</Label>
            <Select value={service} onValueChange={setService}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                {services.map((s) => (
                  <SelectItem key={s.slug} value={s.title}>{s.title}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="notes">ملاحظات إضافية (اختياري)</Label>
            <Textarea id="notes" value={notes} onChange={(e) => setNotes(e.target.value)} rows={3} placeholder="أخبرنا عن احتياجك" />
          </div>
          <Button type="submit" size="lg" className="bg-[var(--whatsapp)] hover:bg-[var(--whatsapp)]/90 text-white gap-2">
            <MessageCircle className="size-5" />
            إرسال الطلب عبر الواتساب
          </Button>
          <p className="text-xs text-muted-foreground text-center">
            بالضغط على الإرسال سيتم فتح واتساب تلقائياً مع رسالة جاهزة تحتوي بياناتك.
          </p>
        </form>
      </DialogContent>
    </Dialog>
  );
}
