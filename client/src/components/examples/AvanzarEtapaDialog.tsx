import { AvanzarEtapaDialog } from "../AvanzarEtapaDialog";

export default function AvanzarEtapaDialogExample() {
  return (
    <div className="p-6 space-y-4">
      <div className="flex gap-3 flex-wrap">
        <AvanzarEtapaDialog
          expedienteId="2024-001"
          currentStatus="avaluos"
          onEtapaAvanzada={(status, obs) => console.log("Avanzado a:", status, obs)}
        />
        
        <AvanzarEtapaDialog
          expedienteId="2024-002"
          currentStatus="juridico"
          onEtapaAvanzada={(status, obs) => console.log("Avanzado a:", status, obs)}
        />
        
        <AvanzarEtapaDialog
          expedienteId="2024-003"
          currentStatus="completado"
          onEtapaAvanzada={(status, obs) => console.log("Avanzado a:", status, obs)}
        />
      </div>
    </div>
  );
}
