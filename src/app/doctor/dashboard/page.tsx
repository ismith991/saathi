'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface Booking {
  id: number;
  booking_reference: string;
  status: string;
  patient_name: string;
  phone: string;
  country_of_residence: string;
  patient_complaint: string;
  date: string;
  start_time: string;
}

export default function DoctorDashboardPage() {
  const router = useRouter();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddSlot, setShowAddSlot] = useState(false);
  const [newSlot, setNewSlot] = useState({ date: '', startTime: '09:00', endTime: '10:00' });

  useEffect(() => {
    // Check auth
    const hasAuth = document.cookie.includes('doctor_auth=true');
    if (!hasAuth) {
      router.push('/doctor/login');
      return;
    }

    fetchBookings();
  }, [router]);

  const fetchBookings = () => {
    fetch('/api/bookings?doctorId=1')
      .then(res => res.json())
      .then(data => {
        setBookings(data);
        setLoading(false);
      });
  };

  const updateStatus = async (bookingId: number, status: string) => {
    await fetch('/api/bookings', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ bookingId, status })
    });
    fetchBookings();
  };

  const addAvailability = async () => {
    await fetch('/api/availability', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        doctorId: 1,
        date: newSlot.date,
        startTime: newSlot.startTime,
        endTime: newSlot.endTime
      })
    });
    setShowAddSlot(false);
    setNewSlot({ date: '', startTime: '09:00', endTime: '10:00' });
    alert('Slot added!');
  };

  const handleLogout = () => {
    document.cookie = 'doctor_auth=; path=/; max-age=0';
    router.push('/');
  };

  // Generate next 30 days for availability
  const availableDates = Array.from({ length: 30 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    return d.toISOString().split('T')[0];
  });

  const timeSlots = [];
  for (let h = 8; h < 18; h++) {
    timeSlots.push(`${h.toString().padStart(2, '0')}:00`);
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#0D5C3D]"></div>
      </div>
    );
  }

  const upcomingBookings = bookings.filter(b => b.status !== 'cancelled' && new Date(b.date) >= new Date());
  const pastBookings = bookings.filter(b => b.status === 'cancelled' || new Date(b.date) < new Date());

  return (
    <main className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-[#0D5C3D]">Doctor Dashboard</h1>
          <p className="text-gray-600">Manage your bookings and availability</p>
        </div>
        <button onClick={handleLogout} className="text-gray-500 hover:text-[#0D5C3D]">
          Logout
        </button>
      </div>

      {/* Add Availability */}
      <div className="card p-6 mb-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="font-semibold">Add Availability</h2>
          <button 
            onClick={() => setShowAddSlot(!showAddSlot)}
            className="text-[#0D5C3D] text-sm font-medium"
          >
            {showAddSlot ? 'Cancel' : '+ Add Slot'}
          </button>
        </div>
        
        {showAddSlot && (
          <div className="flex flex-wrap gap-3">
            <select 
              className="input flex-1 min-w-[150px]"
              value={newSlot.date}
              onChange={e => setNewSlot({ ...newSlot, date: e.target.value })}
            >
              <option value="">Select Date</option>
              {availableDates.map(d => (
                <option key={d} value={d}>{new Date(d).toLocaleDateString()}</option>
              ))}
            </select>
            <select 
              className="input w-28"
              value={newSlot.startTime}
              onChange={e => setNewSlot({ ...newSlot, startTime: e.target.value })}
            >
              {timeSlots.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
            <span className="text-gray-400 self-center">to</span>
            <select 
              className="input w-28"
              value={newSlot.endTime}
              onChange={e => setNewSlot({ ...newSlot, endTime: e.target.value })}
            >
              {timeSlots.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
            <button onClick={addAvailability} className="btn-primary">
              Add
            </button>
          </div>
        )}
      </div>

      {/* Upcoming Bookings */}
      <div className="card p-6 mb-8">
        <h2 className="font-semibold mb-4">Upcoming Bookings ({upcomingBookings.length})</h2>
        
        {upcomingBookings.length === 0 ? (
          <p className="text-gray-500 text-center py-4">No upcoming bookings</p>
        ) : (
          <div className="space-y-4">
            {upcomingBookings.map(booking => (
              <div key={booking.id} className="border rounded-lg p-4">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <span className="font-mono text-sm text-gray-500">{booking.booking_reference}</span>
                    <h3 className="font-semibold">{booking.patient_name}</h3>
                  </div>
                  <span className={`px-2 py-1 rounded text-xs ${
                    booking.status === 'confirmed' ? 'bg-green-100 text-green-700' :
                    'bg-yellow-100 text-yellow-700'
                  }`}>
                    {booking.status}
                  </span>
                </div>
                <div className="text-sm text-gray-600 mb-2">
                  📅 {new Date(booking.date).toLocaleDateString()} at {booking.start_time}
                  <span className="mx-2">•</span>
                  📞 {booking.phone}
                  <span className="mx-2">•</span>
                  🌍 {booking.country_of_residence}
                </div>
                {booking.patient_complaint && (
                  <p className="text-sm text-gray-500 bg-gray-50 p-2 rounded mt-2">
                    "{booking.patient_complaint}"
                  </p>
                )}
                <div className="flex gap-2 mt-3">
                  {booking.status === 'pending' && (
                    <button 
                      onClick={() => updateStatus(booking.id, 'confirmed')}
                      className="text-sm text-[#0D5C3D] font-medium"
                    >
                      ✓ Confirm
                    </button>
                  )}
                  <a 
                    href={`https://wa.me/${booking.phone.replace(/\D/g, '')}?text=Hi%20${encodeURIComponent(booking.patient_name)},%20this%20is%20from%20Saathi`}
                    target="_blank"
                    className="text-sm text-[#0D5C3D] font-medium"
                  >
                    💬 WhatsApp
                  </a>
                  <button 
                    onClick={() => updateStatus(booking.id, 'cancelled')}
                    className="text-sm text-red-500"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Past Bookings */}
      {pastBookings.length > 0 && (
        <div className="card p-6">
          <h2 className="font-semibold mb-4 text-gray-500">Past Bookings</h2>
          <div className="space-y-2">
            {pastBookings.slice(0, 5).map(booking => (
              <div key={booking.id} className="flex justify-between text-sm text-gray-500">
                <span>{booking.patient_name} - {booking.booking_reference}</span>
                <span>{new Date(booking.date).toLocaleDateString()}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </main>
  );
}
