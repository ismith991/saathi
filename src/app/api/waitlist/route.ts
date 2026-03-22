import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, phone, country, supportType } = body;

    await db.execute({
      sql: `INSERT INTO waitlist (name, phone, country, support_type) VALUES (?, ?, ?, ?)`,
      args: [name, phone, country, supportType]
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Waitlist error:', error);
    return NextResponse.json({ error: 'Failed to join waitlist' }, { status: 500 });
  }
}

export async function GET() {
  const result = await db.execute({
    sql: 'SELECT * FROM waitlist ORDER BY created_at DESC'
  });
  return NextResponse.json(result.rows);
}
