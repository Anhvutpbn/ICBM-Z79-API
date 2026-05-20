# Task Backend — Toan Vui API Server

> Mục tiêu: Xây dựng API server để xác thực người dùng, lưu kết quả bài tập/game, và tổng hợp tiến độ học tập.

---

## Tech Stack

| Layer | Lựa chọn | Lý do |
|---|---|---|
| Runtime | Node.js + Express | Nhẹ, ecosystem lớn, team quen thuộc |
| Language | TypeScript | Type-safe, dễ maintain |
| Database | MongoDB (Atlas) | Flexible schema, free tier Atlas, tốt cho nested docs |
| ODM | Mongoose | Schema validation, middleware hooks, type-safe với TypeScript |
| Auth | JWT (access 15m + refresh 7d) | Stateless, phù hợp mobile |
| Deploy | Docker + Railway hoặc Render | Free tier đủ dùng giai đoạn đầu |

---

## Mongoose Schemas

```typescript
// models/User.ts
const UserSchema = new Schema({
  email:        { type: String, required: true, unique: true, lowercase: true },
  name:         { type: String, required: true },
  avatar:       { type: String, default: '😊' },
  passwordHash: { type: String, required: true },
}, { timestamps: true });

// models/GameResult.ts
const GameResultSchema = new Schema({
  userId:         { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  skillId:        { type: String, required: true },  // 'f01'–'f09'
  levelId:        { type: Number, required: true },
  score:          { type: Number, required: true },
  totalQuestions: { type: Number, default: 10 },
  stars:          { type: Number, required: true },  // 1 | 2 | 3
  durationMs:     { type: Number },
  completedAt:    { type: Date, default: Date.now },
});
GameResultSchema.index({ userId: 1, completedAt: -1 });
GameResultSchema.index({ userId: 1, skillId: 1 });

// models/UserSkillProgress.ts  (upsert sau mỗi game)
const UserSkillProgressSchema = new Schema({
  userId:     { type: Schema.Types.ObjectId, ref: 'User', required: true },
  skillId:    { type: String, required: true },
  bestStars:  { type: Number, default: 0 },
  totalPlays: { type: Number, default: 0 },
  lastPlayed: { type: Date },
});
UserSkillProgressSchema.index({ userId: 1, skillId: 1 }, { unique: true });
```

---

## API Endpoints

### Auth
```
POST   /api/auth/register      Đăng ký tài khoản mới
POST   /api/auth/login         Đăng nhập → trả access + refresh token
POST   /api/auth/refresh       Làm mới access token bằng refresh token
POST   /api/auth/logout        Revoke refresh token
GET    /api/auth/me            Lấy thông tin user hiện tại
```

### User
```
GET    /api/users/:id          Lấy profile
PUT    /api/users/:id          Cập nhật name, avatar
```

### Game Results
```
POST   /api/results            Gửi kết quả sau mỗi game hoàn thành
  Body: { skillId, levelId, score, totalQuestions, stars, durationMs }

GET    /api/results/me         Lịch sử tất cả lần chơi (paginated)
  Query: ?page=1&limit=20&skillId=f04
```

### Summary & Reports
```
GET    /api/summary/me              Tổng quan tiến độ (tất cả skills)
GET    /api/summary/me/skills       Tiến độ theo từng skill
GET    /api/summary/me/streak       Chuỗi ngày học liên tiếp
GET    /api/summary/me/weekly       Thống kê 7 ngày gần nhất
GET    /api/leaderboard             Bảng xếp hạng (top 20 theo tổng sao)
```

---

## Response Format

```json
// Thành công
{
  "success": true,
  "data": { ... }
}

// Lỗi
{
  "success": false,
  "error": {
    "code": "INVALID_CREDENTIALS",
    "message": "Email hoặc mật khẩu không đúng"
  }
}
```

---

## Cấu trúc thư mục (Monorepo hoặc riêng)

```
backend/
  src/
    routes/
      auth.ts
      users.ts
      results.ts
      summary.ts
    middleware/
      auth.ts          ← verifyJWT
      validate.ts      ← Zod request validation
    services/
      authService.ts
      resultService.ts
      summaryService.ts
    models/
      User.ts
      GameResult.ts
      UserSkillProgress.ts
    db/
      connect.ts       ← mongoose.connect()
    app.ts
    server.ts
  .env.example
  Dockerfile
  docker-compose.yml
```

---

## Tích hợp Mobile (Flutter)

### 1. Lưu token
```dart
// shared_preferences
await prefs.setString('accessToken', token);
await prefs.setString('refreshToken', refreshToken);
```

### 2. Gửi kết quả sau mỗi game
Trong `app.dart`, hàm `onComplete` của mỗi game sẽ gọi:
```dart
// services/api_service.dart (tạo mới)
Future<void> submitResult({
  required String skillId,
  required int levelId,
  required int score,
  required int stars,
  required int durationMs,
}) async {
  // POST /api/results
  // Nếu offline → lưu vào queue, sync khi có mạng
}
```

### 3. Offline Queue
- Lưu kết quả pending vào `shared_preferences` khi không có mạng
- Sync tự động khi app resume + có kết nối

---

## Kế hoạch triển khai

### Sprint 1 — Auth & Core (3-4 ngày)
- [ ] Setup project: TypeScript + Express + Mongoose + MongoDB Atlas
- [ ] Tạo Mongoose schemas: User, GameResult, UserSkillProgress
- [ ] `POST /auth/register` — hash password bcrypt, trả JWT
- [ ] `POST /auth/login` — verify password, trả access + refresh token
- [ ] `POST /auth/refresh` — rotate refresh token
- [ ] `GET /auth/me` — middleware verifyJWT
- [ ] Unit test auth flow

### Sprint 2 — Game Results (2-3 ngày)
- [ ] `POST /results` — lưu kết quả, update user_skill_progress
- [ ] `GET /results/me` — lịch sử có pagination
- [ ] Flutter: tạo `ApiService` + gửi kết quả sau `onComplete`
- [ ] Flutter: offline queue với shared_preferences

### Sprint 3 — Summary & Reports (2-3 ngày)
- [ ] `GET /summary/me` — aggregate toàn bộ progress
- [ ] `GET /summary/me/skills` — per-skill breakdown
- [ ] `GET /summary/me/streak` — tính streak từ game_results
- [ ] `GET /summary/me/weekly` — dữ liệu biểu đồ 7 ngày
- [ ] `GET /leaderboard` — top 20

### Sprint 4 — Deploy & Polish (1-2 ngày)
- [ ] Dockerfile + docker-compose
- [ ] Deploy lên Railway/Render
- [ ] Setup env vars (MONGODB_URI, JWT_SECRET)
- [ ] Rate limiting (express-rate-limit)
- [ ] CORS config cho mobile
- [ ] Logging (morgan + winston)

---

## Biến môi trường (.env)

```env
MONGODB_URI=mongodb+srv://trananhvu94_db_user:v42KQayiHemzZXHg@icbm-z79.ao0dcfk.mongodb.net/toanvui?appName=ICBM-z79
JWT_ACCESS_SECRET=<random_32_chars>
JWT_REFRESH_SECRET=<random_32_chars>
JWT_ACCESS_EXPIRES=15m
JWT_REFRESH_EXPIRES=7d
PORT=3000
NODE_ENV=development
```

---

## Ưu tiên sau giai đoạn 1

- In-app notification (nhắc học hàng ngày — hiển thị banner/dialog trong app, chưa cần push OS)
- Tài khoản phụ huynh xem tiến độ con
- Export báo cáo PDF
- Nhiều thiết bị cùng tài khoản (sync real-time via WebSocket)
