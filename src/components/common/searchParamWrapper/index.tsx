// components/common/SearchParamsWrapper.tsx
'use client';

import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { IProducts } from '@/interface';
import { getProducts } from '@/services/fetchDatas';

interface SearchParamsWrapperProps {
  children: (data: { filteredProducts: IProducts[]; isLoading: boolean }) => React.ReactNode;
}

export default function SearchParamsWrapper({ children }: SearchParamsWrapperProps) {
  const searchParams = useSearchParams();
  const [filteredProducts, setFilteredProducts] = useState<IProducts[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('access_token');
    if (!token) {
      setIsLoading(false);
      return;
    }

    const fetchProducts = async () => {
      try {
        setIsLoading(true);
        const categoryId = searchParams.get('categoryId');
        const searchValue = searchParams.get('search');
        
        const res = await getProducts(searchValue ?? '');
        const filtered = categoryId
          ? res.filter((el: IProducts) => el.category?.id === +categoryId)
          : res;
        setFilteredProducts(filtered);
      } catch (error) {
        console.error('Failed to fetch products:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, [searchParams]);

  return <>{children({ filteredProducts, isLoading })}</>;
}