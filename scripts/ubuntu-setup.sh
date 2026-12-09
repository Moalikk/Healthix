#!/bin/bash
# QuickCare - setup server Ubuntu 24.04 (nginx + PHP-FPM + MySQL)
# Jalankan di VM, SEKALI SAJA untuk instalasi pertama:  bash ubuntu-setup.sh
# Jika dijalankan lagi, database dikosongkan dan diisi ulang (migrate:fresh).
# Repo lain / privat:  REPO_URL=https://github.com/USER/REPO.git bash ubuntu-setup.sh
set -e

REPO_URL="${REPO_URL:-https://github.com/Moalikk/Healthix.git}"
APP_DIR=/var/www/healthix
DB_NAME=quickcare
DB_USER=quickcare
DB_PASS="${DB_PASS:-QuickCare2026}"   # hindari tanda # di password (dianggap komentar oleh .env)

echo "== 1. Install paket =="
sudo apt update
sudo DEBIAN_FRONTEND=noninteractive apt install -y nginx mysql-server git unzip composer \
  php8.3-fpm php8.3-cli php8.3-mysql php8.3-mbstring php8.3-xml php8.3-curl php8.3-zip php8.3-bcmath

echo "== 2. Database =="
sudo mysql <<SQL
CREATE DATABASE IF NOT EXISTS ${DB_NAME} CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER IF NOT EXISTS '${DB_USER}'@'localhost' IDENTIFIED BY '${DB_PASS}';
ALTER USER '${DB_USER}'@'localhost' IDENTIFIED BY '${DB_PASS}';
GRANT ALL PRIVILEGES ON ${DB_NAME}.* TO '${DB_USER}'@'localhost';
FLUSH PRIVILEGES;
SQL

echo "== 3. Ambil kode =="
if [ -d "$APP_DIR/.git" ]; then
  sudo git -C "$APP_DIR" pull
else
  sudo git clone "$REPO_URL" "$APP_DIR"
fi
sudo chown -R "$USER":"$USER" "$APP_DIR"

echo "== 4. Backend Laravel =="
cd "$APP_DIR/backend"
composer install --no-dev --optimize-autoloader --no-interaction
[ -f .env ] || cp .env.example .env
sed -i "s|^APP_ENV=.*|APP_ENV=production|; s|^APP_DEBUG=.*|APP_DEBUG=false|; s|^LOG_LEVEL=.*|LOG_LEVEL=warning|" .env
sed -i "s|^DB_CONNECTION=.*|DB_CONNECTION=mysql|; s|^# *DB_HOST=.*|DB_HOST=127.0.0.1|; s|^DB_HOST=.*|DB_HOST=127.0.0.1|" .env
sed -i "s|^# *DB_PORT=.*|DB_PORT=3306|; s|^DB_PORT=.*|DB_PORT=3306|" .env
sed -i "s|^# *DB_DATABASE=.*|DB_DATABASE=${DB_NAME}|; s|^DB_DATABASE=.*|DB_DATABASE=${DB_NAME}|" .env
sed -i "s|^# *DB_USERNAME=.*|DB_USERNAME=${DB_USER}|; s|^DB_USERNAME=.*|DB_USERNAME=${DB_USER}|" .env
sed -i "s|^# *DB_PASSWORD=.*|DB_PASSWORD=\"${DB_PASS}\"|; s|^DB_PASSWORD=.*|DB_PASSWORD=\"${DB_PASS}\"|" .env
php artisan key:generate --force
php artisan migrate:fresh --seed --force
sudo chown -R www-data:www-data storage bootstrap/cache
sudo chmod -R 775 storage bootstrap/cache

echo "== 5. Nginx =="
sudo tee /etc/nginx/sites-available/quickcare >/dev/null <<NGINX
# Frontend (port 80)
server {
    listen 80 default_server;
    server_name _;
    root ${APP_DIR}/frontend;
    index index.html;
    location / { try_files \$uri \$uri/ =404; }
}

# Backend API (port 8000)
server {
    listen 8000;
    server_name _;
    root ${APP_DIR}/backend/public;
    index index.php;
    location / { try_files \$uri \$uri/ /index.php?\$query_string; }
    location ~ \.php\$ {
        include snippets/fastcgi-php.conf;
        fastcgi_pass unix:/run/php/php8.3-fpm.sock;
    }
    location ~ /\.(?!well-known).* { deny all; }
}
NGINX
sudo ln -sf /etc/nginx/sites-available/quickcare /etc/nginx/sites-enabled/quickcare
sudo rm -f /etc/nginx/sites-enabled/default
sudo nginx -t
sudo systemctl enable --now nginx php8.3-fpm mysql
sudo systemctl reload nginx

IP=$(hostname -I | awk '{print $1}')
echo
echo "Selesai. Buka dari laptop:"
echo "  Website : http://${IP}/login.html"
echo "  API     : http://${IP}:8000/api/health"
