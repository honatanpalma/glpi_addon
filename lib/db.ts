import { authenticator } from '@otplib/preset-default';

export type UserRole = 'admin' | 'it_support' | 'finance' | 'service_support';

export interface User {
  id: string;
  email: string;
  passwordHash: string; // Simplification for mock purposes
  name: string;
  role: UserRole;
  mfaSecret: string;
  mfaEnabled: boolean;
}

// In-memory user database
export const MOCK_USERS: Record<string, User> = {
  // Pre-configured admin user with MFA already set up
  "admin@glpi.local": {
    id: "usr-1",
    email: "admin@glpi.local",
    passwordHash: "password123",
    name: "System Administrator",
    role: "admin",
    mfaSecret: "JBSWY3DPEHPK3PXP", // A static secret for testing
    mfaEnabled: true,
  },
  "itsupport@glpi.local": {
    id: "usr-2",
    email: "itsupport@glpi.local",
    passwordHash: "password123",
    name: "IT Support Tech",
    role: "it_support",
    mfaSecret: "JBSWY3DPEHPK3PXP",
    mfaEnabled: true,
  },
  "finance@glpi.local": {
    id: "usr-3",
    email: "finance@glpi.local",
    passwordHash: "password123",
    name: "Finance Manager",
    role: "finance",
    mfaSecret: "JBSWY3DPEHPK3PXP",
    mfaEnabled: true,
  },
  "service@glpi.local": {
    id: "usr-4",
    email: "service@glpi.local",
    passwordHash: "password123",
    name: "Service Desk Agent",
    role: "service_support",
    mfaSecret: "JBSWY3DPEHPK3PXP",
    mfaEnabled: true,
  }
};

export function findUserByEmail(email: string): User | undefined {
  return MOCK_USERS[email];
}

// Simple in-memory session store (Key: sessionToken, Value: userId)
export const SESSIONS: Record<string, string> = {};

export function createSession(userId: string): string {
  const token = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
  SESSIONS[token] = userId;
  return token;
}
