import React, { useState, useEffect } from 'react';
import BudgetForm from './components/BudgetForm';
import BudgetList from './components/BudgetList';
import BudgetChart from './components/BudgetChart';

function App() {
    const [transactions, setTransactions] = useState(() => {
        const saved = localStorage.getItem('transactions');
        return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
        localStorage.setItem('transactions', JSON.stringify(transactions));
    }, [transactions]);

    const addTransaction = (newTransaction) => {
        setTransactions([...transactions, newTransaction]);
    };

    const deleteTransaction = (id) => {
        setTransactions(transactions.filter(t => t.id !== id));
    };

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <h1 className="text-3xl font-bold text-center mb-6">
                <span role="img" aria-label="money">💰</span> My Budget Planner
            </h1>
            <div className="max-w-3xl mx-auto bg-white p-6 rounded-2xl shadow">
                <BudgetForm addTransaction={addTransaction} />
                <BudgetList transactions={transactions} deleteTransaction={deleteTransaction} />
                <BudgetChart transactions={transactions} />
            </div>
        </div>
    );
}

export default App;
