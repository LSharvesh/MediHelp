// Patients Page JavaScript
document.addEventListener('DOMContentLoaded', () => {
    loadPatients();
    setupPatientForm();
});

function setupPatientForm() {
    const form = document.getElementById('patientForm');
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const name = document.getElementById('patientName').value;
        const phone = document.getElementById('patientPhone').value;

        try {
            const result = await createPatient(name, phone);
            showMessage('patientMessage', `Patient created successfully! ID: ${result.id}`, 'success');
            form.reset();
            loadPatients();
        } catch (error) {
            showMessage('patientMessage', `Error: ${error.message}`, 'error');
        }
    });
}

async function loadPatients() {
    try {
        const patients = await getAllPatients();
        const tbody = document.getElementById('patientsTable');
        
        if (!patients || patients.length === 0) {
            tbody.innerHTML = '<tr><td colspan="4">No patients found. Create one to get started!</td></tr>';
            return;
        }

        let html = '';
        for (const patient of patients) {
            html += `
                <tr>
                    <td><code>${patient.id}</code></td>
                    <td>${patient.name}</td>
                    <td>${patient.phone}</td>
                    <td>
                        <button class="btn btn-info" onclick="copyToClipboard('${patient.id}')">Copy ID</button>
                        <button class="btn btn-danger" onclick="deletePatientConfirm('${patient.id}')">Delete</button>
                    </td>
                </tr>
            `;
        }
        tbody.innerHTML = html;
    } catch (error) {
        console.error('Error loading patients:', error);
        document.getElementById('patientsTable').innerHTML = 
            '<tr><td colspan="4" class="error">Error loading patients</td></tr>';
    }
}

function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        alert('Patient ID copied to clipboard!');
    });
}

async function deletePatientConfirm(id) {
    if (confirm('Are you sure you want to delete this patient?')) {
        try {
            await deletePatient(id);
            showMessage('patientMessage', 'Patient deleted successfully!', 'success');
            loadPatients();
        } catch (error) {
            showMessage('patientMessage', `Error: ${error.message}`, 'error');
        }
    }
}
