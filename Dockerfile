# Development image for Metro / tooling (React Native host machine still required for emulators).
FROM node:20-bookworm

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .

EXPOSE 8081

CMD ["npm", "start", "--", "--host", "0.0.0.0"]
