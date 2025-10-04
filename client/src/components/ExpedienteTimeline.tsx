import { Check, Clock, FileText, Circle } from "lucide-react";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { es } from "date-fns/locale";

interface TimelineItem {
  id: string;
  departamento: string;
  accion: string;
  fecha: Date;
  responsable: string;
  status: "completado" | "en_proceso" | "pendiente";
  documentos?: string[];
}

interface ExpedienteTimelineProps {
  items: TimelineItem[];
}

export function ExpedienteTimeline({ items }: ExpedienteTimelineProps) {
  return (
    <div className="space-y-4">
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        const Icon = item.status === "completado" ? Check : item.status === "en_proceso" ? Clock : Circle;
        
        return (
          <div key={item.id} className="relative flex gap-4" data-testid={`timeline-item-${item.id}`}>
            <div className="flex flex-col items-center">
              <div
                className={cn(
                  "flex h-9 w-9 items-center justify-center rounded-md border-2",
                  item.status === "completado" && "bg-chart-2 border-chart-2 text-white",
                  item.status === "en_proceso" && "bg-chart-3 border-chart-3 text-white",
                  item.status === "pendiente" && "bg-background border-border text-muted-foreground"
                )}
              >
                <Icon className="h-5 w-5" />
              </div>
              {!isLast && (
                <div className="w-0.5 flex-1 mt-2 bg-border min-h-[40px]" />
              )}
            </div>
            
            <div className="flex-1 pb-8">
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold" data-testid={`text-departamento-${item.id}`}>{item.departamento}</h4>
                  <p className="text-sm text-muted-foreground mt-1">{item.accion}</p>
                  <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
                    <span>{item.responsable}</span>
                    <span>•</span>
                    <span>{format(item.fecha, "dd MMM yyyy, HH:mm", { locale: es })}</span>
                  </div>
                  
                  {item.documentos && item.documentos.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-3">
                      {item.documentos.map((doc, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-1 text-xs bg-accent text-accent-foreground px-2 py-1 rounded-md"
                        >
                          <FileText className="h-3 w-3" />
                          <span>{doc}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
