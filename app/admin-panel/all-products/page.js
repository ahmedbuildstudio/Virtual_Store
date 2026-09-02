'use client';

import { Suspense } from 'react';
import AllProducts from '../../../pages/AllProducts';

export const dynamic = 'force-dynamic'

export default function AllProductsPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <AllProducts />
    </Suspense>
  );
}
