FROM node:20-slim

# Install LibreOffice for DOCX → PDF conversion
RUN apt-get update && apt-get install -y libreoffice-writer && rm -rf /var/lib/apt/lists/*

WORKDIR /app

COPY package*.json ./
COPY server/package*.json ./server/
COPY server/prisma ./server/prisma/

RUN cd server && npm ci --production

COPY server/ ./server/
COPY prompts/ ./prompts/

RUN cd server && npm run build

EXPOSE 4000

CMD ["node", "server/dist/index.js"]
