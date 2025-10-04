import { EditarExpedienteDialog } from "../EditarExpedienteDialog";

export default function EditarExpedienteDialogExample() {
  const mockExpediente = {
    id: "2024-001",
    propietario: "María González Pérez",
    cedula: "001-1234567-8",
    telefono: "(809) 555-1234",
    email: "maria.gonzalez@email.com",
    direccion: "Av. 27 de Febrero #123, Santo Domingo Este",
    provincia: "santo_domingo",
    municipio: "Santo Domingo Este",
    sector: "Los Mina",
    tipoInmueble: "residencial",
    observaciones: "Propiedad en buen estado",
  };

  return (
    <div className="p-6 flex items-center justify-center">
      <EditarExpedienteDialog
        expediente={mockExpediente}
        onExpedienteActualizado={(exp) => console.log("Actualizado:", exp)}
      />
    </div>
  );
}
