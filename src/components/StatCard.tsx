import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: string;
  subtitle?: string;
  icon: React.ReactNode;
  trend?: "up" | "down" | "neutral";
  variant?: "default" | "primary" | "warning" | "danger";
  className?: string;
}

const variantStyles = {
  default: "border-border",
  primary: "border-primary/20 stat-glow",
  warning: "border-warning/30",
  danger: "border-destructive/30",
};

export function StatCard({ title, value, subtitle, icon, variant = "default", className }: StatCardProps) {
  return (
    <div
      className={cn(
        "glass-card rounded-xl p-5 animate-fade-in border",
        variantStyles[variant],
        className
      )}
    >
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <p className="text-2xl font-bold tracking-tight">{value}</p>
          {subtitle && (
            <p className="text-xs text-muted-foreground">{subtitle}</p>
          )}
        </div>
        <div className="rounded-lg bg-primary/10 p-2.5 text-primary">
          {icon}
        </div>
      </div>
    </div>
  );
}
