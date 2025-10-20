import React, { useState } from 'react';

function BudgetForm({ addTransaction }) {
    const [formData, setFormData] = useState({ title: '', amount: '', type: 'expense' });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.title || !formData.amount) return;

        addTransaction({
            id: Date.now(),
            ...formData,
            amount: parseFloat(formData.amount),
        });

        setFormData({ title: '', amount: '', type: 'expense' });
    };

    return (
        <form onSubmit={handleSubmit} className="flex gap-3 mb-6">
            <input
                type="text"
                placeholder="Description"
                value={formData.title}
                onChange={e => setFormData({ ...formData, title: e.target.value })}
                className="border p-2 rounded w-1/3" />
            <input
                type="number"
                placeholder="Amount"
                value={formData.amount}
                onChange={e => setFormData({ ...formData, amount: e.target.value })}
                className="border p-2 rounded w-1/3" />
            <select
                value={formData.type}
                onChange={e => setFormData({ ...formData, type: e.target.value })}
                className="border p-2 rounded w-1/3">
                <option value="expense">Expense</option>
                <option value="income">Income</option>
            </select>
            <button type="submit" className="bg-blue-600 text-white px-4 rounded">
                Add
            </button>
        </form>
    );
}

export default BudgetForm;
