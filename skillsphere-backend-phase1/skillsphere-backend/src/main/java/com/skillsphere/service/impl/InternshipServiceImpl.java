package com.skillsphere.service.impl;

import com.skillsphere.dto.request.ApprovalRequest;
import com.skillsphere.dto.request.InternshipRequest;
import com.skillsphere.dto.response.InternshipResponse;
import com.skillsphere.entity.ApprovalStatus;
import com.skillsphere.entity.Internship;
import com.skillsphere.entity.Student;
import com.skillsphere.exception.ResourceNotFoundException;
import com.skillsphere.repository.InternshipRepository;
import com.skillsphere.repository.StudentRepository;
import com.skillsphere.service.InternshipService;
import com.skillsphere.service.NotificationService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class InternshipServiceImpl implements InternshipService {

    private final InternshipRepository internshipRepository;
    private final StudentRepository studentRepository;
    private final NotificationService notificationService;

    @Override
    @Transactional
    public InternshipResponse addInternship(Long userId, InternshipRequest request) {
        Student student = getStudent(userId);
        Internship internship = Internship.builder()
                .student(student)
                .companyName(request.getCompanyName())
                .position(request.getPosition())
                .duration(request.getDuration())
                .skillsLearned(request.getSkillsLearned())
                .location(request.getLocation())
                .offerLetterPath(request.getOfferLetterPath())
                .internshipCertificatePath(request.getInternshipCertificatePath())
                .status(ApprovalStatus.PENDING)
                .build();
        internship = internshipRepository.save(internship);
        return toResponse(internship);
    }

    @Override
    public List<InternshipResponse> getMyInternships(Long userId) {
        Student student = getStudent(userId);
        return internshipRepository.findByStudentId(student.getId())
                .stream().map(this::toResponse).collect(Collectors.toList());
    }

    @Override
    @Transactional
    public void deleteMyInternship(Long userId, Long internshipId) {
        Student student = getStudent(userId);
        Internship internship = internshipRepository.findById(internshipId)
                .orElseThrow(() -> new ResourceNotFoundException("Internship not found"));
        if (!internship.getStudent().getId().equals(student.getId())) {
            throw new ResourceNotFoundException("Internship not found for this student");
        }
        internshipRepository.delete(internship);
    }

    @Override
    public Page<InternshipResponse> getAllInternships(Pageable pageable) {
        return internshipRepository.findAll(pageable).map(this::toResponse);
    }

    @Override
    @Transactional
    public InternshipResponse reviewInternship(Long internshipId, ApprovalRequest request) {
        Internship internship = internshipRepository.findById(internshipId)
                .orElseThrow(() -> new ResourceNotFoundException("Internship not found"));
        internship.setStatus(request.getStatus());
        internship = internshipRepository.save(internship);

        notificationService.send(
                internship.getStudent().getUser().getId(),
                "Internship " + request.getStatus().name(),
                "Your internship at '" + internship.getCompanyName() + "' has been " + request.getStatus().name().toLowerCase(),
                "INTERNSHIP_VERIFICATION"
        );

        return toResponse(internship);
    }

    private Student getStudent(Long userId) {
        return studentRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Student profile not found"));
    }

    private InternshipResponse toResponse(Internship i) {
        return InternshipResponse.builder()
                .id(i.getId())
                .studentId(i.getStudent().getId())
                .companyName(i.getCompanyName())
                .position(i.getPosition())
                .duration(i.getDuration())
                .skillsLearned(i.getSkillsLearned())
                .location(i.getLocation())
                .offerLetterPath(i.getOfferLetterPath())
                .internshipCertificatePath(i.getInternshipCertificatePath())
                .status(i.getStatus())
                .build();
    }
}
