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
  } catch (err) {
    console.log("Error loading initial customers:", err);
  }

  return <RegistrationClient initialCustomers={initialCustomers} />;
}
