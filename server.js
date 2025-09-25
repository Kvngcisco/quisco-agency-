/*
Setup Instructions:
1. npm init -y
2. npm install express cors helmet nodemailer express-rate-limit
3. node server.js
4. Server runs on http://localhost:5000
*/

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const nodemailer = require('nodemailer');
const rateLimit = require('express-rate-limit');
const fs = require('fs').promises;
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

// Rate limiting for contact form
const contactLimiter = rateLimit({
    windowMs: 1 * 60 * 1000, // 1 minute
    max: 5, // 5 requests per minute per IP
    message: { error: 'Too many contact form submissions. Please try again later.' }
});

// Email transporter (configure with your SMTP settings)
const transporter = nodemailer.createTransporter({
    host: 'smtp.gmail.com', // Replace with your SMTP host
    port: 587,
    secure: false,
    auth: {
        user: 'your-email@gmail.com', // Replace with your email
        pass: 'your-app-password' // Replace with your app password
    }
});

// Validation helper
const validateContactForm = (data) => {
    const { name, email, business, message } = data;
    const errors = [];

    if (!name || name.trim().length < 2) {
        errors.push('Name is required and must be at least 2 characters');
    }
    
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errors.push('Valid email is required');
    }
    
    if (!business || business.trim().length < 2) {
        errors.push('Business name is required');
    }
    
    if (!message || message.trim().length < 10) {
        errors.push('Message is required and must be at least 10 characters');
    }

    return errors;
};

// Save submission to JSON file
const saveSubmission = async (submission) => {
    const filePath = path.join(__dirname, 'submissions.json');
    
    try {
        let submissions = [];
        try {
            const data = await fs.readFile(filePath, 'utf8');
            submissions = JSON.parse(data);
        } catch (err) {
            // File doesn't exist, start with empty array
        }
        
        submissions.push({
            ...submission,
            id: Date.now(),
            timestamp: new Date().toISOString()
        });
        
        await fs.writeFile(filePath, JSON.stringify(submissions, null, 2));
        return true;
    } catch (error) {
        console.error('Error saving submission:', error);
        return false;
    }
};

// Send email notification
const sendEmailNotification = async (submission) => {
    const { name, email, business, message, needs } = submission;
    
    const mailOptions = {
        from: 'your-email@gmail.com', // Replace with your email
        to: 'info@quiscoagency.com',
        subject: `New Contact Form Submission from ${name}`,
        html: `
            <h2>New Contact Form Submission</h2>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Business:</strong> ${business}</p>
            <p><strong>Service Needed:</strong> ${needs || 'Not specified'}</p>
            <p><strong>Message:</strong></p>
            <p>${message}</p>
            <hr>
            <p><small>Submitted at: ${new Date().toLocaleString()}</small></p>
        `
    };

    try {
        await transporter.sendMail(mailOptions);
        return true;
    } catch (error) {
        console.error('Error sending email:', error);
        return false;
    }
};

// Routes
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.post('/api/contact', contactLimiter, async (req, res) => {
    try {
        const { name, email, business, message, needs } = req.body;
        
        // Validate input
        const errors = validateContactForm(req.body);
        if (errors.length > 0) {
            return res.status(400).json({ 
                error: 'Validation failed', 
                details: errors 
            });
        }

        const submission = {
            name: name.trim(),
            email: email.trim().toLowerCase(),
            business: business.trim(),
            message: message.trim(),
            needs: needs || null
        };

        // Save to file
        const saved = await saveSubmission(submission);
        if (!saved) {
            return res.status(500).json({ 
                error: 'Failed to save submission' 
            });
        }

        // Send email notification (don't fail if email fails)
        await sendEmailNotification(submission);

        res.status(200).json({ 
            success: true, 
            message: 'Thank you for your message! We\'ll get back to you soon.' 
        });

    } catch (error) {
        console.error('Contact form error:', error);
        res.status(500).json({ 
            error: 'Internal server error' 
        });
    }
});

// Get all submissions (admin endpoint)
app.get('/api/submissions', async (req, res) => {
    try {
        const filePath = path.join(__dirname, 'submissions.json');
        const data = await fs.readFile(filePath, 'utf8');
        const submissions = JSON.parse(data);
        res.json(submissions);
    } catch (error) {
        res.json([]);
    }
});

// 404 handler
app.use('*', (req, res) => {
    res.status(404).json({ error: 'Endpoint not found' });
});

// Error handler
app.use((error, req, res, next) => {
    console.error('Server error:', error);
    res.status(500).json({ error: 'Internal server error' });
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Quisco Agency Backend Server running on http://localhost:${PORT}`);
    console.log(`📧 Contact form endpoint: POST http://localhost:${PORT}/api/contact`);
    console.log(`❤️  Health check: GET http://localhost:${PORT}/api/health`);
});

module.exports = app;