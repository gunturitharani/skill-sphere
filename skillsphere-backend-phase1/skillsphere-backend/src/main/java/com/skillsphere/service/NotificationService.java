package com.skillsphere.service;

import com.skillsphere.dto.response.NotificationResponse;

import java.util.List;

public interface NotificationService {
    NotificationResponse send(Long userId, String title, String message, String type);
    void broadcastToAllStudents(String title, String message, String type);
    List<NotificationResponse> getMyNotifications(Long userId);
    void markAsRead(Long userId, Long notificationId);
}
