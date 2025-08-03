'use client'
import React, { useState, Suspense } from 'react'
import 'antd/dist/reset.css'
import { IProducts } from '@/interface'
import ProductDetailCard from '@/components/common/productDetail'
import dynamic from 'next/dynamic'
import { getProductsById } from '@/services/fetchDatas'
import { Spin } from 'antd'  // Ant Design spinner import

const ProductsCards = dynamic(() => import('@/components/common/productCards'), {
  ssr: false,
  loading: () => (
    <div className="py-10 flex items-center justify-center text-center">
      <Spin size="large" className="custom-spin"  />
    </div>
  )
})

export default function ProductsPage() {
  const [selectedProduct, setSelectedProduct] = useState<IProducts | null>(null)

  const handleSelect = async (id: number) => {
    try {
      const data = await getProductsById(id)
      setSelectedProduct(data)
    } catch (err) {
      console.error('Error fetching product detail:', err)
    }
  }

  return (
    <div>
      {selectedProduct ? (
        <ProductDetailCard
          product={selectedProduct}
          onBack={() => setSelectedProduct(null)}
        />
      ) : (
        <ProductsCards onSelect={handleSelect} />
      )}
    </div>
  )
}
