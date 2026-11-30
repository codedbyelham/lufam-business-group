import {
  Award,
  Building2,
  CircleDollarSign,
  ClipboardCheck,
  Cog,
  CreditCard,
  FileText,
  Handshake,
  Headset,
  Layers,
  ShieldCheck,
  Tag,
  Truck,
  Users,
} from 'lucide-react';

const icons = {
  award: Award,
  handshake: Handshake,
  cog: Cog,
  tag: Tag,
  shield: ShieldCheck,
  layers: Layers,
  support: Headset,
  truck: Truck,
  building: Building2,
  dollar: CircleDollarSign,
  users: Users,
  drawing: FileText,
  clipboard: ClipboardCheck,
  card: CreditCard,
};

export default function Icon({ name, size = 28, strokeWidth = 1.4, ...rest }) {
  const Cmp = icons[name] ?? ShieldCheck;
  return <Cmp size={size} strokeWidth={strokeWidth} aria-hidden="true" {...rest} />;
}
