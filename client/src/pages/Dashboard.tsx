import { useState } from "react";
import { DashboardStats } from "@/components/DashboardStats";
import { ExpedienteFilters } from "@/components/ExpedienteFilters";
import { ExpedienteCard } from "@/components/ExpedienteCard";
import { ExpedienteTable } from "@/components/ExpedienteTable";
import { NuevoExpedienteDialog } from "@/components/NuevoExpedienteDialog";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LayoutGrid, Table, ArrowRight } from "lucide-react";
import { useLocation } from "wouter";

//todo: remove mock functionality
const mockExpedientes = [
  {
    id: "2024-001",
    propietario: "María González Pérez",
    direccion: "Av. 27 de Febrero #123, Santo Domingo Este",
    status: "avaluos",
    departamento: "Avalúos",
    diasEnEtapa: 12,
    fechaCreacion: new Date("2024-01-15"),
    valorAvaluo: "RD$ 4,500,000",
  },
  {
    id: "2024-002",
    propietario: "Carlos Rodríguez Santos",
    direccion: "Calle Principal #45, Santiago de los Caballeros",
    status: "juridico",
    departamento: "Jurídico",
    diasEnEtapa: 8,
    fechaCreacion: new Date("2024-01-20"),
    valorAvaluo: "RD$ 3,800,000",
  },
  {
    id: "2024-003",
    propietario: "Ana Martínez López",
    direccion: "Av. Independencia #78, La Vega",
    status: "control_interno",
    departamento: "Control Interno",
    diasEnEtapa: 5,
    fechaCreacion: new Date("2024-01-25"),
    valorAvaluo: "RD$ 2,900,000",
  },
  {
    id: "2024-004",
    propietario: "José Ramírez Díaz",
    direccion: "Calle Duarte #234, San Cristóbal",
    status: "revision_analisis",
    departamento: "Revisión y Análisis",
    diasEnEtapa: 15,
    fechaCreacion: new Date("2024-01-10"),
    valorAvaluo: "RD$ 5,200,000",
  },
  {
    id: "2024-005",
    propietario: "Luisa Fernández Cruz",
    direccion: "Av. Máximo Gómez #567, Santo Domingo Norte",
    status: "financiero",
    departamento: "Financiero",
    diasEnEtapa: 22,
    fechaCreacion: new Date("2024-01-05"),
    valorAvaluo: "RD$ 6,100,000",
  },
  {
    id: "2023-156",
    propietario: "Roberto Pérez Suárez",
    direccion: "Calle Central #89, Moca",
    status: "completado",
    departamento: "Archivo",
    diasEnEtapa: 0,
    fechaCreacion: new Date("2023-11-20"),
    valorAvaluo: "RD$ 3,200,000",
  },
];

export default function Dashboard() {
  const [, setLocation] = useLocation();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDepartamento, setSelectedDepartamento] = useState("todos");
  const [selectedStatus, setSelectedStatus] = useState("todos");
  const [viewMode, setViewMode] = useState<"grid" | "table">("grid");

  //todo: remove mock functionality
  const stats = {
    total: 248,
    pending: 67,
    completed: 181,
    avgDays: 45,
  };

  const filteredExpedientes = mockExpedientes.filter((exp) => {
    const matchesSearch =
      exp.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      exp.propietario.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDept =
      selectedDepartamento === "todos" ||
      exp.departamento.toLowerCase() === selectedDepartamento.toLowerCase();
    const matchesStatus =
      selectedStatus === "todos" || exp.status === selectedStatus;

    return matchesSearch && matchesDept && matchesStatus;
  });

  const handleClearFilters = () => {
    setSearchTerm("");
    setSelectedDepartamento("todos");
    setSelectedStatus("todos");
  };

  const handleViewExpediente = (id: string) => {
    setLocation(`/expedientes/${id}`);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-3xl font-semibold">Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Gestión de Expedientes de Expropiación
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={() => setLocation("/expedientes")}
            data-testid="button-view-all"
          >
            Ver Todos
            <ArrowRight className="h-4 w-4 ml-2" />
          </Button>
          <NuevoExpedienteDialog
            onExpedienteCreado={(exp) => console.log("Creado:", exp)}
          />
        </div>
      </div>

      <DashboardStats stats={stats} />

      <div className="space-y-4">
        <ExpedienteFilters
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          selectedDepartamento={selectedDepartamento}
          onDepartamentoChange={setSelectedDepartamento}
          selectedStatus={selectedStatus}
          onStatusChange={setSelectedStatus}
          onClearFilters={handleClearFilters}
        />

        <Tabs value={viewMode} onValueChange={(v) => setViewMode(v as "grid" | "table")}>
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">
              Expedientes ({filteredExpedientes.length})
            </h2>
            <TabsList>
              <TabsTrigger value="grid" data-testid="button-view-grid">
                <LayoutGrid className="h-4 w-4 mr-2" />
                Tarjetas
              </TabsTrigger>
              <TabsTrigger value="table" data-testid="button-view-table">
                <Table className="h-4 w-4 mr-2" />
                Tabla
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="grid" className="mt-4">
            {filteredExpedientes.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                No se encontraron expedientes
              </div>
            ) : (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {filteredExpedientes.map((exp) => (
                  <ExpedienteCard
                    key={exp.id}
                    expediente={exp}
                    onView={handleViewExpediente}
                  />
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="table" className="mt-4">
            <ExpedienteTable
              expedientes={filteredExpedientes}
              onView={handleViewExpediente}
              onSort={(field) => console.log("Sort by:", field)}
            />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
