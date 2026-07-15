package com.skillsphere.controller;

import com.skillsphere.dto.request.*;
import com.skillsphere.dto.response.*;
import com.skillsphere.entity.ApprovalStatus;
import com.skillsphere.entity.SkillCategory;
import com.skillsphere.response.ApiResponse;
import com.skillsphere.response.PageResponse;
import com.skillsphere.service.*;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
@Tag(name = "Admin Portal", description = "Manage students, skills, certificates, projects, internships, departments, and view analytics")
public class AdminController {

    private final StudentService studentService;
    private final SkillService skillService;
    private final CertificateService certificateService;
    private final ProjectService projectService;
    private final InternshipService internshipService;
    private final NotificationService notificationService;
    private final DepartmentService departmentService;
    private final AdminDashboardService adminDashboardService;

    // ---------- Dashboard ----------
    @GetMapping("/dashboard")
    public ResponseEntity<ApiResponse<AdminDashboardResponse>> getDashboard() {
        return ResponseEntity.ok(ApiResponse.success("Dashboard fetched", adminDashboardService.getStats()));
    }

    // ---------- Students ----------
    @GetMapping("/students")
    public ResponseEntity<ApiResponse<PageResponse<StudentProfileResponse>>> getStudents(
            @RequestParam(required = false) String search,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("id").descending());
        return ResponseEntity.ok(ApiResponse.success("Students fetched",
                PageResponse.from(studentService.getAllStudents(search, pageable))));
    }

    @GetMapping("/students/{studentId}")
    public ResponseEntity<ApiResponse<StudentProfileResponse>> getStudent(@PathVariable Long studentId) {
        return ResponseEntity.ok(ApiResponse.success("Student fetched", studentService.getProfileById(studentId)));
    }

    @GetMapping("/students/{studentId}/skills")
    public ResponseEntity<ApiResponse<List<StudentSkillResponse>>> getStudentSkills(@PathVariable Long studentId) {
        return ResponseEntity.ok(ApiResponse.success("Student skills fetched", skillService.getSkillsByStudentId(studentId)));
    }

    @PutMapping("/students/{userId}/activate")
    public ResponseEntity<ApiResponse<Void>> activateStudent(@PathVariable Long userId) {
        studentService.setActiveStatus(userId, true);
        return ResponseEntity.ok(ApiResponse.success("Student account activated"));
    }

    @PutMapping("/students/{userId}/deactivate")
    public ResponseEntity<ApiResponse<Void>> deactivateStudent(@PathVariable Long userId) {
        studentService.setActiveStatus(userId, false);
        return ResponseEntity.ok(ApiResponse.success("Student account deactivated"));
    }

    @DeleteMapping("/students/{studentId}")
    public ResponseEntity<ApiResponse<Void>> deleteStudent(@PathVariable Long studentId) {
        studentService.deleteStudent(studentId);
        return ResponseEntity.ok(ApiResponse.success("Student deleted"));
    }

    // ---------- Skill Categories ----------
    @GetMapping("/skill-categories")
    public ResponseEntity<ApiResponse<List<SkillCategory>>> getCategories() {
        return ResponseEntity.ok(ApiResponse.success("Categories fetched", skillService.getAllCategories()));
    }

    @PostMapping("/skill-categories")
    public ResponseEntity<ApiResponse<SkillCategory>> createCategory(@RequestParam String name, @RequestParam(required = false) String description) {
        return ResponseEntity.ok(ApiResponse.success("Category created", skillService.createCategory(name, description)));
    }

    @DeleteMapping("/skill-categories/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteCategory(@PathVariable Long id) {
        skillService.deleteCategory(id);
        return ResponseEntity.ok(ApiResponse.success("Category deleted"));
    }

    // ---------- Departments ----------
    @GetMapping("/departments")
    public ResponseEntity<ApiResponse<List<DepartmentResponse>>> getDepartments() {
        return ResponseEntity.ok(ApiResponse.success("Departments fetched", departmentService.getAll()));
    }

    @PostMapping("/departments")
    public ResponseEntity<ApiResponse<DepartmentResponse>> createDepartment(@Valid @RequestBody DepartmentRequest request) {
        return ResponseEntity.ok(ApiResponse.success("Department created", departmentService.create(request)));
    }

    @PutMapping("/departments/{id}")
    public ResponseEntity<ApiResponse<DepartmentResponse>> updateDepartment(@PathVariable Long id, @Valid @RequestBody DepartmentRequest request) {
        return ResponseEntity.ok(ApiResponse.success("Department updated", departmentService.update(id, request)));
    }

    @DeleteMapping("/departments/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteDepartment(@PathVariable Long id) {
        departmentService.delete(id);
        return ResponseEntity.ok(ApiResponse.success("Department deleted"));
    }

    // ---------- Certificates ----------
    @GetMapping("/certificates")
    public ResponseEntity<ApiResponse<PageResponse<CertificateResponse>>> getCertificates(
            @RequestParam(required = false) ApprovalStatus status,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("id").descending());
        return ResponseEntity.ok(ApiResponse.success("Certificates fetched",
                PageResponse.from(certificateService.getAllCertificates(status, pageable))));
    }

    @PutMapping("/certificates/{id}/review")
    public ResponseEntity<ApiResponse<CertificateResponse>> reviewCertificate(@PathVariable Long id, @Valid @RequestBody ApprovalRequest request) {
        return ResponseEntity.ok(ApiResponse.success("Certificate reviewed", certificateService.reviewCertificate(id, request)));
    }

    // ---------- Projects ----------
    @GetMapping("/projects")
    public ResponseEntity<ApiResponse<PageResponse<ProjectResponse>>> getProjects(
            @RequestParam(required = false) ApprovalStatus status,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("id").descending());
        return ResponseEntity.ok(ApiResponse.success("Projects fetched",
                PageResponse.from(projectService.getAllProjects(status, pageable))));
    }

    @PutMapping("/projects/{id}/review")
    public ResponseEntity<ApiResponse<ProjectResponse>> reviewProject(@PathVariable Long id, @Valid @RequestBody ApprovalRequest request) {
        return ResponseEntity.ok(ApiResponse.success("Project reviewed", projectService.reviewProject(id, request)));
    }

    // ---------- Internships ----------
    @GetMapping("/internships")
    public ResponseEntity<ApiResponse<PageResponse<InternshipResponse>>> getInternships(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("id").descending());
        return ResponseEntity.ok(ApiResponse.success("Internships fetched",
                PageResponse.from(internshipService.getAllInternships(pageable))));
    }

    @PutMapping("/internships/{id}/review")
    public ResponseEntity<ApiResponse<InternshipResponse>> reviewInternship(@PathVariable Long id, @Valid @RequestBody ApprovalRequest request) {
        return ResponseEntity.ok(ApiResponse.success("Internship reviewed", internshipService.reviewInternship(id, request)));
    }

    // ---------- Notifications (Announcements) ----------
    @PostMapping("/notifications/broadcast")
    public ResponseEntity<ApiResponse<Void>> broadcast(@RequestParam String title, @RequestParam String message, @RequestParam(defaultValue = "ANNOUNCEMENT") String type) {
        notificationService.broadcastToAllStudents(title, message, type);
        return ResponseEntity.ok(ApiResponse.success("Notification broadcast to all students"));
    }
}
