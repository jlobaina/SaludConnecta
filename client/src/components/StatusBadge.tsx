import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type StatusType = 
  | "avaluos"
  | "juridico"
  | "control_interno"
  | "revision_analisis"
  | "administrativo"
  | "despacho_ministro"
  | "financiero"
  | "contraloria"
  | "uai"
  | "tesoreria"
  | "pagos"
  | "completado";

interface StatusBadgeProps {
  status: StatusType;
  className?: string;
}

const statusConfig: Record<StatusType, { label: string; className: string }> = {
  avaluos: {
    label: "Avalúos",
    className: "bg-chart-4 text-white border-chart-4",
  },
  juridico: {
    label: "Jurídico",
    className: "bg-chart-1 text-white border-chart-1",
  },
  control_interno: {
    label: "Control Interno",
    className: "bg-chart-3 text-white border-chart-3",
  },
  revision_analisis: {
    label: "Revisión y Análisis",
    className: "bg-chart-2 text-white border-chart-2",
  },
  administrativo: {
    label: "Administrativo",
    className: "bg-primary text-primary-foreground border-primary",
  },
  despacho_ministro: {
    label: "Despacho Ministro",
    className: "bg-purple-600 text-white border-purple-600 dark:bg-purple-500",
  },
  financiero: {
    label: "Financiero",
    className: "bg-emerald-600 text-white border-emerald-600 dark:bg-emerald-500",
  },
  contraloria: {
    label: "Contraloría",
    className: "bg-orange-600 text-white border-orange-600 dark:bg-orange-500",
  },
  uai: {
    label: "UAI",
    className: "bg-pink-600 text-white border-pink-600 dark:bg-pink-500",
  },
  tesoreria: {
    label: "Tesorería",
    className: "bg-teal-600 text-white border-teal-600 dark:bg-teal-500",
  },
  pagos: {
    label: "Pagos",
    className: "bg-indigo-600 text-white border-indigo-600 dark:bg-indigo-500",
  },
  completado: {
    label: "Completado",
    className: "bg-chart-2 text-white border-chart-2",
  },
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = statusConfig[status];

  return (
    <Badge className={cn("font-medium", config.className, className)} data-testid={`badge-status-${status}`}>
      {config.label}
    </Badge>
  );
}
