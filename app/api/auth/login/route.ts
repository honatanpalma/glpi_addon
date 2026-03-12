import { NextResponse } from 'next/server';
import { findUserByEmail } from '@/lib/db';

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json({ error: 'Email and password are required' }, { status: 400 });
    }

    const user = findUserByEmail(email);

    if (!user || user.passwordHash !== password) {
      return NextResponse.json({ error: 'Invalid email or password' }, { status: 401 });
    }

    // Determine MFA status
    if (user.mfaEnabled) {
      return NextResponse.json({ 
        success: true, 
        requireMfa: true,
        userId: user.id,
        email: user.email 
      });
    }

    // In a full implementation, if MFA was disabled, we'd log them in directly here.
    // For this GLPI mock, we mandate MFA or force them to set it up.
    return NextResponse.json({ 
      success: true, 
      requireMfaSetup: true,
      userId: user.id,
      email: user.email 
    });

  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
