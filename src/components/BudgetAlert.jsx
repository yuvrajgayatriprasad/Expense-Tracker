import { AlertTriangle, CheckCircle2, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { Progress } from "@/components/ui/progress";

export function BudgetAlert({ spent, budget, percentage, isOver, isNear }) {
    const status = isOver ? "over" : isNear ? "warning" : "good";

    return (
        <div
            className={cn(
                "glass-card rounded-xl p-5 animate-fade-in border",
                status === "over" && "border-destructive/30",
                status === "warning" && "border-warning/30",
                status === "good" && "border-success/30"
            )}
        >
            <div className="flex items-center gap-3 mb-3">
                {status === "over" && <XCircle className="h-5 w-5 text-destructive" />}
                {status === "warning" && <AlertTriangle className="h-5 w-5 text-warning" />}
                {status === "good" && <CheckCircle2 className="h-5 w-5 text-success" />}
                <h3 className="text-lg font-semibold">Monthly Budget</h3>
            </div>
            <div className="flex justify-between text-sm mb-2">
                <span className="text-muted-foreground">
                    ₹{spent.toFixed(2)} of ₹{budget.toFixed(0)}
                </span>
                <span className={cn(
                    "font-mono font-semibold",
                    status === "over" && "text-destructive",
                    status === "warning" && "text-warning",
                    status === "good" && "text-success"
                )}>
                    {Math.min(percentage, 100).toFixed(0)}%
                </span>
            </div>
            <Progress
                value={Math.min(percentage, 100)}
                className={cn(
                    "h-2.5",
                    status === "over" && "[&>div]:bg-destructive",
                    status === "warning" && "[&>div]:bg-warning",
                    status === "good" && "[&>div]:bg-success"
                )}
            />
            {isOver && (
                <p className="text-xs text-destructive mt-2 font-medium">
                    ⚠️ You've exceeded your budget by ₹{(spent - budget).toFixed(2)}
                </p>
            )}
            {isNear && (
                <p className="text-xs text-warning mt-2 font-medium">
                    ⚡ You're approaching your budget limit
                </p>
            )}
        </div>
    );
}
