import { ExpedienteTable } from "../ExpedienteTable";

export default function ExpedienteTableExample() {
  const expedientes = [
    {
      id: "2024-001",
      propietario: "María González",
      direccion: "Av. 27 de Febrero, Santo Domingo",
      status: "avaluos",
      departamento: "Avalúos",
      diasEnEtapa: 12,
      fechaCreacion: new Date("2024-01-15"),
      valorAvaluo: "RD$ 4,500,000",
    },
    {
      id: "2024-002",
      propietario: "Carlos Rodríguez",
      direccion: "Calle Principal #45, Santiago",
      status: "juridico",
      departamento: "Jurídico",
      diasEnEtapa: 8,
      fechaCreacion: new Date("2024-01-20"),
    },
    {
      id: "2024-003",
      propietario: "Ana Martínez",
      direccion: "Av. Independencia, La Vega",
      status: "completado",
      departamento: "Archivo",
      diasEnEtapa: 0,
      fechaCreacion: new Date("2023-12-10"),
      valorAvaluo: "RD$ 3,200,000",
    },
  ];

  return (
    <div className="p-6">
      <ExpedienteTable
        expedientes={expedientes}
        onView={(id) => console.log("View expediente:", id)}
        onSort={(field) => console.log("Sort by:", field)}
      />
    </div>
  );
}
