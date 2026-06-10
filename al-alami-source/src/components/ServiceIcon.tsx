import {
  MessageCircle, Facebook, Instagram, Code2, Hexagon, Rocket, Bot, Mail,
  Radio, Users, Trophy, Video, Map, Star, Megaphone, Sparkles
} from "lucide-react";

const map: Record<string, React.ComponentType<{ className?: string }>> = {
  whatsapp: MessageCircle,
  facebook: Facebook,
  instagram: Instagram,
  api: Code2,
  meta: Hexagon,
  rocket: Rocket,
  bot: Bot,
  mail: Mail,
  channels: Radio,
  users: Users,
  trophy: Trophy,
  video: Video,
  code: Code2,
  map: Map,
  star: Star,
  megaphone: Megaphone,
};

export function ServiceIcon({ name, className }: { name: string; className?: string }) {
  const Icon = map[name] ?? Sparkles;
  return <Icon className={className} />;
}
