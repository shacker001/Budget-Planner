import React, { useState } from 'react';

function BudgetForm({ addTransaction }) {
    const [formData, setFormData] = useState({
        title: '',
        amount: '',
        type: 'expense',
    });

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
        <form
            onSubmit={handleSubmit}
            className="max-w-2xl mx-auto bg-white shadow-lg rounded-2xl p-6 mt-10 flex flex-col sm:flex-row gap-4">
            <input
                type="text"
                placeholder="Description (e.g., Rent, Groceries)"
                value={formData.title}
                onChange={e => setFormData({ ...formData, title: e.target.value })}
                className="flex-1 border border-gray-300 rounded-lg p-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400 placeholder-gray-400" />

            <input
                type="number"
                placeholder="Amount"
                value={formData.amount}
                onChange={e => setFormData({ ...formData, amount: e.target.value })}
                className="w-full sm:w-40 border border-gray-300 rounded-lg p-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400 placeholder-gray-400" />

            <select
                value={formData.type}
                onChange={e => setFormData({ ...formData, type: e.target.value })}
                className="w-full sm:w-40 border border-gray-300 rounded-lg p-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white">
                <option value="expense">Expense</option>
                <option value="income">Income</option>
            </select>

            <button
                type="submit"
                className="w-full sm:w-auto bg-blue-600 text-white font-semibold px-6 py-3 rounded-lg hover:bg-blue-700 transition active:scale-95">
                + Add
            </button>
        </form>
    );
}

export default BudgetForm;
