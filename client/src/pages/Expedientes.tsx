import { useState } from "react";
import { ExpedienteFilters } from "@/components/ExpedienteFilters";
import { ExpedienteCard } from "@/components/ExpedienteCard";
import { ExpedienteTable } from "@/components/ExpedienteTable";
import { NuevoExpedienteDialog } from "@/components/NuevoExpedienteDialog";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { LayoutGrid, Table, FileText, Clock, CheckCircle2 } from "lucide-react";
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
    id: "2024-006",
    propietario: "Pedro Santos Jiménez",
    direccion: "Calle El Sol #12, La Romana",
    status: "administrativo",
    departamento: "Administrativo",
    diasEnEtapa: 18,
    fechaCreacion: new Date("2024-01-08"),
    valorAvaluo: "RD$ 4,200,000",
  },
  {
    id: "2024-007",
    propietario: "Carmen Reyes Mora",
    direccion: "Av. Núñez de Cáceres #890, Santo Domingo",
    status: "contraloria",
    departamento: "Contraloría",
    diasEnEtapa: 10,
    fechaCreacion: new Date("2024-01-22"),
    valorAvaluo: "RD$ 7,500,000",
  },
  {
    id: "2024-008",
    propietario: "Rafael Medina Torres",
    direccion: "Calle Proyecto #456, San Pedro de Macorís",
    status: "tesoreria",
    departamento: "Tesorería",
    diasEnEtapa: 6,
    fechaCreacion: new Date("2024-01-28"),
    valorAvaluo: "RD$ 3,300,000",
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
  {
    id: "2023-142",
    propietario: "Isabel Vargas León",
    direccion: "Av. Estrella Sadhalá #234, Santiago",
    status: "completado",
    departamento: "Archivo",
    diasEnEtapa: 0,
    fechaCreacion: new Date("2023-10-15"),
    valorAvaluo: "RD$ 5,800,000",
  },
];

export default function Expedientes() {
  const [, setLocation] = useLocation();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDepartamento, setSelectedDepartamento] = useState("todos");
  const [selectedStatus, setSelectedStatus] = useState("todos");
  const [viewMode, setViewMode] = useState<"grid" | "table">("table");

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

  const handleExpedienteCreado = (expediente: any) => {
    console.log("Nuevo expediente creado:", expediente);
    // Aquí se actualizaría la lista de expedientes
  };

  //todo: remove mock functionality
  const totalExpedientes = mockExpedientes.length;
  const expedientesPendientes = mockExpedientes.filter(
    (e) => e.status !== "completado"
  ).length;
  const expedientesCompletados = mockExpedientes.filter(
    (e) => e.status === "completado"
  ).length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-3xl font-semibold">Expedientes</h1>
          <p className="text-muted-foreground mt-1">
            Gestión completa de expedientes de expropiación
          </p>
        </div>
        <NuevoExpedienteDialog onExpedienteCreado={handleExpedienteCreado} />
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Total Expedientes
                </p>
                <p className="text-2xl font-semibold mt-1">{totalExpedientes}</p>
              </div>
              <FileText className="h-8 w-8 text-chart-1" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  En Proceso
                </p>
                <p className="text-2xl font-semibold mt-1">{expedientesPendientes}</p>
              </div>
              <Clock className="h-8 w-8 text-chart-3" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Completados
                </p>
                <p className="text-2xl font-semibold mt-1">{expedientesCompletados}</p>
              </div>
              <CheckCircle2 className="h-8 w-8 text-chart-2" />
            </div>
          </CardContent>
        </Card>
      </div>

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

        <Tabs
          value={viewMode}
          onValueChange={(v) => setViewMode(v as "grid" | "table")}
        >
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">
              Resultados ({filteredExpedientes.length})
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
              <Card>
                <CardContent className="py-12 text-center">
                  <FileText className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <h3 className="font-semibold text-lg mb-2">
                    No se encontraron expedientes
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    Intenta ajustar los filtros de búsqueda
                  </p>
                  <Button variant="outline" onClick={handleClearFilters}>
                    Limpiar Filtros
                  </Button>
                </CardContent>
              </Card>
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
