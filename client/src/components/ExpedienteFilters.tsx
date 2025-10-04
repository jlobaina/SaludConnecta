import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, Filter, X } from "lucide-react";

interface ExpedienteFiltersProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  selectedDepartamento: string;
  onDepartamentoChange: (value: string) => void;
  selectedStatus: string;
  onStatusChange: (value: string) => void;
  onClearFilters: () => void;
}

const departamentos = [
  { value: "todos", label: "Todos los Departamentos" },
  { value: "avaluos", label: "Avalúos" },
  { value: "juridico", label: "Jurídico" },
  { value: "control_interno", label: "Control Interno" },
  { value: "revision_analisis", label: "Revisión y Análisis" },
  { value: "administrativo", label: "Administrativo" },
  { value: "financiero", label: "Financiero" },
];

const statuses = [
  { value: "todos", label: "Todos los Estados" },
  { value: "avaluos", label: "En Avalúos" },
  { value: "juridico", label: "En Jurídico" },
  { value: "control_interno", label: "En Control Interno" },
  { value: "revision_analisis", label: "En Revisión y Análisis" },
  { value: "completado", label: "Completado" },
];

export function ExpedienteFilters({
  searchTerm,
  onSearchChange,
  selectedDepartamento,
  onDepartamentoChange,
  selectedStatus,
  onStatusChange,
  onClearFilters,
}: ExpedienteFiltersProps) {
  const hasActiveFilters = 
    searchTerm !== "" || 
    selectedDepartamento !== "todos" || 
    selectedStatus !== "todos";

  return (
    <div className="flex flex-col sm:flex-row gap-3">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Buscar por ID o propietario..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-9"
          data-testid="input-search"
        />
      </div>

      <Select value={selectedDepartamento} onValueChange={onDepartamentoChange}>
        <SelectTrigger className="w-full sm:w-[220px]" data-testid="select-departamento">
          <Filter className="h-4 w-4 mr-2" />
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {departamentos.map((dept) => (
            <SelectItem key={dept.value} value={dept.value}>
              {dept.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select value={selectedStatus} onValueChange={onStatusChange}>
        <SelectTrigger className="w-full sm:w-[200px]" data-testid="select-status">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {statuses.map((status) => (
            <SelectItem key={status.value} value={status.value}>
              {status.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {hasActiveFilters && (
        <Button
          variant="outline"
          size="default"
          onClick={onClearFilters}
          data-testid="button-clear-filters"
        >
          <X className="h-4 w-4 mr-2" />
          Limpiar
        </Button>
      )}
    </div>
  );
}
