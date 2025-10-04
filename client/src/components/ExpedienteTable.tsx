import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "./StatusBadge";
import { Eye, ArrowUpDown } from "lucide-react";
import { format } from "date-fns";
import { es } from "date-fns/locale";

interface Expediente {
  id: string;
  propietario: string;
  direccion: string;
  status: string;
  departamento: string;
  diasEnEtapa: number;
  fechaCreacion: Date;
  valorAvaluo?: string;
}

interface ExpedienteTableProps {
  expedientes: Expediente[];
  onView: (id: string) => void;
  onSort?: (field: keyof Expediente) => void;
}

export function ExpedienteTable({ expedientes, onView, onSort }: ExpedienteTableProps) {
  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[120px]">
              <Button 
                variant="ghost" 
                size="sm" 
                className="h-8 -ml-3"
                onClick={() => onSort?.('id')}
              >
                ID
                <ArrowUpDown className="ml-2 h-4 w-4" />
              </Button>
            </TableHead>
            <TableHead>Propietario</TableHead>
            <TableHead className="hidden md:table-cell">Dirección</TableHead>
            <TableHead>Estado</TableHead>
            <TableHead className="hidden lg:table-cell">Departamento</TableHead>
            <TableHead className="text-right">Días</TableHead>
            <TableHead className="hidden xl:table-cell">Fecha</TableHead>
            <TableHead className="text-right">Acciones</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {expedientes.length === 0 ? (
            <TableRow>
              <TableCell colSpan={8} className="text-center py-8 text-muted-foreground">
                No se encontraron expedientes
              </TableCell>
            </TableRow>
          ) : (
            expedientes.map((exp) => (
              <TableRow key={exp.id} className="hover-elevate" data-testid={`row-expediente-${exp.id}`}>
                <TableCell className="font-mono font-medium">#{exp.id}</TableCell>
                <TableCell className="font-medium">{exp.propietario}</TableCell>
                <TableCell className="hidden md:table-cell max-w-[200px] truncate text-muted-foreground">
                  {exp.direccion}
                </TableCell>
                <TableCell>
                  <StatusBadge status={exp.status as any} />
                </TableCell>
                <TableCell className="hidden lg:table-cell">{exp.departamento}</TableCell>
                <TableCell className="text-right">
                  <span className={exp.diasEnEtapa > 30 ? "text-destructive font-semibold" : ""}>
                    {exp.diasEnEtapa}
                  </span>
                </TableCell>
                <TableCell className="hidden xl:table-cell text-muted-foreground">
                  {format(exp.fechaCreacion, "dd MMM yyyy", { locale: es })}
                </TableCell>
                <TableCell className="text-right">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onView(exp.id)}
                    data-testid={`button-view-table-${exp.id}`}
                  >
                    <Eye className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}
