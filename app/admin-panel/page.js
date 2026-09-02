'use client';

export const dynamic = 'force-dynamic'

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminPanelPage() {
  const router = useRouter();
  useEffect(() => {
    router.replace('/admin-panel/all-products');
  }, [router]);
  return null;
}
