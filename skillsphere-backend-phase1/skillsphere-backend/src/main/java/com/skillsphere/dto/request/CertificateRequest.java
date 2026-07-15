package com.skillsphere.dto.request;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;
import java.time.LocalDate;

@Data
public class CertificateRequest {

    @NotBlank
    private String certificateName;

    private String provider;
    private String certificateNumber;
    private String category;
    private LocalDate issueDate;
    private LocalDate expiryDate;
    private String certificateFilePath;
}
