# 杭州启真传感科技有限公司官网（zjuqz.com）

基于 Vite + React + TypeScript + Tailwind CSS 构建的中英双语官方网站。

## 本地开发与构建

```bash
cd website
npm install
npm run dev      # 开发预览
npm run build    # 生成静态发布包至 dist/
npm run preview  # 本地预览构建产物
```

## 部署至 zjuqz.com

1. 执行 `npm run build` 生成 `dist/` 目录。
2. 将 `dist/` 上传至 Web 服务器（如 `/var/www/zjuqz.com/dist`），或直接托管至阿里云 OSS / 腾讯云 COS / Cloudflare Pages。
3. 如使用 Nginx，参考 `nginx.conf.example` 配置 `try_files $uri $uri/ /index.html;` 以支持前端路由直接访问。
4. 在 DNS 解析中将 `zjuqz.com` 与 `www.zjuqz.com` 指向服务器 IP 并签发 HTTPS 证书。
