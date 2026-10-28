FROM node:24-alpine

WORKDIR /app/backend

COPY backend/package*.json ./
RUN npm ci

COPY backend/prisma ./prisma
COPY backend/prisma.config.ts ./
COPY backend/src ./src

RUN DATABASE_URL="postgresql://user:password@localhost:5432/db" npx prisma generate

COPY frontend /app/frontend

ENV NODE_ENV=production

EXPOSE 10000

CMD ["sh", "-c", "npx prisma migrate deploy && npm start"]
