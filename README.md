# Japanese Invoice Generator with Express + MongoDB

A React/Next.js invoice generator with Express backend and MongoDB storage.

## Setup

### Prerequisites
- Node.js (v18+)
- MongoDB (local or remote)

### Installation

1. Clone and install dependencies:
```bash
npm install --legacy-peer-deps
```

2. Set up environment variables:
```bash
# Copy .env file and adjust MongoDB connection
cp .env .env.local
```

3. Start MongoDB (if using local):
```bash
# macOS with Homebrew
brew services start mongodb-community

# or manually
mongod --dbpath /usr/local/var/mongodb
```

### Development

Start both frontend and backend:
```bash
npm run dev
```

This runs:
- Next.js frontend on http://localhost:3000
- Express API server on http://localhost:5001

Or run them separately:
```bash
# Frontend only
npm run dev:frontend

# Backend only
npm run dev:backend
```

### Production

Build and start:
```bash
npm run build
npm start
```

## API Endpoints

- `GET /api/invoices` - Get all invoices
- `POST /api/invoices` - Create new invoice
- `GET /api/invoices/:id` - Get single invoice
- `PUT /api/invoices/:id` - Update invoice
- `DELETE /api/invoices/:id` - Delete invoice
- `GET /health` - Health check

## Features

- Create invoices with multiple templates
- Generate PDF with custom styling
- Persist invoices to MongoDB
- Two-step PDF generation (Generate → Download)
- Multi-language support (Japanese/English)

## Environment Variables

```
MONGODB_URI=mongodb://localhost:27017/japanese-invoices
PORT=5001
NEXT_PUBLIC_API_URL=http://localhost:5001
```