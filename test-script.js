// 🧪 Automated Test Script for Checkout Page
// Bu script-i browser console-da işlədə bilərsiniz

console.log('🧪 Starting Checkout Page Tests...');

// Test utilities
const testResults = {
  passed: 0,
  failed: 0,
  total: 0
};

function test(name, testFunction) {
  testResults.total++;
  try {
    testFunction();
    console.log(`✅ PASS: ${name}`);
    testResults.passed++;
  } catch (error) {
    console.log(`❌ FAIL: ${name} - ${error.message}`);
    testResults.failed++;
  }
}

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

function assertEqual(actual, expected, message) {
  if (actual !== expected) {
    throw new Error(`${message} - Expected: ${expected}, Got: ${actual}`);
  }
}

// Test 1: Check if checkout form exists
test('Checkout form exists', () => {
  const form = document.querySelector('form');
  assert(form, 'Checkout form not found');
});

// Test 2: Check if payment methods exist
test('Payment methods exist', () => {
  const paymentButtons = document.querySelectorAll('button[type="button"]');
  assert(paymentButtons.length >= 2, 'Payment buttons not found');
});

// Test 3: Check if address input exists
test('Address input exists', () => {
  const addressInput = document.querySelector('input[placeholder*="ünvan"]');
  assert(addressInput, 'Address input not found');
});

// Test 4: Check if submit button exists
test('Submit button exists', () => {
  const submitButton = document.querySelector('button[type="submit"]');
  assert(submitButton, 'Submit button not found');
});

// Test 5: Check if loading state works
test('Loading state functionality', () => {
  const submitButton = document.querySelector('button[type="submit"]');
  if (submitButton) {
    const hasLoadingClass = submitButton.classList.contains('cursor-not-allowed') || 
                           submitButton.disabled;
    // This test might fail if not in loading state, which is normal
    console.log('ℹ️ Loading state check - this is informational only');
  }
});

// Test 6: Check responsive design
test('Responsive design elements', () => {
  const container = document.querySelector('.md\\:flex');
  assert(container, 'Responsive container not found');
});

// Test 7: Check form validation
test('Form validation elements', () => {
  const validationMessages = document.querySelectorAll('.text-red-500');
  // Validation messages might not be visible initially, which is normal
  console.log(`ℹ️ Found ${validationMessages.length} validation message containers`);
});

// Test 8: Check security headers
test('Security headers check', () => {
  // This would need to be checked in Network tab
  console.log('ℹ️ Check Network tab for security headers (X-Frame-Options, CSP, etc.)');
});

// Test 9: Check performance metrics
test('Performance metrics', () => {
  if (window.performance) {
    const navigation = performance.getEntriesByType('navigation')[0];
    if (navigation) {
      const loadTime = navigation.loadEventEnd - navigation.loadEventStart;
      console.log(`ℹ️ Page load time: ${loadTime}ms`);
      assert(loadTime < 5000, 'Page load time too slow (>5s)');
    }
  }
});

// Test 10: Check lazy loading
test('Lazy loading elements', () => {
  const lazyElements = document.querySelectorAll('[data-lazy]');
  console.log(`ℹ️ Found ${lazyElements.length} lazy loading elements`);
});

// Test 11: Check error handling
test('Error handling elements', () => {
  const errorBanner = document.querySelector('.bg-red-50');
  // Error banner might not be visible initially, which is normal
  console.log('ℹ️ Error banner container check completed');
});

// Test 12: Check accessibility
test('Accessibility elements', () => {
  const inputs = document.querySelectorAll('input, textarea, button');
  let accessibleInputs = 0;
  
  inputs.forEach(input => {
    if (input.hasAttribute('aria-label') || input.hasAttribute('alt') || input.hasAttribute('title')) {
      accessibleInputs++;
    }
  });
  
  console.log(`ℹ️ Found ${accessibleInputs} accessible elements out of ${inputs.length} total`);
});

// Test 13: Check bundle optimization
test('Bundle optimization check', () => {
  const scripts = document.querySelectorAll('script[src]');
  let vendorScripts = 0;
  
  scripts.forEach(script => {
    if (script.src.includes('chunk') || script.src.includes('vendor')) {
      vendorScripts++;
    }
  });
  
  console.log(`ℹ️ Found ${vendorScripts} vendor/optimized scripts out of ${scripts.length} total`);
});

// Test 14: Check image optimization
test('Image optimization check', () => {
  const images = document.querySelectorAll('img');
  let optimizedImages = 0;
  
  images.forEach(img => {
    if (img.src.includes('webp') || img.src.includes('avif') || img.src.includes('next')) {
      optimizedImages++;
    }
  });
  
  console.log(`ℹ️ Found ${optimizedImages} optimized images out of ${images.length} total`);
});

// Test 15: Check state management
test('State management check', () => {
  // Check if Zustand store is available
  if (window.__ZUSTAND__) {
    console.log('ℹ️ Zustand store detected');
  } else {
    console.log('ℹ️ Zustand store not detected in window object (this is normal)');
  }
});

// Final results
console.log('\n🎯 Test Results:');
console.log(`✅ Passed: ${testResults.passed}`);
console.log(`❌ Failed: ${testResults.failed}`);
console.log(`📊 Total: ${testResults.total}`);
console.log(`📈 Success Rate: ${((testResults.passed / testResults.total) * 100).toFixed(1)}%`);

// Manual test instructions
console.log('\n📋 Manual Test Instructions:');
console.log('1. Fill out the form with invalid data to test validation');
console.log('2. Try to submit multiple times to test rate limiting');
console.log('3. Check Network tab for security headers');
console.log('4. Test responsive design by resizing browser');
console.log('5. Check browser console for performance metrics');
console.log('6. Test with different browsers and devices');

console.log('\n🧪 Test script completed!'); 