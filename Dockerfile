FROM node:22-bookworm-slim

WORKDIR /app

COPY package.json package-lock.json ./
RUN ONNXRUNTIME_NODE_INSTALL=skip npm ci --omit=dev

COPY server.js ./
COPY src ./src
COPY modelo ./modelo

EXPOSE 3002

CMD ["node", "server.js"]
