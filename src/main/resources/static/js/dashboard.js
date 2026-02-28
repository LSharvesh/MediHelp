// Dashboard JavaScript
document.addEventListener('DOMContentLoaded', () => {
    loadRequests();
});

async function loadRequests() {
    try {
        const requests = await getAllRequests();
        const container = document.getElementById('requestsContainer');
        
        if (!requests || requests.length === 0) {
            container.innerHTML = '<p class="empty-message">No requests found. Create one to get started!</p>';
            return;
        }

        let html = '';
        for (const request of requests) {
            const statusClass = `status-${request.status.toLowerCase()}`;
            html += `
                <div class="request-card">
                    <h3>Request #${request.id.substring(0, 8)}</h3>
                    <p><strong>Patient:</strong> ${request.patient.name}</p>
                    <p><strong>Type:</strong> ${request.requestType}</p>
                    <p><strong>Department:</strong> ${request.currentDepartment.name}</p>
                    <p><strong>Created:</strong> ${formatDate(request.createdTime)}</p>
                    <div class="status ${statusClass}">${request.status}</div>
                    <button class="btn btn-info" onclick="viewRequestDetails('${request.id}')">View Details</button>
                </div>
            `;
        }
        container.innerHTML = html;
    } catch (error) {
        console.error('Error loading requests:', error);
        document.getElementById('requestsContainer').innerHTML = 
            '<p class="error">Error loading requests. Make sure the backend is running.</p>';
    }
}

async function viewRequestDetails(requestId) {
    try {
        const request = await getRequest(requestId);
        const movements = await getMovementHistory(requestId);
        
        let movementHtml = '<h3>Movement History</h3>';
        if (movements && movements.length > 0) {
            movementHtml += '<ul>';
            for (const movement of movements) {
                movementHtml += `
                    <li>${movement.fromDepartment.name} → ${movement.toDepartment.name} 
                        (${formatDate(movement.movedTime)})</li>
                `;
            }
            movementHtml += '</ul>';
        } else {
            movementHtml += '<p>No movements recorded yet.</p>';
        }

        alert(`
Request ID: ${request.id}
Patient: ${request.patient.name}
Type: ${request.requestType}
Status: ${request.status}
Current Department: ${request.currentDepartment.name}
Created: ${formatDate(request.createdTime)}

${movementHtml}
        `);
    } catch (error) {
        console.error('Error loading request details:', error);
        alert('Error loading request details');
    }
}
