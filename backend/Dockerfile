
FROM node:24-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY prisma ./prisma
COPY prisma.config.ts ./
COPY src ./src

RUN DATABASE_URL="postgresql://user:password@localhost:5432/db" npx prisma generate

EXPOSE 3000

CMD ["npm", "start"]
