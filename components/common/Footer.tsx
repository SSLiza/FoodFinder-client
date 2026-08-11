import React from "react";
import Link from "next/link";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 border-t border-gray-800 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand Col */}
          <div className="space-y-4 md:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-500 to-orange-600 flex items-center justify-center text-white">
                <span className="text-lg">🍕</span>
              </div>
              <span className="text-xl font-black text-white tracking-tight">
                Food<span className="text-amber-500">Finder</span>
              </span>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed">
              Discover top-rated local restaurants, authentic cuisines, and mouth-watering dishes delivered right to your door.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Quick Links</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/restaurants" className="hover:text-amber-400 transition-colors">
                  Explore Restaurants
                </Link>
              </li>
              <li>
                <Link href="/foods" className="hover:text-amber-400 transition-colors">
                  Popular Dishes
                </Link>
              </li>
              <li>
                <Link href="/categories" className="hover:text-amber-400 transition-colors">
                  Cuisines & Categories
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-amber-400 transition-colors">
                  Sign In
                </Link>
              </li>
            </ul>
          </div>

          {/* Cuisines */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Popular Cuisines</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/restaurants?category=Italian" className="hover:text-amber-400 transition-colors">
                  Italian & Pizza
                </Link>
              </li>
              <li>
                <Link href="/restaurants?category=Burgers" className="hover:text-amber-400 transition-colors">
                  Burgers & Fast Food
                </Link>
              </li>
              <li>
                <Link href="/restaurants?category=Japanese" className="hover:text-amber-400 transition-colors">
                  Japanese & Sushi
                </Link>
              </li>
              <li>
                <Link href="/restaurants?category=Indian" className="hover:text-amber-400 transition-colors">
                  Indian & Curry
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Stay Updated</h4>
            <p className="text-sm text-gray-400">
              Subscribe to get exclusive food discounts and new restaurant alerts.
            </p>
            <div className="flex items-center gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-3.5 py-2 bg-gray-800 border border-gray-700 rounded-xl text-sm text-white placeholder-gray-500 focus:outline-none focus:border-amber-500"
              />
              <button className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white font-semibold text-sm rounded-xl transition-all shadow-sm">
                Join
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col md:flex-row items-center justify-between text-xs text-gray-500 gap-4">
          <p>&copy; {new Date().getFullYear()} FoodFinder Platform. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-gray-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gray-400 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-gray-400 transition-colors">Cookie Settings</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
