import { ExpedienteTimeline } from "../ExpedienteTimeline";

export default function ExpedienteTimelineExample() {
  const items = [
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

  return (
    <div className="p-6 max-w-2xl">
      <ExpedienteTimeline items={items} />
    </div>
  );
}
