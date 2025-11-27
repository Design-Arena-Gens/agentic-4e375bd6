"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { useAuth } from "@/lib/AuthContext";
import { FaShieldAlt } from "react-icons/fa";

interface Listing {
  _id: string;
  title: string;
  description: string;
  price: number;
  level: number;
  rank: string;
  region: string;
  accountType: string;
  skins: {
    gunSkins: number;
    evoGuns: number;
    bundles: number;
  };
  elitePassHistory: number;
  badges: number;
  images: string[];
  seller: {
    _id: string;
    name: string;
    email: string;
  };
  views: number;
  createdAt: string;
}

export default function ListingDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { user } = useAuth();
  const [listing, setListing] = useState<Listing | null>(null);
  const [loading, setLoading] = useState(true);
  const [buying, setBuying] = useState(false);

  useEffect(() => {
    if (params.id) {
      fetchListing();
    }
  }, [params.id]);

  const fetchListing = async () => {
    const res = await fetch(`/api/listings/${params.id}`);
    const data = await res.json();
    setListing(data.listing);
    setLoading(false);
  };

  const handleBuyNow = async () => {
    if (!user) {
      router.push("/auth/login");
      return;
    }

    setBuying(true);
    try {
      const res = await fetch("/api/transactions/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({
          listingId: listing?._id,
          paymentMethod: "razorpay",
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.error);
        return;
      }

      // Initialize Razorpay
      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: data.amount,
        currency: data.currency,
        name: "FF Marketplace",
        description: listing?.title,
        order_id: data.orderId,
        handler: async function (response: any) {
          // Verify payment
          const verifyRes = await fetch("/api/transactions/verify", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
            body: JSON.stringify({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              transactionId: data.transaction._id,
            }),
          });

          if (verifyRes.ok) {
            router.push("/dashboard?tab=purchases");
          } else {
            alert("Payment verification failed");
          }
        },
      };

      const rzp = new (window as any).Razorpay(options);
      rzp.open();
    } catch (error) {
      console.error(error);
      alert("Failed to initiate payment");
    } finally {
      setBuying(false);
    }
  };

  if (loading) {
    return <div className="text-center py-12">Loading...</div>;
  }

  if (!listing) {
    return <div className="text-center py-12">Listing not found</div>;
  }

  return (
    <div className="max-w-5xl mx-auto">
      <script src="https://checkout.razorpay.com/v1/checkout.js"></script>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Images */}
        <div className="space-y-4">
          <div className="aspect-video bg-gray-800 rounded-lg overflow-hidden">
            <img
              src={listing.images[0]}
              alt={listing.title}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="grid grid-cols-4 gap-2">
            {listing.images.slice(1).map((img, i) => (
              <div key={i} className="aspect-square bg-gray-800 rounded-lg overflow-hidden">
                <img src={img} alt="" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>

        {/* Details */}
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold mb-2">{listing.title}</h1>
            <p className="text-4xl font-bold text-ff-orange">₹{listing.price}</p>
          </div>

          <div className="card space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-400">Level</span>
              <span className="font-bold">{listing.level}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Rank</span>
              <span className="font-bold">{listing.rank}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Region</span>
              <span className="font-bold">{listing.region}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Account Type</span>
              <span className="font-bold">{listing.accountType}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Gun Skins</span>
              <span className="font-bold">{listing.skins.gunSkins}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Evo Guns</span>
              <span className="font-bold">{listing.skins.evoGuns}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Bundles</span>
              <span className="font-bold">{listing.skins.bundles}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Elite Pass History</span>
              <span className="font-bold">{listing.elitePassHistory}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Badges</span>
              <span className="font-bold">{listing.badges}</span>
            </div>
          </div>

          <div className="bg-green-500 bg-opacity-10 border border-green-500 rounded-lg p-4 flex items-center gap-3">
            <FaShieldAlt className="text-green-500 text-2xl" />
            <div>
              <p className="font-bold text-green-500">Escrow Protected</p>
              <p className="text-sm text-gray-400">
                Your money is held safely until account is transferred
              </p>
            </div>
          </div>

          <button
            onClick={handleBuyNow}
            disabled={buying || listing.seller._id === user?._id}
            className="btn-primary w-full"
          >
            {buying ? "Processing..." : "Buy Now"}
          </button>

          <div className="text-sm text-gray-400">
            <p>Views: {listing.views}</p>
            <p>Listed by: {listing.seller.name}</p>
          </div>
        </div>
      </div>

      {/* Description */}
      <div className="mt-8 card">
        <h2 className="text-2xl font-bold mb-4">Description</h2>
        <p className="text-gray-300 whitespace-pre-wrap">{listing.description}</p>
      </div>
    </div>
  );
}
