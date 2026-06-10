import { useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { OrderModal } from "./OrderModal";
import { cn } from "@/lib/utils";

export function OrderButton({
  children,
  defaultService,
  className,
  size = "lg",
  variant = "default",
}: {
  children: ReactNode;
  defaultService?: string;
  className?: string;
  size?: "default" | "sm" | "lg" | "icon";
  variant?: "default" | "outline" | "ghost" | "secondary";
}) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button
        size={size}
        variant={variant}
        onClick={() => setOpen(true)}
        className={cn(
          variant === "default" &&
            "bg-gradient-gold text-[var(--navy-deep)] font-bold hover:opacity-90 shadow-gold",
          className,
        )}
      >
        {children}
      </Button>
      <OrderModal open={open} onOpenChange={setOpen} defaultService={defaultService} />
    </>
  );
}
