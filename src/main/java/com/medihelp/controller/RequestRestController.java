package com.medihelp.controller;

import com.medihelp.model.*;
import com.medihelp.service.RequestService;
import com.medihelp.service.DepartmentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/requests")
@CrossOrigin(origins = "*")
public class RequestRestController {

    @Autowired
    private RequestService requestService;

    @Autowired
    private DepartmentService departmentService;

    /**
     * Get all requests
     */
    @GetMapping
    public ResponseEntity<List<Request>> getAllRequests() {
        try {
            List<Request> requests = requestService.getAllRequests();
            return ResponseEntity.ok(requests);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    /**
     * Get request by ID
     */
    @GetMapping("/{id}")
    public ResponseEntity<Request> getRequest(@PathVariable String id) {
        try {
            Request request = requestService.getRequest(id);
            return ResponseEntity.ok(request);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(null);
        }
    }

    /**
     * Get patient requests
     */
    @GetMapping("/patient/{patientId}")
    public ResponseEntity<List<Request>> getPatientRequests(@PathVariable String patientId) {
        try {
            List<Request> requests = requestService.getPatientRequests(patientId);
            return ResponseEntity.ok(requests);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    /**
     * Create new request
     */
    @PostMapping
    public ResponseEntity<?> createRequest(
        @RequestParam String patientId,
        @RequestParam RequestType requestType) {
        try {
            Request request = requestService.createRequest(patientId, requestType);
            return ResponseEntity.status(HttpStatus.CREATED).body(request);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                .body("Error: " + e.getMessage());
        }
    }

    /**
     * Update request status
     */
    @PutMapping("/{id}/status")
    public ResponseEntity<?> updateRequestStatus(
        @PathVariable String id,
        @RequestParam RequestStatus status) {
        try {
            Request request = requestService.updateRequestStatus(id, status);
            return ResponseEntity.ok(request);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                .body("Error: " + e.getMessage());
        }
    }

    /**
     * Get movement history for request
     */
    @GetMapping("/{id}/movements")
    public ResponseEntity<List<MovementLog>> getMovementHistory(@PathVariable String id) {
        try {
            List<MovementLog> movements = requestService.getMovementHistory(id);
            return ResponseEntity.ok(movements);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }
}
