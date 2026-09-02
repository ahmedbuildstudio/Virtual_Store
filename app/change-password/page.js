'use client';

import { Suspense } from 'react';
import ChangePassword from '../../pages/ChangePassword';

export const dynamic = 'force-dynamic'

export default function ChangePasswordPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ChangePassword />
    </Suspense>
  );
}
