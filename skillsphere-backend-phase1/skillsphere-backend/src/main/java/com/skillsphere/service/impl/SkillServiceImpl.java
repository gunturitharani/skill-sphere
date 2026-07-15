package com.skillsphere.service.impl;

import com.skillsphere.dto.request.StudentSkillRequest;
import com.skillsphere.dto.response.StudentSkillResponse;
import com.skillsphere.entity.*;
import com.skillsphere.exception.ResourceNotFoundException;
import com.skillsphere.repository.*;
import com.skillsphere.service.SkillService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class SkillServiceImpl implements SkillService {

    private final StudentRepository studentRepository;
    private final SkillRepository skillRepository;
    private final SkillCategoryRepository skillCategoryRepository;
    private final StudentSkillRepository studentSkillRepository;

    @Override
    @Transactional
    public StudentSkillResponse addSkill(Long userId, StudentSkillRequest request) {
        Student student = getStudent(userId);

        Skill skill = skillRepository.findByNameIgnoreCase(request.getSkillName())
                .orElseGet(() -> {
                    SkillCategory category = request.getCategoryId() != null
                            ? skillCategoryRepository.findById(request.getCategoryId()).orElse(null)
                            : null;
                    return skillRepository.save(Skill.builder()
                            .name(request.getSkillName())
                            .category(category)
                            .build());
                });

        StudentSkill studentSkill = StudentSkill.builder()
                .student(student)
                .skill(skill)
                .level(request.getLevel())
                .progressPercentage(request.getProgressPercentage() != null ? request.getProgressPercentage() : 0)
                .experience(request.getExperience())
                .build();

        studentSkill = studentSkillRepository.save(studentSkill);
        return toResponse(studentSkill);
    }

    @Override
    @Transactional
    public StudentSkillResponse updateSkill(Long userId, Long skillRecordId, StudentSkillRequest request) {
        Student student = getStudent(userId);
        StudentSkill studentSkill = studentSkillRepository.findById(skillRecordId)
                .orElseThrow(() -> new ResourceNotFoundException("Skill record not found"));

        if (!studentSkill.getStudent().getId().equals(student.getId())) {
            throw new ResourceNotFoundException("Skill record not found for this student");
        }

        if (request.getLevel() != null) studentSkill.setLevel(request.getLevel());
        if (request.getProgressPercentage() != null) studentSkill.setProgressPercentage(request.getProgressPercentage());
        if (request.getExperience() != null) studentSkill.setExperience(request.getExperience());

        studentSkill = studentSkillRepository.save(studentSkill);
        return toResponse(studentSkill);
    }

    @Override
    @Transactional
    public void deleteSkill(Long userId, Long skillRecordId) {
        Student student = getStudent(userId);
        StudentSkill studentSkill = studentSkillRepository.findById(skillRecordId)
                .orElseThrow(() -> new ResourceNotFoundException("Skill record not found"));

        if (!studentSkill.getStudent().getId().equals(student.getId())) {
            throw new ResourceNotFoundException("Skill record not found for this student");
        }
        studentSkillRepository.delete(studentSkill);
    }

    @Override
    public List<StudentSkillResponse> getMySkills(Long userId) {
        Student student = getStudent(userId);
        return studentSkillRepository.findByStudentId(student.getId())
                .stream().map(this::toResponse).collect(Collectors.toList());
    }

    @Override
    public List<StudentSkillResponse> getSkillsByStudentId(Long studentId) {
        return studentSkillRepository.findByStudentId(studentId)
                .stream().map(this::toResponse).collect(Collectors.toList());
    }

    @Override
    @Transactional
    public SkillCategory createCategory(String name, String description) {
        return skillCategoryRepository.save(SkillCategory.builder().name(name).description(description).build());
    }

    @Override
    public List<SkillCategory> getAllCategories() {
        return skillCategoryRepository.findAll();
    }

    @Override
    @Transactional
    public void deleteCategory(Long id) {
        skillCategoryRepository.deleteById(id);
    }

    private Student getStudent(Long userId) {
        return studentRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Student profile not found"));
    }

    private StudentSkillResponse toResponse(StudentSkill s) {
        return StudentSkillResponse.builder()
                .id(s.getId())
                .skillName(s.getSkill().getName())
                .categoryName(s.getSkill().getCategory() != null ? s.getSkill().getCategory().getName() : null)
                .level(s.getLevel())
                .progressPercentage(s.getProgressPercentage())
                .dateAdded(s.getDateAdded())
                .experience(s.getExperience())
                .verified(s.isVerified())
                .build();
    }
}
