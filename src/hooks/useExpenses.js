import { useState, useCallback, useMemo } from "react";
import { generateSampleExpenses } from "@/lib/expense-data";

export function useExpenses() {
    const [expenses, setExpenses] = useState(() => generateSampleExpenses());
    const [monthlyBudget, setMonthlyBudget] = useState(50000);

    const addExpense = useCallback((expense) => {
        setExpenses((prev) =>
            [{ ...expense, id: crypto.randomUUID() }, ...prev].sort(
                (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
            )
        );
    }, []);

    const deleteExpense = useCallback((id) => {
        setExpenses((prev) => prev.filter((e) => e.id !== id));
    }, []);

    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    const monthlyExpenses = useMemo(
        () =>
            expenses.filter((e) => {
                const d = new Date(e.date);
                return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
            }),
        [expenses, currentMonth, currentYear]
    );

    const totalThisMonth = useMemo(
        () => monthlyExpenses.reduce((sum, e) => sum + e.amount, 0),
        [monthlyExpenses]
    );

    const budgetPercentage = (totalThisMonth / monthlyBudget) * 100;
    const isOverBudget = totalThisMonth > monthlyBudget;
    const isNearBudget = budgetPercentage >= 80 && !isOverBudget;

    const categoryBreakdown = useMemo(() => {
        const map = {};
        monthlyExpenses.forEach((e) => {
            map[e.category] = (map[e.category] || 0) + e.amount;
        });
        return Object.entries(map)
            .map(([name, value]) => ({ name, value: Math.round(value * 100) / 100 }))
            .sort((a, b) => b.value - a.value);
    }, [monthlyExpenses]);

    const dailySpending = useMemo(() => {
        const map = {};
        const last30 = new Date();
        last30.setDate(last30.getDate() - 29);

        for (let i = 0; i < 30; i++) {
            const d = new Date(last30);
            d.setDate(d.getDate() + i);
            map[d.toISOString().slice(0, 10)] = 0;
        }

        expenses.forEach((e) => {
            const key = e.date.slice(0, 10);
            if (map[key] !== undefined) {
                map[key] += e.amount;
            }
        });

        return Object.entries(map).map(([date, amount]) => ({
            date: new Date(date).toLocaleDateString("en-IN", { month: "short", day: "numeric" }),
            amount: Math.round(amount * 100) / 100,
        }));
    }, [expenses]);

    const avgDaily = totalThisMonth / (now.getDate() || 1);

    return {
        expenses,
        monthlyExpenses,
        totalThisMonth,
        monthlyBudget,
        setMonthlyBudget,
        budgetPercentage,
        isOverBudget,
        isNearBudget,
        categoryBreakdown,
        dailySpending,
        avgDaily,
        addExpense,
        deleteExpense,
    };
}
