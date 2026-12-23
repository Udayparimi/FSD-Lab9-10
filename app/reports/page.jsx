export const dynamic = "force-dynamic";

import { paymentsApi } from "../../lib/api.js";
import {
  calculatePaidCount,
  calculatePendingCount,
  calculateTotalRevenue,
  calculateUniqueCustomers,
  formatCurrency,
  formatCurrencyFull,
  getMonthlyRevenue,
} from "../../lib/paymentStats.js";

export const metadata = {
  title: "Reports | Hotel Payment Tracker",
};

// Server-rendered on every request (SSR) — data is fetched from the API
// on the server before the HTML is sent to the browser.
export default async function Reports() {
  let payments = [];
  try {
    payments = await paymentsApi.getAll();
  } catch {
    return (
      <main className="max-w-3xl mx-auto pt-32 px-6" role="alert">
        <h1 className="text-2xl font-bold">Records unavailable</h1>
        <p className="my-4">The service did not return any data. Check the connection and retry.</p>
        <a className="underline" href="/reports">Try again</a>
      </main>
    );
  }

  const totalRevenue = calculateTotalRevenue(payments);
  const paidCount = calculatePaidCount(payments);
  const pendingCount = calculatePendingCount(payments);
  const uniqueCustomers = calculateUniqueCustomers(payments);
  const monthlyData = getMonthlyRevenue(payments);

  const totalPayments = payments.length;
  const paidPercentage =
    totalPayments > 0 ? Math.round((paidCount / totalPayments) * 100) : 0;
  const pendingPercentage =
    totalPayments > 0 ? Math.round((pendingCount / totalPayments) * 100) : 0;

  const monthlyRows = monthlyData.filter(
    (data) => data.revenue > 0 || data.paid > 0 || data.pending > 0
  );

  return (
    <section className="max-w-7xl mx-auto pt-28 sm:pt-32 pb-16 sm:pb-20 px-5 sm:px-8">
      <div className="mb-10 sm:mb-12">
        <h1 className="text-3xl sm:text-4xl font-bold">Revenue Reports</h1>
        <p className="text-gray-400 mt-2">Hotel revenue and payment overview</p>
      </div>

      {/* SUMMARY */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8 mb-10 sm:mb-12">
        <div className="dashboard-card bg-surface rounded-2xl border border-border p-5 sm:p-8">
          <i className="fa-solid fa-money-bill-wave text-3xl sm:text-4xl text-gold"></i>
          <p className="mt-4 sm:mt-5 text-gray-400 text-sm sm:text-base">Revenue</p>
          <h2 className="text-2xl sm:text-3xl font-bold mt-2 sm:mt-3">
            {formatCurrency(totalRevenue)}
          </h2>
        </div>

        <div className="dashboard-card bg-surface rounded-2xl border border-border p-5 sm:p-8">
          <i className="fa-solid fa-users text-3xl sm:text-4xl text-blue-400"></i>
          <p className="mt-4 sm:mt-5 text-gray-400 text-sm sm:text-base">Customers</p>
          <h2 className="text-2xl sm:text-3xl font-bold mt-2 sm:mt-3">{uniqueCustomers}</h2>
        </div>

        <div className="dashboard-card bg-surface rounded-2xl border border-border p-5 sm:p-8">
          <i className="fa-solid fa-circle-check text-3xl sm:text-4xl text-green-400"></i>
          <p className="mt-4 sm:mt-5 text-gray-400 text-sm sm:text-base">Paid</p>
          <h2 className="text-2xl sm:text-3xl font-bold mt-2 sm:mt-3">{paidCount}</h2>
        </div>

        <div className="dashboard-card bg-surface rounded-2xl border border-border p-5 sm:p-8">
          <i className="fa-solid fa-clock text-3xl sm:text-4xl text-yellow-400"></i>
          <p className="mt-4 sm:mt-5 text-gray-400 text-sm sm:text-base">Pending</p>
          <h2 className="text-2xl sm:text-3xl font-bold mt-2 sm:mt-3">{pendingCount}</h2>
        </div>
      </div>

      {/* REPORT TABLE */}
      <div className="overflow-x-auto rounded-2xl border border-border">
        <table className="w-full min-w-[500px]">
          <thead className="bg-surface">
            <tr>
              <th className="p-4 sm:p-5 text-left">Month</th>
              <th className="p-4 sm:p-5 text-left">Revenue</th>
              <th className="p-4 sm:p-5 text-left">Paid</th>
              <th className="p-4 sm:p-5 text-left">Pending</th>
            </tr>
          </thead>

          <tbody>
            {monthlyRows.length === 0 ? (
              <tr>
                <td colSpan="4" className="text-center p-8 text-gray-400">
                  No data available.
                </td>
              </tr>
            ) : (
              monthlyRows.map((data) => (
                <tr key={data.label} className="border-t border-border">
                  <td className="p-4 sm:p-5">{data.label}</td>
                  <td className="p-4 sm:p-5">{formatCurrencyFull(data.revenue)}</td>
                  <td className="p-4 sm:p-5">{data.paid}</td>
                  <td className="p-4 sm:p-5">{data.pending}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* PAYMENT STATUS */}
      <div className="mt-12 sm:mt-16">
        <h2 className="text-xl sm:text-2xl font-bold mb-8">Payment Status</h2>

        <div className="space-y-6">
          <div>
            <div className="flex justify-between mb-2">
              <span>Paid</span>
              <span>{paidPercentage}%</span>
            </div>
            <div className="w-full bg-[#2D2622] rounded-full h-4">
              <div
                className="bg-green-500 h-4 rounded-full"
                style={{ width: `${paidPercentage}%` }}
              ></div>
            </div>
          </div>

          <div>
            <div className="flex justify-between mb-2">
              <span>Pending</span>
              <span>{pendingPercentage}%</span>
            </div>
            <div className="w-full bg-[#2D2622] rounded-full h-4">
              <div
                className="bg-yellow-500 h-4 rounded-full"
                style={{ width: `${pendingPercentage}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
