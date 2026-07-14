# HealthCRM Pro - Sample API Requests

## Using cURL

### 1. Register User
```bash
curl -X POST http://localhost:8000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Smith",
    "email": "john@pharma.com",
    "password": "secure123",
    "role": "field_rep"
  }'
```

### 2. Login
```bash
curl -X POST http://localhost:8000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@healthcrm.com",
    "password": "admin123"
  }'
```

### 3. Create Interaction
```bash
curl -X POST http://localhost:8000/api/interactions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "doctor_name": "Dr. Priya Sharma",
    "specialty": "Cardiology",
    "hospital": "Max Healthcare",
    "interaction_date": "2026-01-15",
    "interaction_type": "In-person",
    "duration": "45 min",
    "products_discussed": ["CardioPlus", "RespiCare"],
    "doctor_feedback": "Very interested in CardioPlus for post-surgery patients. Needs more data.",
    "notes": "Discussed upcoming conference. Will attend booth demo.",
    "follow_up_date": "2026-01-25"
  }'
```

### 4. Get All Interactions
```bash
curl -X GET "http://localhost:8000/api/interactions?page=1&limit=10" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### 5. Search Interactions
```bash
curl -X GET "http://localhost:8000/api/interactions?search=Ravi&interaction_type=In-person" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### 6. AI Entity Extraction
```bash
curl -X POST http://localhost:8000/api/chat/extract \
  -H "Content-Type: application/json" \
  -d '{
    "message": "I met Dr. Ravi today. We discussed CardioPlus. He requested clinical trial evidence and asked me to follow up next Tuesday."
  }'
```

### 7. AI Summarize
```bash
curl -X POST http://localhost:8000/api/chat/summarize \
  -H "Content-Type: application/json" \
  -d '{
    "doctor_name": "Dr. Ravi Kumar",
    "specialty": "Cardiology",
    "products_discussed": ["CardioPlus"],
    "doctor_feedback": "Requested clinical trial evidence"
  }'
```

### 8. Update Interaction
```bash
curl -X PUT http://localhost:8000/api/interactions/1 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "notes": "Updated: Follow-up confirmed for Tuesday at 2 PM",
    "follow_up_date": "2026-01-21"
  }'
```

### 9. Delete Interaction
```bash
curl -X DELETE http://localhost:8000/api/interactions/1 \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### 10. List HCPs
```bash
curl -X GET "http://localhost:8000/api/hcps?search=cardiology" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```
