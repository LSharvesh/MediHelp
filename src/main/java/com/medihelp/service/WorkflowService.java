package com.medihelp.service;

import com.medihelp.model.Department;
import com.medihelp.model.RequestType;
import org.springframework.stereotype.Service;
import java.util.Arrays;
import java.util.List;

@Service
public class WorkflowService {

    /**
     * Get the workflow path for a request type
     */
    public List<String> getWorkflowPath(RequestType requestType) {
        return switch (requestType) {
            case LAB -> Arrays.asList("Reception", "Lab", "Doctor");
            case INSURANCE -> Arrays.asList("Reception", "Billing", "Insurance");
            case BILLING -> Arrays.asList("Reception", "Billing");
            case APPOINTMENT -> Arrays.asList("Reception", "Doctor");
        };
    }

    /**
     * Get the next department in the workflow
     */
    public String getNextDepartment(RequestType requestType, String currentDepartmentName) {
        List<String> workflow = getWorkflowPath(requestType);
        int currentIndex = workflow.indexOf(currentDepartmentName);
        
        if (currentIndex >= 0 && currentIndex < workflow.size() - 1) {
            return workflow.get(currentIndex + 1);
        }
        
        return null; // Workflow completed
    }

    /**
     * Check if a request has completed its workflow
     */
    public boolean isWorkflowCompleted(RequestType requestType, String currentDepartmentName) {
        List<String> workflow = getWorkflowPath(requestType);
        return workflow.indexOf(currentDepartmentName) == workflow.size() - 1;
    }
}
