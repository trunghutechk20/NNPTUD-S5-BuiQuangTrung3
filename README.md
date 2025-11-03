# NNPTUD S5 - User & Role Project

**Họ tên:** Bùi Quang Trung  
**MSSV:** 2011063300

## Mô tả
Project nhỏ chỉ chứa 2 model: `User` và `Role`.
- Toàn bộ code dùng `async/await`.
- Soft delete (`isDelete = true`) cho cả 2 collection.
- Timestamps cho các document (`createdAt`, `updatedAt`).

## Cấu trúc
```
models/
  role.js
  user.js
controllers/
  roleController.js
  userController.js
routes/
  roleRoutes.js
  userRoutes.js
server.js
.env.example
```

## API endpoints (tóm tắt)

### Users
- `POST /api/users` - tạo user
- `GET  /api/users` - lấy danh sách (hỗ trợ query `q` để tìm theo username hoặc fullName chứa)
- `GET  /api/users/:id` - lấy theo id
- `GET  /api/users/username/:username` - lấy theo username
- `PUT  /api/users/:id` - cập nhật
- `DELETE /api/users/:id` - soft delete (isDelete=true)
- `POST /api/users/activate` - body: `{ "email": "...", "username": "..." }` -> nếu khớp, set `status=true`

### Roles
- `POST /api/roles` - tạo role
- `GET  /api/roles` - lấy danh sách (trừ isDelete)
- `GET  /api/roles/:id` - lấy theo id
- `PUT  /api/roles/:id` - cập nhật
- `DELETE /api/roles/:id` - soft delete (isDelete=true)

## Chạy
1. `npm install`
2. Sao chép `.env.example` thành `.env` và chỉnh `MONGODB_URI` nếu cần.
3. `npm run dev`

## Ghi chú nộp
- Commit & push lên GitHub public, nhánh `main` và nộp link.
