FROM mcr.microsoft.com/playwright:v1.58.2-jammy

WORKDIR /app

ENV NODE_ENV=test

# Copy only dependency files first (better caching)
COPY package*.json ./

RUN npm ci

# Copy rest of project
COPY . .

# Ensure browsers are installed
RUN npx playwright install --with-deps

CMD ["npx", "playwright", "test"]
