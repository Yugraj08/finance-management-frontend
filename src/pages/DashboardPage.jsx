import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Skeleton from '../components/ui/Skeleton';
import ChartCard from '../components/charts/ChartCard';
import CategoryPieChart from '../components/charts/CategoryPieChart';
import MonthlyBarChart from '../components/charts/MonthlyBarChart';
import TrendLineChart from '../components/charts/TrendLineChart';
import Badge from '../components/ui/Badge';
import EmptyState from '../components/ui/EmptyState';
import useDashboard from '../hooks/useDashboard';
import { formatCurrency, formatDate, groupByMonth, groupByCategory } from '../utils/formatters';
import { CATEGORY_ICONS } from '../constants';
import * as recordService from '../services/recordService';

const DashboardPage = () => {
  const { dashboard, loading: dashLoading } = useDashboard();
  const { user } = useAuth();
  const [recentRecords, setRecentRecords] = useState([]);
  const [allRecords, setAllRecords] = useState([]);
  const [recordsLoading, setRecordsLoading] = useState(true);

  useEffect(() => {
    const fetchRecords = async () => {
      try {
        const recentData = await recordService.getRecords(0, 5);
        setRecentRecords(recentData.content || (Array.isArray(recentData) ? recentData : []));
        const allData = await recordService.getAllRecords();
        setAllRecords(allData.content || (Array.isArray(allData) ? allData : []));
      } catch (err) {
        // 403 is expected for non-ADMIN users on GET /records
        if (err.response?.status !== 403) {
          console.error('Failed to fetch records:', err);
        }
      } finally {
        setRecordsLoading(false);
      }
    };
    fetchRecords();
  }, []);

  const monthlyData = groupByMonth(allRecords);
  const categoryData = groupByCategory(allRecords.filter((r) => r.type === 'EXPENSE'));

  const totalIncome = dashboard?.totalIncome ?? allRecords.filter(r => r.type === 'INCOME').reduce((s, r) => s + r.amount, 0);
  const totalExpense = dashboard?.totalExpense ?? allRecords.filter(r => r.type === 'EXPENSE').reduce((s, r) => s + r.amount, 0);
  const totalBalance = dashboard?.totalBalance ?? (totalIncome - totalExpense);
  const recordCount = dashboard?.totalRecords ?? allRecords.length;
  const isLoading = dashLoading || recordsLoading;

  return (
    <div className="page-container space-y-8">
      <header className="welcome">
        <div>
          <p>Your financial overview</p>
          <h1>Welcome back{user?.name && !user.name.includes('@') ? `, ${user.name}` : ''}.</h1>
        </div>
        <Link to="/analytics" className="dark-pill">View analytics <ArrowRight size={16} /></Link>
      </header>
      {isLoading ? (
        <div className="overview-grid"><Skeleton.Chart /><Skeleton.Chart /></div>
      ) : (
        <div className="overview-grid">
          <section className="feature-card">
            <h2>Total balance</h2>
            <p className="feature-amount">{formatCurrency(totalBalance)}</p>
            <h3 className="mt-5 mb-2">Monthly income and expenses</h3>
            <MonthlyBarChart data={monthlyData} featured />
          </section>
          <section className="feature-card summary-card">
            <h2>Total expenses</h2>
            <p className="feature-amount">{formatCurrency(totalExpense)}</p>
            <dl className="summary-ledger">
              <div><dt>Total income</dt><dd>{formatCurrency(totalIncome)}</dd></div>
              <div><dt>Total records</dt><dd>{recordCount}</dd></div>
            </dl>
          </section>
        </div>
      )}

      <div className="overview-grid details-grid">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }} className="glass-card overflow-hidden">
          <div className="flex items-center justify-between px-6 py-4 border-b border-border/50">
            <h3 className="text-heading-4 text-text-primary font-semibold">Recent Transactions</h3>
            <Link to="/transactions" className="flex items-center gap-1.5 text-body-sm text-accent hover:text-accent-hover font-medium transition-colors">
              View all<ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          {isLoading ? (
            <div>{[0,1,2,3,4].map(i => <Skeleton.Row key={i} />)}</div>
          ) : recentRecords.length === 0 ? (
            <EmptyState title="No transactions yet" description="Add your first transaction to see it here."
              actionLabel="Add Transaction" onAction={() => window.location.href = '/transactions'} />
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border/30 bg-card-hover/30">
                    <th className="table-cell table-header text-left">Description</th>
                    <th className="table-cell table-header text-left">Category</th>
                    <th className="table-cell table-header text-right">Amount</th>
                    <th className="table-cell table-header text-left hidden sm:table-cell">Type</th>
                    <th className="table-cell table-header text-left hidden md:table-cell">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {recentRecords.map((record, index) => (
                    <motion.tr key={record.id || index} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                      transition={{ delay: 0.5 + index * 0.05 }} className="table-row">
                      <td className="table-cell text-text-primary font-medium">
                        <div className="flex items-center gap-2.5">
                          <span className="text-lg">{CATEGORY_ICONS[record.category] || '📦'}</span>
                          <span className="truncate max-w-[200px]">{record.note || record.description}</span>
                        </div>
                      </td>
                      <td className="table-cell text-text-secondary">{record.category}</td>
                      <td className={`table-cell text-right font-semibold ${record.type === 'INCOME' ? 'text-success' : 'text-error'}`}>
                        {record.type === 'INCOME' ? '+' : '-'}{formatCurrency(record.amount)}
                      </td>
                      <td className="table-cell hidden sm:table-cell">
                        <Badge variant={record.type === 'INCOME' ? 'income' : 'expense'}>{record.type}</Badge>
                      </td>
                      <td className="table-cell text-text-secondary hidden md:table-cell">{formatDate(record.date)}</td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </motion.div>
        {isLoading ? <Skeleton.Chart /> : (
          <ChartCard title="Category Breakdown" subtitle="Expense distribution by category">
            <CategoryPieChart data={categoryData} />
          </ChartCard>
        )}
      </div>
      {!isLoading && monthlyData.length > 0 && (
        <ChartCard title="Financial Trends" subtitle="Income, expense, and net savings over time" delay={0.4}>
          <TrendLineChart data={monthlyData} />
        </ChartCard>
      )}
    </div>
  );
};

export default DashboardPage;
