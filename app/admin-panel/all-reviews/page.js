'use client';

import { Suspense } from 'react';
import AllReviews from '../../../pages/AllReviews';

export const dynamic = 'force-dynamic'

export default function AllReviewsPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <AllReviews />
    </Suspense>
  );
}
