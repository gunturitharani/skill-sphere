package com.skillsphere.dto.response;

import lombok.*;
import java.time.LocalDate;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class StudentProfileResponse {
    private Long id;
    private Long userId;
    private String fullName;
    private String email;
    private String rollNumber;
    private String phoneNumber;
    private String gender;
    private LocalDate dateOfBirth;
    private String departmentName;
    private Long departmentId;
    private Integer year;
    private Integer semester;
    private String section;
    private Double cgpa;
    private String address;
    private String linkedinUrl;
    private String githubUrl;
    private String portfolioUrl;
    private String resumeFilePath;
    private String profilePhotoPath;
    private String aboutMe;
}
