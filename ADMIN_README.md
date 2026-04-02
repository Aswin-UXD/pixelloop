# Pixelloop Admin Panel

## Overview
This admin panel allows you to manage the content of your Pixelloop digital agency website. You can edit text, update contact information, manage testimonials, and more.

## Access
- Visit: `http://localhost:3000/admin`
- Default password: `admin123` (change this in production by setting the `ADMIN_PASSWORD` environment variable)

## Testing
Run the authentication test:
```bash
node test-admin.js
```

This will verify that login and session management are working correctly.

## Features

### 🏠 Hero Section
Edit the main headline, subheadline, and call-to-action buttons on the homepage.

### ⚙️ Services
Manage service offerings (Digital Branding, Social Media, Web Design). Add, edit, or remove services and their features.

### 🖼️ Portfolio
Update your project showcase with titles, categories, descriptions, and images. Add new projects or modify existing ones.

### 💬 Testimonials
Add, edit, or remove client testimonials and reviews with ratings.

### 📞 Contact Info
Update contact details, business hours, location, phone numbers, and email addresses.

### 📊 Analytics
Edit website statistics displayed on the admin dashboard (page views, inquiries, projects, rating).

## Dashboard
The admin dashboard provides:
- Quick access to all content editors
- Real-time statistics display
- Easy navigation between sections

## Security Notes
- Change the default password in production
- The admin panel uses simple cookie-based authentication
- Consider implementing more robust authentication for production use

## Development
- Content is stored in `data/content.json`
- API endpoints are available at `/api/content`
- Admin routes are protected by middleware

## Usage
1. Login with the admin password
2. Navigate to the section you want to edit
3. Make your changes
4. Click "Save Changes"
5. View the updated content on the main website