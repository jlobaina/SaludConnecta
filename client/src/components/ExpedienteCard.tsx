import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "./StatusBadge";
import { Eye, MapPin, Calendar, User } from "lucide-react";
import { format } from "date-fns";
import { es } from "date-fns/locale";

interface ExpedienteCardProps {
  expediente: {
    id: string;
    propietario: string;
    direccion: string;
    status: string;
    departamento: string;
    diasEnEtapa: number;
    fechaCreacion: Date;
    valorAvaluo?: string;
  };
  onView: (id: string) => void;
}

export function ExpedienteCard({ expediente, onView }: ExpedienteCardProps) {
  return (
    <Card className="hover-elevate" data-testid={`card-expediente-${expediente.id}`}>
      <CardHeader className="flex flex-row items-start justify-between gap-2 space-y-0 pb-3">
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-base truncate" data-testid={`text-expediente-id-${expediente.id}`}>
            Expediente #{expediente.id}
          </h3>
          <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
            <User className="h-3 w-3" />
            <span className="truncate" data-testid={`text-propietario-${expediente.id}`}>{expediente.propietario}</span>
          </p>
        </div>
        <StatusBadge status={expediente.status as any} />
      </CardHeader>
      
      <CardContent className="space-y-2">
        <div className="flex items-start gap-2 text-sm">
          <MapPin className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
          <span className="text-muted-foreground line-clamp-2">{expediente.direccion}</span>
        </div>
        
        <div className="grid grid-cols-2 gap-3 pt-2">
          <div>
            <p className="text-xs text-muted-foreground">Departamento</p>
            <p className="text-sm font-medium truncate">{expediente.departamento}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Días en etapa</p>
            <p className="text-sm font-medium" data-testid={`text-dias-${expediente.id}`}>
              {expediente.diasEnEtapa} días
            </p>
          </div>
        </div>

        {expediente.valorAvaluo && (
          <div className="pt-2 border-t">
            <p className="text-xs text-muted-foreground">Valor Avalúo</p>
            <p className="text-sm font-semibold text-primary">{expediente.valorAvaluo}</p>
          </div>
        )}
      </CardContent>

      <CardFooter className="flex items-center justify-between gap-2 pt-3">
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <Calendar className="h-3 w-3" />
          {format(expediente.fechaCreacion, "dd MMM yyyy", { locale: es })}
        </div>
        <Button 
          size="sm" 
          onClick={() => onView(expediente.id)}
          data-testid={`button-view-${expediente.id}`}
        >
          <Eye className="h-4 w-4 mr-1" />
          Ver Detalles
        </Button>
      </CardFooter>
    </Card>
  );
}
