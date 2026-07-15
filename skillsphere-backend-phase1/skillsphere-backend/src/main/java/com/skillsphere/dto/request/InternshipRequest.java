package com.skillsphere.dto.request;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class InternshipRequest {

    @NotBlank
    private String companyName;

    private String position;
    private String duration;
    private String skillsLearned;
    private String location;
    private String offerLetterPath;
    private String internshipCertificatePath;
}
