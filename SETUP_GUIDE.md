# 🏥 MediHelp - Hospital Patient Request Routing System

A Spring Boot REST API application for managing hospital patient requests with automatic department routing and workflow tracking.

## 📋 Features

✅ **Patient Management** - Create and manage patient records  
✅ **Request Creation** - Create requests with different types (LAB, INSURANCE, BILLING, APPOINTMENT)  
✅ **Automatic Routing** - Requests are automatically routed through departments based on request type  
✅ **Status Tracking** - Track request status (CREATED, IN_PROGRESS, COMPLETED)  
✅ **Movement Logging** - Track request movement between departments  
✅ **Simple Web Interface** - Traditional HTML/CSS/JS frontend for testing (no frameworks!)  
✅ **REST API Backend** - Full REST API for all operations  

## 🏗 Technical Stack

- **Java 25**
- **Spring Boot 4.0.3**
- **Spring Data MongoDB**
- **Spring Web REST API**
- **Traditional Frontend** - HTML 5, CSS 3, Vanilla JavaScript
- **Maven**
- **MongoDB**

## 📦 Project Structure

```
src/main/java/com/medihelp/
├── model/          # Data entities (Patient, Department, Request, MovementLog)
├── repository/     # MongoDB repositories
├── service/        # Business logic (WorkflowService, RequestService, DepartmentService)
├── controller/     # REST API controllers
└── config/         # Application configuration

src/main/resources/
├── static/
│   ├── index.html              # Dashboard
│   ├── patients.html           # Patient management
│   ├── requests.html           # Request management
│   ├── css/style.css           # Styling
│   └── js/
│       ├── api.js              # REST API client functions
│       ├── dashboard.js        # Dashboard logic
│       ├── patients.js         # Patients page logic
│       └── requests.js         # Requests page logic
└── application.properties  # Configuration
```

## 🚀 Getting Started

### Prerequisites

- Java 25 or higher
- Maven 3.6+
- MongoDB 4.0+ (running on localhost:27017)

### Installation

1. **Navigate to the project directory:**
```bash
cd d:\programs\MediHelp
```

2. **Start MongoDB:**
```bash
# Option 1: Using Docker Compose
docker-compose up -d

# Option 2: Local MongoDB
mongod
```

3. **Build the project:**
```bash
mvn clean install
```

4. **Run the application:**
```bash
mvn spring-boot:run
```

The application will:
- Start on `http://localhost:8080`
- Serve static files from `/`
- Provide REST API at `/api`
- Automatically initialize departments

5. **Access the application:**
- Dashboard: `http://localhost:8080/`
- Patients: `http://localhost:8080/patients.html`
- Requests: `http://localhost:8080/requests.html`

## 📖 Usage Guide

### 1. Create a Patient

1. Go to `http://localhost:8080/patients.html`
2. Fill in patient name and phone number
3. Click "Create Patient"
4. **Copy the Patient ID** - you'll need this for requests

### 2. Create a Request

1. Go to `http://localhost:8080/requests.html`
2. Paste the Patient ID
3. Select a Request Type:
   - **LAB** → Reception → Lab → Doctor
   - **INSURANCE** → Reception → Billing → Insurance
   - **BILLING** → Reception → Billing
   - **APPOINTMENT** → Reception → Doctor
4. Click "Create Request"

### 3. View All Requests

1. Go to `http://localhost:8080/` (Dashboard)
2. See all requests displayed as cards
3. Click "View Details" to see more information

### 4. Update Request Status

1. Click "View" on any request
2. Select new status from dropdown:
   - **CREATED** → Initial status
   - **IN_PROGRESS** → Processes (automatically moves to next department)
   - **COMPLETED** → Request finished
3. Click "Update Status"
4. The request will automatically move through departments!

### 5. View Movement History

1. When viewing request details
2. Scroll down to see "Movement History"
3. All department transfers are logged with timestamps

### 6. Manage Patients

1. Go to `http://localhost:8080/patients.html`
2. Create new patients
3. Copy patient IDs for creating requests
4. Delete patients if needed

## 🔄 Workflow Logic

### LAB Request
```
Reception → Lab → Doctor → COMPLETED
```

### INSURANCE Request
```
Reception → Billing → Insurance → COMPLETED
```

### BILLING Request
```
Reception → Billing → COMPLETED
```

### APPOINTMENT Request
```
Reception → Doctor → COMPLETED
```

**Automatic Routing:** When you update a request to `IN_PROGRESS`, the system:
1. Logs the movement from current to next department
2. Updates the request's current department
3. Progresses workflow automatically

## 🌐 REST API Endpoints

### Base URL: `http://localhost:8080/api`

#### Patients
- `GET /patients` - Get all patients
- `GET /patients/{id}` - Get patient by ID
- `POST /patients?name=Name&phone=Phone` - Create patient
- `PUT /patients/{id}?name=Name&phone=Phone` - Update patient
- `DELETE /patients/{id}` - Delete patient

#### Requests
- `GET /requests` - Get all requests
- `GET /requests/{id}` - Get request by ID
- `GET /requests/patient/{patientId}` - Get patient's requests
- `POST /requests?patientId=ID&requestType=LAB` - Create request
- `PUT /requests/{id}/status?status=IN_PROGRESS` - Update status
- `GET /requests/{id}/movements` - Get movement history

#### Departments
- `GET /departments` - Get all departments
- `GET /departments/name/{name}` - Get department by name

## 🧪 Testing Scenario

1. **Create Patient:**
   - Name: John Doe
   - Phone: 555-1234

2. **Create LAB Request:**
   - Use the patient ID from above
   - Select LAB type
   - Initial: Reception department

3. **Update to IN_PROGRESS:**
   - Request moves to Lab
   - Movement logged

4. **Update to IN_PROGRESS again:**
   - Request moves to Doctor
   - Movement logged

5. **View History:**
   - See: Reception → Lab → Doctor

## 🗄 Database Schema

### Patients Collection
```json
{
  "_id": "ObjectId",
  "name": "John Doe",
  "phone": "555-1234"
}
```

### Departments Collection
```json
{
  "_id": "ObjectId",
  "name": "Reception|Lab|Billing|Insurance|Doctor"
}
```

### Requests Collection
```json
{
  "_id": "ObjectId",
  "patient": { "$ref": "patients" },
  "requestType": "LAB|INSURANCE|BILLING|APPOINTMENT",
  "status": "CREATED|IN_PROGRESS|COMPLETED",
  "currentDepartment": { "$ref": "departments" },
  "createdTime": "2025-02-27T10:00:00",
  "updatedTime": "2025-02-27T10:15:00"
}
```

### MovementLogs Collection
```json
{
  "_id": "ObjectId",
  "request": { "$ref": "requests" },
  "fromDepartment": { "$ref": "departments" },
  "toDepartment": { "$ref": "departments" },
  "movedTime": "2025-02-27T10:05:00"
}
```

## 🔧 Configuration

Edit `src/main/resources/application.properties`:

```properties
# MongoDB Configuration
spring.data.mongodb.uri=mongodb://localhost:27017/medihelp
spring.data.mongodb.database=medihelp

# API Configuration
server.servlet.context-path=/api
```

## 📚 Services Overview

### WorkflowService
- Manages routing logic for each request type
- Determines next department in workflow
- Checks if workflow is completed

### RequestService
- Creates new requests
- Updates request status
- Handles automatic department transitions
- Retrieves request details and history

### DepartmentService
- Initializes default departments on startup
- Retrieves department information

## 🎨 Frontend Features

- **Simple and Clean UI** - No frameworks, just HTML/CSS/JS
- **Responsive Design** - Works on desktop and mobile
- **Real-time Updates** - Load data via REST API calls
- **Modal Windows** - View detailed request information
- **Form Validation** - Basic input validation
- **Error Handling** - User-friendly error messages
- **Status Badges** - Color-coded request statuses

## 🐛 Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution:** Ensure MongoDB is running:
```bash
docker-compose up -d  # or start MongoDB service
```

### Patient ID Not Found
```
Error: Patient not found
```
**Solution:** Go to patients.html and verify patient exists

### CORS Error in Browser Console
The API is configured with `@CrossOrigin(origins = "*")` to allow frontend requests

### Port 8080 Already in Use
```bash
# Change in application.properties
server.port=8081
```

## ✨ Code Quality

- ✅ Clean separation of concerns
- ✅ Proper REST API design
- ✅ Lombok annotations for reduced boilerplate
- ✅ Error handling and validation
- ✅ Spring best practices
- ✅ Traditional frontend with vanilla JavaScript
- ✅ Responsive CSS styling
- ✅ Well-organized project structure

## 📝 Important Notes

1. **Backend-Focused:** The main strength of this project is the REST API backend with Spring Boot
2. **Frontend-Simple:** The frontend uses traditional HTML/CSS/JS - no frameworks like React/Vue
3. **MongoDB:** Ensure MongoDB is running before starting the application
4. **Auto-Init:** Departments are automatically created on first run
5. **CORS Enabled:** API accepts requests from any origin (for frontend testing)
6. **Stateless API:** Each request is independent (standard REST)

## 🚀 Deployment

To deploy this application:
1. Set `MONGO_URI` environment variable for production MongoDB
2. Update `server.servlet.context-path` as needed
3. Build: `mvn clean package`
4. Run: `java -jar target/MediHelp-0.0.1-SNAPSHOT.jar`

---

**Made with ❤️ using Spring Boot 4.0.3 | Backend First Approach**

