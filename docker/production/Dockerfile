
# Using Lightweight docker image for node
FROM node:20-alpine AS base

# Setting up working directory
WORKDIR /usr/src/backend-app

# Copying package files
COPY package*.json ./

# Installing Dependencies
RUN npm ci --only=production

# Copying Files
COPY . .

# Build typescript project
RUN npm run dist

# Exposing port
EXPOSE 3000

# Start application
CMD ["npm", "start"]
