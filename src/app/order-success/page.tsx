'use client';
import OrderSuccess from '@/components/common/Checkout/OrderSuccess';
import Navbar from '@/components/custom/Navbar';
import { useState, useEffect } from 'react';
import { Skeleton, ConfigProvider } from 'antd';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { ROUTER } from '@/constant/router';

export default function OrderSuccessPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    // İstifadəçinin login olub-olmadığını yoxlayırıq
    const token = localStorage.getItem('access_token');
    if (!token) {
      // Əgər token yoxdursa, login səhifəsinə yönləndirilir
      router.push(ROUTER.LOGIN);
      return;
    }
    
    const timer = setTimeout(() => setLoading(false), 900);
    return () => clearTimeout(timer);
  }, [router]);
  
  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: '#4ade80',
          borderRadius: 8,
        },
      }}
    >
      <div className="min-h-screen bg-gradient-to-b from-[#F6F5FB] to-[#FFFFFF]">
        <Navbar />
        
        {/* Page decoration elements */}
        <div className="fixed top-20 left-10 w-32 h-32 bg-green-100 rounded-full opacity-20 blur-3xl"></div>
        <div className="fixed bottom-10 right-10 w-40 h-40 bg-blue-100 rounded-full opacity-20 blur-3xl"></div>
        
        {loading ? (
          <motion.div 
            className="flex justify-center items-center h-[60vh]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Skeleton.Input active style={{ width: 400, height: 200, borderRadius: 16 }} />
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <OrderSuccess />
          </motion.div>
        )}
      </div>
    </ConfigProvider>
  );
}