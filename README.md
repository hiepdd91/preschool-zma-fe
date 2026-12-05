# Preschool ZMA – Mini App cho phụ huynh

Zalo Mini App dành cho phụ huynh trong hệ thống quản lý trường mầm non (đa trường: mỗi trường có Mini App và Zalo OA riêng). Backend nằm ở repo [`preschool-zma-be`](https://github.com/hiepdd91/preschool-zma-be); Mini App gọi API JSON dưới `/api/app` bằng bearer token.

## Màn hình

| Màn hình | Đường dẫn | Nội dung |
| --- | --- | --- |
| Trang chủ (tab) | `/` | Chọn bé, điểm danh và nhận xét hôm nay, khoản cần đóng, lối tắt, thông báo mới |
| Thông báo (tab) | `/announcements`, `/announcements/:id` | Hộp thông báo, lọc chưa đọc; mở chi tiết là đã đọc; ảnh và file đính kèm |
| Học phí (tab) | `/fees`, `/fees/:id` | Khoản phải đóng và đã đóng; chi tiết khoản mục, mã VietQR, sao chép số tài khoản và nội dung |
| Tài khoản (tab) | `/account` | Phụ huynh, các con, cô giáo (nhắn Zalo riêng), thông tin trường |
| Xin nghỉ | `/leave-requests`, `/leave-requests/new` | Danh sách đơn và trạng thái; tạo đơn (từ ngày, đến ngày, lý do) |
| Điểm danh | `/attendance` | Lịch tháng có màu theo trạng thái, tổng số ngày |
| Nhận xét | `/comments` | Nhận xét hằng ngày của cô, xem thêm các ngày trước |

Phụ huynh không nhắn tin với giáo viên trong app; nút "Nhắn cô" mở Zalo cá nhân của cô.

## Dữ liệu mẫu và API

Hiện các màn hình chạy bằng dữ liệu mẫu (`src/features/*/*.mock.ts`). Mỗi tính năng có 5 file:

| File | Vai trò |
| --- | --- |
| `*.types.ts` | Kiểu dữ liệu, đặt theo bảng trong design doc của backend |
| `*.api.ts` | Gọi API qua Axios (`src/lib/api.ts`, base URL `${VITE_API_BASE_URL}/api/app`, tự gắn bearer token) |
| `*.mock.ts` | Dữ liệu mẫu |
| `*.service.ts` | Chọn mock hay API thật theo `VITE_USE_MOCK` |
| `*.query.ts` | Hook TanStack Query dùng trong màn hình |

Đường dẫn API ở `src/constants/endpoints.ts`. Khi backend có API, đặt `VITE_USE_MOCK=false` trong `.env`. Chưa làm: đăng nhập bằng Zalo và xin số điện thoại (`/auth/zalo`, `/auth/phone`), màn hình "số điện thoại chưa có trong danh sách của trường".

## Bắt đầu nhanh

```bash
cp .env.example .env   # điền APP_ID, VITE_API_BASE_URL
npm install
zmp start              # hoặc dùng Zalo Mini App Extension trong VS Code
npx tsc --noEmit       # kiểm tra kiểu
npm run build          # build ra thư mục www/
```

Chạy ngoài Zalo (trình duyệt thường) thì icon của ZaUI tải từ CDN của Zalo, và các hàm của `zmp-sdk` (mở Zalo, lưu ảnh) không hoạt động.

## Cấu trúc thư mục

```
src/
├── components/   # Header, ChildSwitcher, ShortcutGrid, StatusBadge, NavIcons...
├── constants/    # endpoints.ts (API), paths.ts (route, tab)
├── features/     # me, announcements, leave-requests, attendance, comments, invoices
├── lib/          # api (Axios), mock, date, money, zalo (mở Zalo, gọi điện, sao chép)
├── pages/        # Các màn hình
├── utils/        # navigation.ts: điều hướng có hiệu ứng trượt
└── app.tsx       # Routes, thanh tab, QueryClientProvider, bé đang chọn
```

## Triển khai

```bash
zmp login
zmp deploy
```

Mỗi trường một Mini App: sau này mỗi trường có file cấu hình riêng (App ID, tên, logo, màu) và CI build lần lượt cho từng trường.

## Nguồn gốc

Khởi tạo từ template **ZaUI Uni** của Zalo Mini App, rồi thay toàn bộ màn hình demo trường đại học bằng màn hình cho phụ huynh mầm non. Giữ lại: cấu trúc thư mục, cách tổ chức `features/`, Header, hiệu ứng chuyển trang, design token trong `src/css/app.css`.

- Repository: https://github.com/Zalo-MiniApp/zaui-uni (commit `290ccac`, 2026-10-29)
- Figma: https://www.figma.com/design/Byuy8djfHcsnxousDMFSqL/-Public--Zalo-Mini-App-Templates?node-id=9-16784
- Giấy phép: file [`LICENSE`](./LICENSE) (MIT, Copyright (c) 2026 Zalo Mini App) được giữ nguyên. Xem thêm mục bên dưới.

## Design Disclaimer của template

**Lưu ý:**

- Nội dung thiết kế, hình ảnh minh họa và ví dụ trong bài viết này chỉ mang tính chất tham khảo nhằm phục vụ mục đích nghiên cứu, minh họa và thử nghiệm.

- Zalo Group không chịu trách nhiệm cho bất kỳ việc sử dụng, triển khai hoặc diễn giải nào phát sinh từ nội dung này trong môi trường thực tế hoặc thương mại.

## Giấy phép gốc của template

Nguyên văn mục License trong README của ZaUI Uni (khác với file `LICENSE` MIT đi kèm cùng repo):


Copyright (c) Zalo Group and its affiliates. All rights reserved.

The examples provided by Zalo Group are for non-commercial testing and evaluation
purposes only. Zalo Group reserves all rights not expressly granted.
