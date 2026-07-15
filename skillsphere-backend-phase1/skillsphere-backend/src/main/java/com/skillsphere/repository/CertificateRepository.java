package com.skillsphere.repository;

import com.skillsphere.entity.ApprovalStatus;
import com.skillsphere.entity.Certificate;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface CertificateRepository extends JpaRepository<Certificate, Long> {
    List<Certificate> findByStudentId(Long studentId);
    Page<Certificate> findByStatus(ApprovalStatus status, Pageable pageable);
    long countByStudentIdAndStatus(Long studentId, ApprovalStatus status);
}
