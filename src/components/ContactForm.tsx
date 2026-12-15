"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  AlertCircle,
  Loader2,
  PhoneCall,
  Building,
  User,
  Mail,
  MessageCircle,
  ArrowRight,
} from "lucide-react";

interface ContactFormProps {
  defaultService?: string;
  defaultSegment?: string;
}

export function ContactForm({
  defaultService,
  defaultSegment,
}: ContactFormProps) {
  const [formData, setFormData] = useState({
    institutionName: "",
    contactPerson: "",
    email: "",
    phone: "",
    institutionType: defaultSegment || "K-12 School",
    servicesRequired: defaultService
      ? [defaultService]
      : ["Admissions Growth"],
    notes: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [referenceId, setReferenceId] = useState("");

  const quickGoals = [
    "Admissions Growth",
    "Social Media & Reels",
    "School Website & SEO",
    "Complete Marketing",
  ];

  const handleGoalToggle = (goal: string) => {
    setFormData((prev) => {
      const exists = prev.servicesRequired.includes(goal);
      const updated = exists
        ? prev.servicesRequired.filter((s) => s !== goal)
        : [...prev.servicesRequired, goal];
      return {
        ...prev,
        servicesRequired: updated.length > 0 ? updated : [goal],
      };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus("idle");
    setErrorMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          institutionName: formData.institutionName,
          contactPerson: formData.contactPerson,
          email: formData.email,
          phone: formData.phone,
          institutionType: formData.institutionType,
          city: "Specified in School Name",
          servicesRequired: formData.servicesRequired,
          primaryChallenge: formData.notes,
          preferredContactMethod: "whatsapp",
          consent: true,
        }),
      });

      const json = await res.json();

      if (!res.ok || !json.success) {
        throw new Error(
          json.error || "Failed to submit enquiry. Please try again."
        );
      }

      setStatus("success");
      setReferenceId(json.referenceId || "Pii-CONFIRMED");
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error && err.message
          ? err.message
          : "An unexpected error occurred. Please contact us via WhatsApp."
      );
    } finally {
      setLoading(false);
    }
  };

  if (status === "success") {
    return (
      <div className="bg-[#0b0b0e] rounded-3xl p-8 sm:p-10 border border-white/[0.15] shadow-2xl text-center flex flex-col items-center">
        <div className="w-14 h-14 rounded-2xl bg-blue-500/10 text-blue-400 border border-blue-400/20 flex items-center justify-center mb-4">
          <CheckCircle2 className="w-7 h-7" />
        </div>
        <h3 className="font-heading text-2xl font-bold text-white tracking-tight">
          Thank You, {formData.contactPerson}
        </h3>
        <p className="text-zinc-400 text-sm sm:text-base mt-2 max-w-md leading-relaxed">
          We received your enquiry for{" "}
          <strong className="text-white">{formData.institutionName}</strong> and
          will reach out shortly.
        </p>

        <div className="my-5 px-4 py-2.5 rounded-xl bg-[#141418] border border-white/[0.08] flex items-center justify-between w-full max-w-xs text-xs">
          <span className="text-zinc-400 font-mono">Reference ID</span>
          <span className="font-mono font-bold text-white">{referenceId}</span>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto mt-2">
          <a
            href={`https://wa.me/917989995014?text=Hi%20Pii%20Digital%20Media%2C%20I%20just%20booked%20a%20strategy%20consultation%20for%20${encodeURIComponent(
              formData.institutionName
            )}%20(Ref%3A%20${referenceId}).`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white text-black font-semibold text-sm hover:bg-zinc-200 transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Chat on WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="px-6 py-3 rounded-full bg-white/[0.04] hover:bg-white/[0.08] text-zinc-300 hover:text-white border border-white/[0.1] font-mono text-xs transition-colors cursor-pointer"
          >
            Submit Another
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-[#0b0b0e] rounded-3xl p-6 sm:p-9 border border-white/[0.09] shadow-2xl"
    >
      {/* Header */}
      <div className="mb-6 pb-5 border-b border-white/[0.08]">
        <h3 className="font-heading text-xl sm:text-2xl font-bold text-white tracking-tight">
          Book a Free Strategy Call
        </h3>
        <p className="text-zinc-400 text-sm mt-1">
          Share your school details and we&apos;ll get back within 24 hours.
        </p>
      </div>

      {status === "error" && (
        <div className="mb-5 p-3.5 rounded-xl bg-red-950/40 border border-red-800/70 text-red-300 text-sm flex items-start gap-2.5">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-400" />
          <div>{errorMessage}</div>
        </div>
      )}

      <div className="space-y-5">
        {/* Row 1: School Name & Contact Person */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-zinc-300 mb-2">
              School / College Name *
            </label>
            <div className="relative">
              <input
                type="text"
                required
                value={formData.institutionName}
                onChange={(e) =>
                  setFormData({ ...formData, institutionName: e.target.value })
                }
                placeholder="e.g. CMR School, Kompally"
                className="w-full h-12 px-4 pl-10 rounded-xl bg-[#141418] border border-white/[0.09] focus:border-blue-400/60 text-white text-sm placeholder:text-zinc-500 outline-none transition-colors"
              />
              <Building className="w-4 h-4 text-zinc-500 absolute left-3.5 top-4 pointer-events-none" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-300 mb-2">
              Your Name &amp; Role *
            </label>
            <div className="relative">
              <input
                type="text"
                required
                value={formData.contactPerson}
                onChange={(e) =>
                  setFormData({ ...formData, contactPerson: e.target.value })
                }
                placeholder="e.g. Principal / Management"
                className="w-full h-12 px-4 pl-10 rounded-xl bg-[#141418] border border-white/[0.09] focus:border-blue-400/60 text-white text-sm placeholder:text-zinc-500 outline-none transition-colors"
              />
              <User className="w-4 h-4 text-zinc-500 absolute left-3.5 top-4 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Row 2: Phone & Email */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-zinc-300 mb-2">
              Phone / WhatsApp *
            </label>
            <div className="relative">
              <input
                type="tel"
                required
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                placeholder="+91 98765 43210"
                className="w-full h-12 px-4 pl-10 rounded-xl bg-[#141418] border border-white/[0.09] focus:border-blue-400/60 text-white text-sm placeholder:text-zinc-500 outline-none transition-colors"
              />
              <PhoneCall className="w-4 h-4 text-zinc-500 absolute left-3.5 top-4 pointer-events-none" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-300 mb-2">
              Official Email *
            </label>
            <div className="relative">
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                placeholder="admissions@yourschool.edu"
                className="w-full h-12 px-4 pl-10 rounded-xl bg-[#141418] border border-white/[0.09] focus:border-blue-400/60 text-white text-sm placeholder:text-zinc-500 outline-none transition-colors"
              />
              <Mail className="w-4 h-4 text-zinc-500 absolute left-3.5 top-4 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Quick Focus Selection */}
        <div>
          <label className="block text-xs font-medium text-zinc-300 mb-2.5">
            What do you need help with?
          </label>
          <div className="flex flex-wrap gap-2">
            {quickGoals.map((goal) => {
              const selected = formData.servicesRequired.includes(goal);
              return (
                <button
                  type="button"
                  key={goal}
                  onClick={() => handleGoalToggle(goal)}
                  className={`px-4 py-2 rounded-full text-xs font-medium border transition-all cursor-pointer ${
                    selected
                      ? "bg-white text-black font-semibold border-white"
                      : "bg-[#141418] border-white/[0.09] text-zinc-300 hover:border-white/[0.25] hover:text-white"
                  }`}
                >
                  {goal}
                </button>
              );
            })}
          </div>
        </div>

        {/* Notes */}
        <div>
          <label className="block text-xs font-medium text-zinc-300 mb-2">
            Notes (Optional)
          </label>
          <textarea
            rows={3}
            value={formData.notes}
            onChange={(e) =>
              setFormData({ ...formData, notes: e.target.value })
            }
            placeholder="Share your upcoming admission goals or requirements..."
            className="w-full p-4 rounded-xl bg-[#141418] border border-white/[0.09] focus:border-blue-400/60 text-white text-sm placeholder:text-zinc-500 outline-none transition-colors resize-none"
          />
        </div>

        {/* Submit */}
        <div className="pt-1">
          <button
            type="submit"
            disabled={loading}
            className="w-full h-12 rounded-full bg-white hover:bg-zinc-200 text-black font-semibold text-sm tracking-tight transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 active:scale-[0.99]"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-black" />
                <span>Booking Consultation...</span>
              </>
            ) : (
              <>
                <span>Book Free Consultation</span>
                <ArrowRight className="w-4 h-4 text-black" />
              </>
            )}
          </button>
        </div>
      </div>
    </form>
  );
}
