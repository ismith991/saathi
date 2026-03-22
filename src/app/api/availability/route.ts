import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const doctorId = searchParams.get('doctorId');
  const date = searchParams.get('date');

  if (!doctorId || !date) {
    return NextResponse.json({ error: 'Doctor ID and date required' }, { status: 400 });
  }

  const slots = await db.execute({
    sql: `SELECT * FROM availability 
          WHERE doctor_id = ? AND date = ? AND is_booked = 0
          ORDER BY start_time`,
    args: [doctorId, date]
  });

  return NextResponse.json(slots.rows);
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { doctorId, date, startTime, endTime } = body;

    // Check if slot already exists
    const existing = await db.execute({
      sql: 'SELECT id FROM availability WHERE doctor_id = ? AND date = ? AND start_time = ?',
      args: [doctorId, date, startTime]
    });

    if (existing.rows.length > 0) {
      return NextResponse.json({ error: 'Slot already exists' }, { status: 400 });
    }

    await db.execute({
      sql: `INSERT INTO availability (doctor_id, date, start_time, end_time, is_booked) 
            VALUES (?, ?, ?, ?, 0)`,
      args: [doctorId, date, startTime, endTime]
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to add availability' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const slotId = searchParams.get('slotId');

  if (!slotId) {
    return NextResponse.json({ error: 'Slot ID required' }, { status: 400 });
  }

  await db.execute({
    sql: 'DELETE FROM availability WHERE id = ? AND is_booked = 0',
    args: [slotId]
  });

  return NextResponse.json({ success: true });
}
