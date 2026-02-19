import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export function SpendingChart({ data }) {
    return (
        <div className="glass-card rounded-xl p-5 animate-fade-in border border-border">
            <h3 className="text-lg font-semibold mb-4">Daily Spending (Last 30 Days)</h3>
            <div className="h-[280px]">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                        <defs>
                            <linearGradient id="spendGradient" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="hsl(168, 80%, 36%)" stopOpacity={0.3} />
                                <stop offset="100%" stopColor="hsl(168, 80%, 36%)" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 91%)" opacity={0.3} />
                        <XAxis
                            dataKey="date"
                            tick={{ fontSize: 11, fill: "hsl(220, 10%, 46%)" }}
                            tickLine={false}
                            axisLine={false}
                            interval="preserveStartEnd"
                        />
                        <YAxis
                            tick={{ fontSize: 11, fill: "hsl(220, 10%, 46%)" }}
                            tickLine={false}
                            axisLine={false}
                            tickFormatter={(v) => `₹${v}`}
                        />
                        <Tooltip
                            contentStyle={{
                                background: "hsl(0, 0%, 100%)",
                                border: "1px solid hsl(220, 13%, 91%)",
                                borderRadius: "0.5rem",
                                fontSize: "13px",
                            }}
                            formatter={(value) => [`₹${value.toFixed(2)}`, "Spent"]}
                        />
                        <Area
                            type="monotone"
                            dataKey="amount"
                            stroke="hsl(168, 80%, 36%)"
                            strokeWidth={2}
                            fill="url(#spendGradient)"
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
