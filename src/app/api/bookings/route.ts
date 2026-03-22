import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const doctorId = searchParams.get('doctorId');
  const admin = searchParams.get('admin');

  let query = '';
  let args: any[] = [];

  if (admin === 'true') {
    // Admin sees all bookings
    query = `SELECT b.*, p.name as patient_name, p.phone, p.country_of_residence,
                     d.name as doctor_name, a.date, a.start_time
              FROM bookings b
              JOIN patients p ON b.patient_id = p.id
              JOIN doctors d ON b.doctor_id = d.id
              JOIN availability a ON b.availability_id = a.id
              ORDER BY a.date DESC, a.start_time DESC`;
  } else if (doctorId) {
    // Doctor sees their bookings
    query = `SELECT b.*, p.name as patient_name, p.phone, p.country_of_residence,
                     p.complaint as patient_complaint, a.date, a.start_time
              FROM bookings b
              JOIN patients p ON b.patient_id = p.id
              JOIN availability a ON b.availability_id = a.id
              WHERE b.doctor_id = ?
              ORDER BY a.date ASC, a.start_time ASC`;
    args = [doctorId];
  }

  const result = await db.execute({ sql: query, args });
  return NextResponse.json(result.rows);
}

export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json();
    const { bookingId, status } = body;

    await db.execute({
      sql: 'UPDATE bookings SET status = ? WHERE id = ?',
      args: [status, bookingId]
    });

    if (status === 'cancelled') {
      // Free up the availability slot
      await db.execute({
        sql: `UPDATE availability SET is_booked = 0 
              WHERE id = (SELECT availability_id FROM bookings WHERE id = ?)`,
        args: [bookingId]
      });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Update failed' }, { status: 500 });
  }
}
