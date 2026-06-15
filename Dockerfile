FROM mcr.microsoft.com/playwright:v1.60.0-jammy

WORKDIR /app

# Install dependencies first (better layer caching)
COPY package.json package-lock.json ./
RUN npm ci

# Copy test framework
COPY . .

# Browsers are pre-installed in the Playwright image
ENV CI=true

CMD ["npx", "playwright", "test"]
