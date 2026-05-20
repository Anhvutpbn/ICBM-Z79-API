# ICBM-Z79-API

API server cho app **Toán Vui** — xác thực người dùng, lưu kết quả game, tổng hợp tiến độ học tập.

## Tech Stack

- **Runtime**: Node.js + Express
- **Language**: TypeScript
- **Database**: MongoDB Atlas (Mongoose)
- **Auth**: JWT (access 15m + refresh 7d)
- **Deploy**: Docker + Railway/Render

## Cài đặt

```bash
npm install
cp .env.example .env
# Điền MONGODB_URI và JWT secrets vào .env
npm run dev
```

## Scripts

```bash
npm run dev      # Chạy dev với ts-node-dev (hot reload)
npm run build    # Compile TypeScript → dist/
npm run start    # Chạy production từ dist/
```

## Tài liệu

- [Đặc tả API & Kế hoạch](task_backend.md)
- Endpoints: xem `src/routes/`

## Cấu trúc

```
src/
  routes/       # Express routers
  models/       # Mongoose schemas
  middleware/   # Auth, validation
  services/     # Business logic
  db/           # MongoDB connection
  app.ts        # Express app setup
  server.ts     # Entry point
```
