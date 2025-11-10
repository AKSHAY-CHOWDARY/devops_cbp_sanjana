# Use Node.js base image
FROM node:18

# Set working directory
WORKDIR /usr/src/app

# Copy package files and install dependencies
COPY package*.json ./
RUN npm install --production

# Copy rest of the source
COPY . .

# Expose app port
EXPOSE 3000

# Start app
CMD ["npm", "start"]
