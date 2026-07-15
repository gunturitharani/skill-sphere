package com.skillsphere.dto.response;

import com.skillsphere.entity.ApprovalStatus;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class InternshipResponse {
    private Long id;
    private Long studentId;
    private String companyName;
    private String position;
    private String duration;
    private String skillsLearned;
    private String location;
    private String offerLetterPath;
    private String internshipCertificatePath;
    private ApprovalStatus status;
}
