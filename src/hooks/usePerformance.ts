import { useEffect, useCallback } from "react";

interface PerformanceMetrics {
  loadTime: number;
  domContentLoaded: number;
  firstContentfulPaint: number;
  largestContentfulPaint: number;
  firstInputDelay: number;
  cumulativeLayoutShift: number;
}
interface LayoutShift extends PerformanceEntry {
  value: number;
  hadRecentInput: boolean;
}

export const usePerformance = () => {
  const measurePerformance = useCallback(() => {
    const metrics: Partial<PerformanceMetrics> = {};

    // Navigation timing
    if ("navigation" in performance) {
      const navigation = performance.getEntriesByType(
        "navigation"
      )[0] as PerformanceNavigationTiming;
      metrics.loadTime = navigation.loadEventEnd - navigation.loadEventStart;
      metrics.domContentLoaded =
        navigation.domContentLoadedEventEnd -
        navigation.domContentLoadedEventStart;
    }

    // First Contentful Paint
    if ("PerformanceObserver" in window) {
      const paintObserver = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (entry.name === "first-contentful-paint") {
            metrics.firstContentfulPaint = entry.startTime;
          }
        }
      });
      paintObserver.observe({ entryTypes: ["paint"] });
    }

    // Largest Contentful Paint
    if ("PerformanceObserver" in window) {
      const lcpObserver = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          metrics.largestContentfulPaint = entry.startTime;
        }
      });
      lcpObserver.observe({ entryTypes: ["largest-contentful-paint"] });
    }

    // First Input Delay
    if ("PerformanceObserver" in window) {
      const fidObserver = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          const timing = entry as PerformanceEventTiming;
          metrics.firstInputDelay = timing.processingStart - timing.startTime;
        }
      });
      fidObserver.observe({ entryTypes: ["first-input"] });
    }

    // Cumulative Layout Shift
    if ("PerformanceObserver" in window) {
      const clsObserver = new PerformanceObserver((list) => {
        let cls = 0;
        for (const entry of list.getEntries()) {
          const shift = entry as LayoutShift;
          if (!shift.hadRecentInput) {
            cls += shift.value;
          }
        }
        metrics.cumulativeLayoutShift = cls;
      });

      clsObserver.observe({ entryTypes: ["layout-shift"] });
    }

    // Log metrics
    console.log("Performance Metrics:", metrics);

    // Send to analytics (if needed)
    if (process.env.NODE_ENV === "production") {
      // Analytics service call
      // analytics.track('performance_metrics', metrics);
    }

    return metrics;
  }, []);

  const measureComponentLoad = useCallback((componentName: string) => {
    const startTime = performance.now();

    return () => {
      const loadTime = performance.now() - startTime;
      console.log(`${componentName} load time:`, loadTime);

      if (process.env.NODE_ENV === "production") {
        // analytics.track('component_load_time', { component: componentName, loadTime });
      }
    };
  }, []);

  const measureApiCall = useCallback((endpoint: string) => {
    const startTime = performance.now();

    return () => {
      const responseTime = performance.now() - startTime;
      console.log(`${endpoint} response time:`, responseTime);

      if (process.env.NODE_ENV === "production") {
        // analytics.track('api_response_time', { endpoint, responseTime });
      }
    };
  }, []);

  useEffect(() => {
    // Measure initial page load
    if (typeof window !== "undefined") {
      window.addEventListener("load", measurePerformance);

      return () => {
        window.removeEventListener("load", measurePerformance);
      };
    }
  }, [measurePerformance]);

  return {
    measurePerformance,
    measureComponentLoad,
    measureApiCall,
  };
};
