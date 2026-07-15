package com.skillsphere.dto.request;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;
import java.time.LocalDate;

@Data
public class ProjectRequest {

    @NotBlank
    private String projectName;

    private String description;
    private String technologiesUsed;
    private String githubLink;
    private String liveUrl;
    private LocalDate startDate;
    private LocalDate endDate;
    private String imagePath;
}
