import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Bell } from "lucide-react";
import { AiRecommendations } from "@/components/ai-recommendations";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back, Alex!</p>
      </div>
      
      <Alert className="bg-primary/10 border-primary/20">
        <Bell className="h-4 w-4 text-primary" />
        <AlertTitle className="text-primary">Enrollment is Open!</AlertTitle>
        <AlertDescription>
          The enrollment period for the next semester ends on August 31st. Make sure to select your courses.
        </AlertDescription>
      </Alert>

      <AiRecommendations />
    </div>
  );
}
