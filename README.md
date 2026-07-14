# HealthCRM Pro - AI-Powered Healthcare CRM

A production-ready AI-First Customer Relationship Management system designed for pharmaceutical field representatives to log interactions with healthcare professionals (HCPs).

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19, Redux Toolkit, React Router, Tailwind CSS, Vite |
| Backend | Python 3.12+, FastAPI, SQLAlchemy, Pydantic |
| Database | PostgreSQL (MySQL compatible) |
| AI | LangGraph, Groq API (gemma2-9b-it) |
| Auth | JWT (python-jose, bcrypt) |
| Migrations | Alembic |

## Features

- **Dashboard** - KPIs, stats, and recent interactions
- **Structured Form Logging** - Traditional form with all fields
- **AI Conversation Logging** - Natural language input with automatic entity extraction
- **HCP Directory** - Searchable doctor directory built from interactions
- **CRUD Operations** - Full create, read, update, delete for interactions
- **JWT Authentication** - Secure login with role-based access
- **Responsive Design** - Works on desktop and mobile

---

## Project Structure

```
healthcrm-pro/
├── frontend/                   # React Frontend
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Layout/         # Sidebar, Header, Layout
│   │   │   ├── chat/           # ChatPanel, ExtractedDataCard
│   │   │   └── common/         # ProtectedRoute, StatCard, etc.
│   │   ├── pages/              # Dashboard, LogInteraction, Login, etc.
│   │   ├── redux/
│   │   │   ├── store.js
│   │   │   └── slices/         # auth, interactions, chat, ui
│   │   ├── services/           # API service layer
│   │   ├── styles/             # CSS + Tailwind
│   │   └── utils/              # Helpers and constants
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
│
├── backend/                    # FastAPI Backend
│   ├── app/
│   │   ├── models/             # SQLAlchemy models
│   │   ├── schemas/            # Pydantic request/response
│   │   ├── routes/             # API route handlers
│   │   ├── services/           # Groq + LangGraph workflow
│   │   └── utils/              # Auth, security
│   ├── alembic/                # Database migrations
│   ├── scripts/                # Seed scripts
│   ├── requirements.txt
│   └── .env.example
│
├── database/
│   └── schema.sql              # Full SQL schema
│
└── docs/
    ├── API_DOCUMENTATION.md
    └── SAMPLE_REQUESTS.md
```

---

## Quick Start

### Prerequisites
- Node.js 18+ and npm
- Python 3.12+
- PostgreSQL (or MySQL)
- Groq API key (https://console.groq.com)

### 1. Clone and Setup

```bash
# Clone the repository
git clone <repo-url>
cd healthcrm-pro
```

### 2. Backend Setup

```bash
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Configure environment
cp .env.example .env
# Edit .env with your database URL and Groq API key

# Create the database
createdb healthcrm

# Run migrations
alembic upgrade head

# Seed initial data
python -m scripts.seed_db

# Start the backend server
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

### 4. Access

- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:8000
- **API Docs:** http://localhost:8000/docs
- **ReDoc:** http://localhost:8000/redoc

### 5. Login

Use the demo credentials:
- **Email:** admin@healthcrm.com
- **Password:** admin123

---

## Database

### PostgreSQL Setup
```bash
sudo -u postgres createdb healthcrm
```

### MySQL Alternative
In `.env`:
```
DATABASE_URL=mysql+pymysql://root:password@localhost:3306/healthcrm
```

### Alembic Migrations
```bash
# Generate migration after model changes
alembic revision --autogenerate -m "description"

# Apply migrations
alembic upgrade head

# Rollback
alembic downgrade -1
```

---

## AI Configuration

### Groq API Setup
1. Create account at https://console.groq.com
2. Generate API key
3. Add to `.env`: `GROQ_API_KEY=gsk_your_key_here`

### Models
- **Primary:** gemma2-9b-it (fast, accurate extraction)
- **Fallback:** llama-3.3-70b-versatile (if primary fails)

### LangGraph Workflow
```
START
  ↓
Receive User Input
  ↓
Extract Entities (Groq LLM)
  ↓
Validate Required Fields
  ↓
Generate Summary
  ↓
Suggest Follow-up
  ↓
Return Structured JSON
  ↓
END
```

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register user |
| POST | /api/auth/login | Login |
| GET | /api/auth/profile | User profile |
| GET | /api/interactions | List interactions |
| GET | /api/interactions/{id} | Get interaction |
| POST | /api/interactions | Create interaction |
| PUT | /api/interactions/{id} | Update interaction |
| DELETE | /api/interactions/{id} | Delete interaction |
| GET | /api/hcps | List HCPs |
| GET | /api/hcps/{id} | Get HCP |
| POST | /api/hcps | Create HCP |
| POST | /api/chat/extract | AI entity extraction |
| POST | /api/chat/summarize | AI summarization |

---

## Production Deployment

### Docker (Recommended)

```dockerfile
# Dockerfile for backend
FROM python:3.12-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
```

```dockerfile
# Dockerfile for frontend
FROM node:18-alpine
WORKDIR /app
COPY package*.json .
RUN npm ci
COPY . .
RUN npm run build
FROM nginx:alpine
COPY --from=0 /app/dist /usr/share/nginx/html
```

### Environment Variables (Production)
```env
DEBUG=False
SECRET_KEY=<generate-strong-random-key>
DATABASE_URL=postgresql://user:pass@db-host:5432/healthcrm
GROQ_API_KEY=gsk_your_key
CORS_ORIGINS=https://your-domain.com
```

### Security Checklist
- [ ] Change SECRET_KEY to a strong random value
- [ ] Set DEBUG=False
- [ ] Use HTTPS in production
- [ ] Configure proper CORS origins
- [ ] Use environment variables for all secrets
- [ ] Enable database SSL connections
- [ ] Set up proper logging

---

## License

MIT License
