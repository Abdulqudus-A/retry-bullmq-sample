FROM node:18-alpine

ARG NODE_ENV=production
ENV NODE_ENV=${NODE_ENV}

WORKDIR /usr/src/app

COPY package*.json ./
RUN if [ "$NODE_ENV" = "production" ] ; then npm ci --omit=dev ; else npm ci ; fi

COPY . .

RUN if [ "$NODE_ENV" = "production" ] ; then npm run build || true ; fi

CMD ["node", "dist/main.js"]
