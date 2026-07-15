package com.skillsphere.service;

import com.skillsphere.dto.response.PlacementReadinessResponse;

public interface PlacementReadinessService {
    PlacementReadinessResponse calculate(Long userId);
}
