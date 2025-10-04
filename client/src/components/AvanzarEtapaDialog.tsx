import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ArrowRight, CheckCircle2, FileText } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { StatusBadge } from "./StatusBadge";
import { DocumentUpload } from "./DocumentUpload";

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

interface AvanzarEtapaDialogProps {
  expedienteId: string;
  currentStatus: StatusType;
  onEtapaAvanzada?: (newStatus: StatusType, observaciones: string) => void;
  trigger?: React.ReactNode;
}

const workflowStages: Record<StatusType, { next: StatusType | null; label: string }> = {
  avaluos: { next: "juridico", label: "Jurídico" },
  juridico: { next: "control_interno", label: "Control Interno" },
  control_interno: { next: "revision_analisis", label: "Revisión y Análisis" },
  revision_analisis: { next: "administrativo", label: "Administrativo" },
  administrativo: { next: "despacho_ministro", label: "Despacho Ministro" },
  despacho_ministro: { next: "financiero", label: "Financiero" },
  financiero: { next: "contraloria", label: "Contraloría" },
  contraloria: { next: "uai", label: "UAI" },
  uai: { next: "tesoreria", label: "Tesorería" },
  tesoreria: { next: "pagos", label: "Pagos" },
  pagos: { next: "completado", label: "Completado" },
  completado: { next: null, label: "" },
};

export function AvanzarEtapaDialog({
  expedienteId,
  currentStatus,
  onEtapaAvanzada,
  trigger,
}: AvanzarEtapaDialogProps) {
  const [open, setOpen] = useState(false);
  const { toast } = useToast();
  const [observaciones, setObservaciones] = useState("");
  const [accion, setAccion] = useState("");
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);

  const nextStage = workflowStages[currentStatus]?.next;
  const isCompleted = currentStatus === "completado";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!nextStage) {
      toast({
        title: "Error",
        description: "Este expediente ya está completado.",
        variant: "destructive",
      });
      return;
    }

    if (!accion.trim()) {
      toast({
        title: "Error de Validación",
        description: "Por favor describe la acción realizada.",
        variant: "destructive",
      });
      return;
    }

    console.log("Avanzar expediente:", {
      expedienteId,
      fromStatus: currentStatus,
      toStatus: nextStage,
      accion,
      observaciones,
      documentos: uploadedFiles.map(f => f.name),
    });

    toast({
      title: "Etapa Avanzada",
      description: `El expediente ha sido enviado a ${workflowStages[currentStatus].label}.`,
    });

    onEtapaAvanzada?.(nextStage, observaciones);
    setOpen(false);
    setObservaciones("");
    setAccion("");
    setUploadedFiles([]);
  };

  const handleFileUpload = (files: File[]) => {
    setUploadedFiles(files);
  };

  if (isCompleted) {
    return (
      <Button disabled variant="outline" data-testid="button-completado">
        <CheckCircle2 className="h-4 w-4 mr-2" />
        Completado
      </Button>
    );
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger || (
          <Button data-testid="button-avanzar-etapa">
            <ArrowRight className="h-4 w-4 mr-2" />
            Avanzar Etapa
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Avanzar Expediente #{expedienteId}</DialogTitle>
          <DialogDescription>
            Completa la información necesaria para enviar el expediente a la siguiente etapa.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="flex items-center justify-center gap-4 py-4">
            <StatusBadge status={currentStatus} />
            <ArrowRight className="h-5 w-5 text-muted-foreground" />
            {nextStage && <StatusBadge status={nextStage} />}
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="accion-select">
                Acción Realizada <span className="text-destructive">*</span>
              </Label>
              <Select value={accion} onValueChange={setAccion} required>
                <SelectTrigger id="accion-select" data-testid="select-accion">
                  <SelectValue placeholder="Selecciona la acción realizada" />
                </SelectTrigger>
                <SelectContent>
                  {currentStatus === "avaluos" && (
                    <>
                      <SelectItem value="valoracion_completada">Valoración del inmueble completada</SelectItem>
                      <SelectItem value="notificacion_enviada">Notificación al propietario enviada</SelectItem>
                      <SelectItem value="informe_avaluo">Informe de avalúo preparado</SelectItem>
                    </>
                  )}
                  {currentStatus === "juridico" && (
                    <>
                      <SelectItem value="revision_legal">Revisión de legalidad completada</SelectItem>
                      <SelectItem value="contrato_revisado">Contrato revisado y aprobado</SelectItem>
                      <SelectItem value="documentacion_legal">Documentación legal verificada</SelectItem>
                    </>
                  )}
                  {currentStatus === "control_interno" && (
                    <>
                      <SelectItem value="cumplimiento_verificado">Cumplimiento normativo verificado</SelectItem>
                      <SelectItem value="documentacion_completa">Documentación completa y conforme</SelectItem>
                    </>
                  )}
                  {currentStatus === "revision_analisis" && (
                    <>
                      <SelectItem value="analisis_tecnico">Análisis técnico completado</SelectItem>
                      <SelectItem value="informe_favorable">Informe favorable emitido</SelectItem>
                    </>
                  )}
                  {currentStatus === "administrativo" && (
                    <>
                      <SelectItem value="validacion_admin">Validación administrativa completada</SelectItem>
                      <SelectItem value="autorizacion_enviada">Autorización enviada</SelectItem>
                    </>
                  )}
                  {currentStatus === "despacho_ministro" && (
                    <>
                      <SelectItem value="autorizacion_firmada">Autorización firmada por el Ministro</SelectItem>
                    </>
                  )}
                  {currentStatus === "financiero" && (
                    <>
                      <SelectItem value="pago_programado">Pago programado</SelectItem>
                      <SelectItem value="libramiento_elaborado">Libramiento de pago elaborado</SelectItem>
                      <SelectItem value="documentacion_financiera">Documentación financiera preparada</SelectItem>
                    </>
                  )}
                  {currentStatus === "contraloria" && (
                    <>
                      <SelectItem value="contrato_certificado">Contrato certificado</SelectItem>
                      <SelectItem value="expediente_certificado">Expediente certificado y devuelto</SelectItem>
                    </>
                  )}
                  {currentStatus === "uai" && (
                    <>
                      <SelectItem value="libramiento_validado">Libramiento validado</SelectItem>
                    </>
                  )}
                  {currentStatus === "tesoreria" && (
                    <>
                      <SelectItem value="cheque_emitido">Cheque emitido al beneficiario</SelectItem>
                    </>
                  )}
                  {currentStatus === "pagos" && (
                    <>
                      <SelectItem value="pago_entregado">Pago entregado al beneficiario</SelectItem>
                      <SelectItem value="recibo_obtenido">Recibo de pago obtenido</SelectItem>
                    </>
                  )}
                  <SelectItem value="otra">Otra acción</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="observaciones-avance">Observaciones</Label>
              <Textarea
                id="observaciones-avance"
                value={observaciones}
                onChange={(e) => setObservaciones(e.target.value)}
                placeholder="Añade comentarios adicionales sobre el proceso..."
                rows={4}
                data-testid="input-observaciones-avance"
              />
            </div>

            <div className="space-y-2">
              <Label>
                <FileText className="h-4 w-4 inline mr-2" />
                Documentos de Soporte
              </Label>
              <DocumentUpload onUpload={handleFileUpload} maxFiles={3} />
            </div>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              data-testid="button-cancelar-avance"
            >
              Cancelar
            </Button>
            <Button type="submit" data-testid="button-confirmar-avance">
              <ArrowRight className="h-4 w-4 mr-2" />
              Confirmar Avance
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
