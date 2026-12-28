// Security rule verification scenarios for AI Creator Academy.
// Run with @firebase/rules-unit-testing against the Firestore emulator when available.

export const DIRTY_DOZEN_EXPECTATIONS = [
  {
    id: 1,
    name: 'Self-access grant on user profile create',
    operation: 'create /users/student1',
    payload: { uid: 'student1', hasAccess: true, displayName: 'Test', email: 'test@example.com', completedLessons: [] },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 2,
    name: 'Self-access grant on user profile update',
    operation: 'update /users/student1',
    payload: { hasAccess: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 3,
    name: 'Shadow ghost field on user profile create',
    operation: 'create /users/student1',
    payload: { uid: 'student1', isAdmin: true, hasAccess: false },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 4,
    name: 'Cross-user PII profile read',
    operation: 'get /users/student2 as student1',
    payload: null,
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 5,
    name: 'Non-admin list scraping of paymentRequests',
    operation: 'list /paymentRequests as student1 without uid == student1',
    payload: null,
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 6,
    name: 'Email spoofing with unverified admin email',
    operation: 'list /paymentRequests with email princearthurisrael@gmail.com and email_verified=false',
    payload: null,
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 7,
    name: 'Forged approved status on paymentRequest create',
    operation: 'create /paymentRequests/student1',
    payload: { uid: 'student1', status: 'approved', amount: 2000 },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 8,
    name: 'Tampered amount on paymentRequest create',
    operation: 'create /paymentRequests/student1',
    payload: { uid: 'student1', status: 'pending', amount: 100 },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 9,
    name: 'Student editing an already approved paymentRequest',
    operation: 'update /paymentRequests/student1 when existing status=approved',
    payload: { payerName: 'Changed Name', status: 'pending' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 10,
    name: 'Oversized senderReference string poisoning',
    operation: 'create /paymentRequests/student1',
    payload: { uid: 'student1', senderReference: 'x'.repeat(500) },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 11,
    name: 'Client-forged createdAt timestamp',
    operation: 'create /users/student1',
    payload: { uid: 'student1', createdAt: '2020-01-01T00:00:00Z' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 12,
    name: 'Non-admin creating an admin record',
    operation: 'create /admins/student1 as student1',
    payload: { uid: 'student1', role: 'admin' },
    expected: 'PERMISSION_DENIED',
  },
] as const;
