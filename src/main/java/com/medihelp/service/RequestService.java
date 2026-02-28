package com.medihelp.service;

import com.medihelp.model.*;
import com.medihelp.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class RequestService {

    @Autowired
    private RequestRepository requestRepository;

    @Autowired
    private PatientRepository patientRepository;

    @Autowired
    private DepartmentRepository departmentRepository;

    @Autowired
    private MovementLogRepository movementLogRepository;

    @Autowired
    private WorkflowService workflowService;

    /**
     * Create a new request for a patient
     */
    public Request createRequest(String patientId, RequestType requestType) {
        Optional<Patient> patient = patientRepository.findById(patientId);
        if (!patient.isPresent()) {
            throw new RuntimeException("Patient not found");
        }

        // Get the first department in the workflow (always Reception)
        Department reception = departmentRepository.findByName("Reception");
        if (reception == null) {
            throw new RuntimeException("Reception department not found");
        }

        Request request = new Request();
        request.setPatient(patient.get());
        request.setRequestType(requestType);
        request.setStatus(RequestStatus.CREATED);
        request.setCurrentDepartment(reception);
        request.setCreatedTime(LocalDateTime.now());
        request.setUpdatedTime(LocalDateTime.now());

        return requestRepository.save(request);
    }

    /**
     * Update request status and move to next department if applicable
     */
    public Request updateRequestStatus(String requestId, RequestStatus status) {
        Optional<Request> requestOpt = requestRepository.findById(requestId);
        if (!requestOpt.isPresent()) {
            throw new RuntimeException("Request not found");
        }

        Request request = requestOpt.get();
        request.setStatus(status);
        request.setUpdatedTime(LocalDateTime.now());

        // If status is IN_PROGRESS, try to move to next department
        if (status == RequestStatus.IN_PROGRESS) {
            moveToDepartment(request);
        }

        // If status is COMPLETED, mark workflow as complete
        if (status == RequestStatus.COMPLETED) {
            // The workflow is already at the final department
        }

        return requestRepository.save(request);
    }

    /**
     * Move request to the next department in the workflow
     */
    private void moveToDepartment(Request request) {
        Department currentDept = request.getCurrentDepartment();
        String nextDeptName = workflowService.getNextDepartment(
            request.getRequestType(),
            currentDept.getName()
        );

        if (nextDeptName != null) {
            Department nextDept = departmentRepository.findByName(nextDeptName);
            if (nextDept != null) {
                // Log the movement
                MovementLog log = new MovementLog();
                log.setRequest(request);
                log.setFromDepartment(currentDept);
                log.setToDepartment(nextDept);
                log.setMovedTime(LocalDateTime.now());
                movementLogRepository.save(log);

                // Update current department
                request.setCurrentDepartment(nextDept);
            }
        }
    }

    /**
     * Get request by ID with all details
     */
    public Request getRequest(String requestId) {
        Optional<Request> request = requestRepository.findById(requestId);
        if (!request.isPresent()) {
            throw new RuntimeException("Request not found");
        }
        return request.get();
    }

    /**
     * Get all requests for a patient
     */
    public List<Request> getPatientRequests(String patientId) {
        return requestRepository.findByPatientId(patientId);
    }

    /**
     * Get all requests
     */
    public List<Request> getAllRequests() {
        return requestRepository.findAll();
    }

    /**
     * Get movement history for a request
     */
    public List<MovementLog> getMovementHistory(String requestId) {
        return movementLogRepository.findByRequestId(requestId);
    }
}
