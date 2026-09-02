'use client';

import { Suspense } from 'react';
import Cart from '../../pages/Cart';

export const dynamic = 'force-dynamic'

export default function CartPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Cart />
    </Suspense>
  );
}
