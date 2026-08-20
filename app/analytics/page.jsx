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
  } catch (err) {
    console.log("Error loading analytics data:", err);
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

      {/* ANALYTICS GRID */}
      <div className="grid lg:grid-cols-2 gap-6 sm:gap-10">
        {/* REVENUE GRAPH */}
        <div className="bg-surface border border-border rounded-2xl p-5 sm:p-8">
          <h2 className="text-xl sm:text-2xl font-semibold mb-8">Monthly Revenue</h2>

          <div className="flex items-end justify-between h-64 overflow-x-auto gap-2">
            {monthlyData.length === 0 ? (
              <div className="text-gray-400">No data available</div>
            ) : (
              monthlyData.map((data) => {
                const percentage = (data.revenue / maxRevenue) * 100;
                const heightPx = Math.max((percentage / 100) * 256, 20);

                return (
                  <div
                    key={data.label}
                    className="flex flex-col items-center gap-3 shrink-0"
                  >
                    <div
                      className="bg-gold w-8 sm:w-10 rounded"
                      style={{ height: `${heightPx}px` }}
                    ></div>
                    <span className="text-xs sm:text-sm">{data.shortLabel}</span>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* OCCUPANCY */}
        <div className="bg-surface border border-border rounded-2xl p-5 sm:p-8">
          <h2 className="text-xl sm:text-2xl font-semibold mb-8">Room Occupancy</h2>

          <div className="space-y-6">
            <div>
              <div className="flex justify-between mb-2">
                <span>Occupied</span>
                <span>0%</span>
              </div>
              <div className="w-full bg-[#2D2622] rounded-full h-4">
                <div
                  className="bg-green-500 h-5 rounded-full"
                  style={{ width: "0%" }}
                ></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <span>Available</span>
                <span>0%</span>
              </div>
              <div className="w-full bg-[#2D2622] rounded-full h-4">
                <div
                  className="bg-blue-500 h-5 rounded-full"
                  style={{ width: "0%" }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>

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
