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
  getRecentPayments,
} from "../../lib/paymentStats.js";

export const metadata = {
  title: "Analytics | Hotel Payment Tracker",
};

// Server-rendered on every request (SSR) — data is fetched from the API
// on the server before the HTML is sent to the browser.
export default async function Analytics() {
  let payments = [];
  try {
    payments = await paymentsApi.getAll();
  } catch {
    return (
      <main className="max-w-3xl mx-auto pt-32 px-6" role="alert">
        <h1 className="text-2xl font-bold">Records unavailable</h1>
        <p className="my-4">The service did not return any data. Check the connection and retry.</p>
        <a className="underline" href="/analytics">Try again</a>
      </main>
    );
  }

  const totalRevenue = calculateTotalRevenue(payments);
  const paidCount = calculatePaidCount(payments);
  const pendingCount = calculatePendingCount(payments);
  const uniqueCustomers = calculateUniqueCustomers(payments);
  const monthlyData = getMonthlyRevenue(payments);
  const recentPayments = getRecentPayments(payments, 10);

  const maxRevenue = Math.max(...monthlyData.map((d) => d.revenue), 1);

  return (
    <section className="max-w-7xl mx-auto pt-28 sm:pt-32 pb-16 sm:pb-20 px-5 sm:px-8">
      <div className="mb-10 sm:mb-12">
        <h1 className="text-3xl sm:text-4xl font-bold">Analytics Dashboard</h1>
        <p className="text-gray-400 mt-2">
          Performance overview of hotel operations
        </p>
      </div>

      {/* KPI CARDS */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8 mb-10 sm:mb-12">
        <div className="bg-surface border border-border rounded-2xl p-5 sm:p-6">
          <i className="fa-solid fa-hotel text-3xl sm:text-4xl text-gold"></i>
          <p className="mt-4 sm:mt-5 text-gray-400 text-sm sm:text-base">Paid Payments</p>
          <h2 className="text-2xl sm:text-4xl font-bold mt-2">{paidCount}</h2>
        </div>

        <div className="bg-surface border border-border rounded-2xl p-5 sm:p-6">
          <i className="fa-solid fa-calendar-check text-3xl sm:text-4xl text-blue-400"></i>
          <p className="mt-4 sm:mt-5 text-gray-400 text-sm sm:text-base">Pending Payments</p>
          <h2 className="text-2xl sm:text-4xl font-bold mt-2">{pendingCount}</h2>
        </div>

        <div className="bg-surface border border-border rounded-2xl p-5 sm:p-6">
          <i className="fa-solid fa-indian-rupee-sign text-3xl sm:text-4xl text-green-400"></i>
          <p className="mt-4 sm:mt-5 text-gray-400 text-sm sm:text-base">Revenue</p>
          <h2 className="text-2xl sm:text-4xl font-bold mt-2">
            {formatCurrency(totalRevenue)}
          </h2>
        </div>

        <div className="bg-surface border border-border rounded-2xl p-5 sm:p-6">
          <i className="fa-solid fa-star text-3xl sm:text-4xl text-yellow-400"></i>
          <p className="mt-4 sm:mt-5 text-gray-400 text-sm sm:text-base">Customers</p>
          <h2 className="text-2xl sm:text-4xl font-bold mt-2">{uniqueCustomers}</h2>
        </div>
      </div>

      <section aria-label="Monthly collections" className="bg-[#221D19] border border-[#403327] rounded-2xl p-8">
        <h2 className="text-2xl font-semibold mb-8">Collected by month</h2>
        {!monthlyData.length && <p>No dated payments yet.</p>}
        {monthlyData.map(row => (
          <div key={row.label} style={{ marginBottom: 18 }}>
            <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
              <span>{row.label}</span>
              <strong>{formatCurrencyFull(row.revenue)}</strong>
            </div>
            <div aria-hidden="true" style={{ background: "#423b35", borderRadius: 6, marginTop: 6 }}>
              <div style={{ width: (row.revenue / maxRevenue * 100) + "%", background: "#c8a96a", height: 10, borderRadius: 6 }} />
            </div>
            <small>{row.paid} paid · {row.pending} pending</small>
          </div>
        ))}
      </section>

      {/* RECENT ACTIVITY */}
      <div className="mt-10 sm:mt-12 bg-surface border border-border rounded-2xl p-5 sm:p-8">
        <h2 className="text-xl sm:text-2xl font-semibold mb-8">Recent Activity</h2>

        <div className="space-y-5">
          {recentPayments.length === 0 ? (
            <div>No recent activity</div>
          ) : (
            recentPayments.map((payment) => {
              const statusColor =
                payment.status === "Paid" ? "text-green-400" : "text-yellow-400";

              return (
                <div
                  key={payment._id}
                  className="flex justify-between gap-4 border-b border-border pb-4"
                >
                  <span>
                    Room {payment.room} - {payment.customer}
                  </span>
                  <span className={statusColor}>
                    {formatCurrencyFull(payment.amount)}
                  </span>
                </div>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}
