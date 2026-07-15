package com.skillsphere.repository;

import com.skillsphere.entity.ApprovalStatus;
import com.skillsphere.entity.Project;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ProjectRepository extends JpaRepository<Project, Long> {
    List<Project> findByStudentId(Long studentId);
    Page<Project> findByStatus(ApprovalStatus status, Pageable pageable);
    long countByStudentIdAndStatus(Long studentId, ApprovalStatus status);
}
