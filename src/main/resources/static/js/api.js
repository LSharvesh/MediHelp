// API Configuration
const API_BASE = window.location.origin;

// API Helper Functions
async function apiCall(endpoint, method = 'GET', data = null) {
    const url = `${API_BASE}${endpoint}`;
    const options = {
        method,
        headers: {
            'Content-Type': 'application/json',
        },
    };

    if (data) {
        options.body = JSON.stringify(data);
    }

    try {
        const response = await fetch(url, options);
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }
        const contentType = response.headers.get('content-type');
        if (contentType && contentType.includes('application/json')) {
            return await response.json();
        }
        return await response.text();
    } catch (error) {
        console.error('API Error:', error);
        throw error;
    }
}

// Patient APIs
async function getAllPatients() {
    return apiCall('/patients');
}

async function getPatient(id) {
    return apiCall(`/patients/${id}`);
}

async function createPatient(name, phone) {
    const params = new URLSearchParams();
    params.append('name', name);
    params.append('phone', phone);
    return fetch(`${API_BASE}/patients?${params}`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
        }
    }).then(r => r.json());
}

async function updatePatient(id, name, phone) {
    const params = new URLSearchParams();
    params.append('name', name);
    params.append('phone', phone);
    return fetch(`${API_BASE}/patients/${id}?${params}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
        }
    }).then(r => r.json());
}

async function deletePatient(id) {
    return apiCall(`/patients/${id}`, 'DELETE');
}

// Request APIs
async function getAllRequests() {
    return apiCall('/requests');
}

async function getRequest(id) {
    return apiCall(`/requests/${id}`);
}

async function getPatientRequests(patientId) {
    return apiCall(`/requests/patient/${patientId}`);
}

async function createRequest(patientId, requestType) {
    const params = new URLSearchParams();
    params.append('patientId', patientId);
    params.append('requestType', requestType);
    return fetch(`${API_BASE}/requests?${params}`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
        }
    }).then(r => r.json());
}

async function updateRequestStatus(id, status) {
    const params = new URLSearchParams();
    params.append('status', status);
    return fetch(`${API_BASE}/requests/${id}/status?${params}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
        }
    }).then(r => r.json());
}

async function getMovementHistory(requestId) {
    return apiCall(`/requests/${requestId}/movements`);
}

// Department APIs
async function getAllDepartments() {
    return apiCall('/departments');
}

async function getDepartmentByName(name) {
    return apiCall(`/departments/name/${name}`);
}

// Helper function to format dates
function formatDate(dateString) {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleString();
}

// Helper function to show messages
function showMessage(elementId, message, type = 'success') {
    const element = document.getElementById(elementId);
    if (element) {
        element.textContent = message;
        element.className = `message ${type}`;
        setTimeout(() => {
            element.className = 'message';
        }, 5000);
    }
}
