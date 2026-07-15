package com.skillsphere.service;

import com.skillsphere.dto.request.ApprovalRequest;
import com.skillsphere.dto.request.InternshipRequest;
import com.skillsphere.dto.response.InternshipResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;

public interface InternshipService {
    InternshipResponse addInternship(Long userId, InternshipRequest request);
    List<InternshipResponse> getMyInternships(Long userId);
    void deleteMyInternship(Long userId, Long internshipId);
    Page<InternshipResponse> getAllInternships(Pageable pageable);
    InternshipResponse reviewInternship(Long internshipId, ApprovalRequest request);
}
