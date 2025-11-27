"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/lib/AuthContext";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function DashboardPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [myListings, setMyListings] = useState([]);
  const [myPurchases, setMyPurchases] = useState([]);

  useEffect(() => {
    if (!loading && !user) {
      router.push("/auth/login");
    }
  }, [user, loading]);

  if (loading || !user) {
    return <div className="text-center py-12">Loading...</div>;
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-2">Dashboard</h1>
        <p className="text-gray-400">Welcome back, {user.name}!</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="card text-center">
          <p className="text-3xl font-bold text-ff-orange mb-2">0</p>
          <p className="text-gray-400">Active Listings</p>
        </div>
        <div className="card text-center">
          <p className="text-3xl font-bold text-ff-orange mb-2">0</p>
          <p className="text-gray-400">Total Sales</p>
        </div>
        <div className="card text-center">
          <p className="text-3xl font-bold text-ff-orange mb-2">0</p>
          <p className="text-gray-400">Purchases</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="card">
          <h2 className="text-2xl font-bold mb-4">My Listings</h2>
          <p className="text-gray-400 mb-4">You haven't created any listings yet.</p>
          <Link href="/sell" className="btn-primary inline-block">
            List Your Account
          </Link>
        </div>

        <div className="card">
          <h2 className="text-2xl font-bold mb-4">My Purchases</h2>
          <p className="text-gray-400 mb-4">You haven't made any purchases yet.</p>
          <Link href="/listings" className="btn-primary inline-block">
            Browse Accounts
          </Link>
        </div>
      </div>

      <div className="card">
        <h2 className="text-2xl font-bold mb-4">Account Information</h2>
        <div className="space-y-2">
          <p><span className="text-gray-400">Email:</span> {user.email}</p>
          <p><span className="text-gray-400">Phone:</span> {user.phone || "Not provided"}</p>
          <p><span className="text-gray-400">Status:</span> <span className="text-green-500">Active</span></p>
        </div>
      </div>
    </div>
  );
}
