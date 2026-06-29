# Hướng dẫn triển khai VELTRA lên Vercel

Dự án là **Static Website** (React + Vite, không Backend), nên triển khai lên Vercel rất đơn giản và hoàn toàn miễn phí ở mức cơ bản.

File `vercel.json` đã được thêm vào project để xử lý SPA routing (đảm bảo khi load trực tiếp các trang con như `/xe-dien/veltra-aero` hoặc khi F5 không bị lỗi 404).

---

## Cách 1: Dùng Vercel CLI (nhanh nhất, không cần Git)

### Bước 1 - Cài Vercel CLI

```bash
npm install -g vercel
```

### Bước 2 - Đăng nhập

```bash
vercel login
```

Làm theo hướng dẫn để xác thực qua email hoặc GitHub.

### Bước 3 - Triển khai

Tại thư mục gốc của project (`ev-showroom/`):

```bash
vercel
```

CLI sẽ hỏi một số câu hỏi, trả lời như sau:

```
? Set up and deploy "ev-showroom"?  →  Y
? Which scope?                      →  (chọn account của bạn)
? Link to existing project?         →  N
? What's your project's name?       →  veltra-ev-showroom (hoặc tên bạn muốn)
? In which directory is your code?  →  ./ (Enter)
? Want to modify settings?          →  N  (vercel.json đã cấu hình sẵn)
```

Sau vài giây, bạn sẽ nhận được link **Preview** (ví dụ: `https://veltra-ev-showroom-xxxx.vercel.app`).

### Bước 4 - Triển khai bản Production

```bash
vercel --prod
```

Lệnh này tạo bản deploy chính thức, gắn với domain `.vercel.app` cố định của project.

---

## Cách 2: Dùng GitHub + Vercel Dashboard (khuyên dùng cho lâu dài)

Cách này giúp **mỗi lần bạn push code lên GitHub, Vercel sẽ tự động build & deploy lại** — phù hợp khi cần chỉnh sửa thường xuyên.

### Bước 1 - Đưa code lên GitHub

```bash
cd ev-showroom
git init
git add .
git commit -m "VELTRA EV Showroom - initial commit"
git branch -M main
git remote add origin https://github.com/<tên-github-của-bạn>/veltra-ev-showroom.git
git push -u origin main
```

> Lưu ý: file `.gitignore` đã loại trừ `node_modules` và `dist`, không cần lo push nhầm.

### Bước 2 - Import vào Vercel

1. Vào [vercel.com/new](https://vercel.com/new)
2. Đăng nhập bằng GitHub
3. Chọn **Import** repo `veltra-ev-showroom` vừa tạo
4. Vercel sẽ tự nhận diện **Framework Preset: Vite** (nhờ có `vercel.json`)
5. Kiểm tra lại cấu hình (giữ mặc định):
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`
6. Nhấn **Deploy**

Sau 30-60 giây, Vercel trả về link dạng `https://veltra-ev-showroom.vercel.app`.

Từ lần sau, mỗi lần bạn `git push`, Vercel tự động build và deploy lại — không cần làm lại các bước trên.

---

## Gắn domain riêng (tuỳ chọn)

Nếu bạn có domain riêng (ví dụ `veltra.vn`):

1. Vào project trên Vercel → tab **Settings → Domains**
2. Nhập domain → Vercel sẽ cung cấp các bản ghi DNS cần khai báo (thường là 1 bản ghi `A` hoặc `CNAME`)
3. Vào trang quản lý DNS của nhà cung cấp domain, thêm bản ghi tương ứng
4. Chờ DNS cập nhật (vài phút đến vài giờ), Vercel sẽ tự cấp SSL miễn phí (HTTPS)

---

## Lưu ý quan trọng

- Vì đây là **website tĩnh, không Backend/Database**, bạn **không cần khai báo Environment Variables** trên Vercel.
- File `vercel.json` chứa cấu hình `rewrites` để mọi route (`/bang-gia`, `/xe-dien/:slug`, `/tin-tuc/:slug`...) đều trả về `index.html`, để React Router xử lý điều hướng phía client — thiếu phần này sẽ bị lỗi **404: NOT_FOUND** khi F5 ở các trang con.
- Mỗi lần deploy lại (CLI hoặc Git push), Vercel sẽ build lại từ đầu bằng `npm install && npm run build`, đảm bảo môi trường luôn sạch.
