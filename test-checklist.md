# 🧪 Checkout Səhifəsi Test Checklist

## ✅ 1. UX/UI Test (1-ci Bənd)

### Loading States
- [ ] Sifariş göndərilərkən loading animasiyası göstərilir
- [ ] Loading spinner düzgün işləyir
- [ ] "Sifariş göndərilir..." mətni göstərilir
- [ ] Progress dots animasiyası işləyir

### Error Handling
- [ ] Error banner yuxarı sağ küncdə göstərilir
- [ ] Error mesajları 5 saniyə sonra avtomatik silinir
- [ ] Error banner-ı bağlamaq olar
- [ ] Error icon düzgün göstərilir

### Form Validation
- [ ] Ünvan validasiyası real-time işləyir
- [ ] Payment method seçimi məcburidir
- [ ] Validation mesajları icon ilə göstərilir
- [ ] Red border styling validation xətasında

### Responsive Design
- [ ] Mobile-də düzgün görünür
- [ ] Tablet-də düzgün görünür
- [ ] Desktop-da düzgün görünür
- [ ] Payment buttons responsive

## ✅ 2. Functionality Test (2-ci Bənd)

### Address Validation
- [ ] Heç bir ünvan validasiyası yoxdur
- [ ] İstifadəçi istədiyi ünvanı yaza bilər
- [ ] Boş ünvan da qəbul edilir

### Product Stock Validation
- [ ] Stok yoxlaması işləyir
- [ ] Stok xətası mesajı düzgün
- [ ] Məhsul adı stok xətasında göstərilir

### Form Submission
- [ ] Double click önlənir
- [ ] "Sifariş artıq göndərilir" mesajı
- [ ] Submit button disabled olur
- [ ] Loading state düzgün

### Order Confirmation
- [ ] Modal açılır
- [ ] Modal-da məlumatlar düzgün
- [ ] Cancel button işləyir
- [ ] Confirm button işləyir

## ✅ 3. Security Test (3-cü Bənd)

### Input Sanitization
- [ ] HTML tag-ləri silinir
- [ ] JavaScript kodları silinir
- [ ] Event handler-lər silinir
- [ ] Script tag-ləri silinir

### Rate Limiting
- [ ] Çoxlu sorğu göndərmək mümkün deyil
- [ ] Rate limit mesajı göstərilir
- [ ] 1 dəqiqə sonra yenidən cəhd edilə bilər

### CSRF Protection
- [ ] X-Requested-With header göndərilir
- [ ] 403 xətasında CSRF şübhəsi
- [ ] CSRF xətasında avtomatik logout

### API Security
- [ ] Authorization header göndərilir
- [ ] Request timestamp əlavə olunur
- [ ] 10 saniyə timeout
- [ ] Error handling düzgün

## ✅ 4. Performance Test (4-cü Bənd)

### Lazy Loading
- [ ] Form lazy load olunur
- [ ] Loading spinner göstərilir
- [ ] Intersection Observer işləyir

### Memoization
- [ ] Total price memoized
- [ ] Total items memoized
- [ ] Validation funksiyaları memoized
- [ ] Gereksiz re-render yoxdur

### Bundle Optimization
- [ ] Vendor chunk ayrı
- [ ] Antd chunk ayrı
- [ ] Bundle size optimal
- [ ] Code splitting işləyir

### Image Optimization
- [ ] OptimizedImage komponenti işləyir
- [ ] WebP format dəstəklənir
- [ ] Loading skeleton göstərilir
- [ ] Error state düzgün

## ✅ 5. Integration Test

### API Integration
- [ ] POST /orders/checkout çağırılır
- [ ] Request body düzgün format
- [ ] Response handling düzgün
- [ ] Error handling düzgün

### Navigation
- [ ] Order success səhifəsinə yönləndirir
- [ ] Basket təmizlənir
- [ ] Modal bağlanır
- [ ] State reset olunur

### State Management
- [ ] Basket store düzgün işləyir
- [ ] Form state düzgün
- [ ] Loading state düzgün
- [ ] Error state düzgün

## ✅ 6. Browser Test

### Cross Browser
- [ ] Chrome
- [ ] Firefox
- [ ] Safari
- [ ] Edge

### Device Test
- [ ] iPhone
- [ ] Android
- [ ] iPad
- [ ] Desktop

## ✅ 7. Performance Metrics

### Core Web Vitals
- [ ] First Contentful Paint < 1.8s
- [ ] Largest Contentful Paint < 2.5s
- [ ] First Input Delay < 100ms
- [ ] Cumulative Layout Shift < 0.1

### Bundle Size
- [ ] Total bundle < 500KB
- [ ] Vendor chunk < 200KB
- [ ] Antd chunk < 100KB
- [ ] Main chunk < 100KB

## 🎯 Test Nəticələri

### Passed: ___ / 50
### Failed: ___ / 50
### Total: 50 test cases

### Test Tarixi: ___
### Test Edən: ___
### Qeydlər: ___ 