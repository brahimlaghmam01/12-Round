# Gym Flow - PHP/MySQL Backend

## Setup

### 1. Frontend
```bash
pnpm install
pnpm dev  # localhost:5173
```

### 2. Backend PHP
```bash
cd backend
php -S localhost:8000  # or XAMPP
```

### 3. MySQL
```sql
mysql -u root
CREATE DATABASE gym_flow;
exit
mysql -u root gym_flow < backend/schema.sql
```

Edit `backend/config.php` if needed (host/user/pass/db).

### Admin Password
gym2024admin

### 1. Frontend (React/Vite)
```bash
cd artifacts/gym-app
pnpm install
pnpm dev  # http://localhost:5173
```

### 2. Backend (PHP 8.1+)
```bash
cd backend
php -S localhost:8000
```

### 3. MySQL
```sql
CREATE DATABASE gym_flow;
-- Import backend/schema.sql
```

**MySQL Config** (`backend/config.php`): localhost, root, '', `gym_flow`

## Features
- Inscription form (POST /api/inscriptions)
- Reservation + availability check (POST /api/reservations, GET /api/reservations/availability)
- Admin panel (/admin, password: gym2024admin) - list/delete/CSV/stats

## API Docs
See code. Admin endpoints require ?adminPassword=gym2024admin

## Production
- Apache/Nginx + PHP-FPM + MySQL
- Build frontend: `pnpm build` → dist/public

