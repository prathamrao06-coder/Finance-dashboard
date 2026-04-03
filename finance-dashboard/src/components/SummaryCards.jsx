import { DollarSign, TrendingUp, TrendingDown } from 'lucide-react';

const SummaryCards = ({ totalBalance, totalIncome, totalExpenses }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600 uppercase tracking-wide">Total Balance</p>
            <p className="text-3xl font-bold text-gray-900 mt-1">${totalBalance.toLocaleString()}</p>
          </div>
          <DollarSign className="h-12 w-12 text-green-500" />
        </div>
      </div>
      <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600 uppercase tracking-wide">Income</p>
            <p className="text-3xl font-bold text-emerald-600 mt-1">${totalIncome.toLocaleString()}</p>
          </div>
          <TrendingUp className="h-12 w-12 text-emerald-500" />
        </div>
      </div>
      <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600 uppercase tracking-wide">Expenses</p>
            <p className="text-3xl font-bold text-red-600 mt-1">${totalExpenses.toLocaleString()}</p>
          </div>
          <TrendingDown className="h-12 w-12 text-red-500" />
        </div>
      </div>
    </div>
  );
};

export default SummaryCards;

