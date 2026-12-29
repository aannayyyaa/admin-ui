import React from 'react'
import MainLayout from '../components/Layouts/MainLayout';
import Card from '../components/Elements/Card';
import CardBalance from '../components/Fragments/CardBalance';
import CardGoal from '../components/Fragments/CardGoal';
import CardUpcomingBill from '../components/Fragments/CardUpcomingBill';
import CardRecentTransactions from '../components/Fragments/CardRecentTransaction';
import CardStatistics from '../components/Fragments/CardStatistic';
import CardExpensesBreakdown from '../components/Fragments/CardExpenseBreakdown';
import { 
  transactions, 
  bills, 
  expensesBreakdowns,
  balance,
  goals,
  expensesStatistics,
 } from "../data";


function DashboardPage() {
console.log(transactions);

  return (
    <>
      <MainLayout>
          <div className="grid sm:grid-cols-12  gap-6">
            <div className="sm:col-span-4">
              <CardBalance data={balance} />
            </div>
            <div className="sm:col-span-4">
              <CardGoal data={goals} />
            </div>
            <div className="sm:col-span-4">
              <CardUpcomingBill data={bills} />
             </div>
             <div className="sm:col-span-4 sm:row-span-2">
               <CardRecentTransactions data={transactions} />
            </div>
            <div className="sm:col-span-8">
              <CardStatistics data={expensesStatistics} />
             </div>
             <div className="sm:col-span-8">
               <CardExpensesBreakdown data={expensesBreakdowns} />
             </div>
            </div>
        </MainLayout>
    </>
  )
}

export default DashboardPage;