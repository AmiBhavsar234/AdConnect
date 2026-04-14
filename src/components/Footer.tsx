import { Link } from "@tanstack/react-router";
import { MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-foreground text-primary-foreground py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <MapPin className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold font-[var(--font-heading)]">PinMyAds</span>
            </div>
            <p className="text-sm opacity-70 leading-relaxed">
              India's leading B2B marketplace for outdoor advertising. Connect, book, and track your campaigns.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4 font-[var(--font-heading)]">Platform</h4>
            <ul className="space-y-2 text-sm opacity-70">
              <li><Link to="/about" className="hover:opacity-100 transition-opacity">About</Link></li>
              <li><Link to="/pricing" className="hover:opacity-100 transition-opacity">Pricing</Link></li>
              <li><Link to="/contact" className="hover:opacity-100 transition-opacity">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 font-[var(--font-heading)]">For Advertisers</h4>
            <ul className="space-y-2 text-sm opacity-70">
              <li>Browse Inventory</li>
              <li>Create Campaigns</li>
              <li>Track Execution</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 font-[var(--font-heading)]">For Space Owners</h4>
            <ul className="space-y-2 text-sm opacity-70">
              <li>List Your Assets</li>
              <li>Manage Bookings</li>
              <li>Get Payouts</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-primary-foreground/10 mt-12 pt-8 text-sm opacity-50 text-center">
          © 2026 PinMyAds. All rights reserved. Made in India 🇮🇳
        </div>
      </div>
    </footer>
  );
}
