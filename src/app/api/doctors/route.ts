import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET() {
  const doctors = await db.execute({
    sql: 'SELECT * FROM doctors WHERE is_active = 1'
  });
  return NextResponse.json(doctors.rows);
}
