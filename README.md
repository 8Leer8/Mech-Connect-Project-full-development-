# Mechconnect Monorepo

A full-stack monorepo with Django backend and React/React Native frontends.

## Project Structure

```
Mechconnect Project/
├── backend/         # Django REST API backend
├── frontend-web/    # React web application
├── frontend-mobile/ # React Native mobile app (Expo)
├── shared/          # Shared utilities and API functions
└── README.md        # This file
```

## Components

### Backend (Django)
- Django REST Framework
- CORS configuration for frontend access
- PostgreSQL (production) / SQLite (development)
- Sample API endpoint: `/api/hello/`

### Frontend Web (React)
- Create React App setup
- Fetches data from Django backend
- Error handling for offline backend

### Frontend Mobile (React Native + Expo)
- Expo managed workflow
- Fetches data from Django backend
- Fallback handling for offline backend

### Shared
- Common API utilities
- Reusable functions for both frontends

## Getting Started

### Prerequisites
- Python 3.8+
- Node.js 16+
- npm or yarn
- Expo CLI (for mobile development)

### Setup Instructions

1. **Backend Setup**
   ```cmd
   cd backend
   python -m venv venv
   venv\Scripts\activate
   pip install -r requirements.txt
   python manage.py migrate
   python manage.py runserver
   ```

2. **Web Frontend Setup**
   ```cmd
   cd frontend-web
   npm install
   npm start
   ```

3. **Mobile Frontend Setup**
   ```cmd
   cd frontend-mobile
   npm install
   npx expo start
   ```

## API Endpoints

- `GET /api/hello/` - Returns a hello message from the backend

## Development

- Backend runs on: http://127.0.0.1:8000
- Web frontend runs on: http://localhost:3000
- Mobile app runs via Expo Go app

## Technologies Used

- **Backend**: Django, Django REST Framework, django-cors-headers
- **Web Frontend**: React, Create React App
- **Mobile Frontend**: React Native, Expo
- **Database**: PostgreSQL (production), SQLite (development)