# ============================================================
# Stage 1: Build the React frontend
# ============================================================
FROM registry.access.redhat.com/ubi9/nodejs-22:latest AS builder

USER 0
WORKDIR /opt/app-root/src

# Install dependencies first (layer caching)
COPY package.json package-lock.json ./
RUN npm ci

# Copy source and build
COPY . .
RUN npm run build

# ============================================================
# Stage 2: Production image
# ============================================================
FROM registry.access.redhat.com/ubi9/nodejs-22-minimal:latest AS production

USER 0
WORKDIR /opt/app-root/src

# Install only production dependencies
COPY package.json package-lock.json ./
RUN npm ci --omit=dev

# Copy the Express server
COPY server/ ./server/

# Copy the built frontend from the builder stage
COPY --from=builder /opt/app-root/src/dist ./dist

# Create the data directory for persistence and set permissions
# OpenShift runs containers with an arbitrary UID in the root group (GID 0)
RUN mkdir -p /opt/app-root/src/server/data && \
    echo '[]' > /opt/app-root/src/server/data/responses.json && \
    chgrp -R 0 /opt/app-root/src && \
    chmod -R g=u /opt/app-root/src

# Use a non-privileged port (OpenShift blocks ports < 1024)
ENV PORT=8080
EXPOSE 8080

# Run as non-root user (OpenShift will override with arbitrary UID in group 0)
USER 1001

CMD ["node", "server/index.js"]
