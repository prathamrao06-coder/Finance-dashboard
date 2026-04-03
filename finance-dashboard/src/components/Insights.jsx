import { PieChart, Pie, Cell, ResponsiveContainer, Legend } from 'recharts';
import { TrendingUp, AlertTriangle } from 'lucide-react';

const COLORS = ['#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#3b82f6'];

const Insights = ({ transactions }) => {
  const categoryTotals = transactions.reduce((acc, t) => {
    if (t.type === 'expense') {
      acc[t.category] = (acc[t.category] || 0) + Math.abs(t.amount);
    }
    return acc;
  }, {});

  const categoryData = Object.entries(categoryTotals).map(([name, value]) => ({ name, value }));

  const highestSpending = categoryData.length > 0 ? categoryData.reduce((max, curr) => curr.value > max.value ? curr : max) : null;

  const monthlyTotal = transactions
    .filter(t => new Date(t.date).getMonth() === new Date().getMonth())
    .reduce((sum, t) => sum + (t.type === 'income' ? t.amount : -Math.abs(t.amount)), 0);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          Spending Breakdown
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={categoryData}
              cx="50%"
              cy="50%"
              outerRadius={80}
              dataKey="value"
              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
            >
              {categoryData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Legend />
          </PieChart>
        </ResponsiveContainer>
        {highestSpending && (
          <div className="mt-4 p-4 bg-red-50 rounded-lg">
            <div className="flex items-center">
              <AlertTriangle className="h-5 w-5 text-red-500 mr-2" />
              <div>
                <p className="text-sm text-red-800 font-medium">Highest Spending</p>
                <p className="text-lg font-bold text-red-900">${highestSpending.value.toLocaleString()} on {highestSpending.name}</p>
              </div>
            </div>
          </div>
        )}
      </div>
      <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Trend</h3>
        <div className="text-center">
          <TrendingUp className="h-16 w-16 mx-auto text-emerald-500 mb-4" />
          <p className="text-3xl font-bold text-gray-900 mb-2">This Month: ${monthlyTotal.toLocaleString()}</p>
          <p className="text-sm text-gray-500">Current month balance</p>
        </div>
      </div>
    </div>
  );
};

export default Insights;

