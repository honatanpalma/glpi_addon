import { NextResponse } from 'next/server';
import { MOCK_USERS, UserRole } from '@/lib/db';

export async function POST(request: Request) {
  try {
    const { email, role } = await request.json();

    if (!email || !role) {
      return NextResponse.json({ error: 'Email and new role are required' }, { status: 400 });
    }

    // Validate role
    const validRoles: UserRole[] = ['admin', 'it_support', 'finance', 'service_support'];
    if (!validRoles.includes(role)) {
       return NextResponse.json({ error: 'Invalid role provided' }, { status: 400 });
    }

    const user = MOCK_USERS[email];

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    // Protect the primary admin from being demoted accidentally
    if (user.email === 'admin@glpi.local' && role !== 'admin') {
      return NextResponse.json({ error: 'Cannot demote the primary system administrator' }, { status: 403 });
    }

    // Mutate the mock database
    MOCK_USERS[email].role = role as UserRole;

    return NextResponse.json({ 
      success: true, 
      message: `Successfully updated ${user.name}'s role to ${role}`,
      user: {
        id: MOCK_USERS[email].id,
        email: MOCK_USERS[email].email,
        name: MOCK_USERS[email].name,
        role: MOCK_USERS[email].role
      }
    });

  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
