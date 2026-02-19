import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { CATEGORY_COLORS, CATEGORY_ICONS } from "@/lib/expense-data";

export function CategoryChart({ data }) {
    const total = data.reduce((s, d) => s + d.value, 0);

    return (
        <div className="glass-card rounded-xl p-5 animate-fade-in border border-border">
            <h3 className="text-lg font-semibold mb-4">Category Breakdown</h3>
            <div className="flex flex-col md:flex-row items-center gap-4">
                <div className="h-[200px] w-[200px] flex-shrink-0">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={data}
                                cx="50%"
                                cy="50%"
                                innerRadius={55}
                                outerRadius={85}
                                paddingAngle={3}
                                dataKey="value"
                                strokeWidth={0}
                            >
                                {data.map((entry) => (
                                    <Cell key={entry.name} fill={CATEGORY_COLORS[entry.name] || "hsl(var(--muted))"} />
                                ))}
                            </Pie>
                            <Tooltip
                                formatter={(value) => [`₹${value.toFixed(2)}`]}
                                contentStyle={{
                                    background: "hsl(0, 0%, 100%)",
                                    border: "1px solid hsl(220, 13%, 91%)",
                                    borderRadius: "0.5rem",
                                    fontSize: "13px",
                                }}
                            />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
                <div className="flex-1 space-y-2 w-full">
                    {data.slice(0, 5).map((item) => (
                        <div key={item.name} className="flex items-center justify-between text-sm">
                            <div className="flex items-center gap-2">
                                <span>{CATEGORY_ICONS[item.name]}</span>
                                <span className="text-muted-foreground">{item.name}</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="w-20 h-1.5 rounded-full bg-muted overflow-hidden">
                                    <div
                                        className="h-full rounded-full"
                                        style={{
                                            width: `${(item.value / total) * 100}%`,
                                            backgroundColor: CATEGORY_COLORS[item.name],
                                        }}
                                    />
                                </div>
                                <span className="font-mono font-medium w-16 text-right">₹{item.value.toFixed(0)}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
