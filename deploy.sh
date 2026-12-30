#!/usr/bin/env bash
# 一键更新：把本地 publish-2027/ 同步到你的服务器
# 用法：bash deploy.sh user@your-server /var/www/luck-sign
set -euo pipefail

SERVER="${1:-user@your-server}"
REMOTE="${2:-/var/www/luck-sign}"
LOCAL="$(cd "$(dirname "$0")/.." && pwd)/publish-2027"

if [ ! -d "$LOCAL" ]; then
  echo "找不到本地目录 $LOCAL，请先运行 build_single.py 和 mkpub.py" >&2
  exit 1
fi

echo "同步 $LOCAL -> $SERVER:$REMOTE"
rsync -avz --delete --chmod=D755,F644 "$LOCAL/" "$SERVER:$REMOTE/"

echo "服务器端校验"
ssh "$SERVER" "ls -1 '$REMOTE' | head -20"

echo "完成。若开 HTTPS：sudo certbot --nginx -d 你的域名"
