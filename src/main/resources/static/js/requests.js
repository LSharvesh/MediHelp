// Requests Page JavaScript
let currentRequestId = null;

document.addEventListener('DOMContentLoaded', () => {
    loadRequests();
    setupRequestForm();
    setupModal();
});

function setupRequestForm() {
    const form = document.getElementById('requestForm');
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const patientId = document.getElementById('patientId').value;
        const requestType = document.getElementById('requestType').value;

        try {
            const result = await createRequest(patientId, requestType);
            showMessage('requestMessage', `Request created successfully! ID: ${result.id}`, 'success');
            form.reset();
            loadRequests();
        } catch (error) {
            showMessage('requestMessage', `Error: ${error.message}`, 'error');
        }
    });
}

async function loadRequests() {
    try {
        const requests = await getAllRequests();
        const tbody = document.getElementById('requestsTable');
        
        if (!requests || requests.length === 0) {
            tbody.innerHTML = '<tr><td colspan="7">No requests found. Create one to get started!</td></tr>';
            return;
        }

        let html = '';
        for (const request of requests) {
            const statusClass = `status-${request.status.toLowerCase()}`;
            html += `
                <tr>
                    <td><code>${request.id.substring(0, 8)}...</code></td>
                    <td>${request.patient.name}</td>
                    <td>${request.requestType}</td>
                    <td><span class="status ${statusClass}">${request.status}</span></td>
                    <td>${request.currentDepartment.name}</td>
                    <td>${formatDate(request.createdTime)}</td>
                    <td>
                        <button class="btn btn-info" onclick="viewRequestModal('${request.id}')">View</button>
                    </td>
                </tr>
            `;
        }
        tbody.innerHTML = html;
    } catch (error) {
        console.error('Error loading requests:', error);
        document.getElementById('requestsTable').innerHTML = 
            '<tr><td colspan="7" class="error">Error loading requests</td></tr>';
    }
}

async function viewRequestModal(requestId) {
    try {
        currentRequestId = requestId;
        const request = await getRequest(requestId);
        const movements = await getMovementHistory(requestId);
        
        let detailsHtml = `
            <div class="detail-row">
                <div class="detail-label">Request ID:</div>
                <div class="detail-value"><code>${request.id}</code></div>
            </div>
            <div class="detail-row">
                <div class="detail-label">Patient:</div>
                <div class="detail-value">${request.patient.name}</div>
            </div>
            <div class="detail-row">
                <div class="detail-label">Phone:</div>
                <div class="detail-value">${request.patient.phone}</div>
            </div>
            <div class="detail-row">
                <div class="detail-label">Request Type:</div>
                <div class="detail-value">${request.requestType}</div>
            </div>
            <div class="detail-row">
                <div class="detail-label">Status:</div>
                <div class="detail-value"><span class="status status-${request.status.toLowerCase()}">${request.status}</span></div>
            </div>
            <div class="detail-row">
                <div class="detail-label">Current Department:</div>
                <div class="detail-value">${request.currentDepartment.name}</div>
            </div>
            <div class="detail-row">
                <div class="detail-label">Created:</div>
                <div class="detail-value">${formatDate(request.createdTime)}</div>
            </div>
            <div class="detail-row">
                <div class="detail-label">Updated:</div>
                <div class="detail-value">${formatDate(request.updatedTime)}</div>
            </div>

            <h3>Update Status</h3>
            <div class="select-status-form">
                <div class="form-group">
                    <label for="statusSelect">New Status:</label>
                    <select id="statusSelect">
                        <option value="">Select new status</option>
                        <option value="CREATED">CREATED</option>
                        <option value="IN_PROGRESS">IN_PROGRESS</option>
                        <option value="COMPLETED">COMPLETED</option>
                    </select>
                </div>
                <button class="btn btn-primary" onclick="updateStatus()">Update Status</button>
            </div>

            <h3>Movement History</h3>
        `;

        if (movements && movements.length > 0) {
            detailsHtml += '<table class="table"><thead><tr><th>From</th><th>To</th><th>Time</th></tr></thead><tbody>';
            for (const movement of movements) {
                detailsHtml += `
                    <tr>
                        <td>${movement.fromDepartment.name}</td>
                        <td>${movement.toDepartment.name}</td>
                        <td>${formatDate(movement.movedTime)}</td>
                    </tr>
                `;
            }
            detailsHtml += '</tbody></table>';
        } else {
            detailsHtml += '<p>No movements recorded yet.</p>';
        }

        document.getElementById('requestDetails').innerHTML = detailsHtml;
        document.getElementById('requestModal').style.display = 'block';
    } catch (error) {
        console.error('Error loading request:', error);
        alert('Error loading request details');
    }
}

async function updateStatus() {
    const status = document.getElementById('statusSelect').value;
    if (!status) {
        alert('Please select a status');
        return;
    }

    try {
        await updateRequestStatus(currentRequestId, status);
        showMessage('requestMessage', 'Request status updated successfully!', 'success');
        closeModal();
        loadRequests();
    } catch (error) {
        alert(`Error updating status: ${error.message}`);
    }
}

function setupModal() {
    const modal = document.getElementById('requestModal');
    const closeBtn = document.querySelector('.close');
    
    closeBtn.onclick = closeModal;
    window.onclick = function(event) {
        if (event.target === modal) {
            closeModal();
        }
    }
}

function closeModal() {
    document.getElementById('requestModal').style.display = 'none';
    currentRequestId = null;
}
