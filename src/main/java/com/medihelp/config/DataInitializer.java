package com.medihelp.config;

import com.medihelp.service.DepartmentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private DepartmentService departmentService;

    @Override
    public void run(String... args) throws Exception {
        // Initialize default departments on app startup
        departmentService.initializeDepartments();
        System.out.println("✓ Departments initialized successfully");
    }
}
