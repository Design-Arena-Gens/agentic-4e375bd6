"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/lib/AuthContext";
import { useRouter } from "next/navigation";

interface BuyRequest {
  _id: string;
  title: string;
  description: string;
  budget: {
    min: number;
    max: number;
  };
  requirements: any;
  buyer: {
    name: string;
  };
  createdAt: string;
  status: string;
}

export default function RequestsPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [requests, setRequests] = useState<BuyRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    minBudget: "",
    maxBudget: "",
    minLevel: "",
    rank: "",
  });

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    const res = await fetch("/api/requests");
    const data = await res.json();
    setRequests(data.requests || []);
    setLoading(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      router.push("/auth/login");
      return;
    }

    const res = await fetch("/api/requests", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: JSON.stringify({
        title: formData.title,
        description: formData.description,
        budget: {
          min: parseInt(formData.minBudget),
          max: parseInt(formData.maxBudget),
        },
        requirements: {
          minLevel: formData.minLevel ? parseInt(formData.minLevel) : undefined,
          rank: formData.rank || undefined,
        },
      }),
    });

    if (res.ok) {
      setShowForm(false);
      fetchRequests();
      setFormData({
        title: "",
        description: "",
        minBudget: "",
        maxBudget: "",
        minLevel: "",
        rank: "",
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-4xl font-bold">Buy Requests</h1>
        <button onClick={() => setShowForm(!showForm)} className="btn-primary">
          {showForm ? "Cancel" : "Create Request"}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="card space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Title</label>
            <input
              type="text"
              className="input-field"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="Looking for Heroic account"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Description</label>
            <textarea
              className="input-field"
              rows={4}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Describe what you're looking for..."
              required
            />
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Min Budget (₹)</label>
              <input
                type="number"
                className="input-field"
                value={formData.minBudget}
                onChange={(e) => setFormData({ ...formData, minBudget: e.target.value })}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Max Budget (₹)</label>
              <input
                type="number"
                className="input-field"
                value={formData.maxBudget}
                onChange={(e) => setFormData({ ...formData, maxBudget: e.target.value })}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Min Level (Optional)</label>
              <input
                type="number"
                className="input-field"
                value={formData.minLevel}
                onChange={(e) => setFormData({ ...formData, minLevel: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Preferred Rank (Optional)</label>
              <select
                className="input-field"
                value={formData.rank}
                onChange={(e) => setFormData({ ...formData, rank: e.target.value })}
              >
                <option value="">Any</option>
                <option value="Bronze">Bronze</option>
                <option value="Silver">Silver</option>
                <option value="Gold">Gold</option>
                <option value="Platinum">Platinum</option>
                <option value="Diamond">Diamond</option>
                <option value="Heroic">Heroic</option>
              </select>
            </div>
          </div>

          <button type="submit" className="btn-primary">
            Post Request
          </button>
        </form>
      )}

      {loading ? (
        <div className="text-center py-12">Loading...</div>
      ) : requests.length === 0 ? (
        <div className="text-center py-12 card">
          <p className="text-gray-400">No active buy requests</p>
        </div>
      ) : (
        <div className="space-y-4">
          {requests.map((request) => (
            <div key={request._id} className="card">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold mb-2">{request.title}</h3>
                  <p className="text-gray-400 mb-2">{request.description}</p>
                </div>
                <div className="text-right">
                  <p className="text-ff-orange font-bold text-lg">
                    ₹{request.budget.min} - ₹{request.budget.max}
                  </p>
                  <p className="text-sm text-gray-500">{request.status}</p>
                </div>
              </div>
              <div className="flex justify-between items-center text-sm text-gray-400">
                <span>by {request.buyer?.name}</span>
                <span>{new Date(request.createdAt).toLocaleDateString()}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
