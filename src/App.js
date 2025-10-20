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
        <div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-blue-50 flex flex-col items-center p-6">
            {/* Header */}
            <header className="text-center mb-8">
                <h1 className="text-4xl font-extrabold text-blue-700 tracking-tight mb-2">
                    <span role="img" aria-label="money">💰</span> My Budget Planner
                </h1>
                <p className="text-gray-600">
                    Track your income and expenses easily — stay financially balanced.
                </p>
            </header>

            {/* Main Content Card */}
            <main className="w-full max-w-3xl bg-white rounded-3xl shadow-lg p-8 transition-transform duration-300 hover:scale-[1.01]">
                <BudgetForm addTransaction={addTransaction} />
                <hr className="my-6 border-gray-200" />
                <BudgetList transactions={transactions} deleteTransaction={deleteTransaction} />
                <BudgetChart transactions={transactions} />
            </main>

            {/* Footer */}
            <footer className="mt-10 text-gray-500 text-sm">
                © {new Date().getFullYear()} Budget Planner by <span className="text-blue-600 font-semibold">Shacker Hub</span>
            </footer>
        </div>
    );
}

export default App;
