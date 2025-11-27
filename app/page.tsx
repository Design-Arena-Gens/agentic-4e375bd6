"use client";

import Link from "next/link";
import { FaShieldAlt, FaSearch, FaGamepad, FaMoneyBillWave } from "react-icons/fa";
import { useEffect, useState } from "react";

interface Listing {
  _id: string;
  title: string;
  price: number;
  level: number;
  rank: string;
  images: string[];
}

export default function Home() {
  const [featuredListings, setFeaturedListings] = useState<Listing[]>([]);

  useEffect(() => {
    fetch("/api/listings?limit=6")
      .then(res => res.json())
      .then(data => setFeaturedListings(data.listings || []))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="text-center py-20">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-ff-orange to-red-600 bg-clip-text text-transparent">
          Free Fire Marketplace
        </h1>
        <p className="text-xl md:text-2xl text-gray-400 mb-8">
          Buy and Sell Free Fire Accounts Safely with Escrow Protection
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/listings" className="btn-primary">
            Browse Accounts
          </Link>
          <Link href="/sell" className="btn-secondary">
            Sell Your Account
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card text-center">
          <FaShieldAlt className="text-5xl text-ff-orange mx-auto mb-4" />
          <h3 className="text-xl font-bold mb-2">Secure Escrow</h3>
          <p className="text-gray-400">Money held safely until transfer complete</p>
        </div>
        <div className="card text-center">
          <FaSearch className="text-5xl text-ff-orange mx-auto mb-4" />
          <h3 className="text-xl font-bold mb-2">Advanced Filters</h3>
          <p className="text-gray-400">Find exactly what you need</p>
        </div>
        <div className="card text-center">
          <FaGamepad className="text-5xl text-ff-orange mx-auto mb-4" />
          <h3 className="text-xl font-bold mb-2">Verified Accounts</h3>
          <p className="text-gray-400">All listings verified before posting</p>
        </div>
        <div className="card text-center">
          <FaMoneyBillWave className="text-5xl text-ff-orange mx-auto mb-4" />
          <h3 className="text-xl font-bold mb-2">Secure Payments</h3>
          <p className="text-gray-400">UPI, Paytm, PhonePe, Razorpay</p>
        </div>
      </section>

      {/* Featured Listings */}
      <section>
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold">Featured Accounts</h2>
          <Link href="/listings" className="text-ff-orange hover:underline">
            View All →
          </Link>
        </div>

        {featuredListings.length === 0 ? (
          <div className="text-center py-12 card">
            <p className="text-gray-400 text-lg">No listings available yet. Be the first to list!</p>
            <Link href="/sell" className="btn-primary mt-4 inline-block">
              List Your Account
            </Link>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredListings.map(listing => (
              <Link href={`/listings/${listing._id}`} key={listing._id}>
                <div className="card cursor-pointer">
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
                  <div className="flex justify-between items-center text-sm text-gray-400">
                    <span>Level {listing.level}</span>
                    <span className="text-ff-orange font-bold">₹{listing.price}</span>
                  </div>
                  <p className="text-sm text-gray-500 mt-1">{listing.rank}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* CTA Section */}
      <section className="card text-center py-12">
        <h2 className="text-3xl font-bold mb-4">Ready to get started?</h2>
        <p className="text-gray-400 mb-6">Join thousands of players buying and selling accounts safely</p>
        <Link href="/auth/signup" className="btn-primary inline-block">
          Sign Up Now
        </Link>
      </section>
    </div>
  );
}
