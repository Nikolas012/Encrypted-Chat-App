FROM node:14

WORKDIR /usr/src/app

COPY package*.json ./
COPY ./src ./src
COPY ./public ./public

RUN npm install

COPY ./src ./src

EXPOSE 3000

CMD ["node", "src/server.js"]
