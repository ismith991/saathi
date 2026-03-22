'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

interface Doctor {
  id: number;
  name: string;
  specialty: string;
  bio: string;
  photo_url: string;
}

export default function DoctorsPage() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/doctors')
      .then(res => res.json())
      .then(data => {
        setDoctors(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#0D5C3D]"></div>
      </div>
    );
  }

  return (
    <main className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-[#0D5C3D] mb-2">Our Specialists</h1>
      <p className="text-gray-600 mb-8">Choose a doctor to book your consultation</p>

      <div className="grid md:grid-cols-2 gap-6">
        {doctors.map((doctor) => (
          <div key={doctor.id} className="card hover:shadow-md transition-shadow">
            <div className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-20 h-20 bg-[#0D5C3D]/10 rounded-full flex items-center justify-center flex-shrink-0">
                  {doctor.photo_url ? (
                    <img src={doctor.photo_url} alt={doctor.name} className="w-20 h-20 rounded-full object-cover" />
                  ) : (
                    <span className="text-2xl font-bold text-[#0D5C3D]">
                      {doctor.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                    </span>
                  )}
                </div>
                <div className="flex-1">
                  <h2 className="text-xl font-semibold mb-1">{doctor.name}</h2>
                  <p className="text-[#0D5C3D] font-medium text-sm mb-2">{doctor.specialty}</p>
                  <p className="text-gray-600 text-sm line-clamp-2">{doctor.bio}</p>
                </div>
              </div>
              <Link 
                href={`/book/${doctor.id}`}
                className="btn-primary w-full mt-4 text-center block"
              >
                Book Consultation
              </Link>
            </div>
          </div>
        ))}
      </div>

      {doctors.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">No doctors available yet. Please check back soon or join our waitlist.</p>
          <Link href="/waitlist" className="btn-secondary inline-block mt-4">
            Join Waitlist
          </Link>
        </div>
      )}
    </main>
  );
}
