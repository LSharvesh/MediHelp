# 🚀 Quick Start Guide

## Step-by-Step Setup

### 1️⃣ Start MongoDB
```bash
# Using Docker Compose (Recommended)
docker-compose up -d

# OR Local MongoDB
mongod
```

### 2️⃣ Build & Run Backend
```bash
# Build
mvn clean install

# Run
mvn spring-boot:run
```

### 3️⃣ Access the Application

**Frontend:**
- Dashboard: http://localhost:8080/
- Patients: http://localhost:8080/patients.html
- Requests: http://localhost:8080/requests.html

**API:**
- Base: http://localhost:8080/api

---

## 📝 First Time Setup (5 mins)

### Create a Test Patient
1. Go to http://localhost:8080/patients.html
2. Enter Name: `John Doe`
3. Enter Phone: `555-1234`
4. Click "Create Patient"
5. Copy the Patient ID

### Create a Request
1. Go to http://localhost:8080/requests.html
2. Paste the Patient ID
3. Select Type: `LAB`
4. Click "Create Request"

### Update Status
1. Go to http://localhost:8080/ (Dashboard)
2. Click "View Details" on the request card
3. Click "View" button in the modal
4. Select `IN_PROGRESS` and click Update
5. Request moves to Lab department!

### View History
1. In the request modal, scroll down to see "Movement History"
2. Shows: Reception → Lab

---

## 🏗 Project Structure

```
Backend (Main Focus)
├── REST API Endpoints
├── MongoDB Integration
├── Automatic Routing Logic
└── Department Workflow

Frontend (Testing Only)
├── index.html (Dashboard)
├── patients.html (Manage Patients)
├── requests.html (Manage Requests)
├── css/style.css (Simple Styling)
└── js/ (Vanilla JavaScript)
    ├── api.js (API Calls)
    ├── dashboard.js (Dashboard Logic)
    ├── patients.js (Patient Logic)
    └── requests.js (Request Logic)
```

---

## 🔄 Request Workflows

| Type | Path |
|------|------|
| LAB | Reception → Lab → Doctor |
| INSURANCE | Reception → Billing → Insurance |
| BILLING | Reception → Billing |
| APPOINTMENT | Reception → Doctor |

---

## 📡 REST API Examples

```bash
# Get all patients
curl http://localhost:8080/api/patients

# Create patient
curl -X POST "http://localhost:8080/api/patients?name=John&phone=555-1234"

# Get all requests
curl http://localhost:8080/api/requests

# Create request
curl -X POST "http://localhost:8080/api/requests?patientId=ID&requestType=LAB"

# Update status
curl -X PUT "http://localhost:8080/api/requests/ID/status?status=IN_PROGRESS"

# Get movement history
curl http://localhost:8080/api/requests/ID/movements
```

---

## ✅ Verify Setup

```bash
# Check MongoDB
mongosh

# Check API endpoints
curl http://localhost:8080/api/patients
curl http://localhost:8080/api/departments

# Check Frontend
http://localhost:8080/
```

---

## 🐛 Common Issues

| Issue | Solution |
|-------|----------|
| MongoDB error | Start MongoDB: `docker-compose up -d` |
| Port 8080 in use | Change in `application.properties` |
| API not found | Endpoints are at `/api/*` |
| Frontend blank | Check browser console for errors |

---

## 📚 Full Documentation

See `SETUP_GUIDE.md` for complete documentation.

---

**Focus: Backend with Spring Boot REST API + Traditional HTML/CSS/JS Frontend**

