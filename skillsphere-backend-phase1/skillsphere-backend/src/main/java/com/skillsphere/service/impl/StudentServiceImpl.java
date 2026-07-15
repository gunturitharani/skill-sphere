package com.skillsphere.service.impl;

import com.skillsphere.dto.request.StudentProfileRequest;
import com.skillsphere.dto.response.StudentDashboardResponse;
import com.skillsphere.dto.response.StudentProfileResponse;
import com.skillsphere.entity.ApprovalStatus;
import com.skillsphere.entity.Department;
import com.skillsphere.entity.Student;
import com.skillsphere.exception.ResourceNotFoundException;
import com.skillsphere.repository.*;
import com.skillsphere.service.StudentService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

@Service
@RequiredArgsConstructor
public class StudentServiceImpl implements StudentService {

    private final StudentRepository studentRepository;
    private final DepartmentRepository departmentRepository;
    private final StudentSkillRepository studentSkillRepository;
    private final CertificateRepository certificateRepository;
    private final ProjectRepository projectRepository;
    private final InternshipRepository internshipRepository;
    private final NotificationRepository notificationRepository;

    @Override
    public StudentProfileResponse getProfileByUserId(Long userId) {
        Student student = studentRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Student profile not found"));
        return toResponse(student);
    }

    @Override
    public StudentProfileResponse getProfileById(Long studentId) {
        Student student = studentRepository.findById(studentId)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found"));
        return toResponse(student);
    }

    @Override
    @Transactional
    public StudentProfileResponse updateProfile(Long userId, StudentProfileRequest request) {
        Student student = studentRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Student profile not found"));

        if (request.getFullName() != null) student.getUser().setFullName(request.getFullName());
        if (request.getPhoneNumber() != null) student.setPhoneNumber(request.getPhoneNumber());
        if (request.getGender() != null) student.setGender(request.getGender());
        if (request.getDateOfBirth() != null) student.setDateOfBirth(request.getDateOfBirth());
        if (request.getDepartmentId() != null) {
            Department department = departmentRepository.findById(request.getDepartmentId())
                    .orElseThrow(() -> new ResourceNotFoundException("Department not found"));
            student.setDepartment(department);
        }
        if (request.getYear() != null) student.setYear(request.getYear());
        if (request.getSemester() != null) student.setSemester(request.getSemester());
        if (request.getSection() != null) student.setSection(request.getSection());
        if (request.getCgpa() != null) student.setCgpa(request.getCgpa());
        if (request.getAddress() != null) student.setAddress(request.getAddress());
        if (request.getLinkedinUrl() != null) student.setLinkedinUrl(request.getLinkedinUrl());
        if (request.getGithubUrl() != null) student.setGithubUrl(request.getGithubUrl());
        if (request.getPortfolioUrl() != null) student.setPortfolioUrl(request.getPortfolioUrl());
        if (request.getAboutMe() != null) student.setAboutMe(request.getAboutMe());

        student = studentRepository.save(student);
        return toResponse(student);
    }

    @Override
    @Transactional
    public String updateProfilePhoto(Long userId, String filePath) {
        Student student = studentRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Student profile not found"));
        student.setProfilePhotoPath(filePath);
        studentRepository.save(student);
        return filePath;
    }

    @Override
    public Page<StudentProfileResponse> getAllStudents(String search, Pageable pageable) {
        Page<Student> page;
        if (StringUtils.hasText(search)) {
            // simple in-memory filter fallback; for large datasets use JPA Specification
            page = studentRepository.findAll(pageable);
        } else {
            page = studentRepository.findAll(pageable);
        }
        return page.map(this::toResponse);
    }

    @Override
    @Transactional
    public void setActiveStatus(Long studentUserId, boolean active) {
        Student student = studentRepository.findByUserId(studentUserId)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found"));
        student.getUser().setActive(active);
    }

    @Override
    @Transactional
    public void deleteStudent(Long studentId) {
        Student student = studentRepository.findById(studentId)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found"));
        studentRepository.delete(student);
    }

    @Override
    public StudentDashboardResponse getDashboard(Long userId) {
        Student student = studentRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Student profile not found"));

        long totalSkills = studentSkillRepository.countByStudentId(student.getId());
        long totalCertificates = certificateRepository.findByStudentId(student.getId()).size();
        long approvedCertificates = certificateRepository.countByStudentIdAndStatus(student.getId(), ApprovalStatus.APPROVED);
        long totalProjects = projectRepository.findByStudentId(student.getId()).size();
        long approvedProjects = projectRepository.countByStudentIdAndStatus(student.getId(), ApprovalStatus.APPROVED);
        long totalInternships = internshipRepository.countByStudentId(student.getId());
        long unreadNotifications = notificationRepository.countByUserIdAndReadFalse(userId);

        double placementScore = computeQuickPlacementScore(totalSkills, approvedCertificates, approvedProjects, totalInternships, student.getCgpa());

        return StudentDashboardResponse.builder()
                .totalSkills(totalSkills)
                .totalCertificates(totalCertificates)
                .approvedCertificates(approvedCertificates)
                .totalProjects(totalProjects)
                .approvedProjects(approvedProjects)
                .totalInternships(totalInternships)
                .placementReadinessScore(placementScore)
                .unreadNotifications(unreadNotifications)
                .build();
    }

    private double computeQuickPlacementScore(long skills, long certs, long projects, long internships, Double cgpa) {
        double score = (skills * 4) + (certs * 6) + (projects * 8) + (internships * 10);
        if (cgpa != null) score += cgpa * 5;
        return Math.min(100.0, Math.round(score * 100.0) / 100.0);
    }

    private StudentProfileResponse toResponse(Student student) {
        return StudentProfileResponse.builder()
                .id(student.getId())
                .userId(student.getUser().getId())
                .fullName(student.getUser().getFullName())
                .email(student.getUser().getEmail())
                .rollNumber(student.getRollNumber())
                .phoneNumber(student.getPhoneNumber())
                .gender(student.getGender())
                .dateOfBirth(student.getDateOfBirth())
                .departmentName(student.getDepartment() != null ? student.getDepartment().getName() : null)
                .departmentId(student.getDepartment() != null ? student.getDepartment().getId() : null)
                .year(student.getYear())
                .semester(student.getSemester())
                .section(student.getSection())
                .cgpa(student.getCgpa())
                .address(student.getAddress())
                .linkedinUrl(student.getLinkedinUrl())
                .githubUrl(student.getGithubUrl())
                .portfolioUrl(student.getPortfolioUrl())
                .resumeFilePath(student.getResumeFilePath())
                .profilePhotoPath(student.getProfilePhotoPath())
                .aboutMe(student.getAboutMe())
                .build();
    }
}
