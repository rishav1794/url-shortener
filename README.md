# URL Shortener
 
A full-stack URL shortener built with **Django REST Framework** and **React + TypeScript**, built from scratch to deeply learn backend API design, ORM patterns, and modern React data flow — not just to ship a feature.
 
## Features
 
- Shorten any long URL into a unique, randomly generated short code
- Redirect from the short link straight to the original URL
- Automatic click tracking on every redirect
- Full CRUD API (list, create, retrieve, update, delete) via Django REST Framework
- Type-safe React frontend with live-updating URL list
## Tech Stack
 
**Backend**
- Python, Django, Django REST Framework
- SQLite (dev)
- django-cors-headers
**Frontend**
- React, TypeScript, Vite
- Axios
## Architecture
 
```
React frontend  →  urls.py  →  views.py  →  serializers.py  →  models.py  →  Database
   (JSON)         (routing)     (logic)      (JSON ↔ Python)    (data)
```
 
Two distinct request flows:
- **Creating a URL** — pure JSON API flow (POST `/api/urls/` → validated → saved → JSON response)
- **Visiting a short link** — server-side redirect (GET `/<short_code>/` → click count incremented → HTTP 302 redirect to the original URL, no JSON involved)
## API Endpoints
 
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/urls/` | List all shortened URLs |
| POST | `/api/urls/` | Create a new shortened URL |
| GET | `/api/urls/<id>/` | Retrieve a single URL |
| PUT | `/api/urls/<id>/` | Update a URL |
| DELETE | `/api/urls/<id>/` | Delete a URL |
| GET | `/<short_code>/` | Redirect to the original URL (increments click count) |
 
## Getting Started
 
### Backend setup
 
```bash
python3 -m venv venv
source venv/bin/activate      # Windows: venv\Scripts\activate
pip install django djangorestframework django-cors-headers
 
python manage.py makemigrations
python manage.py migrate
python manage.py runserver
```
 
Backend runs at `http://localhost:8000`.
 
### Frontend setup
 
```bash
cd frontend
npm install
npm run dev
```
 
Frontend runs at `http://localhost:5173`.
 
> Both servers need to be running at the same time, in separate terminals.
 
## Project Structure
 
```
url-shortener/
├── config/            # Django project settings & root URL config
├── shortener/          # Django app — models, serializers, views, URLs
├── frontend/            # React + TypeScript app
│   └── src/
│       ├── types.ts     # Shared TypeScript types
│       ├── api.ts        # API call functions
│       └── App.tsx        # Main UI component
└── manage.py
```
 
## Concepts used
 
- Django models, migrations, and overriding `save()` for custom logic
- DRF serializers and `ModelViewSet` for rapid, well-structured CRUD APIs
- Dynamic URL routing and why pattern order matters
- CORS and why frontend/backend on different ports need explicit permission
- React `useState`/`useEffect` patterns, including avoiding cascading re-renders
- TypeScript interfaces for catching bugs before runtime
