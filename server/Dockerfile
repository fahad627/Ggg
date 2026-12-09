FROM node:24-bookworm-slim
WORKDIR /app
COPY core ./core
COPY content ./content
COPY server ./server
RUN mkdir -p /var/lib/between-us && chown node:node /var/lib/between-us
USER node
ENV NODE_ENV=production
ENV HOST=0.0.0.0
ENV PORT=8787
ENV ROOM_STORAGE_PATH=/var/lib/between-us/rooms.enc
EXPOSE 8787
VOLUME /var/lib/between-us
CMD ["node", "server/rooms.mjs"]
