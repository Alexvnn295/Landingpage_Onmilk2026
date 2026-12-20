# OnMilk Q&A Portal

Website tra cứu Q&A hỗ trợ bán hàng giải pháp **OnMilk – MIII RMS Gateway**: tìm kiếm nhanh, phân loại theo nhóm đối tượng, hiển thị tốt trên mọi thiết bị.

| | |
|---|---|
| **Nhóm** | NHTC · sản phẩm OnMilk |
| **Tên chuẩn** | `nhtc-onmilk-qa-portal` (tên hiện tại: `Landingpage_Onmilk2026`) |
| **Quyền truy cập** | Public (nội dung hướng tới khách hàng) |

## Nội dung Q&A

Dữ liệu nằm ở `qa-data.json`: 12 câu hỏi chia theo 4 nhóm người đọc.

| Nhóm | Dành cho |
|---|---|
| Giá trị kinh doanh và lợi ích | Chủ trang trại, quản lý nhà máy |
| Tính năng kỹ thuật và tích hợp | Bộ phận kỹ thuật, IT |
| Vận hành và cảnh báo | Người vận hành trực tiếp |
| Triển khai và hỗ trợ | Đối tác, đại lý |

Thông tin sản phẩm ở `product-info.json`. Các số liệu trong câu trả lời (số đơn vị đã triển khai, thời gian hoàn vốn, thời gian lắp đặt) là cam kết bán hàng: kiểm tra với kinh doanh trước khi sửa.

## Cấu trúc

```
client/              giao diện React (Vite)
server/              máy chủ Express phục vụ bản build
shared/              kiểu và hằng số dùng chung
patches/             bản vá thư viện (pnpm)
qa-data.json         nội dung Q&A
product-info.json    thông tin sản phẩm
ideas.md             ghi chú chọn hướng thiết kế
```

**Stack:** React 19 · Vite 7 · Tailwind 4 · Radix UI · Express · TypeScript · pnpm.

## Chạy trên máy

```bash
pnpm install
pnpm dev          # chạy phát triển
pnpm build        # dựng client và máy chủ vào dist/
pnpm start        # chạy bản production
pnpm check        # kiểm tra kiểu
```

## Hướng thiết kế

Đã chọn phương án *Modern Enterprise Dashboard* (xanh navy + xanh lá, thanh bên phân nhóm, thanh tìm kiếm nổi bật). Lý do và hai phương án bị loại: xem `ideas.md`.
