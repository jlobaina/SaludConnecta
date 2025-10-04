import { useState } from "react";
import { useRoute, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { StatusBadge } from "@/components/StatusBadge";
import { ExpedienteTimeline } from "@/components/ExpedienteTimeline";
import { DocumentUpload } from "@/components/DocumentUpload";
import { EditarExpedienteDialog } from "@/components/EditarExpedienteDialog";
import { AvanzarEtapaDialog } from "@/components/AvanzarEtapaDialog";
import { ArrowLeft, MapPin, User, Calendar, DollarSign, FileText, History, Upload, Scale, Wallet } from "lucide-react";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { useToast } from "@/hooks/use-toast";

//todo: remove mock functionality
const initialExpediente = {
  id: "2024-001",
  propietario: "María González Pérez",
  direccion: "Av. 27 de Febrero #123, Santo Domingo Este",
  status: "avaluos",
  departamento: "Avalúos",
  diasEnEtapa: 12,
  fechaCreacion: new Date("2024-01-15"),
  valorAvaluo: "RD$ 4,500,000",
  cedula: "001-1234567-8",
  telefono: "(809) 555-1234",
  email: "maria.gonzalez@email.com",
};

// Mapeo de status a departamento
const statusToDepartamento: Record<string, string> = {
  avaluos: "Avalúos",
  juridico: "Jurídico",
  control_interno: "Control Interno",
  revision_analisis: "Revisión y Análisis",
  administrativo: "Administrativo",
  despacho_ministro: "Despacho Ministro",
  financiero: "Financiero",
  contraloria: "Contraloría",
  uai: "UAI",
  tesoreria: "Tesorería",
  pagos: "Pagos",
  completado: "Completado",
};

const mockTimeline = [
  {
    id: "1",
    departamento: "Departamento de Avalúos",
    accion: "Valoración del inmueble completada y notificación al propietario enviada",
    fecha: new Date("2024-01-15T10:30:00"),
    responsable: "Leger Martínez",
    status: "completado" as const,
    documentos: ["Informe de Avalúo.pdf", "Ficha Catastral.pdf"],
  },
  {
    id: "2",
    departamento: "Departamento Jurídico",
    accion: "Revisión de legalidad del expediente en proceso",
    fecha: new Date("2024-01-20T14:15:00"),
    responsable: "Peña Conce",
    status: "en_proceso" as const,
  },
  {
    id: "3",
    departamento: "Control Interno",
    accion: "Verificación de cumplimiento normativo pendiente",
    fecha: new Date(),
    responsable: "Martina López",
    status: "pendiente" as const,
  },
];

export default function ExpedienteDetail() {
  const [, params] = useRoute("/expedientes/:id");
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const expedienteId = params?.id || "2024-001";
  
  // Estado para el expediente actual
  const [expediente, setExpediente] = useState(initialExpediente);
  const [timelineItems, setTimelineItems] = useState(mockTimeline);

  const handleExpedienteActualizado = (expedienteActualizado: any) => {
    console.log("Expediente actualizado:", expedienteActualizado);
    setExpediente(prev => ({
      ...prev,
      ...expedienteActualizado,
    }));
    toast({
      title: "Cambios Guardados",
      description: "El expediente ha sido actualizado correctamente.",
    });
  };

  const handleEtapaAvanzada = (newStatus: string, observaciones: string) => {
    console.log("Etapa avanzada a:", newStatus, "Observaciones:", observaciones);
    
    // Actualizar el expediente con el nuevo status y departamento
    const nuevoDepartamento = statusToDepartamento[newStatus] || newStatus;
    setExpediente(prev => ({
      ...prev,
      status: newStatus,
      departamento: nuevoDepartamento,
      diasEnEtapa: 0, // Reiniciar días en etapa
    }));

    // Agregar nuevo item al timeline
    const nuevoItem = {
      id: `timeline-${Date.now()}`,
      departamento: `Departamento ${nuevoDepartamento}`,
      accion: observaciones || `Expediente avanzado a ${nuevoDepartamento}`,
      fecha: new Date(),
      responsable: "Juan Díaz",
      status: "completado" as const,
      documentos: [],
    };

    setTimelineItems(prev => [nuevoItem, ...prev]);
    
    toast({
      title: "Etapa Avanzada",
      description: `El expediente ha sido movido a ${nuevoDepartamento}.`,
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setLocation("/")}
          data-testid="button-back"
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div className="flex-1">
          <div className="flex items-center gap-3 flex-wrap">
            <h1 className="text-2xl font-semibold">Expediente #{expedienteId}</h1>
            <StatusBadge status={expediente.status as any} />
          </div>
          <p className="text-muted-foreground mt-1">{expediente.propietario}</p>
        </div>
        <div className="flex gap-2">
          <EditarExpedienteDialog
            expediente={{
              id: expediente.id,
              propietario: expediente.propietario,
              cedula: expediente.cedula,
              telefono: expediente.telefono,
              email: expediente.email,
              direccion: expediente.direccion,
            }}
            onExpedienteActualizado={handleExpedienteActualizado}
          />
          <AvanzarEtapaDialog
            expedienteId={expedienteId}
            currentStatus={expediente.status as any}
            onEtapaAvanzada={handleEtapaAvanzada}
          />
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Departamento Actual
            </CardTitle>
            <FileText className="h-4 w-4 text-chart-1" />
          </CardHeader>
          <CardContent>
            <div className="text-xl font-semibold">{expediente.departamento}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Días en Etapa
            </CardTitle>
            <Calendar className="h-4 w-4 text-chart-3" />
          </CardHeader>
          <CardContent>
            <div className="text-xl font-semibold">{expediente.diasEnEtapa} días</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Valor Avalúo
            </CardTitle>
            <DollarSign className="h-4 w-4 text-chart-2" />
          </CardHeader>
          <CardContent>
            <div className="text-xl font-semibold text-primary">
              {expediente.valorAvaluo}
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="general" className="space-y-4">
        <TabsList>
          <TabsTrigger value="general" data-testid="tab-general">
            <User className="h-4 w-4 mr-2" />
            Información General
          </TabsTrigger>
          <TabsTrigger value="documentos" data-testid="tab-documentos">
            <FileText className="h-4 w-4 mr-2" />
            Documentos
          </TabsTrigger>
          <TabsTrigger value="trazabilidad" data-testid="tab-trazabilidad">
            <History className="h-4 w-4 mr-2" />
            Trazabilidad
          </TabsTrigger>
          <TabsTrigger value="avaluo" data-testid="tab-avaluo">
            <Scale className="h-4 w-4 mr-2" />
            Avalúo
          </TabsTrigger>
          <TabsTrigger value="finanzas" data-testid="tab-finanzas">
            <Wallet className="h-4 w-4 mr-2" />
            Finanzas
          </TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Datos del Propietario</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="text-sm font-medium text-muted-foreground">Nombre Completo</label>
                <p className="text-base mt-1">{expediente.propietario}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">Cédula</label>
                <p className="text-base mt-1">{expediente.cedula}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">Teléfono</label>
                <p className="text-base mt-1">{expediente.telefono}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">Email</label>
                <p className="text-base mt-1">{expediente.email}</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Datos del Inmueble</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium text-muted-foreground">Dirección</label>
                <div className="flex items-start gap-2 mt-1">
                  <MapPin className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <p className="text-base">{expediente.direccion}</p>
                </div>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Fecha de Creación</label>
                  <p className="text-base mt-1">
                    {format(expediente.fechaCreacion, "dd 'de' MMMM 'de' yyyy", { locale: es })}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Valor Avalúo</label>
                  <p className="text-base font-semibold text-primary mt-1">
                    {expediente.valorAvaluo}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="documentos" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Documentos del Expediente</CardTitle>
            </CardHeader>
            <CardContent>
              <DocumentUpload onUpload={(files) => console.log("Uploaded:", files)} />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="trazabilidad" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Historial del Expediente</CardTitle>
            </CardHeader>
            <CardContent>
              <ExpedienteTimeline items={timelineItems} />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="avaluo" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Información de Avalúo</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Valor Terreno</label>
                  <p className="text-lg font-semibold mt-1">RD$ 2,800,000</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Valor Mejoras</label>
                  <p className="text-lg font-semibold mt-1">RD$ 1,700,000</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Valor Total</label>
                  <p className="text-lg font-semibold text-primary mt-1">{expediente.valorAvaluo}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Estado Avalúo</label>
                  <p className="text-lg font-semibold mt-1">Aprobado</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="finanzas" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Información Financiera</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Monto Aprobado</label>
                  <p className="text-lg font-semibold mt-1">{expediente.valorAvaluo}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Estado de Pago</label>
                  <p className="text-lg font-semibold mt-1">Pendiente</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Fecha Programada</label>
                  <p className="text-lg font-semibold mt-1">-</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Forma de Pago</label>
                  <p className="text-lg font-semibold mt-1">Cheque</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
