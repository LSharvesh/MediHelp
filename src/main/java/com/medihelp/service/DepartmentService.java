package com.medihelp.service;

import com.medihelp.model.Department;
import com.medihelp.repository.DepartmentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class DepartmentService {

    @Autowired
    private DepartmentRepository departmentRepository;

    /**
     * Initialize default departments
     */
    public void initializeDepartments() {
        if (departmentRepository.count() == 0) {
            departmentRepository.save(new Department("Reception"));
            departmentRepository.save(new Department("Lab"));
            departmentRepository.save(new Department("Billing"));
            departmentRepository.save(new Department("Insurance"));
            departmentRepository.save(new Department("Doctor"));
        }
    }

    /**
     * Get all departments
     */
    public List<Department> getAllDepartments() {
        return departmentRepository.findAll();
    }

    /**
     * Get department by name
     */
    public Department getDepartmentByName(String name) {
        return departmentRepository.findByName(name);
    }
}
