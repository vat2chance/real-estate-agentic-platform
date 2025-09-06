FROM node:20-alpine
WORKDIR /app

# Copy the entire workspace
COPY . .

# Install pnpm and dependencies
RUN npm i -g pnpm && pnpm install

# Set working directory to web app
WORKDIR /app/apps/web

# Expose port
EXPOSE 3000

# Start the development server
CMD ["pnpm", "dev"]
