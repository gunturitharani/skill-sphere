package com.skillsphere.dto.response;

import com.skillsphere.entity.SkillLevel;
import lombok.*;
import java.time.LocalDate;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class StudentSkillResponse {
    private Long id;
    private String skillName;
    private String categoryName;
    private SkillLevel level;
    private Integer progressPercentage;
    private LocalDate dateAdded;
    private String experience;
    private boolean verified;
}
