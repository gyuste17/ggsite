import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  ExternalLink,
  Heart,
  HelpCircle,
  MapPin,
  MessageCircle,
  MessageSquare,
  Phone,
  Quote,
  Scissors,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Sun,
  Utensils,
  Wrench,
  type LucideProps,
} from 'lucide-react';

const ICON_MAP: Record<string, React.ComponentType<LucideProps>> = {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  ExternalLink,
  Heart,
  HelpCircle,
  MapPin,
  MessageCircle,
  MessageSquare,
  Phone,
  Quote,
  Scissors,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Sun,
  Utensils,
  Wrench,
};

interface Props {
  name: string;
  className?: string;
  size?: number;
}

export default function LucideIcon({ name, className = '', size = 24 }: Props) {
  const IconComponent = ICON_MAP[name] || HelpCircle;
  return <IconComponent className={className} size={size} />;
}
