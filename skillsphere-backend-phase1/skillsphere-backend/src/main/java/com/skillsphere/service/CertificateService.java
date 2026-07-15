package com.skillsphere.service;

import com.skillsphere.dto.request.ApprovalRequest;
import com.skillsphere.dto.request.CertificateRequest;
import com.skillsphere.dto.response.CertificateResponse;
import com.skillsphere.entity.ApprovalStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;

public interface CertificateService {
    CertificateResponse upload(Long userId, CertificateRequest request);
    List<CertificateResponse> getMyCertificates(Long userId);
    CertificateResponse updateMyCertificate(Long userId, Long certificateId, CertificateRequest request);
    void deleteMyCertificate(Long userId, Long certificateId);
    Page<CertificateResponse> getAllCertificates(ApprovalStatus status, Pageable pageable);
    CertificateResponse reviewCertificate(Long certificateId, ApprovalRequest request);
}
