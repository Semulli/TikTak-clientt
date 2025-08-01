'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/custom/Navbar';
import Breadcrumb from '@/components/custom/Breadcrumb';
import CheckoutForm from '@/components/common/Checkout/CheckoutForm';
import CheckoutSummary from '@/components/common/Checkout/CheckoutSummary';
import { useBasket } from '@/stores/basketStore';

export default function CheckoutPage() {
  const router = useRouter();
  const { items } = useBasket();
  const firstCategory = items[0]?.product?.category?.name;

  useEffect(() => {
    const token = localStorage.getItem('access_token');
    if (!token) {
      router.replace('/login');
    }
  }, [router]);

  return (
    <div className=" bg-[#F6F5FB]">
      <div className=" bg-white">
        <div className=" mx-auto px-8">
          <Navbar />
        </div>
      </div>
      <div className=" mx-auto px-8 py-2">
        <Breadcrumb category={firstCategory || undefined} />
        {/* Başlıqlar paralel */}
        <div className="flex mb-4 justify-between">
          <h2 className="text-2xl font-bold">Sifarişin tamamlanması</h2>
          <h2 className="text-xl font-semibold text-right w-[400px] mx-auto">Xülasə</h2>
        </div>
        <div className="bg-[#F7F7FB] min-h-[calc(100vh-120px)]">
          <div className="flex gap-6">
            <div className="flex-1">
              <CheckoutForm />
            </div>
            <div >
              <CheckoutSummary />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
