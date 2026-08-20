"use client";

import { useState } from "react";
import { registrationsApi } from "../../lib/api.js";

const emptyForm = {
  name: "",
  email: "",
  phone: "",
  checkin: "",
  gender: "",
  room: "",
  address: "",
};

function generateCustomerId() {
  return "CUS" + Math.floor(1000 + Math.random() * 9000);
}

function generatePin() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

export default function RegistrationClient({ initialCustomers }) {
  const [customers, setCustomers] = useState(initialCustomers || []);
  const [form, setForm] = useState(emptyForm);
  const [file, setFile] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [visiblePins, setVisiblePins] = useState({});
  const [saving, setSaving] = useState(false);

  async function fetchCustomers() {
    try {
      const data = await registrationsApi.getAll();
      setCustomers(data);
    } catch (err) {
      console.error(err);
      alert("Unable to connect to API");
    }
  }

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function resetForm() {
    setForm(emptyForm);
    setFile(null);
    setEditingId(null);
  }

  function togglePin(id) {
    setVisiblePins((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  function editCustomer(customer) {
    setEditingId(customer._id);
    setForm({
      name: customer.name || "",
      email: customer.email || "",
      phone: customer.phone || "",
      checkin: customer.checkin ? String(customer.checkin).split("T")[0] : "",
      gender: customer.gender || "",
      room: customer.room || "",
      address: customer.address || "",
    });
    setFile(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function deleteCustomer(id) {
    if (!confirm("Are you sure you want to delete this customer?")) return;

    try {
      await registrationsApi.remove(id);
      await fetchCustomers();
    } catch (error) {
      console.error(error);
      alert(error.message);
    }
  }

  async function registerCustomer() {
    const name = form.name.trim();
    const email = form.email.trim();
    const phone = form.phone.trim();
    const { checkin, gender, room } = form;
    const address = form.address.trim();

    if (name === "") {
      alert("Enter Customer Name");
      return;
    }
    if (!email.includes("@")) {
      alert("Enter Valid Email");
      return;
    }
    if (phone.length !== 10) {
      alert("Enter Valid Mobile Number");
      return;
    }
    if (checkin === "") {
      alert("Select Check-in Date");
      return;
    }
    if (!gender) {
      alert("Select Gender");
      return;
    }
    if (room === "") {
      alert("Select Room Type");
      return;
    }
    if (!editingId && !file) {
      alert("Upload Government ID");
      return;
    }
    if (address === "") {
      alert("Enter Address");
      return;
    }

    setSaving(true);

    try {
      const payload = { name, email, phone, checkin, gender, room, address };

      // File contents aren't uploaded (no multer/file storage on the
      // backend) — only the filename is recorded.
      if (file) {
        payload.file = file.name;
      }

      if (editingId) {
        await registrationsApi.update(editingId, payload);
      } else {
        payload.customerCode = generateCustomerId();
        payload.pin = generatePin();
        await registrationsApi.create(payload);
      }

      await fetchCustomers();
      resetForm();
      alert("Customer saved successfully!");
    } catch (error) {
      console.error(error);
      alert(error.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <section className="max-w-6xl mx-auto pt-28 sm:pt-32 pb-16 sm:pb-20 px-5 sm:px-8">
        <h1 className="text-3xl sm:text-4xl font-bold mb-10 text-gold">
          {editingId ? "Edit Customer" : "Customer Registration"}
        </h1>

        <div className="bg-surface border border-border rounded-2xl p-6 sm:p-8">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="name" className="block mb-2">
                Customer Name
              </label>
              <input
                id="name"
                type="text"
                className="w-full bg-base border border-border rounded-xl px-4 py-3"
                value={form.name}
                onChange={(e) => updateField("name", e.target.value)}
              />
            </div>

            <div>
              <label htmlFor="email" className="block mb-2">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                className="w-full bg-base border border-border rounded-xl px-4 py-3"
                value={form.email}
                onChange={(e) => updateField("email", e.target.value)}
              />
            </div>

            <div>
              <label htmlFor="phone" className="block mb-2">
                Mobile Number
              </label>
              <input
                id="phone"
                type="tel"
                className="w-full bg-base border border-border rounded-xl px-4 py-3"
                value={form.phone}
                onChange={(e) => updateField("phone", e.target.value)}
              />
            </div>

            <div>
              <label htmlFor="checkin" className="block mb-2">
                Check-in Date
              </label>
              <input
                id="checkin"
                type="date"
                className="w-full bg-base border border-border rounded-xl px-4 py-3"
                value={form.checkin}
                onChange={(e) => updateField("checkin", e.target.value)}
              />
            </div>

            <div>
              <label className="block mb-2">Gender</label>
              <div className="flex flex-wrap gap-6 mt-3">
                {["Male", "Female", "Other"].map((option) => (
                  <label key={option}>
                    <input
                      type="radio"
                      name="gender"
                      value={option}
                      checked={form.gender === option}
                      onChange={(e) => updateField("gender", e.target.value)}
                    />{" "}
                    {option}
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="room" className="block mb-2">
                Room Type
              </label>
              <select
                id="room"
                className="w-full bg-base border border-border rounded-xl px-4 py-3"
                value={form.room}
                onChange={(e) => updateField("room", e.target.value)}
              >
                <option value="">Select Room</option>
                <option>Standard</option>
                <option>Deluxe</option>
                <option>Suite</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label htmlFor="file" className="block mb-2">
                Government ID Proof
              </label>
              <input
                id="file"
                type="file"
                className="w-full"
                onChange={(e) => setFile(e.target.files?.[0] || null)}
              />
            </div>

            <div className="md:col-span-2">
              <label htmlFor="address" className="block mb-2">
                Residential Address
              </label>
              <textarea
                id="address"
                rows="4"
                className="w-full bg-base border border-border rounded-xl px-4 py-3"
                value={form.address}
                onChange={(e) => updateField("address", e.target.value)}
              ></textarea>
            </div>
          </div>

          <button
            className="mt-8 bg-gold text-black px-8 py-3 rounded-xl font-semibold disabled:opacity-60 w-full sm:w-auto"
            onClick={registerCustomer}
            disabled={saving}
          >
            {editingId ? "Update Customer" : "Register Customer"}
          </button>
        </div>
      </section>

      <section className="max-w-6xl mx-auto pb-16 sm:pb-20 px-5 sm:px-8">
        <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-gold">
          Registered Customers
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] border border-border">
            <thead className="bg-surface">
              <tr className="text-center">
                <th className="px-6 py-4">Customer ID</th>
                <th className="px-6 py-4">Customer Name</th>
                <th className="px-6 py-4">Room Type</th>
                <th className="px-6 py-4">Check-in Date</th>
                <th className="px-6 py-4">Temporary PIN</th>
                <th className="px-6 py-4">Actions</th>
              </tr>
            </thead>

            <tbody>
              {customers.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center p-8 text-gray-400">
                    No customers registered yet.
                  </td>
                </tr>
              ) : (
                customers.map((customer) => {
                  const checkinDate = customer.checkin
                    ? String(customer.checkin).split("T")[0]
                    : "";
                  const pinVisible = !!visiblePins[customer._id];

                  return (
                    <tr
                      key={customer._id}
                      className="border-t border-border text-center"
                    >
                      <td className="px-6 py-4">{customer.customerCode}</td>
                      <td className="px-6 py-4">{customer.name}</td>
                      <td className="px-6 py-4">{customer.room}</td>
                      <td className="px-6 py-4">{checkinDate}</td>
                      <td className="px-6 py-4">
                        <span>{pinVisible ? customer.pin : "••••••"}</span>
                        <button
                          onClick={() => togglePin(customer._id)}
                          aria-label="Show or hide temporary PIN"
                          className="ml-3 text-gold hover:text-yellow-300 transition"
                        >
                          <i className="fa-solid fa-eye"></i>
                        </button>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-center gap-3">
                          <button
                            className="text-gold hover:text-white text-sm"
                            onClick={() => editCustomer(customer)}
                          >
                            <i className="fa-solid fa-pen-to-square mr-1"></i>
                            Edit
                          </button>
                          <button
                            className="text-red-400 hover:text-red-300 text-sm"
                            onClick={() => deleteCustomer(customer._id)}
                          >
                            <i className="fa-solid fa-trash mr-1"></i>
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
