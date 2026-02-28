# Running MediHelp Locally

## Prerequisites

You need MongoDB running. Since Docker is not available, follow one of these options:

### Option 1: Install MongoDB Community Edition

1. Download from: https://www.mongodb.com/try/download/community
2. Run the installer (Windows MSI)
3. During installation, select "Run the MongoDB service"
4. MongoDB will start on `localhost:27017`
5. Skip to "Running the Application"

### Option 2: Use MongoDB Atlas (Cloud)

1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free account
3. Create a cluster
4. Copy your connection string (looks like: `mongodb+srv://username:password@cluster.mongodb.net/medihelp`)
5. Update `src/main/resources/application.properties`:
   ```
   spring.data.mongodb.uri=mongodb+srv://username:password@cluster.mongodb.net/medihelp
   ```
6. Skip to "Running the Application"

### Option 3: Install MongoDB using WSL (Windows Subsystem for Linux)

1. Open PowerShell and run: `wsl --install`
2. In WSL terminal: `curl https://www.mongodb.org/static/pgp/server-7.0.asc | sudo apt-key add -`
3. Then: `echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu jammy/mongodb-org/7.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-7.0.list`
4. Then: `sudo apt-get update && sudo apt-get install -y mongodb-org`
5. Start MongoDB: `sudo service mongod start`

## Running the Application

Once MongoDB is running:

```powershell
# Navigate to project directory
cd D:\programs\MediHelp

# Start the application
.\mvnw.cmd spring-boot:run
```

You should see:
```
Tomcat started on port 8080 (http) with context path '/api'
```

## Accessing the Application

Open your browser and go to:
- **Dashboard**: http://localhost:8080/
- **Patients**: http://localhost:8080/patients.html
- **Requests**: http://localhost:8080/requests.html

## API Endpoints

All API calls use base URL: `http://localhost:8080/api`

### Patients
- `GET /api/patients` - Get all patients
- `POST /api/patients` - Create patient (body: `{name, phone}`)
- `GET /api/patients/{id}` - Get patient by ID
- `PUT /api/patients/{id}` - Update patient
- `DELETE /api/patients/{id}` - Delete patient

### Requests
- `GET /api/requests` - Get all requests
- `POST /api/requests` - Create request (body: `{patientId, requestType}`)
- `GET /api/requests/{id}` - Get request by ID
- `GET /api/requests/patient/{patientId}` - Get requests for a patient
- `PUT /api/requests/{id}/status` - Update request status (body: `{status}`)
- `GET /api/requests/{id}/movements` - Get movement history

### Departments
- `GET /api/departments` - Get all departments
- `GET /api/departments/name/{name}` - Get department by name

## Testing with curl

```powershell
# Create a patient
$body = @{name="John Doe"; phone="123-456-7890"} | ConvertTo-Json
Invoke-RestMethod -Uri "http://localhost:8080/api/patients" -Method Post -Body $body -ContentType "application/json"

# Get all patients
Invoke-RestMethod -Uri "http://localhost:8080/api/patients" -Method Get

# Create a request (replace PATIENT_ID)
$body = @{patientId="PATIENT_ID"; requestType="LAB"} | ConvertTo-Json
Invoke-RestMethod -Uri "http://localhost:8080/api/requests" -Method Post -Body $body -ContentType "application/json"
```

## Troubleshooting

### Application starts but shutdowns immediately
- **Cause**: MongoDB is not running
- **Solution**: Start MongoDB on localhost:27017

### Port 8080 already in use
- **Solution**: Kill the process or change port in `application.properties`:
  ```
  server.port=8081
  ```

### Cannot connect to MongoDB
- **Check**: 
  1. Is MongoDB running? (check Task Manager or `mongosh`)
  2. Is it on the right port? (default: 27017)
  3. Check URI in `application.properties`

### Static files not loading
- **Solution**: Files must be in `src/main/resources/static/`
- Access them at: `http://localhost:8080/filename.html`

## Project Structure

```
D:\programs\MediHelp
├── src/main/
│   ├── java/
│   │   ├── com/example/MediHelp/
│   │   │   └── MediHelpApplication.java
│   │   └── com/medihelp/
│   │       ├── model/       (entities)
│   │       ├── repository/  (data access)
│   │       ├── service/     (business logic)
│   │       └── controller/  (REST endpoints)
│   └── resources/
│       ├── application.properties
│       └── static/          (HTML, CSS, JS)
├── pom.xml
├── mvnw.cmd
└── docker-compose.yml
```

## What's Included

- **Backend**: Spring Boot 4.0.3 with Spring Data MongoDB
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Database**: MongoDB with 4 collections (patients, departments, requests, movements)
- **Workflows**: 4 request types with automatic routing
  - LAB: Reception → Lab → Doctor
  - INSURANCE: Reception → Billing → Insurance
  - BILLING: Reception → Billing
  - APPOINTMENT: Reception → Doctor

## Next Steps

1. Install MongoDB (choose Option 1, 2, or 3 above)
2. Start MongoDB
3. Run `.\mvnw.cmd spring-boot:run`
4. Open http://localhost:8080/ in browser
5. Create a test patient and request
6. Watch the request move through departments
