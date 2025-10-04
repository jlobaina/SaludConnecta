import { useState, useEffect } from "react";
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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Pencil } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface ExpedienteData {
  id: string;
  propietario: string;
  cedula: string;
  telefono: string;
  email: string;
  direccion: string;
  provincia?: string;
  municipio?: string;
  sector?: string;
  tipoInmueble?: string;
  observaciones?: string;
}

interface EditarExpedienteDialogProps {
  expediente: ExpedienteData;
  onExpedienteActualizado?: (expediente: ExpedienteData) => void;
  trigger?: React.ReactNode;
}

export function EditarExpedienteDialog({ 
  expediente, 
  onExpedienteActualizado,
  trigger 
}: EditarExpedienteDialogProps) {
  const [open, setOpen] = useState(false);
  const { toast } = useToast();
  const [formData, setFormData] = useState<ExpedienteData>(expediente);

  useEffect(() => {
    setFormData(expediente);
  }, [expediente]);

  const handleChange = (field: keyof ExpedienteData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.propietario || !formData.cedula || !formData.direccion) {
      toast({
        title: "Error de Validación",
        description: "Por favor completa todos los campos requeridos.",
        variant: "destructive",
      });
      return;
    }

    console.log("Expediente actualizado:", formData);
    
    toast({
      title: "Expediente Actualizado",
      description: "Los cambios han sido guardados exitosamente.",
    });

    onExpedienteActualizado?.(formData);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger || (
          <Button variant="outline" data-testid="button-editar">
            <Pencil className="h-4 w-4 mr-2" />
            Editar
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Editar Expediente #{expediente.id}</DialogTitle>
          <DialogDescription>
            Actualiza la información del propietario y el inmueble.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4">
            <h3 className="font-semibold text-sm">Datos del Propietario</h3>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="edit-propietario">
                  Nombre Completo <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="edit-propietario"
                  value={formData.propietario}
                  onChange={(e) => handleChange("propietario", e.target.value)}
                  placeholder="Ej: María González Pérez"
                  data-testid="input-edit-propietario"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="edit-cedula">
                  Cédula de Identidad <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="edit-cedula"
                  value={formData.cedula}
                  onChange={(e) => handleChange("cedula", e.target.value)}
                  placeholder="001-1234567-8"
                  data-testid="input-edit-cedula"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="edit-telefono">Teléfono</Label>
                <Input
                  id="edit-telefono"
                  type="tel"
                  value={formData.telefono}
                  onChange={(e) => handleChange("telefono", e.target.value)}
                  placeholder="(809) 555-1234"
                  data-testid="input-edit-telefono"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="edit-email">Correo Electrónico</Label>
                <Input
                  id="edit-email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                  placeholder="ejemplo@email.com"
                  data-testid="input-edit-email"
                />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-sm">Datos del Inmueble</h3>
            <div className="space-y-2">
              <Label htmlFor="edit-direccion">
                Dirección Completa <span className="text-destructive">*</span>
              </Label>
              <Textarea
                id="edit-direccion"
                value={formData.direccion}
                onChange={(e) => handleChange("direccion", e.target.value)}
                placeholder="Av. 27 de Febrero #123, Santo Domingo Este"
                rows={2}
                data-testid="input-edit-direccion"
                required
              />
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <div className="space-y-2">
                <Label htmlFor="edit-provincia">Provincia</Label>
                <Select
                  value={formData.provincia}
                  onValueChange={(value) => handleChange("provincia", value)}
                >
                  <SelectTrigger id="edit-provincia" data-testid="select-edit-provincia">
                    <SelectValue placeholder="Seleccionar" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="santo_domingo">Santo Domingo</SelectItem>
                    <SelectItem value="distrito_nacional">Distrito Nacional</SelectItem>
                    <SelectItem value="santiago">Santiago</SelectItem>
                    <SelectItem value="la_vega">La Vega</SelectItem>
                    <SelectItem value="puerto_plata">Puerto Plata</SelectItem>
                    <SelectItem value="san_cristobal">San Cristóbal</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="edit-municipio">Municipio</Label>
                <Input
                  id="edit-municipio"
                  value={formData.municipio || ""}
                  onChange={(e) => handleChange("municipio", e.target.value)}
                  placeholder="Ej: Santo Domingo Este"
                  data-testid="input-edit-municipio"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="edit-sector">Sector</Label>
                <Input
                  id="edit-sector"
                  value={formData.sector || ""}
                  onChange={(e) => handleChange("sector", e.target.value)}
                  placeholder="Ej: Los Mina"
                  data-testid="input-edit-sector"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-tipoInmueble">Tipo de Inmueble</Label>
              <Select
                value={formData.tipoInmueble}
                onValueChange={(value) => handleChange("tipoInmueble", value)}
              >
                <SelectTrigger id="edit-tipoInmueble" data-testid="select-edit-tipo-inmueble">
                  <SelectValue placeholder="Seleccionar tipo" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="residencial">Residencial</SelectItem>
                  <SelectItem value="comercial">Comercial</SelectItem>
                  <SelectItem value="terreno">Terreno</SelectItem>
                  <SelectItem value="mixto">Mixto</SelectItem>
                  <SelectItem value="industrial">Industrial</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-observaciones">Observaciones</Label>
              <Textarea
                id="edit-observaciones"
                value={formData.observaciones || ""}
                onChange={(e) => handleChange("observaciones", e.target.value)}
                placeholder="Información adicional relevante..."
                rows={3}
                data-testid="input-edit-observaciones"
              />
            </div>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              data-testid="button-cancelar-edicion"
            >
              Cancelar
            </Button>
            <Button type="submit" data-testid="button-guardar-cambios">
              Guardar Cambios
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
