import { StatusBadge } from "../StatusBadge";

export default function StatusBadgeExample() {
  return (
    <div className="flex flex-wrap gap-3 p-6">
      <StatusBadge status="avaluos" />
      <StatusBadge status="juridico" />
      <StatusBadge status="control_interno" />
      <StatusBadge status="revision_analisis" />
      <StatusBadge status="administrativo" />
      <StatusBadge status="despacho_ministro" />
      <StatusBadge status="financiero" />
      <StatusBadge status="contraloria" />
      <StatusBadge status="completado" />
    </div>
  );
}
