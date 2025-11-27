"use client";

import Link from "next/link";
import { useAuth } from "@/lib/AuthContext";
import { FaGamepad, FaUser, FaSignOutAlt } from "react-icons/fa";

export default function Header() {
  const { user, loading, logout } = useAuth();

  return (
    <header className="bg-ff-gray border-b border-gray-800">
      <nav className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2 text-2xl font-bold">
            <FaGamepad className="text-ff-orange" />
            <span>FF Market</span>
          </Link>

          <div className="flex items-center gap-6">
            <Link href="/listings" className="hover:text-ff-orange transition-colors">
              Browse
            </Link>
            <Link href="/requests" className="hover:text-ff-orange transition-colors">
              Requests
            </Link>

            {loading ? null : user ? (
              <>
                <Link href="/sell" className="hover:text-ff-orange transition-colors">
                  Sell
                </Link>
                <Link href="/dashboard" className="hover:text-ff-orange transition-colors flex items-center gap-2">
                  <FaUser />
                  {user.name}
                </Link>
                <button
                  onClick={logout}
                  className="hover:text-ff-orange transition-colors flex items-center gap-2"
                >
                  <FaSignOutAlt />
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link href="/auth/login" className="hover:text-ff-orange transition-colors">
                  Login
                </Link>
                <Link href="/auth/signup" className="btn-primary">
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
}
