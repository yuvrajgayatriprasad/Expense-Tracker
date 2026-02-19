import { IndianRupee, TrendingDown, Calendar, Download, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useExpenses } from "@/hooks/useExpenses";
import { StatCard } from "@/components/StatCard";
import { AddExpenseDialog } from "@/components/AddExpenseDialog";
import { SpendingChart } from "@/components/SpendingChart";
import { CategoryChart } from "@/components/CategoryChart";
import { BudgetAlert } from "@/components/BudgetAlert";
import { ExpenseList } from "@/components/ExpenseList";
import { exportToCSV } from "@/lib/expense-data";
import { useNavigate } from "react-router-dom";

const Index = () => {
    const navigate = useNavigate();
    const {
        expenses,
        monthlyExpenses,
        totalThisMonth,
        monthlyBudget,
        budgetPercentage,
        isOverBudget,
        isNearBudget,
        categoryBreakdown,
        dailySpending,
        avgDaily,
        addExpense,
        deleteExpense,
    } = useExpenses();

    const now = new Date();
    const monthName = now.toLocaleDateString("en-IN", { month: "long", year: "numeric" });

    return (
        <div className="min-h-screen bg-background">
            {/* Header */}
            <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-10">
                <div className="container max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
                    <div>
                        <h1 className="text-xl font-bold tracking-tight flex items-center gap-2">
                            <span className="inline-block bg-primary text-primary-foreground rounded-lg p-1.5">
                                <IndianRupee className="h-4 w-4" />
                            </span>
                            ExpenseIQ
                        </h1>
                        <p className="text-xs text-muted-foreground mt-0.5">{monthName}</p>
                    </div>
                    <div className="flex items-center gap-2">
                        <Button
                            variant="outline"
                            size="sm"
                            className="gap-1.5 text-xs"
                            onClick={() => exportToCSV(expenses)}
                        >
                            <Download className="h-3.5 w-3.5" />
                            Export CSV
                        </Button>
                        <AddExpenseDialog onAdd={addExpense} />
                        <Button
                            variant="ghost"
                            size="sm"
                            className="gap-1.5 text-xs text-muted-foreground hover:text-destructive"
                            onClick={() => navigate("/login")}
                        >
                            <LogOut className="h-3.5 w-3.5" />
                            Logout
                        </Button>
                    </div>
                </div>
            </header>

            {/* Main content */}
            <main className="container max-w-6xl mx-auto px-4 py-6 space-y-6">
                {/* Stats Row */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <StatCard
                        title="Spent This Month"
                        value={`₹${totalThisMonth.toFixed(2)}`}
                        subtitle={`${monthlyExpenses.length} transactions`}
                        icon={<IndianRupee className="h-5 w-5" />}
                        variant={isOverBudget ? "danger" : "primary"}
                    />
                    <StatCard
                        title="Daily Average"
                        value={`₹${avgDaily.toFixed(2)}`}
                        subtitle="Per day this month"
                        icon={<TrendingDown className="h-5 w-5" />}
                    />
                    <StatCard
                        title="Remaining Budget"
                        value={`₹${Math.max(0, monthlyBudget - totalThisMonth).toFixed(2)}`}
                        subtitle={`of ₹${monthlyBudget} budget`}
                        icon={<Calendar className="h-5 w-5" />}
                        variant={isOverBudget ? "danger" : isNearBudget ? "warning" : "default"}
                    />
                </div>

                {/* Budget Alert */}
                <BudgetAlert
                    spent={totalThisMonth}
                    budget={monthlyBudget}
                    percentage={budgetPercentage}
                    isOver={isOverBudget}
                    isNear={isNearBudget}
                />

                {/* Charts Row */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <SpendingChart data={dailySpending} />
                    <CategoryChart data={categoryBreakdown} />
                </div>

                {/* Expense List */}
                <ExpenseList expenses={expenses} onDelete={deleteExpense} />
            </main>
        </div>
    );
};

export default Index;
