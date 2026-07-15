package com.skillsphere.dto.response;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AdminDashboardResponse {
    private long totalStudents;
    private long activeStudents;
    private long totalSkills;
    private long totalCertificates;
    private long pendingCertificates;
    private long totalProjects;
    private long pendingProjects;
    private long totalInternships;
}
