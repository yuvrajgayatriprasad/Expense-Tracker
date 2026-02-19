import { CATEGORY_ICONS } from "@/lib/expense-data";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ExpenseList({ expenses, onDelete }) {
    return (
        <div className="glass-card rounded-xl border border-border animate-fade-in">
            <div className="p-5 border-b border-border">
                <h3 className="text-lg font-semibold">Recent Expenses</h3>
            </div>
            <div className="divide-y divide-border max-h-[400px] overflow-y-auto">
                {expenses.length === 0 ? (
                    <div className="p-8 text-center text-muted-foreground">
                        No expenses yet. Add your first one!
                    </div>
                ) : (
                    expenses.slice(0, 15).map((expense) => (
                        <div
                            key={expense.id}
                            className="flex items-center justify-between px-5 py-3 hover:bg-muted/50 transition-colors group"
                        >
                            <div className="flex items-center gap-3">
                                <span className="text-xl">{CATEGORY_ICONS[expense.category] || "📌"}</span>
                                <div>
                                    <p className="font-medium text-sm">{expense.description}</p>
                                    <p className="text-xs text-muted-foreground">
                                        {expense.category} · {new Date(expense.date).toLocaleDateString("en-IN", { month: "short", day: "numeric" })}
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="font-mono font-semibold text-sm">
                                    -₹{expense.amount.toFixed(2)}
                                </span>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-7 w-7 opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-destructive"
                                    onClick={() => onDelete(expense.id)}
                                >
                                    <Trash2 className="h-3.5 w-3.5" />
                                </Button>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
