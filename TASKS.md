# TASKS — ICBM-Z79 API

> Cập nhật: 2026-05-21

---

## Sprint 1 — Auth & Core

| # | Task | Collection | API Endpoint | Status |
|---|------|-----------|--------------|--------|
| 1.1 | Đăng ký tài khoản | `users` | `POST /api/auth/register` | ✅ Done |
| 1.2 | Đăng nhập | `users` | `POST /api/auth/login` | ✅ Done |
| 1.3 | Làm mới access token | — | `POST /api/auth/refresh` | ✅ Done |
| 1.4 | Đăng xuất | — | `POST /api/auth/logout` | ✅ Done |
| 1.5 | Lấy thông tin user hiện tại | `users` | `GET /api/auth/me` | ✅ Done |

---

## Sprint 2 — Game Results

| # | Task | Collection | API Endpoint | Status |
|---|------|-----------|--------------|--------|
| 2.1 | Gửi kết quả sau mỗi game | `game_results`, `user_skill_progress` | `POST /api/results` | ✅ Done |
| 2.2 | Lấy lịch sử lần chơi (paginated) | `game_results` | `GET /api/results/me` | ✅ Done |

---

## Sprint 3 — Summary & Reports

| # | Task | Collection | API Endpoint | Status |
|---|------|-----------|--------------|--------|
| 3.1 | Tổng quan tiến độ tất cả skills | `user_skill_progress` | `GET /api/summary/me` | ✅ Done |
| 3.2 | Tiến độ từng skill chi tiết | `user_skill_progress` | `GET /api/summary/me/skills` | ✅ Done |
| 3.3 | Chuỗi ngày học liên tiếp (streak) | `game_results` | `GET /api/summary/me/streak` | ✅ Done |
| 3.4 | Thống kê 7 ngày gần nhất | `game_results` | `GET /api/summary/me/weekly` | ✅ Done |
| 3.5 | Bảng xếp hạng top 20 | `user_skill_progress` | `GET /api/leaderboard` | ✅ Done |

---

## Users

| # | Task | Collection | API Endpoint | Status |
|---|------|-----------|--------------|--------|
| U1 | Lấy profile user | `users` | `GET /api/users/:id` | ✅ Done |
| U2 | Cập nhật name, avatar | `users` | `PUT /api/users/:id` | ✅ Done |

---

## Stickers

| # | Task | Collection | API Endpoint | Status |
|---|------|-----------|--------------|--------|
| S1 | Lấy danh sách sticker đã mở | `user_stickers` | `GET /api/stickers/me` | ✅ Done |
| S2 | Tự động mở sticker khi đạt 3★ | `user_stickers` | via `POST /api/results` | ✅ Done |

---

## Sprint 4 — Deploy & Polish

| # | Task | Collection | API Endpoint | Status |
|---|------|-----------|--------------|--------|
| 4.1 | Dockerfile + docker-compose | — | — | ✅ Done |
| 4.2 | Deploy lên Railway/Render | — | — | ⬜ Todo |
| 4.3 | Rate limiting | — | — | ✅ Done |
| 4.4 | CORS config cho mobile | — | — | ✅ Done |
| 4.5 | Logging (morgan + winston) | — | — | ✅ Done |

---

## Mobile Integration (Flutter)

| # | Task | File | Status |
|---|------|------|--------|
| M1 | Tạo `ApiService` — gọi auth endpoints | `lib/services/api_service.dart` | ⬜ Todo |
| M2 | Kết nối LoginScreen với API thật | `lib/screens/login_screen.dart` | ⬜ Todo |
| M3 | Gửi kết quả game sau `onComplete` | `lib/app.dart` | ⬜ Todo |
| M4 | Offline queue — sync khi có mạng | `lib/services/api_service.dart` | ⬜ Todo |
| M5 | In-app notification nhắc học hàng ngày | `lib/services/notification_service.dart` | ⬜ Todo |

---

## Legend

| Icon | Ý nghĩa |
|------|---------|
| ⬜ Todo | Chưa bắt đầu |
| 🔄 In Progress | Đang làm |
| ✅ Done | Hoàn thành |
| ❌ Blocked | Bị chặn / cần giải quyết trước |
