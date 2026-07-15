-- Sample seed data for SkillSphere
-- Runs automatically on startup (spring.sql.init.mode=always)
-- NOTE: Uses INSERT IGNORE so re-runs on an existing DB don't fail on duplicate keys.

INSERT IGNORE INTO departments (id, name, code, description) VALUES
(1, 'Computer Science and Engineering', 'CSE', 'Department of Computer Science and Engineering'),
(2, 'Information Technology', 'IT', 'Department of Information Technology'),
(3, 'Electronics and Communication Engineering', 'ECE', 'Department of Electronics and Communication Engineering'),
(4, 'Mechanical Engineering', 'MECH', 'Department of Mechanical Engineering');

INSERT IGNORE INTO skill_categories (id, name, description) VALUES
(1, 'Programming Languages', 'Core programming languages'),
(2, 'Frameworks & Libraries', 'Frameworks and libraries'),
(3, 'Databases', 'Database technologies'),
(4, 'DevOps & Tools', 'DevOps and developer tooling'),
(5, 'Soft Skills', 'Communication, leadership, and other soft skills');

-- Default Admin account
-- email: admin@skillsphere.com | password: Admin@123 (BCrypt encoded below)
INSERT IGNORE INTO users (id, full_name, email, password, role, active, created_at, updated_at) VALUES
(1, 'System Administrator', 'admin@skillsphere.com', '$2b$10$vq7eTFfY7hlpsdnQUrADuuxjvqAZHrGJRnCdvGk5tArMLBz4hKpga', 'ROLE_ADMIN', true, NOW(), NOW());
