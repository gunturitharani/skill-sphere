package com.skillsphere.service.impl;

import com.skillsphere.dto.request.ApprovalRequest;
import com.skillsphere.dto.request.CertificateRequest;
import com.skillsphere.dto.response.CertificateResponse;
import com.skillsphere.entity.ApprovalStatus;
import com.skillsphere.entity.Certificate;
import com.skillsphere.entity.Student;
import com.skillsphere.exception.BadRequestException;
import com.skillsphere.exception.ResourceNotFoundException;
import com.skillsphere.repository.CertificateRepository;
import com.skillsphere.repository.StudentRepository;
import com.skillsphere.service.CertificateService;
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
public class CertificateServiceImpl implements CertificateService {

    private final CertificateRepository certificateRepository;
    private final StudentRepository studentRepository;
    private final NotificationService notificationService;

    @Override
    @Transactional
    public CertificateResponse upload(Long userId, CertificateRequest request) {
        Student student = getStudent(userId);
        Certificate certificate = Certificate.builder()
                .student(student)
                .certificateName(request.getCertificateName())
                .provider(request.getProvider())
                .certificateNumber(request.getCertificateNumber())
                .category(request.getCategory())
                .issueDate(request.getIssueDate())
                .expiryDate(request.getExpiryDate())
                .certificateFilePath(request.getCertificateFilePath())
                .status(ApprovalStatus.PENDING)
                .build();
        certificate = certificateRepository.save(certificate);
        return toResponse(certificate);
    }

    @Override
    public List<CertificateResponse> getMyCertificates(Long userId) {
        Student student = getStudent(userId);
        return certificateRepository.findByStudentId(student.getId())
                .stream().map(this::toResponse).collect(Collectors.toList());
    }

    @Override
    @Transactional
    public CertificateResponse updateMyCertificate(Long userId, Long certificateId, CertificateRequest request) {
        Student student = getStudent(userId);
        Certificate certificate = getOwnedCertificate(certificateId, student.getId());

        if (certificate.getStatus() == ApprovalStatus.APPROVED) {
            throw new BadRequestException("Cannot edit an already approved certificate");
        }

        certificate.setCertificateName(request.getCertificateName());
        certificate.setProvider(request.getProvider());
        certificate.setCertificateNumber(request.getCertificateNumber());
        certificate.setCategory(request.getCategory());
        certificate.setIssueDate(request.getIssueDate());
        certificate.setExpiryDate(request.getExpiryDate());
        if (request.getCertificateFilePath() != null) certificate.setCertificateFilePath(request.getCertificateFilePath());
        certificate.setStatus(ApprovalStatus.PENDING);

        certificate = certificateRepository.save(certificate);
        return toResponse(certificate);
    }

    @Override
    @Transactional
    public void deleteMyCertificate(Long userId, Long certificateId) {
        Student student = getStudent(userId);
        Certificate certificate = getOwnedCertificate(certificateId, student.getId());
        certificateRepository.delete(certificate);
    }

    @Override
    public Page<CertificateResponse> getAllCertificates(ApprovalStatus status, Pageable pageable) {
        Page<Certificate> page = status != null
                ? certificateRepository.findByStatus(status, pageable)
                : certificateRepository.findAll(pageable);
        return page.map(this::toResponse);
    }

    @Override
    @Transactional
    public CertificateResponse reviewCertificate(Long certificateId, ApprovalRequest request) {
        Certificate certificate = certificateRepository.findById(certificateId)
                .orElseThrow(() -> new ResourceNotFoundException("Certificate not found"));

        certificate.setStatus(request.getStatus());
        certificate.setAdminRemarks(request.getAdminRemarks());
        certificate = certificateRepository.save(certificate);

        notificationService.send(
                certificate.getStudent().getUser().getId(),
                "Certificate " + request.getStatus().name(),
                "Your certificate '" + certificate.getCertificateName() + "' has been " + request.getStatus().name().toLowerCase(),
                "CERTIFICATE_APPROVAL"
        );

        return toResponse(certificate);
    }

    private Certificate getOwnedCertificate(Long certificateId, Long studentId) {
        Certificate certificate = certificateRepository.findById(certificateId)
                .orElseThrow(() -> new ResourceNotFoundException("Certificate not found"));
        if (!certificate.getStudent().getId().equals(studentId)) {
            throw new ResourceNotFoundException("Certificate not found for this student");
        }
        return certificate;
    }

    private Student getStudent(Long userId) {
        return studentRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Student profile not found"));
    }

    private CertificateResponse toResponse(Certificate c) {
        return CertificateResponse.builder()
                .id(c.getId())
                .studentId(c.getStudent().getId())
                .studentName(c.getStudent().getUser().getFullName())
                .certificateName(c.getCertificateName())
                .provider(c.getProvider())
                .certificateNumber(c.getCertificateNumber())
                .category(c.getCategory())
                .issueDate(c.getIssueDate())
                .expiryDate(c.getExpiryDate())
                .certificateFilePath(c.getCertificateFilePath())
                .status(c.getStatus())
                .adminRemarks(c.getAdminRemarks())
                .build();
    }
}
