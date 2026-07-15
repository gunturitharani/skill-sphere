package com.skillsphere.dto.response;

import com.skillsphere.entity.ApprovalStatus;
import lombok.*;
import java.time.LocalDate;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProjectResponse {
    private Long id;
    private Long studentId;
    private String studentName;
    private String projectName;
    private String description;
    private String technologiesUsed;
    private String githubLink;
    private String liveUrl;
    private LocalDate startDate;
    private LocalDate endDate;
    private String imagePath;
    private ApprovalStatus status;
    private String adminRemarks;
}
