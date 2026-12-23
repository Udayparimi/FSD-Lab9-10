export const dynamic = "force-dynamic";

import { paymentsApi } from "../../lib/api.js";
import PaymentsClient from "./PaymentsClient.jsx";

export const metadata = {
  title: "Payments | Hotel Payment Tracker",
};

// Server-rendered: the initial table is fetched and rendered on the
// server (SSR) so it's visible immediately, then handed off to a client
// component that re-fetches and mutates data in the browser (CSR).
export default async function PaymentsPage() {
  let initialPayments = [];
  let initialError = false;
  try {
    initialPayments = await paymentsApi.getAll();
  } catch {
    initialError = true;
  }

  return <PaymentsClient initialPayments={initialPayments} initialError={initialError} />;
}
