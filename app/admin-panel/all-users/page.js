'use client';

import { Suspense } from 'react';
import AllUsers from '../../../pages/AllUsers';

export const dynamic = 'force-dynamic'

export default function AllUsersPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <AllUsers />
    </Suspense>
  );
}
