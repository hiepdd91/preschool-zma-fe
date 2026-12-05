# Preschool ZMA – Mini App cho phụ huynh

Zalo Mini App dành cho phụ huynh trong hệ thống quản lý trường mầm non (đa trường: mỗi trường có Mini App và Zalo OA riêng). Backend nằm ở repo [`preschool-zma-be`](https://github.com/hiepdd91/preschool-zma-be); Mini App gọi API JSON dưới `/api/app` bằng bearer token.

## Vai trò và đăng nhập

App mở được khi chưa đăng nhập. Khách xem giới thiệu trường, các khối lớp, liên hệ, và có nút "Đăng nhập bằng Zalo".

Đăng nhập: Zalo (`getAccessToken` → `POST /auth/zalo`) → chia sẻ số điện thoại (`getPhoneNumber` → `POST /auth/phone`). Backend khớp số với danh sách của trường và trả về vai trò:

| Số điện thoại là | Vào |
| --- | --- |
| Chỉ phụ huynh | Màn phụ huynh |
| Chỉ giáo viên | Màn giáo viên |
| Cả hai | Màn chọn vai trò; đổi lại được ở Tài khoản |
| Không có trong danh sách | Màn "chưa có trong danh sách", vẫn dùng như khách |

Phiên đăng nhập (token, vai trò, vai trò đang dùng) lưu trong `localStorage`, xem `src/features/auth/session.tsx`. Khi chạy dữ liệu mẫu, màn đăng nhập có ô chọn tình huống để xem đủ các nhánh.

## Màn hình

| Vai trò | Tab | Màn khác |
| --- | --- | --- |
| Khách | Trang chủ (giới thiệu trường), Tài khoản | Đăng nhập, xác nhận số điện thoại, chưa có trong danh sách, chọn vai trò |
| Phụ huynh | Trang chủ, Thông báo, Học phí, Tài khoản | Chi tiết thông báo, chi tiết khoản thu (VietQR), xin nghỉ, điểm danh theo tháng, nhận xét |
| Giáo viên | Trang chủ (lớp hôm nay), Điểm danh, Thông báo đã gửi, Tài khoản | Duyệt đơn nghỉ, nhận xét cả lớp, gửi thông báo (cả lớp hoặc chọn bé) |

Phụ huynh không nhắn tin với giáo viên trong app; nút "Nhắn cô" mở Zalo cá nhân của cô.

## Dữ liệu mẫu và API

Đăng nhập (`/auth/zalo`, `/auth/phone`, `/auth/logout`), thông tin trường (`GET /school?app_id=`) và toàn bộ phần giáo viên (`/teacher/*`) đã gọi backend thật. Mini App gửi `app_id` lấy từ `getAppInfo()`; `/auth/phone` gửi lại `access_token` cùng `code` từ `getPhoneNumber()` vì backend không giữ phiên tạm.

Phần phụ huynh (`/me`, xin nghỉ, điểm danh, nhận xét, thông báo, học phí) vẫn dùng dữ liệu mẫu vì backend chưa có API (riêng `/me` đã có nhưng khác dạng dữ liệu). Chỉ cần đặt `VITE_MOCK_PARENT=false` khi backend sẵn sàng; `VITE_USE_MOCK=true` đưa cả app về dữ liệu mẫu.

Backend trả JSON snake_case, `src/lib/api.ts` tự đổi sang camelCase khi nhận và ngược lại khi gửi (`src/lib/case.ts`), và có `apiErrorMessage` để hiện câu lỗi tiếng Việt của backend. Mỗi tính năng có 5 file:

| File | Vai trò |
| --- | --- |
| `*.types.ts` | Kiểu dữ liệu, đặt theo bảng trong design doc của backend |
| `*.api.ts` | Gọi API qua Axios (`src/lib/api.ts`, base URL `${VITE_API_BASE_URL}/api/app`, tự gắn bearer token) |
| `*.mock.ts` | Dữ liệu mẫu |
| `*.service.ts` | Chọn mock hay API thật theo `VITE_USE_MOCK` |
| `*.query.ts` | Hook TanStack Query dùng trong màn hình |

Đường dẫn API ở `src/constants/endpoints.ts`.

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
├── components/   # Header, ChildSwitcher, ClassSwitcher, ShortcutGrid, StatusBadge, NavIcons...
├── constants/    # endpoints.ts (API), paths.ts (route)
├── features/     # auth (phiên, vai trò), school, me, announcements, leave-requests,
│                 # attendance, comments, invoices, teacher
├── lib/          # api (Axios), mock, date, money, zalo (mở Zalo, gọi điện, sao chép)
├── pages/        # guest/, auth/, guardian/, teacher/, AccountPage dùng chung
├── utils/        # navigation.ts: điều hướng có hiệu ứng trượt
└── app.tsx       # Routes theo vai trò, thanh tab của từng vai trò, các provider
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
