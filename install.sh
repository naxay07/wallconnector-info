#!/bin/sh
# WC Info installer for Armbian / Debian. Run from this folder:
#   sudo ./install.sh                      (keeps an existing /etc/default/wcinfo)
#   sudo WC_HOST=192.168.1.50 ./install.sh (sets the charger address)
#   sudo ./install.sh --offline-icons      (also stores the icon font on the Pi)
set -eu
cd "$(dirname "$0")"
[ "$(id -u)" = 0 ] || { echo "Run with sudo"; exit 1; }

if ! command -v python3 >/dev/null 2>&1; then
  apt-get update && apt-get install -y --no-install-recommends python3
fi
python3 -c 'import sqlite3, json, http.server' || { echo "python3 is missing modules"; exit 1; }

install -d /opt/wcinfo/static
install -m 644 server.py /opt/wcinfo/server.py
cp -r static/. /opt/wcinfo/static/

if [ ! -f /etc/default/wcinfo ]; then
  install -m 644 wcinfo.env /etc/default/wcinfo
fi
if [ -n "${WC_HOST:-}" ]; then
  sed -i "s|^WC_HOST=.*|WC_HOST=${WC_HOST}|" /etc/default/wcinfo
fi

for a in "$@"; do
  if [ "$a" = "--offline-icons" ]; then
    CDN=https://cdn.jsdelivr.net/npm/@mdi/font@7.4.47
    install -d /opt/wcinfo/static/mdi/css /opt/wcinfo/static/mdi/fonts
    curl -fsSL -o /opt/wcinfo/static/mdi/css/materialdesignicons.min.css "$CDN/css/materialdesignicons.min.css"
    for f in woff2 woff; do
      curl -fsSL -o /opt/wcinfo/static/mdi/fonts/materialdesignicons-webfont.$f "$CDN/fonts/materialdesignicons-webfont.$f"
    done
    echo "Icon font stored locally."
  fi
done

install -m 644 wcinfo.service /etc/systemd/system/wcinfo.service
systemctl daemon-reload
systemctl enable wcinfo >/dev/null 2>&1
systemctl restart wcinfo
sleep 2
systemctl --no-pager --lines=5 status wcinfo || true
IP=$(hostname -I 2>/dev/null | awk '{print $1}')
PORT=$(sed -n 's/^WC_PORT=//p' /etc/default/wcinfo)
echo
echo "Ready: http://${IP}$( [ "${PORT:-80}" = 80 ] || echo ":$PORT" )/"
