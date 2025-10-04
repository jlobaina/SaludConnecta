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
import { Plus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface NuevoExpedienteDialogProps {
  onExpedienteCreado?: (expediente: any) => void;
}

export function NuevoExpedienteDialog({ onExpedienteCreado }: NuevoExpedienteDialogProps) {
  const [open, setOpen] = useState(false);
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    propietario: "",
    cedula: "",
    telefono: "",
    email: "",
    direccion: "",
    provincia: "",
    municipio: "",
    sector: "",
    tipoInmueble: "",
    observaciones: "",
  });

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validación básica
    if (!formData.propietario || !formData.cedula || !formData.direccion) {
      toast({
        title: "Error de Validación",
        description: "Por favor completa todos los campos requeridos.",
        variant: "destructive",
      });
      return;
    }

    console.log("Nuevo expediente:", formData);
    
    toast({
      title: "Expediente Creado",
      description: "El expediente ha sido creado exitosamente.",
    });

    onExpedienteCreado?.(formData);
    setOpen(false);
    
    // Resetear formulario
    setFormData({
      propietario: "",
      cedula: "",
      telefono: "",
      email: "",
      direccion: "",
      provincia: "",
      municipio: "",
      sector: "",
      tipoInmueble: "",
      observaciones: "",
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button data-testid="button-nuevo-expediente">
          <Plus className="h-4 w-4 mr-2" />
          Nuevo Expediente
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Crear Nuevo Expediente</DialogTitle>
          <DialogDescription>
            Completa la información del propietario y el inmueble para crear un nuevo expediente de expropiación.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4">
            <h3 className="font-semibold text-sm">Datos del Propietario</h3>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="propietario">
                  Nombre Completo <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="propietario"
                  value={formData.propietario}
                  onChange={(e) => handleChange("propietario", e.target.value)}
                  placeholder="Ej: María González Pérez"
                  data-testid="input-propietario"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="cedula">
                  Cédula de Identidad <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="cedula"
                  value={formData.cedula}
                  onChange={(e) => handleChange("cedula", e.target.value)}
                  placeholder="001-1234567-8"
                  data-testid="input-cedula"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="telefono">Teléfono</Label>
                <Input
                  id="telefono"
                  type="tel"
                  value={formData.telefono}
                  onChange={(e) => handleChange("telefono", e.target.value)}
                  placeholder="(809) 555-1234"
                  data-testid="input-telefono"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Correo Electrónico</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                  placeholder="ejemplo@email.com"
                  data-testid="input-email"
                />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-sm">Datos del Inmueble</h3>
            <div className="space-y-2">
              <Label htmlFor="direccion">
                Dirección Completa <span className="text-destructive">*</span>
              </Label>
              <Textarea
                id="direccion"
                value={formData.direccion}
                onChange={(e) => handleChange("direccion", e.target.value)}
                placeholder="Av. 27 de Febrero #123, Santo Domingo Este"
                rows={2}
                data-testid="input-direccion"
                required
              />
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <div className="space-y-2">
                <Label htmlFor="provincia">Provincia</Label>
                <Select
                  value={formData.provincia}
                  onValueChange={(value) => handleChange("provincia", value)}
                >
                  <SelectTrigger id="provincia" data-testid="select-provincia">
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
                <Label htmlFor="municipio">Municipio</Label>
                <Input
                  id="municipio"
                  value={formData.municipio}
                  onChange={(e) => handleChange("municipio", e.target.value)}
                  placeholder="Ej: Santo Domingo Este"
                  data-testid="input-municipio"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="sector">Sector</Label>
                <Input
                  id="sector"
                  value={formData.sector}
                  onChange={(e) => handleChange("sector", e.target.value)}
                  placeholder="Ej: Los Mina"
                  data-testid="input-sector"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="tipoInmueble">Tipo de Inmueble</Label>
              <Select
                value={formData.tipoInmueble}
                onValueChange={(value) => handleChange("tipoInmueble", value)}
              >
                <SelectTrigger id="tipoInmueble" data-testid="select-tipo-inmueble">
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
              <Label htmlFor="observaciones">Observaciones</Label>
              <Textarea
                id="observaciones"
                value={formData.observaciones}
                onChange={(e) => handleChange("observaciones", e.target.value)}
                placeholder="Información adicional relevante..."
                rows={3}
                data-testid="input-observaciones"
              />
            </div>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              data-testid="button-cancelar"
            >
              Cancelar
            </Button>
            <Button type="submit" data-testid="button-crear-expediente">
              Crear Expediente
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
