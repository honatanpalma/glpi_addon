import { NextResponse } from 'next/server';
import { findUserByEmail, createSession } from '@/lib/db';
import { authenticator } from '@otplib/preset-default';

// Increase token validation window slightly for easier testing
authenticator.options = { window: 1 };

export async function POST(request: Request) {
  try {
    const { email, token } = await request.json();

    if (!email || !token) {
      return NextResponse.json({ error: 'Email and MFA token are required' }, { status: 400 });
    }

    const user = findUserByEmail(email);

    if (!user) {
      return NextResponse.json({ error: 'Invalid request' }, { status: 401 });
    }

    if (!user.mfaEnabled || !user.mfaSecret) {
      return NextResponse.json({ error: 'MFA is not configured for this user' }, { status: 400 });
    }

    // Verify the TOTP code against the user's secret
    const isValid = authenticator.verify({ token, secret: user.mfaSecret });

    if (isValid) {
      // Issue session
      const sessionId = createSession(user.id);
      
      const response = NextResponse.json({ 
        success: true, 
        message: 'Authentication successful',
        user: { name: user.name, email: user.email, role: user.role }
      });

      // Set cookie logically
      response.cookies.set('glpi_session', sessionId, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/'
      });

      return response;
    } else {
      return NextResponse.json({ error: 'Invalid verification code' }, { status: 401 });
    }

  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
