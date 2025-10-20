import React from 'react';

function BudgetList({ transactions, deleteTransaction }) {
    const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((acc, cur) => acc + cur.amount, 0);

    const totalExpense = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, cur) => acc + cur.amount, 0);

    const balance = totalIncome - totalExpense;

    return (
        <div>
            <div className="flex justify-between mb-4">
                <p>💵 Income: <strong>{totalIncome}</strong></p>
                <p>💸 Expense: <strong>{totalExpense}</strong></p>
                <p>💰 Balance: <strong>{balance}</strong></p>
            </div>
            <ul>
                {transactions.map(t => (
                    <li
                        key={t.id}
                        className={`flex justify-between p-2 mb-2 rounded ${
              t.type === 'income' ? 'bg-green-100' : 'bg-red-100'
            }`}>
                        <span>{t.title}</span>
                        <span>{t.amount}</span>
                        <button onClick={() => deleteTransaction(t.id)} className="text-red-600">
                            <span>✖</span>
                        </button>
                    </li>
        ))}
            </ul>
        </div>
    );
}

export default BudgetList;
