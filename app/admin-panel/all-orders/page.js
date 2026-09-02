'use client';

import { Suspense } from 'react';
import AllOrders from '../../../pages/AllOrders';

export const dynamic = 'force-dynamic'

export default function AllOrdersPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <AllOrders />
    </Suspense>
  );
}
