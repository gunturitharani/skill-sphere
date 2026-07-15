package com.skillsphere.dto.response;

import lombok.*;
import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class PlacementReadinessResponse {
    private double overallScore;
    private List<String> strengths;
    private List<String> weaknesses;
    private List<String> suggestions;
}
