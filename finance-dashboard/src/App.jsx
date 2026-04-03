import { useState, useEffect } from 'react';
import SummaryCards from './components/SummaryCards';
import RoleToggle from './components/RoleToggle';
import TransactionTable from './components/TransactionTable';
import Insights from './components/Insights';
import { mockTransactions } from './data/transactions';

function App() {
  const [role, setRole] = useState('viewer');
  const [transactions, setTransactions] = useState(mockTransactions);
  const [filter, setFilter] = useState('');
  const [editingTransaction, setEditingTransaction] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem('transactions');
    if (saved) {
      setTransactions(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions));
  }, [transactions]);

  const filteredTransactions = transactions.filter(t => 
    t.description.toLowerCase().includes(filter.toLowerCase()) ||
    t.category.toLowerCase().includes(filter.toLowerCase())
  );

  const totalBalance = transactions.reduce((sum, t) => sum + (t.type === 'income' ? t.amount : -Math.abs(t.amount)), 0);
  const totalIncome = transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
  const totalExpenses = transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + Math.abs(t.amount), 0);

  const handleEdit = (transaction) => {
    setEditingTransaction(transaction);
  };

  const handleDelete = (id) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  const handleRoleChange = (newRole) => {
    setRole(newRole);
  };

  // Simple add simulation for Admin
  const handleAddTransaction = () => {
    const newTrans = {
      id: Date.now(),
      date: new Date().toISOString().slice(0, 10),
      amount: 100,
      category: 'Test',
      type: 'income',
      description: 'Added transaction'
    };
    setTransactions([newTrans, ...transactions]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-blue-50 p-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-12">
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-4">
            Finance Dashboard
          </h1>
          <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
            <RoleToggle role={role} onRoleChange={handleRoleChange} />
            {role === 'admin' && (
              <button
                onClick={handleAddTransaction}
                className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-xl font-medium transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                + Add Transaction
              </button>
            )}
            <input
              type="text"
              placeholder="Search transactions..."
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="flex-1 max-w-md px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm"
            />
          </div>
        </header>

        <main>
          <SummaryCards 
            totalBalance={totalBalance}
            totalIncome={totalIncome}
            totalExpenses={totalExpenses}
          />
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Recent Transactions</h2>
              {filteredTransactions.length === 0 ? (
                <div className="text-center py-12">
                  <div className="w-24 h-24 mx-auto bg-gray-100 rounded-full flex items-center justify-center mb-4">
                    <span className="text-2xl text-gray-400">📊</span>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">No transactions found</h3>
                  <p className="text-gray-500">Try adjusting your search or filter</p>
                </div>
              ) : (
                <TransactionTable 
                  transactions={filteredTransactions}
                  role={role}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                />
              )}
            </div>
            <Insights transactions={transactions} />
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;

