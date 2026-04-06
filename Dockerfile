FROM node:20 AS packages

WORKDIR /src
COPY yarn.lock package.json ./
RUN yarn install

### build
FROM node:20 AS build
WORKDIR /src
COPY . .
COPY --from=packages /src/node_modules /src/node_modules

COPY .env.build .env
COPY .env.build .env.production

RUN yarn build

#### export
FROM node:20 AS artifact

WORKDIR /src

RUN mkdir .target

COPY --from=packages /src/node_modules /src/node_modules
COPY --from=build /src/package.json /src/package.json
COPY --from=build /src/public /src/public
COPY --from=build /src/.next /src/.next

EXPOSE 3000

COPY entrypoint.sh /src/entrypoint.sh
RUN chmod +x /src/entrypoint.sh

ENTRYPOINT [ "/src/entrypoint.sh" ]
CMD [ "yarn", "start", "-p", "3000" ]

