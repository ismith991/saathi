'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';

interface Doctor {
  id: number;
  name: string;
  specialty: string;
  bio: string;
}

interface TimeSlot {
  id: number;
  date: string;
  start_time: string;
  end_time: string;
}

export default function BookPage() {
  const params = useParams();
  const router = useRouter();
  const doctorId = params['doctor-id'] as string;
  
  const [step, setStep] = useState(1);
  const [doctor, setDoctor] = useState<Doctor | null>(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedSlot, setSelectedSlot] = useState<TimeSlot | null>(null);
  const [slots, setSlots] = useState<TimeSlot[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    country: 'Saudi Arabia',
    language: 'en',
    complaint: ''
  });

  // Generate next 14 days
  const dates = Array.from({ length: 14 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i + 1);
    return d.toISOString().split('T')[0];
  });

  useEffect(() => {
    // Fetch doctor
    fetch('/api/doctors')
      .then(res => res.json())
      .then(data => {
        const doc = data.find((d: Doctor) => d.id === parseInt(doctorId));
        setDoctor(doc || data[0]);
        setLoading(false);
      });
  }, [doctorId]);

  useEffect(() => {
    if (selectedDate) {
      fetch(`/api/availability?doctorId=${doctor?.id || doctorId}&date=${selectedDate}`)
        .then(res => res.json())
        .then(setSlots);
    }
  }, [selectedDate, doctor]);

  const handleSubmit = async () => {
    if (!selectedSlot) return;
    setSubmitting(true);
    
    const res = await fetch('/api/booking', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        doctorId: doctor?.id,
        ...form,
        date: selectedDate,
        time: selectedSlot.start_time
      })
    });
    
    const data = await res.json();
    if (data.success) {
      router.push(`/confirm/${data.bookingReference}`);
    }
    setSubmitting(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#0D5C3D]"></div>
      </div>
    );
  }

  return (
    <main className="max-w-2xl mx-auto px-4 py-12">
      <Link href="/doctors" className="text-[#0D5C3D] text-sm mb-4 inline-block">← Back to Doctors</Link>
      
      <h1 className="text-2xl font-bold text-[#0D5C3D] mb-2">Book Consultation</h1>
      {doctor && <p className="text-gray-600 mb-8">with {doctor.name}</p>}

      {/* Step 1: Date Selection */}
      <div className={`card p-6 mb-6 ${step !== 1 ? 'opacity-50 pointer-events-none' : ''}`}>
        <h2 className="font-semibold mb-4">1. Select Date</h2>
        <div className="grid grid-cols-4 md:grid-cols-7 gap-2">
          {dates.map(date => (
            <button
              key={date}
              onClick={() => { setSelectedDate(date); setStep(2); }}
              className={`p-2 rounded-lg text-sm border transition-all ${
                selectedDate === date 
                  ? 'bg-[#0D5C3D] text-white border-[#0D5C3D]' 
                  : 'border-gray-200 hover:border-[#0D5C3D]'
              }`}
            >
              {new Date(date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
            </button>
          ))}
        </div>
      </div>

      {/* Step 2: Time Selection */}
      <div className={`card p-6 mb-6 ${step < 2 ? 'opacity-50 pointer-events-none' : ''}`}>
        <h2 className="font-semibold mb-4">2. Select Time</h2>
        {selectedDate && (
          <div className="grid grid-cols-3 gap-2">
            {slots.length === 0 ? (
              <p className="col-span-3 text-gray-500 text-center py-4">No slots available for this date</p>
            ) : (
              slots.map(slot => (
                <button
                  key={slot.id}
                  onClick={() => { setSelectedSlot(slot); setStep(3); }}
                  className={`p-3 rounded-lg text-sm border transition-all ${
                    selectedSlot?.id === slot.id
                      ? 'bg-[#0D5C3D] text-white border-[#0D5C3D]'
                      : 'border-gray-200 hover:border-[#0D5C3D]'
                  }`}
                >
                  {slot.start_time}
                </button>
              ))
            )}
          </div>
        )}
      </div>

      {/* Step 3: Patient Form */}
      <div className={`card p-6 ${step < 3 ? 'opacity-50 pointer-events-none' : ''}`}>
        <h2 className="font-semibold mb-4">3. Your Details</h2>
        <div className="space-y-4">
          <div>
            <label className="label">Full Name *</label>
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
            <label className="label">Email (optional)</label>
            <input 
              type="email" 
              className="input"
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
            />
          </div>
          <div>
            <label className="label">Country of Residence *</label>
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
              <option>Other</option>
            </select>
          </div>
          <div>
            <label className="label">What would you like to discuss?</label>
            <textarea 
              className="input"
              rows={3}
              value={form.complaint}
              onChange={e => setForm({ ...form, complaint: e.target.value })}
              placeholder="Briefly describe your concerns..."
            />
          </div>
          <button 
            onClick={handleSubmit}
            disabled={!form.name || !form.phone || submitting}
            className="btn-primary w-full disabled:opacity-50"
          >
            {submitting ? 'Booking...' : 'Confirm Booking'}
          </button>
        </div>
      </div>
    </main>
  );
}
