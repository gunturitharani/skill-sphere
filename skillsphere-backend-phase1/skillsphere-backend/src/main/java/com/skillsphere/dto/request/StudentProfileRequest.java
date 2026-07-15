package com.skillsphere.dto.request;

import lombok.Data;
import java.time.LocalDate;

@Data
public class StudentProfileRequest {
    private String fullName;
    private String phoneNumber;
    private String gender;
    private LocalDate dateOfBirth;
    private Long departmentId;
    private Integer year;
    private Integer semester;
    private String section;
    private Double cgpa;
    private String address;
    private String linkedinUrl;
    private String githubUrl;
    private String portfolioUrl;
    private String aboutMe;
}
