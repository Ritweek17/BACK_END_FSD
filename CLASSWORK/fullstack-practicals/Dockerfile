# Backend Dockerfile for Student Management System (Experiments 11 & 12)
FROM node:22-alpine

# Create app directory
WORKDIR /app

# Copy only dependency manifests first to maximize Docker layer caching
COPY package.json package-lock.json ./

# Install production dependencies deterministically
RUN npm ci --omit=dev

# Copy backend source code
COPY server.js ./

# Bind all interfaces inside the container so port mapping works
ENV NODE_ENV=production
ENV HOST=0.0.0.0
ENV PORT=5000

EXPOSE 5000

# Run as non-root node user included in official Node images
USER node

CMD ["node", "server.js"]
