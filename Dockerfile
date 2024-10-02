FROM node:16

WORKDIR /usr/src/app

COPY package*.json ./
RUN npm install pm2 -g
RUN npm install concurrently -g
RUN npm install jest -g
RUN npm install

COPY . .

RUN npm run build

RUN ls -la ./dist

RUN apt-get update && apt-get install -y libaio1

RUN chown node:node -R /usr/src/app/node_modules

#APENAS para desenvolvimento. Remover depois que usar AWS
RUN mkdir -p /usr/src/app/dist/src/module/tagri/uploads && chmod -R 777 /usr/src/app/dist/src/module/tagri/uploads

USER node
EXPOSE 8080

CMD [ "node", "dist/index.js" ]
