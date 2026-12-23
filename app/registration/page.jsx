export const dynamic = "force-dynamic";

import { registrationsApi } from "../../lib/api.js";
import RegistrationClient from "./RegistrationClient.jsx";

export const metadata = {
  title: "Registration | Hotel Payment Tracker",
};

// Server-rendered: the initial customer list is fetched on the server
// (SSR), then handed off to a client component for interactive CRUD (CSR).
export default async function RegistrationPage() {
  let initialCustomers = [];
  try {
    initialCustomers = await registrationsApi.getAll();
  } catch {
    return (
      <main className="max-w-3xl mx-auto pt-32 px-6" role="alert">
        <h1 className="text-2xl font-bold">Records unavailable</h1>
        <p className="my-4">The service did not return any data. Check the connection and retry.</p>
        <a className="underline" href="/registration">Try again</a>
      </main>
    );
  }

  return <RegistrationClient initialCustomers={initialCustomers} />;
}
