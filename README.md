# URL Shortener

A full-stack URL shortener application built with React (client) and Node.js/Express (server).

## Features
- Shorten long URLs
- Redirect to original URLs using short links
- View stats (clicks, creation date) for any short URL
- Responsive, modern UI

## Folder Structure
```
client/      # React frontend
server/      # Node.js/Express backend
```

---

## API Endpoints

### 1. Create Short URL
- **Endpoint:** `POST /api/shorten`
- **Body:**
  ```json
  {
    "originalUrl": "https://example.com",
    "customId": "optionalCustomId" // optional
  }
  ```
- **Response:**
  ```json
  {
    "originalUrl": "https://example.com",
    "shortId": "abc123"
  }
  ```

### 2. Redirect to Original URL
- **Endpoint:** `GET /:id`
- **Description:** Redirects to the original URL for the given short ID. Increments click count.
- **Example:** `GET /abc123` redirects to `https://example.com`

### 3. Get Stats for Short URL
- **Endpoint:** `GET /api/stats/:id`
- **Response:**
  ```json
  {
    "originalUrl": "https://example.com",
    "clicks": 5,
    "createdAt": "2025-09-16T12:34:56.789Z"
  }
  ```

---

## Client Functionality
- **Shorten URL:** Enter a long URL and get a short link.
- **Show Short URL:** Displays the short link with a copy button after creation.
- **Stats & Redirect:** Enter a short ID to view stats or redirect to the original URL.

---

## Setup & Run

### Server
```bash
cd server
npm install
npm start
```

### Client
```bash
cd client
npm install
npm run dev
```

---

## Environment Variables
- **Client:** `client/.env`
  ```env
  VITE_API_URL=http://localhost:4000/api
  ```
- **Server:** `server/.env` (if needed for DB, etc.)

---

## License
MIT
