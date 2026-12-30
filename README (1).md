# 2027 羊年好运签 · 随机抽签海报站

![preview](./preview.jpg)

摇一摇签筒，随机抽一支 **2027 羊年好运签**，生成一张 1080×1920 的 9:16 新年好运签海报，可直接保存分享。

纯静态站点：**无后端、无数据库、无第三方请求**，字体与签名素材全部内嵌，离线双击也能用。

## 玩法

1. **填写称呼** —— 「你想我怎么称呼您？」，海报祝福缎带上方会自动贴一张专属的 `TO` 吊牌签
2. **摇一摇签筒** —— 完整动画：摇筒 → 升签 → 翻面 → 金粉礼花 → 海报落位
3. **保存海报** —— 一键下载 PNG（字体已内嵌，导出后文字不会变形）

## 内容规模

| 维度 | 数量 |
|---|---|
| 祝福主题 | 14（桃花运 / 财运 / 团圆 / 学业 / 升职 / 健康 / 心愿 / 脱单 / 暴富 / 转运 / 喜事 / 跃升 / 旅行 / 好眠）|
| 四字吉祥语 | 42 |
| 新年祝福 | 56（每句 ≤ 20 字）|
| 签级 | 2（上上签 / 大吉签）|
| 小羊形象 | 9（绒绒 / 雪团 / 桃酥 / 金宝 / 云朵 / 年糕 / 灯灯 / 墨卷 / 铃铛）|
| 姿态 | 9 |
| 手持物 | 15 |

组合数 = 14 × 42 × 56 × 2 × 9 × 9 × 15，实际可抽出的变化远超 336 种。

每个主题绑定一套专属配色、小羊姿态与点缀元素，文字与画面始终同源。

## 快速开始

直接双击 `index.html` 即可（字体已内嵌，离线可用）。
或起一个静态服务：

```bash
python -m http.server 8080
# 打开 http://127.0.0.1:8080/
```

分享链接：在网址后加 `?auto=1`，打开即自动抽签。

## 部署到 GitHub Pages

本仓库最外层的 `index.html` 就是首页，Pages 直接以仓库根目录为站点根。

```bash
git init
git add .
git commit -m "init: 2027 羊年好运签"
git branch -M main
git remote add origin https://github.com/<你的用户名>/<仓库名>.git
git push -u origin main
```

然后在仓库 **Settings → Pages** 里把 Source 选成 *Deploy from a branch*，
Branch 选 `main`、目录选 `/(root)`，保存即可，通常一两分钟生效：

```
https://<你的用户名>.github.io/<仓库名>/
```

如果用了自定义域名，在仓库根目录放一个 `CNAME` 文件写上域名即可（只写域名，不要带 http）。

## 部署到自己的服务器

`deploy/` 目录里有四套现成方案：**Nginx + rsync**（推荐）、**Caddy**（自动 HTTPS）、
**Docker**、**宝塔面板 / 虚拟主机**，具体步骤见 [deploy/README.md](./deploy/README.md)。

## 目录结构

```
index.html              首页（多文件版，GitHub Pages 用这个）
2027羊年好运签.html      单文件版：样式+脚本+字体+签名全部内嵌，双击即用，方便分享
assets/css/style.css    页面样式
assets/js/data.js       14 个主题、42 句吉祥语、56 句祝福
assets/js/sheep.js      小羊角色库与吉祥物构件
assets/js/poster.js     海报合成器（1080×1920 SVG）
assets/js/app.js        抽签动画、粒子、PNG 导出、签谱
assets/js/fonts.js      内嵌字体子集
assets/js/signature.js  手写签名素材
assets/sig-evija.png    签名原图
preview.jpg             预览图
deploy/                 自建服务器部署配置
```

## 说明

- 画面文字仅四组：标题、签级、四字吉祥语、新年祝福，另有右下角艺术家签名 **Evija**
- 使用的中文字体（站酷快乐体 / 庆科黄油体 / 马善政）与英文字体（Pinyon Script）均为
  **SIL Open Font License**，可自由使用与再分发
- 小羊形象为本站原创设计；文案与画面元素均为原创
