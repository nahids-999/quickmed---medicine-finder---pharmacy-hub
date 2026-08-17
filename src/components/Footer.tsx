import React from 'react';
import { Link } from 'react-router-dom';
import { Pill, ShieldAlert, Heart, Phone, MapPin, Mail, AlertTriangle } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-12 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Important Healthcare Safety Disclaimer Box */}
        <div className="mb-10 p-4 sm:p-5 rounded-2xl bg-slate-800/80 border border-slate-700/80 flex flex-col md:flex-row items-start md:items-center gap-4">
          <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400 shrink-0 border border-amber-500/20">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div className="flex-1 text-xs text-slate-300 leading-relaxed">
            <span className="font-bold text-amber-300 block mb-0.5 text-sm">
              Medical Disclaimer & Safe Usage Policy
            </span>
            QuickMed provides real-time medicine availability search and pharmacy ordering services.
            QuickMed does not provide medical diagnosis, prescription generation, or personalized treatment recommendations.
            Always consult a qualified healthcare professional or licensed physician before using any medication. In an emergency, dial your local emergency services (e.g. 911 or 112) immediately.
          </div>
        </div>

        {/* Main Footer Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand Info */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20">
                <Pill className="w-5 h-5 rotate-45" />
              </div>
              <span className="font-extrabold text-xl tracking-tight text-white">
                Quick<span className="text-blue-500">Med</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed mb-4">
              Find medicines in real-time across verified local pharmacies, compare prices, order for delivery or pickup, and set daily pill reminders.
            </p>
            <div className="text-xs text-slate-400 space-y-1.5">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-blue-400" />
                <span>Metro City Healthcare District</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-blue-400" />
                <span>24/7 Helpline: +1 (800) 555-MEDS</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-blue-400" />
                <span>support@quickmed-demo.app</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/" className="text-slate-400 hover:text-blue-400 transition">
                  Home Page
                </Link>
              </li>
              <li>
                <Link to="/medicines" className="text-slate-400 hover:text-blue-400 transition">
                  Find Medicine (Search Catalog)
                </Link>
              </li>
              <li>
                <Link to="/pharmacies" className="text-slate-400 hover:text-blue-400 transition">
                  Nearby Pharmacies
                </Link>
              </li>
              <li>
                <Link to="/reminders" className="text-slate-400 hover:text-blue-400 transition">
                  Medicine Reminders & Pill Tracker
                </Link>
              </li>
              <li>
                <Link to="/orders" className="text-slate-400 hover:text-blue-400 transition">
                  Track Orders & Receipts
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="text-slate-400 hover:text-blue-400 transition">
                  User Health Dashboard
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Medicine Categories
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/medicines?category=Pain+%26+Fever" className="text-slate-400 hover:text-blue-400 transition">
                  Pain & Fever Relief
                </Link>
              </li>
              <li>
                <Link to="/medicines?category=Antibiotics" className="text-slate-400 hover:text-blue-400 transition">
                  Antibiotics & Antibacterials
                </Link>
              </li>
              <li>
                <Link to="/medicines?category=Gastrointestinal" className="text-slate-400 hover:text-blue-400 transition">
                  Gastrointestinal & Antacids
                </Link>
              </li>
              <li>
                <Link to="/medicines?category=Allergy+%26+Respiratory" className="text-slate-400 hover:text-blue-400 transition">
                  Allergy & Respiratory
                </Link>
              </li>
              <li>
                <Link to="/medicines?category=Cardiovascular" className="text-slate-400 hover:text-blue-400 transition">
                  Cardiovascular & BP
                </Link>
              </li>
              <li>
                <Link to="/medicines?category=Vitamins+%26+Supplements" className="text-slate-400 hover:text-blue-400 transition">
                  Vitamins & Daily Immunity
                </Link>
              </li>
            </ul>
          </div>

          {/* Pharmacy Partner & University Project */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Pharmacy Partners
            </h4>
            <p className="text-xs text-slate-400 mb-3 leading-relaxed">
              Are you a licensed pharmacy? Manage stock levels, fulfill incoming patient orders, and update prices in real time.
            </p>
            <Link
              to="/pharmacy-admin"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-950/40 transition w-full mb-4"
            >
              <span>Access Pharmacy Portal</span>
            </Link>

            <div className="p-3.5 rounded-2xl bg-slate-800/60 border border-slate-700/60 text-[11px] text-slate-400">
              <span className="font-bold text-blue-400 block mb-1">University Software Project</span>
              Developed as a modern, full-featured web-based medicine finder prototype using React, Tailwind CSS & LocalStorage.
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} QuickMed. All rights reserved. University Level Software Project Prototype.</p>
          <div className="flex items-center gap-1 text-slate-400">
            <span>Built with care for public healthcare accessibility</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 ml-1" />
          </div>
        </div>
      </div>
    </footer>
  );
};
