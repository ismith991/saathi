'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';

interface Booking {
  booking_reference: string;
  status: string;
  patient_name: string;
  phone: string;
  country_of_residence: string;
  doctor_name: string;
  specialty: string;
  date: string;
  start_time: string;
  end_time: string;
  created_at: string;
}

export default function ConfirmPage() {
  const params = useParams();
  const ref = params['booking-ref'] as string;
  
  const [booking, setBooking] = useState<Booking | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch(`/api/booking?ref=${ref}`)
      .then(res => res.json())
      .then(data => {
        if (data.error) {
          setError(true);
        } else {
          setBooking(data);
        }
        setLoading(false);
      })
      .catch(() => {
        setError(true);
        setLoading(false);
      });
  }, [ref]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#0D5C3D]"></div>
      </div>
    );
  }

  if (error || !booking) {
    return (
      <main className="max-w-2xl mx-auto px-4 py-12 text-center">
        <div className="card p-8">
          <div className="text-4xl mb-4">😕</div>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">Booking Not Found</h1>
          <p className="text-gray-600 mb-6">We couldn't find a booking with that reference number.</p>
          <Link href="/doctors" className="btn-primary inline-block">
            Book a Consultation
          </Link>
        </div>
      </main>
    );
  }

  const whatsappLink = `https://wa.me/9779761767802?text=Hi%20Saathi,%20my%20booking%20is%20${booking.booking_reference}`;

  return (
    <main className="max-w-2xl mx-auto px-4 py-12">
      <div className="card p-8 text-center">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="text-3xl">✅</span>
        </div>
        
        <h1 className="text-2xl font-bold text-[#0D5C3D] mb-2">Booking Confirmed!</h1>
        <p className="text-gray-600 mb-6">Your consultation has been scheduled</p>

        <div className="bg-gray-50 rounded-lg p-6 mb-6 text-left">
          <div className="flex justify-between items-center mb-4 pb-4 border-b">
            <span className="text-gray-600">Reference</span>
            <span className="font-mono font-bold text-lg">{booking.booking_reference}</span>
          </div>
          
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Doctor</span>
              <span className="font-medium">{booking.doctor_name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Date</span>
              <span className="font-medium">
                {new Date(booking.date).toLocaleDateString('en-US', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Time</span>
              <span className="font-medium">{booking.start_time}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Status</span>
              <span className={`px-2 py-1 rounded text-sm ${
                booking.status === 'confirmed' ? 'bg-green-100 text-green-700' :
                booking.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                'bg-gray-100 text-gray-700'
              }`}>
                {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
              </span>
            </div>
          </div>
        </div>

        <a 
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary inline-flex items-center gap-2 mb-4"
        >
          <span>💬</span> Confirm via WhatsApp
        </a>

        <p className="text-sm text-gray-500">
          We've sent a confirmation to your WhatsApp. The doctor will contact you at the scheduled time.
        </p>
      </div>

      <div className="mt-6 text-center">
        <Link href="/" className="text-[#0D5C3D] text-sm">← Back to Home</Link>
      </div>
    </main>
  );
}
