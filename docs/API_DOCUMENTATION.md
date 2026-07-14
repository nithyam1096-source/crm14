# HealthCRM Pro - API Documentation

## Base URL
```
http://localhost:8000/api
```

## Authentication
All protected endpoints require a JWT Bearer token in the Authorization header:
```
Authorization: Bearer <token>
```

---

## 1. Authentication

### POST /api/auth/register
Register a new user account.

**Request:**
```json
{
  "name": "John Smith",
  "email": "john@pharma.com",
  "password": "secure123",
  "role": "field_rep"
}
```

**Response (201):**
```json
{
  "id": 1,
  "name": "John Smith",
  "email": "john@pharma.com",
  "role": "field_rep",
  "is_active": true,
  "created_at": "2026-01-15T10:30:00Z"
}
```

### POST /api/auth/login
Authenticate and receive a JWT token.

**Request:**
```json
{
  "email": "admin@healthcrm.com",
  "password": "admin123"
}
```

**Response (200):**
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIs...",
  "token_type": "bearer",
  "user": {
    "id": 1,
    "name": "Admin User",
    "email": "admin@healthcrm.com",
    "role": "admin",
    "is_active": true,
    "created_at": "2026-01-15T10:30:00Z"
  }
}
```

### GET /api/auth/profile
Get current user profile. Requires authentication.

**Response (200):**
```json
{
  "id": 1,
  "name": "Admin User",
  "email": "admin@healthcrm.com",
  "role": "admin",
  "is_active": true,
  "created_at": "2026-01-15T10:30:00Z"
}
```

---

## 2. Interactions

### GET /api/interactions
List all interactions with optional filtering.

**Query Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| page | int | Page number (default: 1) |
| limit | int | Items per page (default: 20, max: 100) |
| doctor_name | string | Filter by doctor name (partial match) |
| interaction_type | string | Filter by type: In-person, Call, Video, Email |
| date_from | date | Filter from date (YYYY-MM-DD) |
| date_to | date | Filter to date (YYYY-MM-DD) |
| search | string | Full-text search on name, notes, feedback |

**Response (200):**
```json
{
  "interactions": [
    {
      "id": 1,
      "user_id": 1,
      "doctor_name": "Dr. Ravi Kumar",
      "specialty": "Cardiology",
      "hospital": "Apollo Hospital",
      "interaction_date": "2026-01-15",
      "interaction_type": "In-person",
      "duration": "30 min",
      "products_discussed": ["CardioPlus", "NeuroShield"],
      "doctor_feedback": "Requested clinical trial evidence for CardioPlus",
      "notes": "Discussed new dosage guidelines",
      "summary": "Met with Dr. Kumar to discuss CardioPlus clinical data.",
      "follow_up_date": "2026-01-22",
      "attachments": [],
      "created_at": "2026-01-15T14:30:00Z",
      "updated_at": null
    }
  ],
  "total": 25
}
```

### GET /api/interactions/{id}
Get a single interaction by ID.

**Response (200):** Single interaction object (same structure as above).

### POST /api/interactions
Create a new interaction.

**Request:**
```json
{
  "doctor_name": "Dr. Ravi Kumar",
  "specialty": "Cardiology",
  "hospital": "Apollo Hospital",
  "interaction_date": "2026-01-15",
  "interaction_type": "In-person",
  "duration": "30 min",
  "products_discussed": ["CardioPlus", "NeuroShield"],
  "doctor_feedback": "Requested clinical trial evidence for CardioPlus",
  "notes": "Discussed new dosage guidelines",
  "follow_up_date": "2026-01-22",
  "attachments": []
}
```

**Response (201):** Created interaction object.

### PUT /api/interactions/{id}
Update an existing interaction (partial update).

**Request:** Any subset of the create fields.

**Response (200):** Updated interaction object.

### DELETE /api/interactions/{id}
Delete an interaction.

**Response:** 204 No Content

---

## 3. HCPs

### GET /api/hcps
List all Healthcare Professionals.

**Query Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| page | int | Page number |
| limit | int | Items per page |
| search | string | Search by name, hospital, email |
| specialty | string | Filter by specialty |

**Response (200):**
```json
{
  "hcps": [
    {
      "id": 1,
      "name": "Dr. Ravi Kumar",
      "specialty": "Cardiology",
      "hospital": "Apollo Hospital",
      "clinic": null,
      "email": "dr.ravi@apollo.com",
      "phone": "+91-9876543210",
      "address": null,
      "notes": null,
      "created_at": "2026-01-10T10:00:00Z"
    }
  ],
  "total": 15
}
```

### GET /api/hcps/{id}
Get a single HCP by ID.

### POST /api/hcps
Create a new HCP.

**Request:**
```json
{
  "name": "Dr. Ravi Kumar",
  "specialty": "Cardiology",
  "hospital": "Apollo Hospital",
  "email": "dr.ravi@apollo.com",
  "phone": "+91-9876543210"
}
```

---

## 4. AI Chat

### POST /api/chat/extract
Process natural language and extract interaction data.

**Request:**
```json
{
  "message": "I met Dr. Ravi today. We discussed CardioPlus. He requested clinical trial evidence and asked me to follow up next Tuesday."
}
```

**Response (200):**
```json
{
  "extracted_data": {
    "doctor_name": "Dr. Ravi",
    "specialty": null,
    "hospital": null,
    "products_discussed": ["CardioPlus"],
    "interaction_type": "In-person",
    "interaction_date": "2026-01-15",
    "duration": null,
    "doctor_feedback": "Requested clinical trial evidence for CardioPlus",
    "follow_up_date": "2026-01-21"
  },
  "summary": "Met with Dr. Ravi to discuss CardioPlus. The doctor requested clinical trial evidence and requested a follow-up.",
  "suggested_action": "Send clinical trial documentation for CardioPlus before the follow-up meeting on Tuesday.",
  "validation_errors": [],
  "is_valid": true
}
```

### POST /api/chat/summarize
Generate an AI summary for interaction data.

**Request:**
```json
{
  "doctor_name": "Dr. Ravi Kumar",
  "specialty": "Cardiology",
  "products_discussed": ["CardioPlus"],
  "interaction_type": "In-person",
  "doctor_feedback": "Requested clinical trial evidence",
  "notes": "Discussed new dosage guidelines"
}
```

**Response (200):**
```json
{
  "summary": "Met with Dr. Ravi Kumar (Cardiology) to discuss CardioPlus. The doctor expressed interest but requested clinical trial evidence before proceeding."
}
```
