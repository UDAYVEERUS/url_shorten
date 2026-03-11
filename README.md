# URL Shortener App - Full Stack

A complete full-stack URL shortener application built with **Node.js + Express** (backend) and **Next.js** (frontend) with in-memory storage.

## Features

✅ **POST /shorten** - Create short URLs with optional custom aliases  
✅ **GET /:shortCode** - Redirect to original URL with click tracking  
✅ **GET /stats/:shortCode** - View statistics including click count  
✅ **URL Expiration** - Set expiration time in seconds  
✅ **Duplicate Prevention** - Prevents duplicate URL shortenings  
✅ **Response Codes** - Proper HTTP status codes (400, 404, 409, 410)  

## Project Structure

```
urlshorten/
├── backend/              # Node.js + Express API
│   ├── server.js        # Main server file
│   ├── package.json
│   └── .gitignore
├── frontend/             # Next.js Frontend
│   ├── app/
│   │   ├── layout.js
│   │   ├── page.js
│   │   ├── page.module.css
│   │   └── globals.css
│   ├── package.json
│   ├── next.config.js
│   └── .gitignore
└── README.md
```

## Prerequisites

- **Node.js** (v14 or higher)
- **npm** or **yarn**

## Setup & Installation

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Start the server:
```bash
npm start
```

Or for development with auto-reload:
```bash
npm run dev
```

The backend will run on **http://localhost:5000**

### Frontend Setup

1. In a new terminal, navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on **http://localhost:3000**

## API Endpoints

### 1. POST /shorten
Create a short URL

**Request:**
```json
{
  "url": "https://example.com/very/long/url",
  "customAlias": "my-link",        // Optional
  "expiresIn": 3600                // Optional, in seconds
}
```

**Response (201 Created):**
```json
{
  "shortCode": "ABC123",
  "originalUrl": "https://example.com/very/long/url",
  "customAlias": "my-link",
  "expiresAt": "2026-03-11T10:30:00.000Z",
  "shortUrl": "http://localhost:5000/ABC123"
}
```

**Error Responses:**
- **400**: Invalid URL format
- **409**: Custom alias already taken

### 2. GET /:shortCode
Redirect to original URL

**Response:**
- **302**: Redirect to original URL
- **404**: Short code not found
- **410**: URL has expired

### 3. GET /stats/:shortCode
Get statistics for a short URL

**Response (200 OK):**
```json
{
  "shortCode": "ABC123",
  "originalUrl": "https://example.com/very/long/url",
  "clicks": 5,
  "createdAt": "2026-03-11T09:30:00.000Z",
  "expiresAt": "2026-03-11T10:30:00.000Z",
  "isExpired": false
}
```

**Error Responses:**
- **404**: Short code not found

## Frontend Features

### Shorten URL Tab
- Enter a long URL
- Optional custom alias
- Optional expiration time (in seconds)
- View generated short code and URL
- Copy to clipboard functionality

### View Stats Tab
- View statistics for any short code
- See click count, creation date, expiration status
- Check if URL is active or expired

## How to Use

1. **Start Backend**: Run backend server on port 5000
2. **Start Frontend**: Run frontend on port 3000
3. **Open Browser**: Go to http://localhost:3000
4. **Shorten a URL**: Enter a long URL and click "Shorten URL"
5. **View Stats**: Enter a short code in the "View Stats" tab

## Example Usage

### Using cURL (Backend)

```bash
# Shorten a URL
curl -X POST http://localhost:5000/shorten \
  -H "Content-Type: application/json" \
  -d '{
    "url": "https://github.com/twitter/typeahead.js",
    "customAlias": "typeahead",
    "expiresIn": 7200
  }'

# Redirect (will redirect to original URL)
curl -L http://localhost:5000/typeahead

# Get Statistics
curl http://localhost:5000/stats/typeahead
```

## Features Implemented

✅ URL validation  
✅ Random 6-character code generation  
✅ Custom alias support  
✅ Duplicate URL detection  
✅ Click tracking  
✅ Expiration handling  
✅ Proper HTTP status codes  
✅ CORS enabled  
✅ In-memory storage  
✅ Beautiful React frontend with Next.js  
✅ Responsive design  
✅ Copy to clipboard functionality  

## Technologies Used

### Backend
- **Express.js** - Web framework
- **CORS** - Cross-origin resource sharing
- **Node.js** - JavaScript runtime

### Frontend
- **Next.js** - React framework
- **React** - UI library
- **Axios** - HTTP client
- **CSS Modules** - Styling

## Notes

- URLs are stored in-memory, so they will be lost when the server restarts
- For production, consider using a database instead of in-memory storage
- The application uses CORS to allow frontend-backend communication

## License

MIT
