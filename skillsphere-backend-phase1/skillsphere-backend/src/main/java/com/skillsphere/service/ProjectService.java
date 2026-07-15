package com.skillsphere.service;

import com.skillsphere.dto.request.ApprovalRequest;
import com.skillsphere.dto.request.ProjectRequest;
import com.skillsphere.dto.response.ProjectResponse;
import com.skillsphere.entity.ApprovalStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;

public interface ProjectService {
    ProjectResponse addProject(Long userId, ProjectRequest request);
    List<ProjectResponse> getMyProjects(Long userId);
    ProjectResponse updateMyProject(Long userId, Long projectId, ProjectRequest request);
    void deleteMyProject(Long userId, Long projectId);
    Page<ProjectResponse> getAllProjects(ApprovalStatus status, Pageable pageable);
    ProjectResponse reviewProject(Long projectId, ApprovalRequest request);
}
