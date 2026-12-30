# The built site for any host that runs containers (docs/hosting.md). Not what runs today. Build the site first, then this:
#   npm ci && npm run build:server && docker build --build-arg SITE_VERSION=$(git rev-parse HEAD) -t games-site .
FROM node:22-slim
WORKDIR /site
ENV NODE_ENV=production SITE_STAGE=live PORT=8080
COPY package.json package-lock.json ./
RUN npm ci --omit=dev --ignore-scripts --no-audit --no-fund && npm cache clean --force
COPY server ./server
COPY dist ./dist
ARG SITE_VERSION=""
ENV SITE_VERSION=$SITE_VERSION
USER node
EXPOSE 8080
CMD ["node", "server/index.mjs"]
