import {
  ShieldCheck,
  Cpu,
  Database,
  Code2,
  RefreshCw,
  AlertTriangle,
  Layers,
  Lock,
  Zap,
  CheckCircle2,
  type LucideIcon,
} from 'lucide-react';

export const iconMap: Record<string, LucideIcon> = {
  ShieldCheck,
  Cpu,
  Database,
  Code2,
  RefreshCw,
  AlertTriangle,
  Layers,
  Lock,
  Zap,
  CheckCircle2,
};

export const iconOptions = Object.keys(iconMap) as Array<keyof typeof iconMap>;

export function getIcon(name: string): LucideIcon {
  return iconMap[name] ?? CheckCircle2;
}
