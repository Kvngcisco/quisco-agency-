# Quisco Agency Backend Server

## Setup Instructions

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure email (optional):**
   - Edit `server.js` lines 25-31
   - Replace with your SMTP settings
   - For Gmail: use app password, not regular password

3. **Start the server:**
   ```bash
   npm start
   ```
   Server runs on http://localhost:5000

## API Endpoints

### Contact Form
- **POST** `/api/contact`
- **Body:** `{ name, email, business, message, needs? }`
- **Rate limit:** 5 requests/minute per IP

### Health Check
- **GET** `/api/health`
- **Response:** `{ status: "ok" }`

### Admin - View Submissions
- **GET** `/api/submissions`
- **Response:** Array of all submissions

## Features

✅ Express.js server with CORS  
✅ Input validation (required fields, email format)  
✅ Rate limiting (5 req/min per IP)  
✅ Security headers (Helmet)  
✅ JSON file storage (`submissions.json`)  
✅ Email notifications (Nodemailer)  
✅ Frontend integration ready  

## File Structure

```
agency/
├── server.js          # Main server file
├── package.json       # Dependencies
├── submissions.json   # Auto-created for form data
├── index.html         # Frontend
├── script.js          # Frontend JS (with API integration)
└── styles.css         # Frontend styles
```

## Testing

1. Start server: `npm start`
2. Open `index.html` in browser
3. Fill contact form and submit
4. Check `submissions.json` for saved data
5. Check console for email status