import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "../AppSidebar";

export default function AppSidebarExample() {
  const style = {
    "--sidebar-width": "16rem",
  };

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-[600px] w-full border rounded-md overflow-hidden">
        <AppSidebar />
        <div className="flex-1 p-6 bg-background">
          <h2 className="text-2xl font-semibold mb-4">Contenido Principal</h2>
          <p className="text-muted-foreground">
            El sidebar aparece a la izquierda con navegación completa.
          </p>
        </div>
      </div>
    </SidebarProvider>
  );
}
