FULL PROJECT DOCUMENTATION
🔹 Project Name

Crypto Checkout System (Binance Pay + Auto Delivery)

🔹 What This System Does

This system allows you to:

Collect customer email
Accept crypto payments via Binance Pay
Automatically verify payment
Deliver a digital product via Google Drive
Send download link via email
🔹 System Architecture
Flow Overview:
User → Landing Page → Email Input → Payment Request
→ Binance Pay → Webhook → Backend
→ Google Drive Link → Email Delivery
🔹 Components

1. Frontend (Client)
   Built with HTML + Tailwind
   Collects email
   Sends request to backend
   Redirects user to payment page
2. Backend (Server)
   Node.js + Express
   Handles:
   Order creation
   Payment verification
   Delivery logic
3. Payment Layer
   Powered by Binance Pay
   Sends webhook when payment is successful
4. Storage (Product Delivery)
   Google Drive
   Stores your .zip product file
   Generates download links
5. Email System
   Nodemailer
   Sends product link to buyer
