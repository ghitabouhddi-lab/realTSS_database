-- Seed data

INSERT INTO role (role_name, role_description) VALUES
('Admin', 'Administrative access'),
('Project_pi', 'Project investigator'),
('Study_pi', 'Study investigator'),
('Participant', 'Participant in study');

INSERT INTO user (user_name, user_surname, user_email, user_password, user_position) VALUES
('root', 'root', 'root@email.com', 'root', 'admin');
