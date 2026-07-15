package com.skillsphere.service;

import com.skillsphere.dto.request.StudentProfileRequest;
import com.skillsphere.dto.response.StudentDashboardResponse;
import com.skillsphere.dto.response.StudentProfileResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface StudentService {
    StudentProfileResponse getProfileByUserId(Long userId);
    StudentProfileResponse getProfileById(Long studentId);
    StudentProfileResponse updateProfile(Long userId, StudentProfileRequest request);
    String updateProfilePhoto(Long userId, String filePath);
    Page<StudentProfileResponse> getAllStudents(String search, Pageable pageable);
    void setActiveStatus(Long studentUserId, boolean active);
    void deleteStudent(Long studentId);
    StudentDashboardResponse getDashboard(Long userId);
}
