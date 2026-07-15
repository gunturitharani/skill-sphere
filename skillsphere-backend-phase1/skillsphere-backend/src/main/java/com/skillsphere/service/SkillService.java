package com.skillsphere.service;

import com.skillsphere.dto.request.StudentSkillRequest;
import com.skillsphere.dto.response.StudentSkillResponse;
import com.skillsphere.entity.SkillCategory;

import java.util.List;

public interface SkillService {
    StudentSkillResponse addSkill(Long userId, StudentSkillRequest request);
    StudentSkillResponse updateSkill(Long userId, Long skillRecordId, StudentSkillRequest request);
    void deleteSkill(Long userId, Long skillRecordId);
    List<StudentSkillResponse> getMySkills(Long userId);
    List<StudentSkillResponse> getSkillsByStudentId(Long studentId);

    // Category & master skill management (Admin)
    SkillCategory createCategory(String name, String description);
    List<SkillCategory> getAllCategories();
    void deleteCategory(Long id);
}
