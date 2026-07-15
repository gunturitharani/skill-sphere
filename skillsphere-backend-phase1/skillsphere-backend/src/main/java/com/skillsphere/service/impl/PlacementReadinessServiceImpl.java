package com.skillsphere.service.impl;

import com.skillsphere.dto.response.PlacementReadinessResponse;
import com.skillsphere.entity.ApprovalStatus;
import com.skillsphere.entity.Student;
import com.skillsphere.exception.ResourceNotFoundException;
import com.skillsphere.repository.*;
import com.skillsphere.service.PlacementReadinessService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

/**
 * AI-Ready: this service exposes a mock/rule-based placement-readiness calculation.
 * Replace computeScore()'s internals with a call to a trained model or external AI
 * service in a future phase without changing the controller contract.
 */
@Service
@RequiredArgsConstructor
public class PlacementReadinessServiceImpl implements PlacementReadinessService {

    private final StudentRepository studentRepository;
    private final StudentSkillRepository studentSkillRepository;
    private final CertificateRepository certificateRepository;
    private final ProjectRepository projectRepository;
    private final InternshipRepository internshipRepository;

    @Override
    public PlacementReadinessResponse calculate(Long userId) {
        Student student = studentRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Student profile not found"));

        long skillCount = studentSkillRepository.countByStudentId(student.getId());
        long approvedCerts = certificateRepository.countByStudentIdAndStatus(student.getId(), ApprovalStatus.APPROVED);
        long approvedProjects = projectRepository.countByStudentIdAndStatus(student.getId(), ApprovalStatus.APPROVED);
        long internships = internshipRepository.countByStudentId(student.getId());
        double cgpa = student.getCgpa() != null ? student.getCgpa() : 0.0;

        double score = (skillCount * 4) + (approvedCerts * 6) + (approvedProjects * 8) + (internships * 10) + (cgpa * 5);
        score = Math.min(100.0, Math.round(score * 100.0) / 100.0);

        List<String> strengths = new ArrayList<>();
        List<String> weaknesses = new ArrayList<>();
        List<String> suggestions = new ArrayList<>();

        if (skillCount >= 5) strengths.add("Strong and diverse skill set"); else weaknesses.add("Limited number of skills added");
        if (approvedProjects >= 2) strengths.add("Good hands-on project experience"); else weaknesses.add("Needs more approved projects");
        if (approvedCerts >= 2) strengths.add("Well certified in relevant areas"); else weaknesses.add("Needs more certifications");
        if (internships >= 1) strengths.add("Has real-world internship exposure"); else weaknesses.add("No internship experience yet");
        if (cgpa >= 8.0) strengths.add("Excellent academic performance");

        if (skillCount < 5) suggestions.add("Add more in-demand technical and soft skills to your profile");
        if (approvedProjects < 2) suggestions.add("Build and submit more projects for admin approval");
        if (approvedCerts < 2) suggestions.add("Complete relevant online certifications and upload them");
        if (internships < 1) suggestions.add("Apply for internships to gain industry experience");
        if (suggestions.isEmpty()) suggestions.add("Keep up the great work and continue building your profile");

        return PlacementReadinessResponse.builder()
                .overallScore(score)
                .strengths(strengths)
                .weaknesses(weaknesses)
                .suggestions(suggestions)
                .build();
    }
}
