'use client';

import { Suspense } from 'react';
import SearchProduct from '../../pages/SearchProduct';

export const dynamic = 'force-dynamic'

export default function SearchPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <SearchProduct />
    </Suspense>
  );
}
