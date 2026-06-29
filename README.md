# VELTRA - Website Showroom Xe Điện

Website tĩnh (Static Website) giới thiệu showroom xe điện cao cấp **VELTRA**, xây dựng bằng React 19 + Vite, không sử dụng Backend/Database/API. Toàn bộ dữ liệu nằm trong `src/data`.

## Công nghệ sử dụng

- React 19 + Vite
- React Router DOM v7
- Tailwind CSS v3 (custom design tokens, Dark Mode `class`)
- Framer Motion (animation)
- Lucide React + React Icons
- React Helmet Async (SEO)
- React Hot Toast (thông báo)

## Chạy thử dự án

```bash
npm install
npm run dev
```

M�� trình duyệt tại địa chỉ hiển thị trong terminal (thường là `http://localhost:5173`).

## Build production

```bash
npm run build
npm run preview
```

## Cấu trúc thư mục

```
src/
  assets/         Hình ảnh tĩnh (nếu có)
  components/
    layout/       Navbar, Footer, FloatingButtons
    common/       Modal, Loading, Breadcrumb, Seo, ScrollToTop
    home/         Hero, FeatureSection, PromotionSection, CTASection, TestDriveModal
    car/          CarCard, CarGrid, CarSlider, CarFilter
    news/         NewsCard, NewsGrid
    shared/       PriceTable, ImageGallery, ContactForm, FAQ, Testimonial
  context/        TestDriveContext (modal đăng ký lái thử toàn cục)
  data/           cars.js, news.js, promotions.js, faq.js, testimonials.js, brand.js
  hooks/          useDarkMode, useScrollPosition
  layouts/        MainLayout
  pages/          Home, CarList, CarDetail, PriceList, Promotions, News, NewsDetail, About, Contact, NotFound
  router/         Định nghĩa route, lazy loading từng trang
  utils/          formatPrice, animations
```

## Lưu ý

- Toàn bộ hình ảnh sử dụng placeholder từ `picsum.photos` và `i.pravatar.cc` — có thể thay bằng ảnh thật trong `src/assets/images` khi triển khai chính thức.
- Form đăng ký lái thử và form liên hệ chỉ hiển thị thông báo thành công, không gửi dữ liệu đi đâu (đúng yêu cầu không Backend).
- Dark Mode được lưu vào `localStorage` của trình duyệt người dùng.
