'use client';

import { Suspense } from 'react';
import VerifyOTP from '../../pages/VerifyOTP';

export const dynamic = 'force-dynamic'

export default function VerifyOTPPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <VerifyOTP />
    </Suspense>
  );
}
