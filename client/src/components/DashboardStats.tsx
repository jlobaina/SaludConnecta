import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Clock, CheckCircle2, TrendingUp } from "lucide-react";

interface DashboardStatsProps {
  stats: {
    total: number;
    pending: number;
    completed: number;
    avgDays: number;
  };
}

export function DashboardStats({ stats }: DashboardStatsProps) {
  const cards = [
    {
      title: "Total Expedientes",
      value: stats.total,
      icon: FileText,
      color: "text-chart-1",
    },
    {
      title: "Pendientes",
      value: stats.pending,
      icon: Clock,
      color: "text-chart-3",
    },
    {
      title: "Completados",
      value: stats.completed,
      icon: CheckCircle2,
      color: "text-chart-2",
    },
    {
      title: "Promedio Días",
      value: stats.avgDays,
      icon: TrendingUp,
      color: "text-chart-4",
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <Card key={card.title} data-testid={`card-stat-${card.title.toLowerCase().replace(/\s+/g, '-')}`}>
            <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {card.title}
              </CardTitle>
              <Icon className={`h-4 w-4 ${card.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-semibold" data-testid={`text-${card.title.toLowerCase().replace(/\s+/g, '-')}`}>{card.value}</div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
