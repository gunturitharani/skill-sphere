package com.skillsphere.service.impl;

import com.skillsphere.dto.request.ApprovalRequest;
import com.skillsphere.dto.request.ProjectRequest;
import com.skillsphere.dto.response.ProjectResponse;
import com.skillsphere.entity.ApprovalStatus;
import com.skillsphere.entity.Project;
import com.skillsphere.entity.Student;
import com.skillsphere.exception.BadRequestException;
import com.skillsphere.exception.ResourceNotFoundException;
import com.skillsphere.repository.ProjectRepository;
import com.skillsphere.repository.StudentRepository;
import com.skillsphere.service.NotificationService;
import com.skillsphere.service.ProjectService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ProjectServiceImpl implements ProjectService {

    private final ProjectRepository projectRepository;
    private final StudentRepository studentRepository;
    private final NotificationService notificationService;

    @Override
    @Transactional
    public ProjectResponse addProject(Long userId, ProjectRequest request) {
        Student student = getStudent(userId);
        Project project = Project.builder()
                .student(student)
                .projectName(request.getProjectName())
                .description(request.getDescription())
                .technologiesUsed(request.getTechnologiesUsed())
                .githubLink(request.getGithubLink())
                .liveUrl(request.getLiveUrl())
                .startDate(request.getStartDate())
                .endDate(request.getEndDate())
                .imagePath(request.getImagePath())
                .status(ApprovalStatus.PENDING)
                .build();
        project = projectRepository.save(project);
        return toResponse(project);
    }

    @Override
    public List<ProjectResponse> getMyProjects(Long userId) {
        Student student = getStudent(userId);
        return projectRepository.findByStudentId(student.getId())
                .stream().map(this::toResponse).collect(Collectors.toList());
    }

    @Override
    @Transactional
    public ProjectResponse updateMyProject(Long userId, Long projectId, ProjectRequest request) {
        Student student = getStudent(userId);
        Project project = getOwnedProject(projectId, student.getId());

        if (project.getStatus() == ApprovalStatus.APPROVED) {
            throw new BadRequestException("Cannot edit an already approved project");
        }

        project.setProjectName(request.getProjectName());
        project.setDescription(request.getDescription());
        project.setTechnologiesUsed(request.getTechnologiesUsed());
        project.setGithubLink(request.getGithubLink());
        project.setLiveUrl(request.getLiveUrl());
        project.setStartDate(request.getStartDate());
        project.setEndDate(request.getEndDate());
        if (request.getImagePath() != null) project.setImagePath(request.getImagePath());
        project.setStatus(ApprovalStatus.PENDING);

        project = projectRepository.save(project);
        return toResponse(project);
    }

    @Override
    @Transactional
    public void deleteMyProject(Long userId, Long projectId) {
        Student student = getStudent(userId);
        Project project = getOwnedProject(projectId, student.getId());
        projectRepository.delete(project);
    }

    @Override
    public Page<ProjectResponse> getAllProjects(ApprovalStatus status, Pageable pageable) {
        Page<Project> page = status != null
                ? projectRepository.findByStatus(status, pageable)
                : projectRepository.findAll(pageable);
        return page.map(this::toResponse);
    }

    @Override
    @Transactional
    public ProjectResponse reviewProject(Long projectId, ApprovalRequest request) {
        Project project = projectRepository.findById(projectId)
                .orElseThrow(() -> new ResourceNotFoundException("Project not found"));

        project.setStatus(request.getStatus());
        project.setAdminRemarks(request.getAdminRemarks());
        project = projectRepository.save(project);

        notificationService.send(
                project.getStudent().getUser().getId(),
                "Project " + request.getStatus().name(),
                "Your project '" + project.getProjectName() + "' has been " + request.getStatus().name().toLowerCase(),
                "PROJECT_APPROVAL"
        );

        return toResponse(project);
    }

    private Project getOwnedProject(Long projectId, Long studentId) {
        Project project = projectRepository.findById(projectId)
                .orElseThrow(() -> new ResourceNotFoundException("Project not found"));
        if (!project.getStudent().getId().equals(studentId)) {
            throw new ResourceNotFoundException("Project not found for this student");
        }
        return project;
    }

    private Student getStudent(Long userId) {
        return studentRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Student profile not found"));
    }

    private ProjectResponse toResponse(Project p) {
        return ProjectResponse.builder()
                .id(p.getId())
                .studentId(p.getStudent().getId())
                .studentName(p.getStudent().getUser().getFullName())
                .projectName(p.getProjectName())
                .description(p.getDescription())
                .technologiesUsed(p.getTechnologiesUsed())
                .githubLink(p.getGithubLink())
                .liveUrl(p.getLiveUrl())
                .startDate(p.getStartDate())
                .endDate(p.getEndDate())
                .imagePath(p.getImagePath())
                .status(p.getStatus())
                .adminRemarks(p.getAdminRemarks())
                .build();
    }
}
