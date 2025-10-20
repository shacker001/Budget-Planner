import React from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';

function BudgetChart({ transactions }) {
    const data = [
        {
            name: 'Income',
            value: transactions
        .filter(t => t.type === 'income')
        .reduce((acc, cur) => acc + cur.amount, 0),
        },
        {
            name: 'Expense',
            value: transactions
        .filter(t => t.type === 'expense')
        .reduce((acc, cur) => acc + cur.amount, 0),
        },
    ];

    const COLORS = ['#00C49F', '#FF8042'];

    return (
        <div className="mt-8 bg-white p-6 rounded-2xl shadow-md text-center max-w-md mx-auto transition-all hover:shadow-lg">
            <h2 className="text-xl font-bold mb-4 text-gray-700">
                Summary Chart
            </h2>
            <div className="flex justify-center">
                <PieChart width={320} height={280}>
                    <Pie
                        data={data}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        outerRadius={90}
                        label>
                        {data.map(entry => (
                            <Cell
                                key={entry.name}
                                fill={entry.name === 'Income' ? COLORS[0] : COLORS[1]} />
            ))}
                    </Pie>
                    <Tooltip
                        contentStyle={{
                            backgroundColor: '#f9fafb',
                            borderRadius: '0.5rem',
                            border: '1px solid #e5e7eb',
                        }} />
                    <Legend />
                </PieChart>
            </div>
        </div>
    );
}

export default BudgetChart;
