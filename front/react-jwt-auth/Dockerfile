FROM node:16
WORKDIR /app
COPY package*.json ./
RUN npm install --legacy-peer-deps --no-audit --no-fund
COPY . .
ENV HOST=0.0.0.0
EXPOSE 3000
CMD ["npm","start"]
