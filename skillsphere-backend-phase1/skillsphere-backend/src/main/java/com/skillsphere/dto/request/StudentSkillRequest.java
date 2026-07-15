package com.skillsphere.dto.request;

import com.skillsphere.entity.SkillLevel;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import lombok.Data;

@Data
public class StudentSkillRequest {

    @NotBlank(message = "Skill name is required")
    private String skillName;

    private Long categoryId;

    @NotNull(message = "Skill level is required")
    private SkillLevel level;

    @Min(0)
    @Max(100)
    private Integer progressPercentage;

    private String experience;
}
