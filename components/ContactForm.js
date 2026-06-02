"use client";

import { useState } from "react";
import { Icon } from "./Icons";
import { whatsappLink } from "@/lib/siteConfig";

const services = [
  "AC Repair",
  "AC Installation",
  "AC Gas Refilling",
  "AC Maintenance / Service",
  "Window AC Service",
  "Split AC Service",
  "AMC Plan",
  "Commercial AC Service",
  "Other",
];

export default function ContactForm() {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    service: services[0],
    area: "",
    message: "",
  });

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = (e) => {
    e.preventDefault();
    setStatus("sending");

    // Construct WhatsApp message
    const message = `*New Service Request from Rapid Seva (Website)*
----------------------------------------
*Name:* ${form.name}
*Phone:* ${form.phone}
${form.email ? `*Email:* ${form.email}` : ""}
*Service:* ${form.service}
*Area:* ${form.area || "Not specified"}
*Message:* ${form.message || "No message provided"}
----------------------------------------`;

    // Simulate a brief delay for better UX, then redirect
    setTimeout(() => {
      setStatus("sent");
      
      // Open WhatsApp in a new tab
      window.open(whatsappLink(message), "_blank");
      
      // Reset form
      setForm({ name: "", phone: "", email: "", service: services[0], area: "", message: "" });
    }, 800);
  };

  return (
    <form
      onSubmit={onSubmit}
      className="bg-white rounded-2xl shadow-card p-6 md:p-8 space-y-4"
      noValidate
    >
      <h3 className="text-2xl font-bold text-gray-900">Book Your AC Service Today</h3>
      <p className="text-sm text-gray-600">Fill in your details and we'll call you back within 30 minutes.</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="name" className="label">Full Name *</label>
          <input
            id="name" name="name" type="text" required
            value={form.name} onChange={onChange}
            className="input"
            placeholder="Your name"
          />
        </div>
        <div>
          <label htmlFor="phone" className="label">Phone Number *</label>
          <input
            id="phone" name="phone" type="tel" required
            value={form.phone} onChange={onChange}
            className="input"
            placeholder="+91 98765 43210"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="email" className="label">Email (optional)</label>
          <input
            id="email" name="email" type="email"
            value={form.email} onChange={onChange}
            className="input"
            placeholder="you@example.com"
          />
        </div>
        <div>
          <label htmlFor="service" className="label">Service Required *</label>
          <select
            id="service" name="service" required
            value={form.service} onChange={onChange}
            className="input"
          >
            {services.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="area" className="label">Area / Locality in Patna</label>
        <input
          id="area" name="area" type="text"
          value={form.area} onChange={onChange}
          className="input"
          placeholder="e.g. Kankarbagh, Boring Road"
        />
      </div>

      <div>
        <label htmlFor="message" className="label">Describe Your Problem</label>
        <textarea
          id="message" name="message" rows="4"
          value={form.message} onChange={onChange}
          className="input resize-none"
          placeholder="AC not cooling / water leakage / making noise / installation required..."
        />
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="btn-primary w-full !py-3.5 text-base disabled:opacity-60"
      >
        {status === "sending" ? "Sending..." : (
          <>
            <Icon name="check" className="w-5 h-5" /> Request Callback
          </>
        )}
      </button>

      {status === "sent" && (
        <div className="bg-green-50 border border-green-200 text-green-800 text-sm rounded-lg p-3 flex items-center gap-2">
          <Icon name="check" className="w-4 h-4" strokeWidth={2.5} />
          Thanks! We've received your request. We'll call you back shortly.
        </div>
      )}
      {status === "error" && (
        <div className="bg-red-50 border border-red-200 text-red-800 text-sm rounded-lg p-3">
          Something went wrong. Please call us directly.
        </div>
      )}

      <p className="text-xs text-gray-500 text-center">
        By submitting, you agree to be contacted about your service request.
      </p>
    </form>
  );
}
