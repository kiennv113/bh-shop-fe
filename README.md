# Nội thất Bích Hường (bh-shop-fe)

Website giới thiệu và quản lý sản phẩm cho cửa hàng **Nội thất Bích Hường** (giường, tủ, bàn ghế, đồ trang trí nội thất).

Đây là trang **trưng bày sản phẩm**: khách xem mẫu, xem giá rồi liên hệ qua điện thoại/Zalo để được tư vấn. Trang chưa có giỏ hàng hay thanh toán trực tuyến.

## Tính năng

**Khách hàng**

- Trang chủ `/`: ảnh giới thiệu, danh mục, lọc sản phẩm theo danh mục, dịch vụ, thông tin liên hệ và bản đồ.
- Trang chi tiết `/products/[slug]`: thư viện ảnh, giá, mô tả, kích thước, chất liệu, cách chăm sóc và các mẫu khác.
- Trang chính sách `/chinh-sach/[slug]`: bảo hành, bảo mật, đổi trả hàng, giao hàng; mở từ chân trang.
- Giao diện tiếng Việt, hỗ trợ điện thoại và chế độ tối theo hệ thống.

**Quản trị** (`/admin`)

- Đăng nhập bằng tài khoản quản trị.
- Thêm, sửa, xóa sản phẩm; mỗi sản phẩm có nhiều ảnh, ảnh đầu tiên là ảnh bìa.
- Thêm, sửa, xóa danh mục. Đổi tên danh mục sẽ đổi theo cho các sản phẩm bên trong; danh mục còn sản phẩm thì không xóa được.
- Soạn nội dung 4 trang chính sách bằng trình soạn thảo (tiêu đề, in đậm/nghiêng, danh sách, căn lề, liên kết).
- Tải ảnh lên Vercel Blob (JPG, PNG, WEBP, GIF, tối đa 5MB).

## Công nghệ

| Thành phần | Sử dụng |
| --- | --- |
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| Giao diện | Tailwind CSS 4 |
| Cơ sở dữ liệu | PostgreSQL (Neon) qua Prisma 5 |
| Lưu ảnh | Vercel Blob |
| Xác thực | Tự xây dựng: mật khẩu băm bằng scrypt, phiên lưu trong CSDL, cookie `httpOnly` (7 ngày) |
| Triển khai | Vercel |

> Next.js 16 có nhiều thay đổi so với các bản cũ. Trước khi sửa code, hãy xem tài liệu đi kèm trong `node_modules/next/dist/docs/`.

## Cài đặt

Yêu cầu: Node.js **20.9** trở lên, một cơ sở dữ liệu PostgreSQL và một Vercel Blob store (để tải ảnh).

1. Cài thư viện:

   ```bash
   npm install
   ```

2. Tạo file `.env` từ mẫu rồi điền giá trị:

   ```bash
   cp .env.example .env
   ```

   | Biến | Ý nghĩa |
   | --- | --- |
   | `DATABASE_URL` | Chuỗi kết nối PostgreSQL (nên dùng loại pooled của Neon) |
   | `ADMIN_PASSWORD` | Mật khẩu cho tài khoản `admin`, chỉ dùng khi seed lần đầu |
   | `BLOB_READ_WRITE_TOKEN` | Token của Vercel Blob store |

   Dùng file `.env` (không phải `.env.local`) vì Prisma CLI không đọc `.env.local`.

3. Khởi tạo cơ sở dữ liệu:

   ```bash
   npm run db:generate   # sinh Prisma Client
   npm run db:push       # tạo bảng theo prisma/schema.prisma
   npm run db:seed       # tạo tài khoản admin và dữ liệu mẫu
   ```

4. Chạy môi trường phát triển:

   ```bash
   npm run dev
   ```

   Trang chủ: <http://localhost:3000>. Trang quản trị: <http://localhost:3000/admin> (tên đăng nhập `admin`).

Lệnh seed chỉ thêm dữ liệu vào bảng đang trống. Vì vậy, đổi `ADMIN_PASSWORD` sau lần seed đầu **không** đổi mật khẩu của tài khoản đã có.

## Các lệnh

| Lệnh | Tác dụng |
| --- | --- |
| `npm run dev` | Chạy server phát triển |
| `npm run build` | Sinh Prisma Client và build bản production |
| `npm run start` | Chạy bản đã build |
| `npm run lint` | Kiểm tra mã bằng ESLint |
| `npm run db:generate` | Sinh Prisma Client |
| `npm run db:push` | Đồng bộ schema vào cơ sở dữ liệu |
| `npm run db:seed` | Nạp dữ liệu ban đầu |

## Cấu trúc thư mục

```
app/
  page.tsx              Trang chủ
  products/[slug]/      Trang chi tiết sản phẩm
  admin/                Trang quản trị (sản phẩm, danh mục)
  api/                  Route handler: auth, products, categories, upload
components/             Component dùng chung (lọc theo danh mục)
lib/
  auth/                 Băm mật khẩu, phiên đăng nhập, kiểm tra quyền
  types/                Kiểu dữ liệu và hàm tiện ích (slugify...)
  products.ts           Nghiệp vụ sản phẩm
  categories.ts         Nghiệp vụ danh mục
  db.ts                 Prisma Client
prisma/
  schema.prisma         Mô hình dữ liệu
  seed.ts               Dữ liệu mẫu
public/images/          Ảnh tĩnh
```

## Dữ liệu

- `Product`: tên, slug, giá, ghi chú, ảnh, danh mục, mô tả, điểm nổi bật, kích thước, chất liệu, cách chăm sóc.
- `Category`: tên, slug, ảnh, mô tả ngắn, mô tả dài, thứ tự.
- `Policy`: nội dung HTML của từng trang chính sách.
- `Account`, `Session`: đăng nhập quản trị.

Lưu ý khi phát triển:

- Giá là **chuỗi** đã định dạng (ví dụ `8.900.000đ`), chưa tính toán hay sắp xếp theo giá được.
- Sản phẩm liên kết với danh mục bằng **tên danh mục**, không phải khóa ngoại.
- `Product.details` lưu mảng dưới dạng chuỗi JSON.

## API

| Phương thức | Đường dẫn | Cần đăng nhập |
| --- | --- | --- |
| `POST` | `/api/auth/login`, `/api/auth/logout` | Không |
| `GET` | `/api/products`, `/api/products/[id]` | Không |
| `POST` | `/api/products` | Có |
| `PUT`, `DELETE` | `/api/products/[id]` | Có |
| `GET` | `/api/categories` | Không |
| `POST` | `/api/categories` | Có |
| `PUT`, `DELETE` | `/api/categories/[id]` | Có |
| `PUT` | `/api/policies/[slug]` | Có |
| `POST` | `/api/upload` | Có |

## Triển khai lên Vercel

1. Kết nối repository với một project Vercel.
2. Kết nối Vercel Blob store (biến `BLOB_READ_WRITE_TOKEN` được thêm tự động).
3. Khai báo `DATABASE_URL` trong phần Environment Variables.
4. Deploy. Lệnh build không tạo bảng hay seed, nên với cơ sở dữ liệu mới cần chạy `npm run db:push` và `npm run db:seed` từ máy của bạn.

## Hạn chế hiện tại

- Một số thông tin còn để "Đang cập nhật": mã số thuế, email, Facebook, tài khoản ngân hàng, phương thức thanh toán.
- Các liên kết hỗ trợ và giới thiệu ở chân trang chưa có nội dung.
- Ảnh từ bên ngoài chỉ hiển thị được nếu thuộc Vercel Blob hoặc `picsum.photos`; muốn dùng nguồn khác phải thêm vào `next.config.ts`.
- Vercel giới hạn dung lượng request khoảng 4.5MB, nên ảnh gần mức 5MB có thể tải lên thất bại.
- Xóa sản phẩm không xóa ảnh tương ứng trên Vercel Blob.
- Đăng nhập chưa giới hạn số lần thử sai.
