# MediHelp

MediHelp is a hospital request management app. You can create and manage patients, submit requests for them, and follow each request as it moves between hospital departments. It includes a Spring Boot REST API and a simple web interface built with HTML, CSS, and JavaScript. **It does not use React.**

## What you need

- Java 25 or later
- MongoDB running locally on its default port, `27017`
- Windows: use the included Maven Wrapper (`mvnw.cmd`), so a separate Maven installation is not needed

## Run it on Windows

1. Start MongoDB. If you installed it as a Windows service, make sure that service is running.
2. Open PowerShell in the project folder and run:

```powershell
.\mvnw.cmd spring-boot:run
```

The first run may take a few minutes while Maven downloads dependencies. Keep the terminal open while using the app. When Spring Boot has started, open:

- Dashboard: http://localhost:8080/
- Patients: http://localhost:8080/patients.html
- Requests: http://localhost:8080/requests.html

To stop the app, press **Ctrl+C** in the terminal.

## Run it on macOS or Linux

Start MongoDB, then open a terminal in the project folder and run:

```bash
chmod +x mvnw
./mvnw spring-boot:run
```

Open the same web addresses listed above.

## Use the app

1. Open the Patients page and create a patient.
2. Copy the patient ID.
3. Open the Requests page and create a request using that patient ID.
4. View requests on the dashboard or Requests page. Updating a request’s status to `IN_PROGRESS` advances it through its department workflow.

The supported request types and routes are:

| Request type | Department route |
|---|---|
| `LAB` | Reception → Lab → Doctor |
| `INSURANCE` | Reception → Billing → Insurance |
| `BILLING` | Reception → Billing |
| `APPOINTMENT` | Reception → Doctor |

The app creates its default departments when it starts and stores data in the MongoDB database named `medihelp`.

## API

The API runs at `http://localhost:8080`. Main endpoints include:

- `GET /patients` — list patients
- `POST /patients?name=NAME&phone=PHONE` — create a patient
- `GET /requests` — list requests
- `POST /requests?patientId=ID&requestType=LAB` — create a request
- `PUT /requests/{id}/status?status=IN_PROGRESS` — update request status
- `GET /requests/{id}/movements` — view a request’s department history
- `GET /departments` — list departments

## Configuration

By default, the app connects to MongoDB at `mongodb://localhost:27017/medihelp`. To use a different MongoDB connection, update `spring.data.mongodb.uri` in `src/main/resources/application.properties`.

If port `8080` is already in use, add this line to that file and choose another available port:

```properties
server.port=8081
```

Then use that port in the browser URLs.

## Troubleshooting

- **MongoDB connection error:** Make sure MongoDB is running and available on port `27017`.
- **Java version error:** Check that Java 25 or later is installed and available in your terminal with `java -version`.
- **Port already in use:** Change the port using the configuration above.
- **App starts but pages are missing:** Use the app’s built-in URLs above rather than opening the HTML files directly.
