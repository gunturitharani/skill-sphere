package com.skillsphere.dto.response;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class StudentDashboardResponse {
    private long totalSkills;
    private long totalCertificates;
    private long approvedCertificates;
    private long totalProjects;
    private long approvedProjects;
    private long totalInternships;
    private double placementReadinessScore;
    private long unreadNotifications;
}
