-- data for testing
INSERT INTO tasks (title, description, status, priority, due_date) VALUES
('Set up CI/CD pipeline',       'Configure GitHub Actions workflows for automated testing and deployment to staging and production environments.', 'Completed',   'High',   '2026-05-15'),
('design database schema',      'Create ERD and write migration scripts for the new reporting module. Include indexes and foreign key constraints.',  'Completed',   'High',   '2026-05-20'),
('Implement user authentiction','Build JWT-based login and registration endpoints. Include refresh token rotation and secure cookie handling.',       'In Progress', 'High',   '2026-06-10'),
('write unit tests for API',    'Achieve at least 80% code coverage for all REST endpoints using Jest and Supertest.',                                'In Progress', 'Medium', '2026-06-15'),
('build dashboard UI',          'Create the analytics dashboard with charts for task completion rates, overdue items, and team workload distribution.','Pending',     'Medium', '2026-06-20'),
('Code review for PR #42',      'Review the payment integration pull request. Focus on error handling, edge cases, and security vulnerabilities.',    'Pending',     'High',   '2026-06-08'),
('Update API documentation',    'Sync Swagger/OpenAPI docs with the latest endpoint changes. Add request/response examples for all routes.',          'Pending',     'Low',    '2026-06-25'),
('Fix pagination bug',          'The task listing page skips items when switching between pages with active filters. Reproduce and patch.',           'In Progress', 'High',   '2026-06-07'),
('Optimize slow DB queries',    'Profile the reports endpoint — currently taking 3s+. Add missing indexes and rewrite the subqueries.',               'Pending',     'Medium', '2026-06-18'),
('Mobile responsive fixes',     'Several form modals overflow on screens smaller than 375px. Audit and fix all breakpoint issues.',                   'Pending',     'Low',    '2026-06-30');
