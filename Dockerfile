# Use official Node.js image based on Alpine Linux
FROM node:20-alpine

# Set the working directory
WORKDIR /usr/src/app

# Copy package.json and package-lock.json
COPY package*.json ./

# Install production dependencies
RUN npm install --only=production

# Copy the rest of the application code
COPY . .

# Expose port 3000
EXPOSE 3000

# Set Node environment to production
ENV NODE_ENV=production

# Start the application
CMD [ "npm", "start" ]
