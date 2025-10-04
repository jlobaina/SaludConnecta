import { ExpedienteCard } from "../ExpedienteCard";

export default function ExpedienteCardExample() {
  const expediente = {
    id: "2024-001",
    propietario: "María González Pérez",
    direccion: "Av. 27 de Febrero, Santo Domingo Este",
    status: "avaluos",
    departamento: "Avalúos",
    diasEnEtapa: 12,
    fechaCreacion: new Date("2024-01-15"),
    valorAvaluo: "RD$ 4,500,000",
  };

  return (
    <div className="p-6 max-w-md">
      <ExpedienteCard 
        expediente={expediente} 
        onView={(id) => console.log('View expediente:', id)} 
      />
    </div>
  );
}
