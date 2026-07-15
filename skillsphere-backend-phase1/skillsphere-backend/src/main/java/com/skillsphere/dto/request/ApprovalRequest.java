package com.skillsphere.dto.request;

import com.skillsphere.entity.ApprovalStatus;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class ApprovalRequest {

    @NotNull
    private ApprovalStatus status;

    private String adminRemarks;
}
