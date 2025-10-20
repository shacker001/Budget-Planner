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
        <div className="mt-6 text-center">
            <h2 className="font-semibold mb-2">Summary Chart</h2>
            <PieChart width={300} height={250}>
                <Pie
                    data={data}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    label>
                    {data.map(entry => (
                        <Cell key={entry.name} fill={entry.name === 'Income' ? COLORS[0] : COLORS[1]} />
          ))}
                </Pie>
                <Tooltip />
                <Legend />
            </PieChart>
        </div>
    );
}

export default BudgetChart;
