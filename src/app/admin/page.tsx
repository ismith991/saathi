'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

interface Booking {
  id: number;
  booking_reference: string;
  status: string;
  patient_name: string;
  doctor_name: string;
  date: string;
}

interface WaitlistEntry {
  id: number;
  name: string;
  phone: string;
  country: string;
  support_type: string;
  created_at: string;
}

export default function AdminPage() {
  const router = useRouter();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [waitlist, setWaitlist] = useState<WaitlistEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<'bookings' | 'waitlist'>('bookings');

  useEffect(() => {
    // Simple admin check
    const hasAuth = document.cookie.includes('doctor_auth=true');
    if (!hasAuth) {
      router.push('/doctor/login');
      return;
    }

    Promise.all([
      fetch('/api/bookings?admin=true').then(r => r.json()),
      fetch('/api/waitlist').then(r => r.json())
    ]).then(([bookingsData, waitlistData]) => {
      setBookings(bookingsData);
      setWaitlist(waitlistData);
      setLoading(false);
    });
  }, [router]);

  const updateStatus = async (bookingId: number, status: string) => {
    await fetch('/api/bookings', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ bookingId, status })
    });
    setBookings(bookings.map(b => 
      b.id === bookingId ? { ...b, status } : b
    ));
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#0D5C3D]"></div>
      </div>
    );
  }

  return (
    <main className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-[#0D5C3D] mb-6">Admin Panel</h1>

      {/* Tabs */}
      <div className="flex gap-4 mb-6 border-b">
        <button
          onClick={() => setTab('bookings')}
          className={`pb-2 px-1 font-medium ${tab === 'bookings' ? 'text-[#0D5C3D] border-b-2 border-[#0D5C3D]' : 'text-gray-500'}`}
        >
          All Bookings ({bookings.length})
        </button>
        <button
          onClick={() => setTab('waitlist')}
          className={`pb-2 px-1 font-medium ${tab === 'waitlist' ? 'text-[#0D5C3D] border-b-2 border-[#0D5C3D]' : 'text-gray-500'}`}
        >
          Waitlist ({waitlist.length})
        </button>
      </div>

      {tab === 'bookings' && (
        <div className="card overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Ref</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Patient</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Doctor</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Date</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Status</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {bookings.map(booking => (
                <tr key={booking.id} className="text-sm">
                  <td className="px-4 py-3 font-mono">{booking.booking_reference}</td>
                  <td className="px-4 py-3">{booking.patient_name}</td>
                  <td className="px-4 py-3">{booking.doctor_name}</td>
                  <td className="px-4 py-3">{new Date(booking.date).toLocaleDateString()}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded text-xs ${
                      booking.status === 'confirmed' ? 'bg-green-100 text-green-700' :
                      booking.status === 'cancelled' ? 'bg-red-100 text-red-700' :
                      'bg-yellow-100 text-yellow-700'
                    }`}>
                      {booking.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    {booking.status !== 'cancelled' && (
                      <button 
                        onClick={() => updateStatus(booking.id, 'cancelled')}
                        className="text-red-500 text-xs"
                      >
                        Cancel
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {bookings.length === 0 && (
            <p className="p-4 text-center text-gray-500">No bookings yet</p>
          )}
        </div>
      )}

      {tab === 'waitlist' && (
        <div className="card overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Name</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Phone</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Country</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Interest</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {waitlist.map(entry => (
                <tr key={entry.id} className="text-sm">
                  <td className="px-4 py-3">{entry.name}</td>
                  <td className="px-4 py-3">{entry.phone}</td>
                  <td className="px-4 py-3">{entry.country}</td>
                  <td className="px-4 py-3">{entry.support_type || '-'}</td>
                  <td className="px-4 py-3">{new Date(entry.created_at).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {waitlist.length === 0 && (
            <p className="p-4 text-center text-gray-500">No waitlist entries</p>
          )}
        </div>
      )}
    </main>
  );
}
