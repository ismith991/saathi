'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function WaitlistPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    country: 'Saudi Arabia',
    supportType: 'general'
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    await fetch('/api/waitlist', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    });
    
    setSubmitted(true);
    setLoading(false);
  };

  if (submitted) {
    return (
      <main className="max-w-2xl mx-auto px-4 py-12">
        <div className="card p-8 text-center">
          <div className="text-4xl mb-4">🎉</div>
          <h1 className="text-2xl font-bold text-[#0D5C3D] mb-2">You're on the List!</h1>
          <p className="text-gray-600 mb-6">
            We'll notify you when consultations become available in your area.
          </p>
          <Link href="/" className="btn-primary inline-block">
            Back to Home
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="max-w-2xl mx-auto px-4 py-12">
      <div className="card p-8">
        <h1 className="text-2xl font-bold text-[#0D5C3D] mb-2">Join Our Waitlist</h1>
        <p className="text-gray-600 mb-8">
          Saathi is launching soon. Be the first to know when we start accepting bookings.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="label">Your Name *</label>
            <input 
              type="text" 
              className="input"
              value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })}
              required
            />
          </div>
          
          <div>
            <label className="label">WhatsApp Number *</label>
            <input 
              type="tel" 
              className="input"
              value={form.phone}
              onChange={e => setForm({ ...form, phone: e.target.value })}
              placeholder="+971..."
              required
            />
          </div>
          
          <div>
            <label className="label">Country *</label>
            <select 
              className="input"
              value={form.country}
              onChange={e => setForm({ ...form, country: e.target.value })}
            >
              <option>Saudi Arabia</option>
              <option>UAE</option>
              <option>Qatar</option>
              <option>Kuwait</option>
              <option>Oman</option>
              <option>Bahrain</option>
              <option>Malaysia</option>
              <option>Nepal</option>
              <option>Other</option>
            </select>
          </div>
          
          <div>
            <label className="label">What kind of support interests you?</label>
            <select 
              className="input"
              value={form.supportType}
              onChange={e => setForm({ ...form, supportType: e.target.value })}
            >
              <option value="general">General Mental Health</option>
              <option value="stress">Work Stress</option>
              <option value="anxiety">Anxiety</option>
              <option value="depression">Depression</option>
              <option value="relationships">Relationships</option>
              <option value="family">Family Issues</option>
            </select>
          </div>
          
          <button 
            type="submit" 
            disabled={loading}
            className="btn-primary w-full disabled:opacity-50"
          >
            {loading ? 'Joining...' : 'Join Waitlist'}
          </button>
        </form>
      </div>
    </main>
  );
}
