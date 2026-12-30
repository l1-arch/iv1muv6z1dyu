# 部署到自己的服务器

这个站是**纯静态**的（HTML + CSS + JS + 内嵌字体，无后端、无数据库），
任何能放静态文件的地方都能跑。下面按省事程度排序。

## 方式一：Nginx + rsync（推荐，约 5 分钟）

```bash
# 1. 本地生成部署目录（代码更新后重跑）
python build_single.py     # 生成单文件版
python mkpub.py            # 生成 publish-2027/ 干净发布目录

# 2. 服务器建目录
ssh user@your-server "sudo mkdir -p /var/www/luck-sign"

# 3. 同步上去
bash deploy/deploy.sh user@your-server /var/www/luck-sign

# 4. 配置 Nginx
sudo cp deploy/nginx.conf /etc/nginx/conf.d/luck-sign.conf
sudo nano /etc/nginx/conf.d/luck-sign.conf     # 改 server_name 和 root
sudo nginx -t && sudo systemctl reload nginx

# 5. 上 HTTPS（Let's Encrypt，90 天自动续）
sudo certbot --nginx -d 你的域名
```

以后更新：改代码 → 重跑 build_single.py 和 mkpub.py → 再跑一次 deploy.sh。

## 方式二：Caddy（自动 HTTPS，步骤最少）

```bash
sudo cp deploy/Caddyfile /etc/caddy/Caddyfile
sudo nano /etc/caddy/Caddyfile          # 改域名和 root
scp -r ../publish-2027/* user@server:/srv/luck-sign/
sudo systemctl reload caddy
```

## 方式三：Docker

```bash
mkdir -p `/luck-sign/site && cd `/luck-sign
cp `/deploy/nginx-docker.conf .
cp `/deploy/docker-compose.yml .
scp -r `/publish-2027/* ./site/
docker compose up -d
# 再用宿主机 Nginx/Caddy 反代 127.0.0.1:8088
```

## 方式四：宝塔面板 / 虚拟主机

把 publish-2027/ 里的全部文件（index.html、assets/、2027羊年好运签.html）
传到网站根目录，面板里开启 gzip 与 HTTPS 缓存即可。

## 上线后检查

- `curl -I https://你的域名` 返回 200
- 首页能看到签筒插画与右侧卡片
- 点「摇一摇」能抽签，「保存海报」能下载 PNG
- `2027羊年好运签.html` 也能直接访问（单文件版，适合发给别人）
- 网址后加 `?auto=1` 打开即抽签，适合做分享链接
