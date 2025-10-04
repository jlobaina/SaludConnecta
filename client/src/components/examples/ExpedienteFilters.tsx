import { useState } from "react";
import { ExpedienteFilters } from "../ExpedienteFilters";

export default function ExpedienteFiltersExample() {
  const [searchTerm, setSearchTerm] = useState("");
  const [departamento, setDepartamento] = useState("todos");
  const [status, setStatus] = useState("todos");

  const handleClear = () => {
    setSearchTerm("");
    setDepartamento("todos");
    setStatus("todos");
    console.log("Filters cleared");
  };

  return (
    <div className="p-6">
      <ExpedienteFilters
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        selectedDepartamento={departamento}
        onDepartamentoChange={setDepartamento}
        selectedStatus={status}
        onStatusChange={setStatus}
        onClearFilters={handleClear}
      />
    </div>
  );
}
