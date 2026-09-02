'use client';

import { Suspense } from 'react';
import OrderPlaced from '../../pages/OrderPlaced';

export const dynamic = 'force-dynamic'

export default function OrderPlacedPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <OrderPlaced />
    </Suspense>
  );
}
