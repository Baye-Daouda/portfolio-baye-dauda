import {
  BarChart3,
  Cpu,
  Globe,
  Radar,
  Smartphone,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  Mobile: Smartphone,
  AI: Sparkles,
  AIoT: Radar,
  Data: BarChart3,
  Web: Globe,
  IoT: Cpu,
};

export function getCategoryIcon(category: string): LucideIcon {
  const key = category.split("·")[0]?.trim() ?? "";
  return CATEGORY_ICONS[key] ?? Sparkles;
}
