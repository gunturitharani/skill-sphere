package com.skillsphere.service.impl;

import com.skillsphere.dto.response.AdminDashboardResponse;
import com.skillsphere.entity.ApprovalStatus;
import com.skillsphere.entity.RoleName;
import com.skillsphere.repository.*;
import com.skillsphere.service.AdminDashboardService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AdminDashboardServiceImpl implements AdminDashboardService {

    private final StudentRepository studentRepository;
    private final UserRepository userRepository;
    private final SkillRepository skillRepository;
    private final CertificateRepository certificateRepository;
    private final ProjectRepository projectRepository;
    private final InternshipRepository internshipRepository;

    @Override
    public AdminDashboardResponse getStats() {
        long totalStudents = studentRepository.count();
        long activeStudents = userRepository.findAll().stream()
                .filter(u -> u.getRole() == RoleName.ROLE_STUDENT && u.isActive())
                .count();
        long totalSkills = skillRepository.count();
        long totalCertificates = certificateRepository.count();
        long pendingCertificates = certificateRepository.findByStatus(ApprovalStatus.PENDING, PageRequest.of(0, 1)).getTotalElements();
        long totalProjects = projectRepository.count();
        long pendingProjects = projectRepository.findByStatus(ApprovalStatus.PENDING, PageRequest.of(0, 1)).getTotalElements();
        long totalInternships = internshipRepository.count();

        return AdminDashboardResponse.builder()
                .totalStudents(totalStudents)
                .activeStudents(activeStudents)
                .totalSkills(totalSkills)
                .totalCertificates(totalCertificates)
                .pendingCertificates(pendingCertificates)
                .totalProjects(totalProjects)
                .pendingProjects(pendingProjects)
                .totalInternships(totalInternships)
                .build();
    }
}
