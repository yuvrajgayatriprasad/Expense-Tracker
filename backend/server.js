// Node.js + Express Backend for ExpenseIQ
// This is the backend API server (runs on port 3001)

const express = require("express");
const cors = require("cors");
const crypto = require("crypto");

const app = express();
const PORT = 3001;

// Middleware
app.use(cors({ origin: "http://localhost:8080" }));
app.use(express.json());

// ─── In-Memory Database (no DB setup needed for dev) ───────────────────────
let expenses = [
    {
        id: crypto.randomUUID(),
        amount: 450.00,
        category: "Food & Dining",
        description: "Swiggy order",
        date: new Date().toISOString(),
    },
    {
        id: crypto.randomUUID(),
        amount: 1200.00,
        category: "Shopping",
        description: "Flipkart order",
        date: new Date(Date.now() - 86400000).toISOString(),
    },
    {
        id: crypto.randomUUID(),
        amount: 299.00,
        category: "Entertainment",
        description: "Netflix subscription",
        date: new Date(Date.now() - 2 * 86400000).toISOString(),
    },
];

let users = [
    { id: "1", email: "demo@expenseiq.com", password: "demo123", name: "Demo User" },
];

// ─── ROOT route ─────────────────────────────────────────────────────────────
app.get("/", (req, res) => {
    res.json({
        message: "🚀 ExpenseIQ Node.js Backend is running!",
        version: "1.0.0",
        endpoints: {
            auth: ["POST /api/auth/login", "POST /api/auth/register"],
            expenses: [
                "GET /api/expenses",
                "POST /api/expenses",
                "PUT /api/expenses/:id",
                "DELETE /api/expenses/:id",
            ],
            stats: ["GET /api/stats/summary"],
        },
    });
});

// ─── AUTH ROUTES ─────────────────────────────────────────────────────────────

// POST /api/auth/login
app.post("/api/auth/login", (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ error: "Email and password are required" });
    }

    const user = users.find((u) => u.email === email && u.password === password);
    if (!user) {
        return res.status(401).json({ error: "Invalid email or password" });
    }

    // In production: use JWT tokens. For demo, return user info.
    res.json({
        success: true,
        user: { id: user.id, email: user.email, name: user.name },
        token: `demo-token-${user.id}`,
    });
});

// POST /api/auth/register
app.post("/api/auth/register", (req, res) => {
    const { email, password, name } = req.body;

    if (!email || !password || !name) {
        return res.status(400).json({ error: "Name, email and password are required" });
    }

    if (users.find((u) => u.email === email)) {
        return res.status(409).json({ error: "Email already registered" });
    }

    const newUser = { id: crypto.randomUUID(), email, password, name };
    users.push(newUser);

    res.status(201).json({
        success: true,
        user: { id: newUser.id, email: newUser.email, name: newUser.name },
    });
});

// ─── EXPENSE ROUTES ───────────────────────────────────────────────────────────

// GET /api/expenses — get all expenses
app.get("/api/expenses", (req, res) => {
    const { category, month, year } = req.query;
    let result = [...expenses];

    if (category) {
        result = result.filter((e) => e.category === category);
    }
    if (month && year) {
        result = result.filter((e) => {
            const d = new Date(e.date);
            return d.getMonth() + 1 === parseInt(month) && d.getFullYear() === parseInt(year);
        });
    }

    result.sort((a, b) => new Date(b.date) - new Date(a.date));
    res.json({ success: true, count: result.length, expenses: result });
});

// POST /api/expenses — add a new expense
app.post("/api/expenses", (req, res) => {
    const { amount, category, description, date } = req.body;

    if (!amount || !category || !description) {
        return res.status(400).json({ error: "Amount, category and description are required" });
    }

    if (isNaN(parseFloat(amount)) || parseFloat(amount) <= 0) {
        return res.status(400).json({ error: "Amount must be a positive number" });
    }

    const newExpense = {
        id: crypto.randomUUID(),
        amount: parseFloat(amount),
        category,
        description,
        date: date ? new Date(date).toISOString() : new Date().toISOString(),
    };

    expenses.unshift(newExpense);
    res.status(201).json({ success: true, expense: newExpense });
});

// PUT /api/expenses/:id — update an expense
app.put("/api/expenses/:id", (req, res) => {
    const { id } = req.params;
    const index = expenses.findIndex((e) => e.id === id);

    if (index === -1) {
        return res.status(404).json({ error: "Expense not found" });
    }

    expenses[index] = { ...expenses[index], ...req.body, id };
    res.json({ success: true, expense: expenses[index] });
});

// DELETE /api/expenses/:id — delete an expense
app.delete("/api/expenses/:id", (req, res) => {
    const { id } = req.params;
    const initialLength = expenses.length;
    expenses = expenses.filter((e) => e.id !== id);

    if (expenses.length === initialLength) {
        return res.status(404).json({ error: "Expense not found" });
    }

    res.json({ success: true, message: "Expense deleted successfully" });
});

// ─── STATS ROUTE ─────────────────────────────────────────────────────────────

// GET /api/stats/summary — get monthly summary
app.get("/api/stats/summary", (req, res) => {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    const monthlyExpenses = expenses.filter((e) => {
        const d = new Date(e.date);
        return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
    });

    const totalThisMonth = monthlyExpenses.reduce((sum, e) => sum + e.amount, 0);

    const categoryBreakdown = {};
    monthlyExpenses.forEach((e) => {
        categoryBreakdown[e.category] = (categoryBreakdown[e.category] || 0) + e.amount;
    });

    res.json({
        success: true,
        summary: {
            totalThisMonth: Math.round(totalThisMonth * 100) / 100,
            transactionCount: monthlyExpenses.length,
            avgDaily: Math.round((totalThisMonth / (now.getDate() || 1)) * 100) / 100,
            categoryBreakdown: Object.entries(categoryBreakdown)
                .map(([name, value]) => ({ name, value: Math.round(value * 100) / 100 }))
                .sort((a, b) => b.value - a.value),
        },
    });
});

// ─── START SERVER ─────────────────────────────────────────────────────────────
app.listen(PORT, () => {
    console.log(`\n✅ ExpenseIQ Node.js Backend running on http://localhost:${PORT}`);
    console.log(`📊 API Docs: http://localhost:${PORT}/`);
    console.log(`\n🔑 Demo credentials:`);
    console.log(`   Email:    demo@expenseiq.com`);
    console.log(`   Password: demo123\n`);
});
