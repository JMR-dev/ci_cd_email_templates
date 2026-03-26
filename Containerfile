FROM docker.io/library/node:24-bookworm AS builder

WORKDIR /workspace

COPY package.json tsconfig.json ./
RUN npm install

COPY src ./src
RUN npm run build

FROM docker.io/library/node:24-bookworm-slim AS runtime

WORKDIR /workspace
ENV NODE_ENV=production

COPY package.json ./
COPY --from=builder /workspace/dist ./dist

CMD ["npm", "start"]
