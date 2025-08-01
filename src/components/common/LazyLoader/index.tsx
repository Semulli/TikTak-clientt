import React, { Suspense, lazy } from 'react';
import { Skeleton } from 'antd';

// Loading komponenti
const LoadingSpinner = () => (
  <div className="flex items-center justify-center p-8">
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#1BC58D]"></div>
    <span className="ml-3 text-gray-600">Yüklənir...</span>
  </div>
);

// Skeleton loading komponenti
const SkeletonLoader = ({ rows = 3, className = "" }: { rows?: number; className?: string }) => (
  <div className={className}>
    {Array.from({ length: rows }).map((_, index) => (
      <Skeleton key={index} active paragraph={{ rows: 1 }} className="mb-4" />
    ))}
  </div>
);

// Lazy loading wrapper
export const withLazyLoading = <P extends object>(
  Component: React.ComponentType<P>,
  LoadingComponent: React.ComponentType = LoadingSpinner
) => {
  const LazyComponent = lazy(() => Promise.resolve({ default: Component }));
  
  return (props: P) => (
    <Suspense fallback={<LoadingComponent />}>
      <LazyComponent {...props} />
    </Suspense>
  );
};

// Intersection Observer ilə lazy loading
export const LazyLoadOnView = ({ 
  children, 
  threshold = 0.1,
  rootMargin = '50px',
  fallback = <LoadingSpinner />
}: {
  children: React.ReactNode;
  threshold?: number;
  rootMargin?: string;
  fallback?: React.ReactNode;
}) => {
  const [isVisible, setIsVisible] = React.useState(false);
  const [isLoaded, setIsLoaded] = React.useState(false);
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  React.useEffect(() => {
    if (isVisible) {
      // Simulate loading delay
      const timer = setTimeout(() => setIsLoaded(true), 100);
      return () => clearTimeout(timer);
    }
  }, [isVisible]);

  return (
    <div ref={ref}>
      {isLoaded ? children : fallback}
    </div>
  );
};

export { LoadingSpinner, SkeletonLoader }; 