import Link from "next/link";
import Footer from "../components/Footer.jsx";

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="pt-28 sm:pt-32 pb-16 sm:pb-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            <div className="text-center lg:text-left">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                Hotel Payment <span className="text-gold">Tracker</span>
              </h1>

              <p className="text-gray-400 text-base sm:text-lg mt-6 leading-7 sm:leading-8">
                A modern dashboard to manage hotel payments, customer
                information, revenue reports and booking analytics in one
                place.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 sm:gap-5 mt-10 justify-center lg:justify-start">
                <Link
                  href="/payments"
                  className="bg-gold text-black px-7 py-4 rounded-xl font-semibold text-center hover:scale-105 duration-300"
                >
                  Manage Payments
                </Link>

                <Link
                  href="/reports"
                  className="border border-gold px-7 py-4 rounded-xl text-center hover:bg-gold hover:text-black duration-300"
                >
                  View Reports
                </Link>
              </div>
            </div>

            <div>
              <img
                src="/image/hotel.jpg"
                alt="Hotel"
                className="rounded-3xl border border-border shadow-2xl w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="pb-16 sm:pb-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-10 sm:mb-14">
            Features
          </h2>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
            <div className="feature-card bg-surface border border-border rounded-2xl p-6 sm:p-8">
              <i className="fa-solid fa-credit-card text-4xl sm:text-5xl text-gold mb-6"></i>
              <h3 className="text-xl sm:text-2xl font-semibold mb-4">
                Payment Tracking
              </h3>
              <p className="text-gray-400">
                Track hotel payments, invoices and customer transactions
                efficiently.
              </p>
            </div>

            <div className="feature-card bg-surface border border-border rounded-2xl p-6 sm:p-8">
              <i className="fa-solid fa-chart-column text-4xl sm:text-5xl text-gold mb-6"></i>
              <h3 className="text-xl sm:text-2xl font-semibold mb-4">
                Revenue Reports
              </h3>
              <p className="text-gray-400">
                Analyze monthly revenue and payment statistics through a
                clean dashboard.
              </p>
            </div>

            <div className="feature-card bg-surface border border-border rounded-2xl p-6 sm:p-8 sm:col-span-2 md:col-span-1">
              <i className="fa-solid fa-hotel text-4xl sm:text-5xl text-gold mb-6"></i>
              <h3 className="text-xl sm:text-2xl font-semibold mb-4">
                Hotel Analytics
              </h3>
              <p className="text-gray-400">
                View occupancy, bookings and operational insights with
                interactive dashboards.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="pb-16 sm:pb-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8">
            <div className="stat-card bg-surface border border-border rounded-2xl p-5 sm:p-8 text-center">
              <h2 className="text-3xl sm:text-5xl font-bold text-gold">350+</h2>
              <p className="text-gray-400 mt-2 sm:mt-4 text-sm sm:text-base">Customers</p>
            </div>

            <div className="stat-card bg-surface border border-border rounded-2xl p-5 sm:p-8 text-center">
              <h2 className="text-3xl sm:text-5xl font-bold text-gold">₹15L+</h2>
              <p className="text-gray-400 mt-2 sm:mt-4 text-sm sm:text-base">Revenue</p>
            </div>

            <div className="stat-card bg-surface border border-border rounded-2xl p-5 sm:p-8 text-center">
              <h2 className="text-3xl sm:text-5xl font-bold text-gold">92%</h2>
              <p className="text-gray-400 mt-2 sm:mt-4 text-sm sm:text-base">Occupancy</p>
            </div>

            <div className="stat-card bg-surface border border-border rounded-2xl p-5 sm:p-8 text-center">
              <h2 className="text-3xl sm:text-5xl font-bold text-gold">4.8★</h2>
              <p className="text-gray-400 mt-2 sm:mt-4 text-sm sm:text-base">Guest Rating</p>
            </div>
          </div>
        </div>
      </section>

      <Footer text="© 2026 Hotel Payment Tracker | Lab 2 Project" />
    </>
  );
}
