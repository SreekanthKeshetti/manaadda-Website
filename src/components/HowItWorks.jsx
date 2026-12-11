import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export const HowItWorks = () => {
  const [activeTab, setActiveTab] = useState("workers");

  const workflows = {
    workers: [
      {
        step: "01",
        title: "KYC Verification",
        desc: "Upload Aadhaar, PAN, and a live selfie (ages 18–60) to unlock your verified worker profile.",
      },
      {
        step: "02",
        title: "Select Home Adda",
        desc: "Choose from 31 Hyderabad Addas to receive instant broadcasts in English, తెలుగు, or हिंदी.",
      },
      {
        step: "03",
        title: "1-Tap Book & Site Check-In",
        desc: "Book shifts in real time. Your contractor verifies morning arrival and evening checkout on site.",
      },
      {
        step: "04",
        title: "Direct EOD UPI Payout",
        desc: "Settled via Cashfree Escrow at End of Day directly to your GPay / PhonePe / Paytm UPI ID.",
      },
    ],
    contractors: [
      {
        step: "01",
        title: "Create Batch Before 9 PM",
        desc: "Pick work type, Men & Women worker counts at standardized rates, and pin your exact site address.",
      },
      {
        step: "02",
        title: "Verify Site Attendance",
        desc: "Worker phones unlock at 7:00 AM on shift day. Mark Morning Present/Absent and Evening Checkout.",
      },
      {
        step: "03",
        title: "Settle via Cashfree Escrow",
        desc: "Pay only for verified PRESENT workers securely through Cashfree UPI, Cards, or NetBanking.",
      },
      {
        step: "04",
        title: "Instant Receipts & Audits",
        desc: "Receive verified Cashfree Payment IDs, Bank UTR numbers, and automated EOD worker payouts.",
      },
    ],
    admin: [
      {
        step: "01",
        title: "Identity & Wage HQ",
        desc: "Audit worker KYC documents and manage transparent standardized daily wages for Men and Women.",
      },
      {
        step: "02",
        title: "Cashfree Escrow Vault",
        desc: "Hold contractor settlements securely with webhook verification and duplicate-payment safeguards.",
      },
      {
        step: "03",
        title: "Dispute & Delay Engine",
        desc: "Review overdue payment alerts, site check-in timestamps, and batch audit timelines fairly.",
      },
      {
        step: "04",
        title: "EOD Disbursal & Reserve",
        desc: "Approve and disburse net worker payouts at End of Day with ₹10/worker Shift Safety Reserve.",
      },
    ],
  };

  return (
    <section id="how-it-works" className="py-24 bg-warm-bg relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <h2 className="text-xs font-black text-brand-orange uppercase tracking-widest">
            TRANSPARENT ARCHITECTURE
          </h2>
          <h3 className="font-display text-3xl sm:text-5xl font-extrabold text-warm-dark tracking-tight">
            How Mana Adda Operates.
          </h3>
          <p className="text-base sm:text-lg text-warm-gray font-medium">
            Seamless end-to-end synchronization between contractors, daily wage
            workers, and central Cashfree escrow.
          </p>
        </div>

        {/* Interactive Role Tabs */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex flex-wrap justify-center p-1.5 rounded-2xl bg-warm-dark text-white shadow-xl gap-1">
            <button
              onClick={() => setActiveTab("workers")}
              className={`px-6 py-3 rounded-xl font-extrabold text-sm transition-all ${
                activeTab === "workers"
                  ? "bg-brand-orange text-white shadow-md"
                  : "text-warm-gray-light hover:text-white"
              }`}
            >
              For Daily Workers
            </button>
            <button
              onClick={() => setActiveTab("contractors")}
              className={`px-6 py-3 rounded-xl font-extrabold text-sm transition-all ${
                activeTab === "contractors"
                  ? "bg-brand-orange text-white shadow-md"
                  : "text-warm-gray-light hover:text-white"
              }`}
            >
              For Contractors
            </button>
            <button
              onClick={() => setActiveTab("admin")}
              className={`px-6 py-3 rounded-xl font-extrabold text-sm transition-all ${
                activeTab === "admin"
                  ? "bg-brand-orange text-white shadow-md"
                  : "text-warm-gray-light hover:text-white"
              }`}
            >
              Admin Escrow HQ
            </button>
          </div>
        </div>

        {/* Animated Workflow Step Cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {workflows[activeTab].map((item, idx) => (
              <div
                key={idx}
                className="p-8 rounded-3xl bg-white border border-warm-border shadow-md hover:shadow-xl transition-all flex flex-col justify-between space-y-4 group hover:-translate-y-1"
              >
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <span className="font-mono text-3xl font-black text-brand-orange">
                      {item.step}
                    </span>
                    <div className="w-8 h-8 rounded-full bg-warm-bg2 flex items-center justify-center text-warm-dark font-bold text-xs group-hover:bg-brand-orange group-hover:text-white transition-colors">
                      ✓
                    </div>
                  </div>
                  <h4 className="font-extrabold text-lg text-warm-dark mb-2">
                    {item.title}
                  </h4>
                  <p className="text-xs text-warm-gray font-medium leading-relaxed">
                    {item.desc}
                  </p>
                </div>
                <div className="pt-4 border-t border-warm-border text-[10px] font-extrabold text-warm-gray uppercase tracking-wider">
                  Verified Step
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};