package com.skillsphere.controller;

import com.skillsphere.dto.request.StudentProfileRequest;
import com.skillsphere.dto.request.StudentSkillRequest;
import com.skillsphere.dto.request.CertificateRequest;
import com.skillsphere.dto.request.ProjectRequest;
import com.skillsphere.dto.request.InternshipRequest;
import com.skillsphere.dto.response.*;
import com.skillsphere.response.ApiResponse;
import com.skillsphere.service.*;
import com.skillsphere.util.SecurityUtil;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/student")
@RequiredArgsConstructor
@Tag(name = "Student Portal", description = "Student profile, skills, certificates, projects, internships, dashboard")
public class StudentController {

    private final StudentService studentService;
    private final SkillService skillService;
    private final CertificateService certificateService;
    private final ProjectService projectService;
    private final InternshipService internshipService;
    private final NotificationService notificationService;
    private final PlacementReadinessService placementReadinessService;

    // ---------- Profile ----------
    @GetMapping("/profile")
    public ResponseEntity<ApiResponse<StudentProfileResponse>> getProfile() {
        StudentProfileResponse profile = studentService.getProfileByUserId(SecurityUtil.getCurrentUserId());
        return ResponseEntity.ok(ApiResponse.success("Profile fetched", profile));
    }

    @PutMapping("/profile")
    public ResponseEntity<ApiResponse<StudentProfileResponse>> updateProfile(@RequestBody StudentProfileRequest request) {
        StudentProfileResponse profile = studentService.updateProfile(SecurityUtil.getCurrentUserId(), request);
        return ResponseEntity.ok(ApiResponse.success("Profile updated", profile));
    }

    @PutMapping("/profile/photo")
    public ResponseEntity<ApiResponse<String>> updatePhoto(@RequestParam String filePath) {
        String path = studentService.updateProfilePhoto(SecurityUtil.getCurrentUserId(), filePath);
        return ResponseEntity.ok(ApiResponse.success("Profile photo updated", path));
    }

    // ---------- Dashboard ----------
    @GetMapping("/dashboard")
    public ResponseEntity<ApiResponse<StudentDashboardResponse>> getDashboard() {
        StudentDashboardResponse dashboard = studentService.getDashboard(SecurityUtil.getCurrentUserId());
        return ResponseEntity.ok(ApiResponse.success("Dashboard fetched", dashboard));
    }

    // ---------- Skills ----------
    @GetMapping("/skills")
    public ResponseEntity<ApiResponse<List<StudentSkillResponse>>> getSkills() {
        return ResponseEntity.ok(ApiResponse.success("Skills fetched", skillService.getMySkills(SecurityUtil.getCurrentUserId())));
    }

    @PostMapping("/skills")
    public ResponseEntity<ApiResponse<StudentSkillResponse>> addSkill(@Valid @RequestBody StudentSkillRequest request) {
        return ResponseEntity.ok(ApiResponse.success("Skill added", skillService.addSkill(SecurityUtil.getCurrentUserId(), request)));
    }

    @PutMapping("/skills/{id}")
    public ResponseEntity<ApiResponse<StudentSkillResponse>> updateSkill(@PathVariable Long id, @Valid @RequestBody StudentSkillRequest request) {
        return ResponseEntity.ok(ApiResponse.success("Skill updated", skillService.updateSkill(SecurityUtil.getCurrentUserId(), id, request)));
    }

    @DeleteMapping("/skills/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteSkill(@PathVariable Long id) {
        skillService.deleteSkill(SecurityUtil.getCurrentUserId(), id);
        return ResponseEntity.ok(ApiResponse.success("Skill deleted"));
    }

    // ---------- Certificates ----------
    @GetMapping("/certificates")
    public ResponseEntity<ApiResponse<List<CertificateResponse>>> getCertificates() {
        return ResponseEntity.ok(ApiResponse.success("Certificates fetched", certificateService.getMyCertificates(SecurityUtil.getCurrentUserId())));
    }

    @PostMapping("/certificates")
    public ResponseEntity<ApiResponse<CertificateResponse>> uploadCertificate(@Valid @RequestBody CertificateRequest request) {
        return ResponseEntity.ok(ApiResponse.success("Certificate uploaded", certificateService.upload(SecurityUtil.getCurrentUserId(), request)));
    }

    @PutMapping("/certificates/{id}")
    public ResponseEntity<ApiResponse<CertificateResponse>> updateCertificate(@PathVariable Long id, @Valid @RequestBody CertificateRequest request) {
        return ResponseEntity.ok(ApiResponse.success("Certificate updated", certificateService.updateMyCertificate(SecurityUtil.getCurrentUserId(), id, request)));
    }

    @DeleteMapping("/certificates/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteCertificate(@PathVariable Long id) {
        certificateService.deleteMyCertificate(SecurityUtil.getCurrentUserId(), id);
        return ResponseEntity.ok(ApiResponse.success("Certificate deleted"));
    }

    // ---------- Projects ----------
    @GetMapping("/projects")
    public ResponseEntity<ApiResponse<List<ProjectResponse>>> getProjects() {
        return ResponseEntity.ok(ApiResponse.success("Projects fetched", projectService.getMyProjects(SecurityUtil.getCurrentUserId())));
    }

    @PostMapping("/projects")
    public ResponseEntity<ApiResponse<ProjectResponse>> addProject(@Valid @RequestBody ProjectRequest request) {
        return ResponseEntity.ok(ApiResponse.success("Project added", projectService.addProject(SecurityUtil.getCurrentUserId(), request)));
    }

    @PutMapping("/projects/{id}")
    public ResponseEntity<ApiResponse<ProjectResponse>> updateProject(@PathVariable Long id, @Valid @RequestBody ProjectRequest request) {
        return ResponseEntity.ok(ApiResponse.success("Project updated", projectService.updateMyProject(SecurityUtil.getCurrentUserId(), id, request)));
    }

    @DeleteMapping("/projects/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteProject(@PathVariable Long id) {
        projectService.deleteMyProject(SecurityUtil.getCurrentUserId(), id);
        return ResponseEntity.ok(ApiResponse.success("Project deleted"));
    }

    // ---------- Internships ----------
    @GetMapping("/internships")
    public ResponseEntity<ApiResponse<List<InternshipResponse>>> getInternships() {
        return ResponseEntity.ok(ApiResponse.success("Internships fetched", internshipService.getMyInternships(SecurityUtil.getCurrentUserId())));
    }

    @PostMapping("/internships")
    public ResponseEntity<ApiResponse<InternshipResponse>> addInternship(@Valid @RequestBody InternshipRequest request) {
        return ResponseEntity.ok(ApiResponse.success("Internship added", internshipService.addInternship(SecurityUtil.getCurrentUserId(), request)));
    }

    @DeleteMapping("/internships/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteInternship(@PathVariable Long id) {
        internshipService.deleteMyInternship(SecurityUtil.getCurrentUserId(), id);
        return ResponseEntity.ok(ApiResponse.success("Internship deleted"));
    }

    // ---------- Notifications ----------
    @GetMapping("/notifications")
    public ResponseEntity<ApiResponse<List<NotificationResponse>>> getNotifications() {
        return ResponseEntity.ok(ApiResponse.success("Notifications fetched", notificationService.getMyNotifications(SecurityUtil.getCurrentUserId())));
    }

    @PutMapping("/notifications/{id}/read")
    public ResponseEntity<ApiResponse<Void>> markNotificationRead(@PathVariable Long id) {
        notificationService.markAsRead(SecurityUtil.getCurrentUserId(), id);
        return ResponseEntity.ok(ApiResponse.success("Notification marked as read"));
    }

    // ---------- Placement Readiness ----------
    @GetMapping("/placement-readiness")
    public ResponseEntity<ApiResponse<PlacementReadinessResponse>> getPlacementReadiness() {
        return ResponseEntity.ok(ApiResponse.success("Placement readiness calculated",
                placementReadinessService.calculate(SecurityUtil.getCurrentUserId())));
    }
}
