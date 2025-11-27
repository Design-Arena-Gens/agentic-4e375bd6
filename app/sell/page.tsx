"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/AuthContext";

export default function SellPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    level: "",
    rank: "Bronze",
    region: "",
    accountType: "Guest",
    gunSkins: "",
    evoGuns: "",
    bundles: "",
    elitePassHistory: "",
    badges: "",
    images: [] as string[],
  });

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    // In production, upload to Firebase Storage
    // For now, we'll use placeholder URLs
    const urls: string[] = [];
    for (let i = 0; i < files.length; i++) {
      urls.push(`https://via.placeholder.com/800x600?text=Screenshot+${i + 1}`);
    }
    setFormData({ ...formData, images: urls });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      router.push("/auth/login");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/listings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({
          title: formData.title,
          description: formData.description,
          price: parseInt(formData.price),
          level: parseInt(formData.level),
          rank: formData.rank,
          region: formData.region,
          accountType: formData.accountType,
          skins: {
            gunSkins: parseInt(formData.gunSkins) || 0,
            evoGuns: parseInt(formData.evoGuns) || 0,
            bundles: parseInt(formData.bundles) || 0,
          },
          elitePassHistory: parseInt(formData.elitePassHistory) || 0,
          badges: parseInt(formData.badges) || 0,
          images: formData.images,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        router.push(`/listings/${data.listing._id}`);
      } else {
        const error = await res.json();
        alert(error.error);
      }
    } catch (error) {
      console.error(error);
      alert("Failed to create listing");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-4xl font-bold mb-8">List Your Account</h1>

      <form onSubmit={handleSubmit} className="card space-y-6">
        <div>
          <label className="block text-sm font-medium mb-2">Title *</label>
          <input
            type="text"
            className="input-field"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            placeholder="e.g. Heroic Account Level 80 with Premium Skins"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Description *</label>
          <textarea
            className="input-field"
            rows={5}
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            placeholder="Describe your account in detail..."
            required
          />
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2">Price (₹) *</label>
            <input
              type="number"
              className="input-field"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: e.target.value })}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Level *</label>
            <input
              type="number"
              className="input-field"
              value={formData.level}
              onChange={(e) => setFormData({ ...formData, level: e.target.value })}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Rank *</label>
            <select
              className="input-field"
              value={formData.rank}
              onChange={(e) => setFormData({ ...formData, rank: e.target.value })}
              required
            >
              <option value="Bronze">Bronze</option>
              <option value="Silver">Silver</option>
              <option value="Gold">Gold</option>
              <option value="Platinum">Platinum</option>
              <option value="Diamond">Diamond</option>
              <option value="Heroic">Heroic</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Region *</label>
            <input
              type="text"
              className="input-field"
              value={formData.region}
              onChange={(e) => setFormData({ ...formData, region: e.target.value })}
              placeholder="e.g. India"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Account Type *</label>
            <select
              className="input-field"
              value={formData.accountType}
              onChange={(e) => setFormData({ ...formData, accountType: e.target.value })}
              required
            >
              <option value="Guest">Guest</option>
              <option value="Facebook">Facebook</option>
              <option value="Google">Google</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Gun Skins</label>
            <input
              type="number"
              className="input-field"
              value={formData.gunSkins}
              onChange={(e) => setFormData({ ...formData, gunSkins: e.target.value })}
              placeholder="0"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Evo Guns</label>
            <input
              type="number"
              className="input-field"
              value={formData.evoGuns}
              onChange={(e) => setFormData({ ...formData, evoGuns: e.target.value })}
              placeholder="0"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Bundles</label>
            <input
              type="number"
              className="input-field"
              value={formData.bundles}
              onChange={(e) => setFormData({ ...formData, bundles: e.target.value })}
              placeholder="0"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Elite Pass History</label>
            <input
              type="number"
              className="input-field"
              value={formData.elitePassHistory}
              onChange={(e) => setFormData({ ...formData, elitePassHistory: e.target.value })}
              placeholder="0"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Badges</label>
            <input
              type="number"
              className="input-field"
              value={formData.badges}
              onChange={(e) => setFormData({ ...formData, badges: e.target.value })}
              placeholder="0"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Screenshots *</label>
          <input
            type="file"
            className="input-field"
            onChange={handleImageUpload}
            multiple
            accept="image/*"
            required
          />
          <p className="text-xs text-gray-400 mt-1">
            Upload screenshots of stats, skins, rank, and collection
          </p>
        </div>

        <button type="submit" className="btn-primary w-full" disabled={loading}>
          {loading ? "Creating Listing..." : "List Account"}
        </button>
      </form>
    </div>
  );
}
