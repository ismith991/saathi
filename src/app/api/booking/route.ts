import { NextRequest, NextResponse } from 'next/server';
import { db, generateBookingReference } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { doctorId, name, phone, email, country, language, date, time, complaint } = body;

    // Create or get patient
    let patientResult = await db.execute({
      sql: 'SELECT id FROM patients WHERE phone = ?',
      args: [phone]
    });

    let patientId: number;
    if (patientResult.rows.length > 0) {
      patientId = Number(patientResult.rows[0].id);
    } else {
      const insertPatient = await db.execute({
        sql: `INSERT INTO patients (name, phone, email, country_of_residence, language_preference) 
              VALUES (?, ?, ?, ?, ?)`,
        args: [name, phone, email || '', country, language || 'en']
      });
      patientId = Number(insertPatient.lastInsertRowid);
    }

    // Find available slot
    const availabilityResult = await db.execute({
      sql: `SELECT id FROM availability 
            WHERE doctor_id = ? AND date = ? AND start_time = ? AND is_booked = 0
            LIMIT 1`,
      args: [doctorId, date, time]
    });

    if (availabilityResult.rows.length === 0) {
      return NextResponse.json({ error: 'Slot not available' }, { status: 400 });
    }

    const availabilityId = availabilityResult.rows[0].id;
    const bookingRef = generateBookingReference();

    // Create booking
    await db.execute({
      sql: `INSERT INTO bookings (patient_id, doctor_id, availability_id, complaint, status, booking_reference)
            VALUES (?, ?, ?, ?, 'pending', ?)`,
      args: [patientId, doctorId, availabilityId, complaint, bookingRef]
    });

    // Mark slot as booked
    await db.execute({
      sql: 'UPDATE availability SET is_booked = 1 WHERE id = ?',
      args: [availabilityId]
    });

    return NextResponse.json({ 
      success: true, 
      bookingReference: bookingRef,
      whatsappLink: `https://wa.me/${process.env.WHATSAPP_NUMBER}?text=Hi%20Saathi,%20I%20have%20a%20booking%20${bookingRef}`
    });
  } catch (error) {
    console.error('Booking error:', error);
    return NextResponse.json({ error: 'Booking failed' }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const ref = searchParams.get('ref');

  if (!ref) {
    return NextResponse.json({ error: 'Reference required' }, { status: 400 });
  }

  const result = await db.execute({
    sql: `SELECT b.booking_reference, b.status, b.complaint, b.created_at,
                 p.name as patient_name, p.phone, p.country_of_residence,
                 d.name as doctor_name, d.specialty,
                 a.date, a.start_time, a.end_time
          FROM bookings b
          JOIN patients p ON b.patient_id = p.id
          JOIN doctors d ON b.doctor_id = d.id
          JOIN availability a ON b.availability_id = a.id
          WHERE b.booking_reference = ?`,
    args: [ref]
  });

  if (result.rows.length === 0) {
    return NextResponse.json({ error: 'Booking not found' }, { status: 404 });
  }

  return NextResponse.json(result.rows[0]);
}
