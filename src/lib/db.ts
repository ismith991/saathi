import { createClient } from '@libsql/client';

// For local development, use local SQLite file
// For Vercel production, use TURSO_DATABASE_URL from env
const databaseUrl = process.env.TURSO_DATABASE_URL || 'file:local.db';
const databaseAuthToken = process.env.TURSO_AUTH_TOKEN;

export const db = createClient({
  url: databaseUrl,
  authToken: databaseAuthToken,
});

export async function initializeDatabase() {
  // Create tables
  await db.execute(`
    CREATE TABLE IF NOT EXISTS patients (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT,
      country_of_residence TEXT NOT NULL,
      language_preference TEXT DEFAULT 'en',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await db.execute(`
    CREATE TABLE IF NOT EXISTS doctors (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      specialty TEXT NOT NULL,
      bio TEXT,
      photo_url TEXT,
      is_active INTEGER DEFAULT 1
    )
  `);

  await db.execute(`
    CREATE TABLE IF NOT EXISTS availability (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      doctor_id INTEGER NOT NULL,
      date TEXT NOT NULL,
      start_time TEXT NOT NULL,
      end_time TEXT NOT NULL,
      is_booked INTEGER DEFAULT 0,
      FOREIGN KEY (doctor_id) REFERENCES doctors(id)
    )
  `);

  await db.execute(`
    CREATE TABLE IF NOT EXISTS bookings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      patient_id INTEGER NOT NULL,
      doctor_id INTEGER NOT NULL,
      availability_id INTEGER NOT NULL,
      complaint TEXT,
      status TEXT DEFAULT 'pending',
      booking_reference TEXT UNIQUE NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (patient_id) REFERENCES patients(id),
      FOREIGN KEY (doctor_id) REFERENCES doctors(id),
      FOREIGN KEY (availability_id) REFERENCES availability(id)
    )
  `);

  await db.execute(`
    CREATE TABLE IF NOT EXISTS waitlist (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      phone TEXT NOT NULL,
      country TEXT NOT NULL,
      support_type TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Seed a default doctor if none exists
  const doctors = await db.execute('SELECT COUNT(*) as count FROM doctors');
  if (doctors.rows[0].count === 0) {
    await db.execute(`
      INSERT INTO doctors (name, specialty, bio, photo_url, is_active)
      VALUES (
        'Dr. Yathartha',
        'Clinical Psychologist',
        'Specialized in mental health and wellness for migrant workers. Helping you navigate the challenges of life abroad with compassionate care.',
        '/images/doctor.jpg',
        1
      )
    `);
  }
}

export function generateBookingReference(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let ref = 'SA';
  for (let i = 0; i < 6; i++) {
    ref += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return ref;
}
