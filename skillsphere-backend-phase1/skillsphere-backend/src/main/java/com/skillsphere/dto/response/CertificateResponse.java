package com.skillsphere.dto.response;

import com.skillsphere.entity.ApprovalStatus;
import lombok.*;
import java.time.LocalDate;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CertificateResponse {
    private Long id;
    private Long studentId;
    private String studentName;
    private String certificateName;
    private String provider;
    private String certificateNumber;
    private String category;
    private LocalDate issueDate;
    private LocalDate expiryDate;
    private String certificateFilePath;
    private ApprovalStatus status;
    private String adminRemarks;
}
