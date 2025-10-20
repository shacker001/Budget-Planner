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
        <div className="max-w-2xl mx-auto mt-10 bg-white shadow-lg rounded-2xl p-6">
            {/* Summary Header */}
            <div className="flex flex-col sm:flex-row justify-between items-center text-center sm:text-left mb-6">
                <div className="mb-3 sm:mb-0">
                    <p className="text-gray-500 text-sm">Income</p>
                    <p className="text-green-600 text-xl font-bold">
                        <span role="img" aria-label="money">💰</span> {totalIncome.toLocaleString()}
                    </p>
                </div>
                <div className="mb-3 sm:mb-0">
                    <p className="text-gray-500 text-sm">Expenses</p>
                    <p className="text-red-600 text-xl font-bold">
                        <span role="img" aria-label="chart">📊</span> {totalExpense.toLocaleString()}
                    </p>
                </div>
                <div>
                    <p className="text-gray-500 text-sm">Balance</p>
                    <p
                        className={`text-xl font-bold ${
              balance >= 0 ? 'text-blue-600' : 'text-red-600'
            }`}>
                        <span role="img" aria-label="stake">👛</span> {balance.toLocaleString()}
                    </p>
                </div>
            </div>

            <hr className="border-gray-200 mb-6" />

            {/* Transaction List */}
            {transactions.length === 0 ? (
                <p className="text-gray-500 text-center py-4">
                    No transactions yet. Add one above <span role="img" aria-label="pointer">👆</span>
                </p>
      ) : (
          <ul className="divide-y divide-gray-200">
              {transactions.map(t => (
                  <li
                      key={t.id}
                      className={`flex justify-between items-center py-3 px-4 rounded-lg mb-2 transition transform hover:scale-[1.01] ${
                t.type === 'income'
                  ? 'bg-green-50 border-l-4 border-green-500'
                  : 'bg-red-50 border-l-4 border-red-500'
              }`}>
                      <div>
                          <p className="font-medium text-gray-800">{t.title}</p>
                          <p className="text-sm text-gray-500 capitalize">{t.type}</p>
                      </div>
                      <div className="flex items-center gap-3">
                          <p
                              className={`font-semibold ${
                    t.type === 'income' ? 'text-green-600' : 'text-red-600'
                  }`}>
                              {t.type === 'income' ? '+' : '-'} KES{' '}
                              {t.amount.toLocaleString()}
                          </p>
                          <button
                              onClick={() => deleteTransaction(t.id)}
                              className="text-gray-400 hover:text-red-600 transition"
                              title="Delete Transaction">
                              <span role="img" aria-label="close">✖</span>
                          </button>
                      </div>
                  </li>
          ))}
          </ul>
      )}
        </div>
    );
}

export default BudgetList;
