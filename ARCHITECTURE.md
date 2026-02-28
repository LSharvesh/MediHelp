# 🏥 MediHelp - Backend Architecture

## 🎯 Project Overview

**MediHelp** is a **backend-focused** Spring Boot REST API application for hospital patient request management with automatic department routing.

The **frontend is intentionally simple** - traditional HTML/CSS/JavaScript for testing purposes only.

---

## 🏗 Architecture

### Backend Stack (Main Focus)
```
┌─────────────────────────────────────────┐
│         Spring Boot REST API            │
├─────────────────────────────────────────┤
│   Controllers (REST Endpoints)          │
│   - PatientRestController               │
│   - RequestRestController               │
│   - DepartmentRestController            │
├─────────────────────────────────────────┤
│   Services (Business Logic)             │
│   - RequestService                      │
│   - WorkflowService                     │
│   - DepartmentService                   │
├─────────────────────────────────────────┤
│   Repositories (Data Access)            │
│   - PatientRepository                   │
│   - RequestRepository                   │
│   - DepartmentRepository                │
│   - MovementLogRepository               │
├─────────────────────────────────────────┤
│   Models (Entities)                     │
│   - Patient, Department, Request        │
│   - MovementLog, RequestType, Status    │
├─────────────────────────────────────────┤
│         MongoDB Database                │
└─────────────────────────────────────────┘
```

### Frontend Stack (Testing Only)
```
┌─────────────────────────────────────────┐
│    Traditional Frontend (Static Files)   │
├─────────────────────────────────────────┤
│   HTML Pages                            │
│   - index.html (Dashboard)              │
│   - patients.html (Patient Management)  │
│   - requests.html (Request Management)  │
├─────────────────────────────────────────┤
│   CSS Styling                           │
│   - style.css (Responsive Design)       │
├─────────────────────────────────────────┤
│   Vanilla JavaScript                    │
│   - api.js (API Client)                 │
│   - dashboard.js (Dashboard Logic)      │
│   - patients.js (Patient Logic)         │
│   - requests.js (Request Logic)         │
└─────────────────────────────────────────┘
```

---

## 📊 Data Flow

### Request Creation Flow
```
Frontend Form
    ↓
HTML/JS sends POST /api/requests
    ↓
RequestRestController.createRequest()
    ↓
RequestService.createRequest()
    ↓
WorkflowService.getWorkflowPath()
    ↓
PatientRepository + DepartmentRepository
    ↓
MongoDB Saves Request
    ↓
Response to Frontend (JSON)
```

### Status Update Flow
```
Frontend Modal
    ↓
HTML/JS sends PUT /api/requests/{id}/status
    ↓
RequestRestController.updateRequestStatus()
    ↓
RequestService.updateRequestStatus()
    ↓
Check Workflow Path
    ↓
Create MovementLog
    ↓
Update Department
    ↓
MongoDB Saves Changes
    ↓
Response to Frontend (JSON)
```

---

## 🔄 Workflow Engine

### WorkflowService Logic
```java
// Define workflows per request type
LAB       → [Reception, Lab, Doctor]
INSURANCE → [Reception, Billing, Insurance]
BILLING   → [Reception, Billing]
APPOINTMENT → [Reception, Doctor]

// When status updated to IN_PROGRESS:
1. Get current workflow path
2. Find next department
3. Create MovementLog
4. Update currentDepartment
5. Save to MongoDB
```

---

## 💾 Database Design

### Document References
```
Request
├── patient (DBRef) → Patient
├── currentDepartment (DBRef) → Department
└── status

MovementLog
├── request (DBRef) → Request
├── fromDepartment (DBRef) → Department
├── toDepartment (DBRef) → Department
└── movedTime
```

### Indexes for Performance
- Requests: `patientId`, `status`, `currentDepartment`
- MovementLogs: `requestId`, `movedTime`

---

## 📡 REST API Design

### Resource-Based Endpoints
```
Patients
  GET    /api/patients              → List all
  GET    /api/patients/{id}         → Get one
  POST   /api/patients              → Create
  PUT    /api/patients/{id}         → Update
  DELETE /api/patients/{id}         → Delete

Requests
  GET    /api/requests              → List all
  GET    /api/requests/{id}         → Get one
  GET    /api/requests/patient/{id} → Get by patient
  POST   /api/requests              → Create
  PUT    /api/requests/{id}/status  → Update status
  GET    /api/requests/{id}/movements → Get history

Departments
  GET    /api/departments           → List all
  GET    /api/departments/name/{name} → Get by name
```

### Response Format
```json
{
  "id": "507f1f77bcf86cd799439011",
  "patient": {
    "id": "...",
    "name": "John Doe",
    "phone": "555-1234"
  },
  "requestType": "LAB",
  "status": "IN_PROGRESS",
  "currentDepartment": {
    "id": "...",
    "name": "Lab"
  },
  "createdTime": "2025-02-27T10:00:00",
  "updatedTime": "2025-02-27T10:15:00"
}
```

---

## 🛠 Key Components

### PatientRestController
```
REST endpoints for patient management
- Full CRUD operations
- Error handling
- CORS enabled
```

### RequestRestController
```
REST endpoints for request management
- Create requests with auto-routing
- Update status with workflow logic
- Retrieve movement history
- Query by patient
```

### RequestService
```
Core business logic
- Create requests
- Update status
- Move to next department
- Create movement logs
```

### WorkflowService
```
Workflow engine
- Define routing paths
- Determine next department
- Check completion
- Support multiple types
```

---

## 🔐 Design Principles

✅ **Separation of Concerns**
- Controllers handle HTTP
- Services handle logic
- Repositories handle data

✅ **DRY (Don't Repeat Yourself)**
- Common validation in services
- Reusable workflow logic

✅ **SOLID Principles**
- Single Responsibility
- Open/Closed for extensions
- Dependency Injection

✅ **REST Conventions**
- Resource-based URLs
- HTTP methods semantics
- Proper status codes

---

## 🧪 Testing Strategy

### Manual Testing
1. Create patient via `/api/patients`
2. Create request via `/api/requests`
3. Update status via `/api/requests/{id}/status`
4. Verify movement via `/api/requests/{id}/movements`

### Frontend Testing
1. Use HTML forms to trigger API calls
2. Verify responses in browser console
3. Check MongoDB for data persistence

### API Testing
```bash
# Test all endpoints
curl http://localhost:8080/api/patients
curl -X POST http://localhost:8080/api/patients?name=Test&phone=123
curl http://localhost:8080/api/departments
```

---

## 🚀 Performance Considerations

### Optimization Points
1. **Database Indexing** - Fast queries on frequently accessed fields
2. **N+1 Query Prevention** - Use DBRef efficiently
3. **Caching** - Could cache departments (static data)
4. **Pagination** - Not implemented (can be added)
5. **Lazy Loading** - Patient/Department loaded when needed

### Scalability
- MongoDB horizontal scaling via sharding
- API can be load-balanced
- Departments as cache-able reference data
- Workflow logic stateless

---

## 📈 Future Enhancements

### Backend
- [ ] Request priority levels
- [ ] SLA tracking and alerts
- [ ] Advanced analytics endpoints
- [ ] Batch operations
- [ ] Request search/filtering
- [ ] Pagination support
- [ ] Authentication/Authorization
- [ ] Rate limiting
- [ ] Request cancellation
- [ ] Department queue management

### Frontend
- [ ] Search and filter UI
- [ ] Real-time updates (WebSocket)
- [ ] Export to CSV/PDF
- [ ] Charts and analytics
- [ ] Dark mode

---

## 📝 Code Quality

### Current Status
- ✅ Clean code structure
- ✅ Proper error handling
- ✅ REST conventions followed
- ✅ CORS enabled for frontend
- ✅ Lombok for boilerplate reduction
- ✅ Spring best practices
- ✅ Meaningful variable names
- ✅ Component separation

### Testing Coverage
- Manual integration tests via frontend
- API tested with curl/Postman
- Database persistence verified

---

## 🎓 Learning Resources

This project demonstrates:
- Spring Boot REST API development
- MongoDB integration with Spring Data
- Repository pattern implementation
- Service layer design
- Workflow/state machine logic
- DTOs and JSON serialization
- CORS configuration
- Static file serving in Spring Boot

---

## 📦 Deployment

### Docker Deployment
```dockerfile
FROM openjdk:25
COPY target/MediHelp-*.jar app.jar
ENTRYPOINT ["java", "-jar", "app.jar"]
```

### Environment Variables
```
MONGO_URI=mongodb://mongo:27017/medihelp
SERVER_PORT=8080
SPRING_PROFILES_ACTIVE=production
```

### Production Checklist
- [ ] Enable authentication
- [ ] Add request validation
- [ ] Setup logging/monitoring
- [ ] Configure database backups
- [ ] Enable HTTPS
- [ ] Restrict CORS origins
- [ ] Add rate limiting
- [ ] Setup CI/CD pipeline

---

## 🎯 Project Goals Met

✅ Hospital patient request routing system
✅ Spring Boot with MongoDB
✅ Automatic department assignment
✅ Workflow tracking
✅ Movement logging
✅ REST API backend
✅ Traditional HTML/CSS/JS frontend
✅ Simple testing interface
✅ Backend-focused design

---

**Architecture Document | MediHelp Project | February 2025**
