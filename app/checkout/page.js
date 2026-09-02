'use client';

import { Suspense } from 'react';
import Checkout from '../../pages/Checkout';

export const dynamic = 'force-dynamic'

export default function CheckoutPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Checkout />
    </Suspense>
  );
}
