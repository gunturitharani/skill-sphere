package com.skillsphere.controller;

import com.skillsphere.dto.response.DepartmentResponse;
import com.skillsphere.service.DepartmentService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:3000")
public class DepartmentController {

    private final DepartmentService departmentService;

    @GetMapping("/departments")
    public List<DepartmentResponse> getDepartments() {
        return departmentService.getAll();
    }
}