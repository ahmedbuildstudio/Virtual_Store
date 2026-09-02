'use client';

import { useParams } from 'next/navigation';
import ProductDetails from '../../../pages/ProductDetails';

export default function ProductPage() {
  const params = useParams();
  const productId = params.id;
  // Pass productId as prop to ProductDetails. Ensure ProductDetails component uses this prop.
  return <ProductDetails productId={productId} />;
}
