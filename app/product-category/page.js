'use client';

import { Suspense } from 'react';
import CategoryProduct from '../../pages/CategoryProduct';

export const dynamic = 'force-dynamic'

export default function CategoryProductPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <CategoryProduct />
    </Suspense>
  );
}
