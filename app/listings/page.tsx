"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FaSearch } from "react-icons/fa";

interface Listing {
  _id: string;
  title: string;
  price: number;
  level: number;
  rank: string;
  images: string[];
  seller: { name: string };
}

export default function ListingsPage() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    rank: "",
    minLevel: "",
    maxLevel: "",
    minPrice: "",
    maxPrice: "",
    region: "",
    accountType: "",
    sort: "newest",
  });

  useEffect(() => {
    fetchListings();
  }, [filters]);

  const fetchListings = async () => {
    setLoading(true);
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value) params.append(key, value);
    });

    const res = await fetch(`/api/listings?${params}`);
    const data = await res.json();
    setListings(data.listings || []);
    setLoading(false);
  };

  return (
    <div className="space-y-6">
      <h1 className="text-4xl font-bold">Browse Accounts</h1>

      {/* Filters */}
      <div className="card">
        <div className="grid md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2">Rank</label>
            <select
              className="input-field"
              value={filters.rank}
              onChange={(e) => setFilters({ ...filters, rank: e.target.value })}
            >
              <option value="">All Ranks</option>
              <option value="Bronze">Bronze</option>
              <option value="Silver">Silver</option>
              <option value="Gold">Gold</option>
              <option value="Platinum">Platinum</option>
              <option value="Diamond">Diamond</option>
              <option value="Heroic">Heroic</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Min Level</label>
            <input
              type="number"
              className="input-field"
              value={filters.minLevel}
              onChange={(e) => setFilters({ ...filters, minLevel: e.target.value })}
              placeholder="e.g. 50"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Max Price (₹)</label>
            <input
              type="number"
              className="input-field"
              value={filters.maxPrice}
              onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
              placeholder="e.g. 5000"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Sort By</label>
            <select
              className="input-field"
              value={filters.sort}
              onChange={(e) => setFilters({ ...filters, sort: e.target.value })}
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="price_low">Price: Low to High</option>
              <option value="price_high">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Listings Grid */}
      {loading ? (
        <div className="text-center py-12">Loading...</div>
      ) : listings.length === 0 ? (
        <div className="text-center py-12 card">
          <p className="text-gray-400 text-lg">No listings found matching your criteria.</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {listings.map((listing) => (
            <Link href={`/listings/${listing._id}`} key={listing._id}>
              <div className="card cursor-pointer h-full">
                <div className="aspect-video bg-gray-800 rounded-lg mb-4 overflow-hidden">
                  {listing.images[0] && (
                    <img
                      src={listing.images[0]}
                      alt={listing.title}
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
                <h3 className="font-bold text-lg mb-2">{listing.title}</h3>
                <div className="flex justify-between items-center text-sm text-gray-400 mb-2">
                  <span>Level {listing.level}</span>
                  <span className="text-ff-orange font-bold text-lg">₹{listing.price}</span>
                </div>
                <p className="text-sm text-gray-500">{listing.rank}</p>
                <p className="text-xs text-gray-600 mt-2">by {listing.seller?.name}</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
