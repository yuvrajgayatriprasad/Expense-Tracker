export const CATEGORIES = [
    "Food & Dining",
    "Transportation",
    "Shopping",
    "Entertainment",
    "Bills & Utilities",
    "Health",
    "Education",
    "Travel",
    "Other",
];

export const CATEGORY_COLORS = {
    "Food & Dining": "hsl(var(--chart-1))",
    Transportation: "hsl(var(--chart-2))",
    Shopping: "hsl(var(--chart-3))",
    Entertainment: "hsl(var(--chart-4))",
    "Bills & Utilities": "hsl(var(--chart-5))",
    Health: "hsl(var(--success))",
    Education: "hsl(200, 70%, 50%)",
    Travel: "hsl(280, 60%, 55%)",
    Other: "hsl(var(--muted-foreground))",
};

export const CATEGORY_ICONS = {
    "Food & Dining": "🍔",
    Transportation: "🚗",
    Shopping: "🛍️",
    Entertainment: "🎬",
    "Bills & Utilities": "💡",
    Health: "💊",
    Education: "📚",
    Travel: "✈️",
    Other: "📌",
};

// Generate sample data with Indian Rupee amounts
export function generateSampleExpenses() {
    const now = new Date();
    const expenses = [];
    const descriptions = {
        "Food & Dining": ["Swiggy order", "Chai & snacks", "Restaurant dinner", "Zomato lunch"],
        Transportation: ["Petrol", "Ola cab", "Metro card", "Parking"],
        Shopping: ["Flipkart order", "Clothing store", "Electronics", "Home decor"],
        Entertainment: ["Netflix", "Movie tickets", "IPL match", "Spotify"],
        "Bills & Utilities": ["Electricity bill", "Jio recharge", "Water bill", "DTH plan"],
        Health: ["Pharmacy", "Gym membership", "Doctor visit", "Vitamins"],
        Education: ["Online course", "Books", "Workshop", "Supplies"],
        Travel: ["Hotel booking", "Flight ticket", "Travel insurance", "Souvenirs"],
        Other: ["Gift", "Donation", "Miscellaneous", "Pet supplies"],
    };

    for (let i = 0; i < 45; i++) {
        const daysAgo = Math.floor(Math.random() * 60);
        const date = new Date(now);
        date.setDate(date.getDate() - daysAgo);
        const cat = CATEGORIES[Math.floor(Math.random() * CATEGORIES.length)];
        const descs = descriptions[cat] || ["Expense"];
        expenses.push({
            id: crypto.randomUUID(),
            amount: Math.round((Math.random() * 4900 + 100) * 100) / 100,
            category: cat,
            description: descs[Math.floor(Math.random() * descs.length)],
            date: date.toISOString(),
        });
    }

    return expenses.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function exportToCSV(expenses) {
    const header = "Date,Category,Description,Amount (INR)\n";
    const rows = expenses
        .map(
            (e) =>
                `${new Date(e.date).toLocaleDateString()},${e.category},"${e.description}",${e.amount.toFixed(2)}`
        )
        .join("\n");
    const blob = new Blob([header + rows], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `expenses-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
}
