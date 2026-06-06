"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import API from "../services/api";

export default function Dashboard() {
  const router = useRouter();

  const [leads, setLeads] = useState([]);
  const [search, setSearch] = useState("");

  const servicesList = [
    "Website Development",
    "E-commerce Development",
    "UI/UX Design",
    "Landing Page Design",
    "SEO Optimization",
    "Website Redesign",
    "Custom Web App",
  ];

  const categoryList = [
    "Interior Designer",
    "Architect",
    "Photographer",
    "Jewelry Business",
    "Clothing Brand",
    "Local Business",
    "Startup",
    "Agency",
  ];

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.push("/login");
    }
  }, []);


  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    interestedServices: "",
    businessCategory: "",
    status: "New",
  });

  // 🔐 Protect route
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) router.push("/login");

    fetchLeads();
  }, []);

  // 📥 Fetch Leads
  const fetchLeads = async () => {
    try {
      const res = await API.get("/leads");
      setLeads(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  // ➕ Add Lead
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/leads", form);

      setForm({
        name: "",
        phone: "",
        email: "",
        interestedServices: "",
        businessCategory: "",
        status: "New",
      });

      fetchLeads();
    } catch (err) {
      console.error(err);
    }
  };

  // 🗑 Delete Lead
  const handleDelete = async (id) => {
    try {
      await API.delete(`/leads/${id}`);
      fetchLeads();
    } catch (err) {
      console.error(err);
    }
  };

  // 🚪 Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    router.push("/login");
  };

  // 🔍 Search Filter
  const filteredLeads = leads.filter((lead) =>
    `${lead.name} ${lead.email} ${lead.phone} ${lead.interestedServices} ${lead.businessCategory}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">CRM Dashboard</h1>

        <button
          onClick={handleLogout}
          className="cursor-pointer bg-red-500 text-white px-4 py-2 rounded font-bold"
        >
          Logout
        </button>
      </div>

      {/* Add Lead */}
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow mb-6">
        <h2 className="mb-4 font-semibold">Add Lead</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input placeholder="Company Name" value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="border p-2 rounded" required />

          <input placeholder="Phone" value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="border p-2 rounded" required />

          <input placeholder="Email" value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="border p-2 rounded" required />

          <select
            value={form.interestedServices}
            onChange={(e) =>
              setForm({ ...form, interestedServices: e.target.value })
            }
            className="border p-2 rounded"
            required
          >
            <option value="">Select Service</option>

            {servicesList.map((service, index) => (
              <option key={index} value={service}>
                {service}
              </option>
            ))}
          </select>

          <select
            value={form.businessCategory}
            onChange={(e) =>
              setForm({ ...form, businessCategory: e.target.value })
            }
            className="border p-2 rounded"
            required
          >
            <option value="">Select Category</option>

            {categoryList.map((cat, index) => (
              <option key={index} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <select value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value })}
            className="border p-2 rounded">
            <option>New</option>
            <option>Contacted</option>
            <option>Closed</option>
          </select>
        </div>

        <button className="cursor-pointer mt-4 bg-blue-600 text-white px-6 py-2 rounded">
          Add Lead
        </button>
      </form>

      {/* Search */}
      <input
        type="text"
        placeholder="Search leads..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="mb-4 w-full p-2 border rounded"
      />

      {/* Leads Table */}
      <div className="bg-white rounded shadow">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-200">
              <th className="py-1">Name</th>
              <th className="py-1">Phone</th>
              <th className="py-1">Email</th>
              <th className="py-1">Service</th>
              <th className="py-1">Category</th>
              <th className="py-1">Status</th>
              <th className="py-1">Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredLeads.map((lead) => (
              <tr key={lead._id} className="border-t text-center">
                <td>{lead.name}</td>
                <td>{lead.phone}</td>
                <td>{lead.email}</td>
                <td>{lead.interestedServices}</td>
                <td>{lead.businessCategory}</td>
                <td>{lead.status}</td>
                <td>
                  <button
                    onClick={() => handleDelete(lead._id)}
                    className="cursor-pointer text-red-500 font-black px-2 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}