import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function POST(request: Request) {
  try {
    const { name, email, message } = await request.json();
    if (!email) {
      return NextResponse.json({ error: 'Email is required.' }, { status: 400 });
    }
    const dataPath = path.join(process.cwd(), 'data', 'contacts.json');
    let contacts = [];
    if (fs.existsSync(dataPath)) {
      const file = fs.readFileSync(dataPath, 'utf-8');
      contacts = JSON.parse(file);
    }
    contacts.push({ name, email, message, date: new Date().toISOString() });
    fs.writeFileSync(dataPath, JSON.stringify(contacts, null, 2));
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to save contact.' }, { status: 500 });
  }
}
