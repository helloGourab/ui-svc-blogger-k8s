# Stage 1: Build the React application
FROM node:20-alpine AS builder

# Install pnpm
ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"
RUN corepack enable

WORKDIR /app

# Install dependencies using pnpm cache for speed
COPY package.json pnpm-lock.yaml ./
RUN --mount=type=cache,id=pnpm,target=/pnpm/store pnpm install --frozen-lockfile

# Copy application files and build
COPY . .

# Build-time environment variables for Vite static injection
ARG VITE_API_URL
ARG VITE_AUTH_API_URL
ARG VITE_AUTH_GOOGLE_URL

ENV VITE_API_URL=$VITE_API_URL
ENV VITE_AUTH_API_URL=$VITE_AUTH_API_URL
ENV VITE_AUTH_GOOGLE_URL=$VITE_AUTH_GOOGLE_URL

RUN pnpm build

# Stage 2: Serve using Nginx as non-root for Kubernetes deployment
FROM nginx:alpine AS runner

# Copy our custom non-root Nginx config
COPY nginx.conf /etc/nginx/nginx.conf

# Copy built assets to Nginx html directory
COPY --from=builder /app/dist /usr/share/nginx/html

# Give proper ownership to nginx user for cache directories and PID file
RUN chown -R nginx:nginx /usr/share/nginx/html /var/cache/nginx /var/log/nginx /etc/nginx

# Run as non-root user (uid 101) for security hardening in k8s
USER nginx

EXPOSE 8080

CMD ["nginx", "-g", "daemon off;"]
