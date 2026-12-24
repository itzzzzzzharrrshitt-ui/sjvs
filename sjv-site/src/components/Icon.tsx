import {
  Atom,
  BookOpen,
  FlaskConical,
  Image as ImageIcon,
  Megaphone,
  Microscope,
  Monitor,
  Music,
  Presentation,
  ScrollText,
  Trophy,
  UserPlus,
  Wallet,
  FileCheck2,
  Bus,
  ShieldCheck,
  HeartHandshake,
  type LucideIcon,
} from 'lucide-react';

const icons: Record<string, LucideIcon> = {
  atom: Atom,
  'book-open': BookOpen,
  'flask-conical': FlaskConical,
  image: ImageIcon,
  megaphone: Megaphone,
  microscope: Microscope,
  monitor: Monitor,
  music: Music,
  presentation: Presentation,
  scroll: ScrollText,
  trophy: Trophy,
  'user-plus': UserPlus,
  wallet: Wallet,
  'file-check': FileCheck2,
  bus: Bus,
  'shield-check': ShieldCheck,
  'heart-handshake': HeartHandshake,
};

export function Icon({ name, className }: { name: string; className?: string }) {
  const Component = icons[name] ?? ShieldCheck;
  return <Component className={className} aria-hidden />;
}
