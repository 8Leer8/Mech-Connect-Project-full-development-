# Mechconnect Monorepo Setup Instructions

This document provides step-by-step terminal commands to initialize and run the complete Mechconnect monorepo structure.

## Prerequisites

Before starting, ensure you have the following installed:

- **Python 3.8+** - [Download from python.org](https://python.org)
- **Node.js 16+** - [Download from nodejs.org](https://nodejs.org)
- **npm** (comes with Node.js)
- **Expo CLI** - Install globally: `npm install -g @expo/cli`

## Step-by-Step Setup

### 1. Navigate to Project Directory

```cmd
cd "C:\Users\acer\Documents\Mechconnect Project"
```

### 2. Backend Setup (Django)

```cmd
REM Navigate to backend folder
cd backend

REM Create virtual environment
python -m venv venv

REM Activate virtual environment (Windows)
venv\Scripts\activate

REM Install Django and dependencies
pip install -r requirements.txt

REM Run initial database migrations
python manage.py migrate

REM Create a superuser (optional - for Django admin)
python manage.py createsuperuser

REM Start the Django development server
python manage.py runserver
```

**Backend will be running on: http://127.0.0.1:8000**

### 3. Web Frontend Setup (React)

Open a new terminal window/tab:

```cmd
REM Navigate to project root
cd "C:\Users\acer\Documents\Mechconnect Project"

REM Navigate to web frontend folder
cd frontend-web

REM Install Node.js dependencies
npm install

REM Start the React development server
npm start
```

**Web frontend will be running on: http://localhost:3000**

### 4. Mobile Frontend Setup (React Native + Expo)

Open a new terminal window/tab:

```cmd
REM Navigate to project root
cd "C:\Users\acer\Documents\Mechconnect Project"

REM Navigate to mobile frontend folder
cd frontend-mobile

REM Install Node.js dependencies
npm install

REM Start the Expo development server
npx expo start
```

**Mobile app will be accessible via Expo Go app on your phone**

## Quick Start Commands (After Initial Setup)

### Start Backend
```cmd
cd "C:\Users\acer\Documents\Mechconnect Project\backend"
venv\Scripts\activate
python manage.py runserver
```

### Start Web Frontend
```cmd
cd "C:\Users\acer\Documents\Mechconnect Project\frontend-web"
npm start
```

### Start Mobile App
```cmd
cd "C:\Users\acer\Documents\Mechconnect Project\frontend-mobile"
npx expo start
```

## Testing the Setup

1. **Start the Django backend first** (it should be running on http://127.0.0.1:8000)
2. **Visit http://127.0.0.1:8000/api/hello/** in your browser to test the API directly
3. **Start the React web app** and visit http://localhost:3000
4. **Start the Expo app** and use Expo Go to scan the QR code

## Troubleshooting

### Common Issues:

1. **CORS errors**: Make sure django-cors-headers is installed and configured in backend/backend/settings.py

2. **Module not found errors**: 
   - Backend: Make sure the virtual environment is activated
   - Frontend: Run `npm install` in the respective frontend folders

3. **Database errors**: Run `python manage.py migrate` in the backend folder

4. **Port conflicts**: 
   - Backend uses port 8000
   - React web uses port 3000
   - Expo typically uses port 19000-19006

5. **Mobile app can't connect to backend**:
   - If using a physical device, replace `127.0.0.1` with your computer's IP address
   - Find your IP: `ipconfig` (Windows) or `ifconfig` (Mac/Linux)

## Project Structure Overview

```
Mechconnect Project/
├── backend/                 # Django REST API
│   ├── api/                # Django app with API endpoints
│   ├── backend/            # Django project settings
│   ├── manage.py           # Django management script
│   ├── requirements.txt    # Python dependencies
│   └── .env.example        # Environment variables example
├── frontend-web/           # React web application
│   ├── public/            # Static files
│   ├── src/               # React source code
│   └── package.json       # Node.js dependencies
├── frontend-mobile/        # React Native mobile app
│   ├── assets/            # App assets (icons, images)
│   ├── App.js             # Main mobile app component
│   ├── app.json           # Expo configuration
│   └── package.json       # Node.js dependencies
├── shared/                # Shared utilities
│   ├── api.js             # Common API functions
│   ├── index.js           # Shared module entry point
│   └── README.md          # Shared utilities documentation
└── README.md              # This file
```

## Environment Configuration

### Backend Environment Variables

Create a `.env` file in the backend folder (copy from `.env.example`):

```env
SECRET_KEY=your-super-secret-key-change-this-in-production
DEBUG=True
ALLOWED_HOSTS=127.0.0.1,localhost

# For PostgreSQL (optional):
# DB_ENGINE=django.db.backends.postgresql
# DB_NAME=mechconnect_db
# DB_USER=postgres
# DB_PASSWORD=your_password
# DB_HOST=localhost
# DB_PORT=5432
```

## Available API Endpoints

- `GET /api/hello/` - Returns a hello message from the backend
- `GET /admin/` - Django admin interface (after creating superuser)

## Development Workflow

1. **Backend Development**: 
   - Make changes to Python files in `backend/`
   - Django automatically reloads on file changes
   - Use `python manage.py shell` for interactive testing

2. **Web Frontend Development**:
   - Make changes to React files in `frontend-web/src/`
   - React automatically reloads on file changes
   - Use browser dev tools for debugging

3. **Mobile App Development**:
   - Make changes to React Native files in `frontend-mobile/`
   - Expo automatically reloads on file changes
   - Use Expo dev tools for debugging

4. **Shared Utilities**:
   - Update `shared/api.js` for common functionality
   - Both frontends import from the shared folder

## Next Steps

- Add more API endpoints in `backend/api/views.py`
- Extend the React components with more features
- Add navigation to the mobile app
- Implement user authentication
- Add database models and CRUD operations
- Deploy to production servers