'use client';

import AdminPanel from '../../components/admin/AdminPanel';

export const dynamic = 'force-dynamic';

export default function AdminLayout({ children }) {
  return <AdminPanel>{children}</AdminPanel>;
}
