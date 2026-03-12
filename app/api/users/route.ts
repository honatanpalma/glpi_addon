import { NextResponse } from 'next/server';
import { MOCK_USERS } from '@/lib/db';

export async function GET(request: Request) {
  try {
    // Determine user session from cookie
    const sessionCookie = request.headers.get("cookie")?.split("; ").find(c => c.startsWith("glpi_session="));
    
    // In a real app we'd validate the session ID against SESSIONS
    // For this mock, we just return the users list if any authorized context asks for it
    
    // Convert object to array
    const usersList = Object.values(MOCK_USERS).map(u => ({
      id: u.id,
      email: u.email,
      name: u.name,
      role: u.role,
      mfaEnabled: u.mfaEnabled
    }));

    return NextResponse.json({ users: usersList });
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
