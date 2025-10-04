import { NuevoExpedienteDialog } from "../NuevoExpedienteDialog";

export default function NuevoExpedienteDialogExample() {
  return (
    <div className="p-6 flex items-center justify-center">
      <NuevoExpedienteDialog
        onExpedienteCreado={(expediente) =>
          console.log("Expediente creado:", expediente)
        }
      />
    </div>
  );
}
