# 阶段 1：构建 React 应用
FROM node:22-alpine AS builder

WORKDIR /app

# 先拷贝依赖文件，利用 Docker 缓存层
COPY package.json package-lock.json ./
RUN npm ci

# 拷贝源码并构建
COPY . .
RUN npm run build

# 阶段 2：用 Nginx 提供静态文件
FROM nginx:alpine

# 拷贝构建产物到 Nginx 默认目录
COPY --from=builder /app/dist /usr/share/nginx/html

# 拷贝自定义 Nginx 配置
COPY nginx.conf /etc/nginx/conf.d/default.conf

# 暴露 80 端口
EXPOSE 80

# 启动 Nginx
CMD ["nginx", "-g", "daemon off;"]
