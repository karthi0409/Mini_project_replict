# Restaurant Chatbot System

## Overview

A Flask-based restaurant ordering system with a web interface for menu browsing and order management. The application provides a complete restaurant experience with menu display, cart functionality, order processing, and integration capabilities with Kitchen Display Systems (KDS). Built with modern web technologies including Flask, SQLAlchemy, and Bootstrap for a responsive user experience.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Backend Architecture
- **Framework**: Flask web application with modular route structure
- **Database**: SQLAlchemy ORM with SQLite as default database (configurable via DATABASE_URL environment variable)
- **Models**: Single Order model with JSON serialization for menu items and comprehensive order tracking
- **API Design**: RESTful endpoints for menu retrieval and order processing with JSON responses
- **SMS Integration**: Twilio SMS notifications to restaurant phone (+91 7010583023) for new orders
- **Deployment**: Vercel-ready serverless configuration with client/server architecture

### Frontend Architecture
- **Template Engine**: Jinja2 templates with base template inheritance
- **UI Framework**: Bootstrap 5 for responsive design and component styling
- **JavaScript**: Vanilla ES6 JavaScript with class-based application structure
- **Styling**: Custom CSS variables for consistent theming and branding

### Data Management
- **Menu System**: Static menu data structure in Python dictionaries with categories and items
- **Order Processing**: JSON-based item storage with quantity and price calculations
- **Database Schema**: Simple order table with customer information, items JSON, status tracking, and KDS integration fields

### Security & Configuration
- **CORS**: Enabled for API endpoint access
- **Session Management**: Configurable secret key via environment variables
- **Proxy Support**: ProxyFix middleware for deployment behind reverse proxies
- **Environment Variables**: Database URL and session secret configuration

## External Dependencies

### Core Dependencies
- **Flask**: Web framework and application server
- **Flask-SQLAlchemy**: Database ORM and model management
- **Flask-CORS**: Cross-origin request handling
- **Werkzeug**: WSGI utilities and middleware

### Frontend Dependencies
- **Bootstrap 5**: CSS framework via CDN
- **Font Awesome 6**: Icon library via CDN
- **Google Fonts**: Poppins and Open Sans font families

### Integrations
- **Twilio SMS**: Automated order notifications to restaurant phone number (+91 7010583023)
- **Kitchen Display System (KDS)**: Order forwarding capability with tracking fields
- **Database Backends**: Configurable database support (SQLite default, PostgreSQL ready)
- **Vercel Deployment**: Serverless deployment with client/server architecture

### Deployment Structure
- **Client/Server Architecture**: Separated frontend (client/) and backend (server/) directories
- **Vercel Configuration**: vercel.json with Python API and static file handling
- **Serverless Handler**: api/index.py for Vercel serverless functions
- **Environment Variables**: Secure Twilio credentials and session secrets
- **Static Assets**: Client-side files served via Vercel CDN