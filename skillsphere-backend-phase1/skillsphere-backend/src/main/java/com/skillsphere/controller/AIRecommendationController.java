package com.skillsphere.controller;

import com.skillsphere.response.ApiResponse;
import com.skillsphere.util.SecurityUtil;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

/**
 * AI-Ready endpoints (Phase 1: mock/rule-based logic).
 * These contracts are stable so a future phase can swap in real ML/AI models
 * behind them without breaking the frontend.
 */
@RestController
@RequestMapping("/api/ai")
@Tag(name = "AI Recommendations (Mock)", description = "Placeholder endpoints ready for future AI/ML integration")
public class AIRecommendationController {

    @GetMapping("/skill-recommendations")
    public ApiResponse<List<String>> skillRecommendations() {
        SecurityUtil.getCurrentUserId();
        return ApiResponse.success("Recommended skills generated",
                List.of("Spring Boot", "React.js", "Docker", "System Design", "Communication Skills"));
    }

    @GetMapping("/career-recommendations")
    public ApiResponse<List<String>> careerRecommendations() {
        SecurityUtil.getCurrentUserId();
        return ApiResponse.success("Recommended career paths generated",
                List.of("Java Full Stack Developer", "Backend Developer", "Cloud Engineer"));
    }

    @GetMapping("/learning-recommendations")
    public ApiResponse<List<String>> learningRecommendations() {
        SecurityUtil.getCurrentUserId();
        return ApiResponse.success("Recommended learning resources generated",
                List.of("Advanced Spring Security course", "React Hooks deep dive", "System Design fundamentals"));
    }

    @PostMapping("/resume-analysis")
    public ApiResponse<Map<String, Object>> resumeAnalysis() {
        SecurityUtil.getCurrentUserId();
        return ApiResponse.success("Resume analyzed", Map.of(
                "atsScore", 78,
                "strengths", List.of("Clear project descriptions", "Good use of action verbs"),
                "improvements", List.of("Add more quantifiable achievements", "Include a skills summary section")
        ));
    }

    @GetMapping("/placement-prediction")
    public ApiResponse<Map<String, Object>> placementPrediction() {
        SecurityUtil.getCurrentUserId();
        return ApiResponse.success("Placement prediction generated", Map.of(
                "predictedReadinessPercent", 72,
                "confidence", "medium"
        ));
    }
}
