import { Building2 } from "lucide-react";
export function AuthHeader() {
  return (
    <div className="text-center mb-3">
      <div className="inline-flex items-center gap-3 mb-3">
        <div className="w-12 h-12 bg-primary text-primary-foreground rounded-lg flex items-center justify-center">
          <Building2 size={24} />
        </div>
        <h1 className="text-2xl">InvestHub</h1>
      </div>
      <p className="text-muted-foreground">Система анализа бюджета</p>
    </div>
  );
}
