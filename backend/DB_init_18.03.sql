-- ============================================
-- RealTSS Schema V10 - FIXED
-- ============================================

-- 1. Create database
CREATE DATABASE IF NOT EXISTS realTSS_schemaV10;
USE realTSS_schemaV10;

-- 2. Drop tables (reverse order)
SET FOREIGN_KEY_CHECKS = 0;

DROP TABLE IF EXISTS project_access;
DROP TABLE IF EXISTS study_user;
DROP TABLE IF EXISTS delivery;
DROP TABLE IF EXISTS samples_submission;
DROP TABLE IF EXISTS image_analysis;
DROP TABLE IF EXISTS metabolomic_analysis;
DROP TABLE IF EXISTS proteomic_analysis;
DROP TABLE IF EXISTS sequence_analysis;
DROP TABLE IF EXISTS sample_metadata;
DROP TABLE IF EXISTS project;
DROP TABLE IF EXISTS study;
DROP TABLE IF EXISTS user;
DROP TABLE IF EXISTS role;
DROP TABLE IF EXISTS psource;
DROP TABLE IF EXISTS panalysis;

SET FOREIGN_KEY_CHECKS = 1;

-- ============================================
-- 3. Core tables (NO dependencies first)
-- ============================================

CREATE TABLE role (
    id_role INT AUTO_INCREMENT PRIMARY KEY,
    role_name VARCHAR(255) NOT NULL,
    role_description VARCHAR(255) NOT NULL
) ENGINE=InnoDB;

CREATE TABLE user (
    id_user INT AUTO_INCREMENT PRIMARY KEY,
    user_name VARCHAR(255) NOT NULL,
    user_surname VARCHAR(255) NOT NULL,
    user_email VARCHAR(255) NOT NULL,
    user_password VARCHAR(255),
    user_position VARCHAR(50)
) ENGINE=InnoDB;

CREATE TABLE project (
    id_project INT AUTO_INCREMENT PRIMARY KEY,
    project_name VARCHAR(255),
    project_elab VARCHAR(50),
    medinsight_project TINYINT,
    project_description TEXT,
    progress INT DEFAULT 0
) ENGINE=InnoDB;

CREATE TABLE psource (
    id_psource INT AUTO_INCREMENT PRIMARY KEY,
    psource_description VARCHAR(255) NOT NULL
) ENGINE=InnoDB;

CREATE TABLE panalysis (
    id_panalysis INT AUTO_INCREMENT PRIMARY KEY,
    panalysis_description VARCHAR(255) NOT NULL
) ENGINE=InnoDB;

-- ============================================
-- 4. Dependent tables
-- ============================================

CREATE TABLE study (
    id_study INT AUTO_INCREMENT PRIMARY KEY,
    study_acronym VARCHAR(255) NOT NULL,
    study_elab VARCHAR(255) NOT NULL,
    id_project INT,
    id_psource INT,
    id_panalysis INT,
    id_study_pi INT,
    FOREIGN KEY (id_project) REFERENCES project(id_project),
    FOREIGN KEY (id_psource) REFERENCES psource(id_psource),
    FOREIGN KEY (id_panalysis) REFERENCES panalysis(id_panalysis),
    FOREIGN KEY (id_study_pi) REFERENCES user(id_user)
) ENGINE=InnoDB;

-- ============================================
-- 5. Junction tables (many-to-many)
-- ============================================

CREATE TABLE study_user (
    id INT AUTO_INCREMENT PRIMARY KEY,
    study_id INT,
    user_id INT,
    role_id INT,
    FOREIGN KEY (study_id) REFERENCES study(id_study) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES user(id_user) ON DELETE CASCADE,
    FOREIGN KEY (role_id) REFERENCES role(id_role)
) ENGINE=InnoDB;

CREATE TABLE project_access (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    project_id INT,
    study_id INT,
    status VARCHAR(50) DEFAULT 'APPROVED',
    FOREIGN KEY (user_id) REFERENCES user(id_user) ON DELETE CASCADE,
    FOREIGN KEY (project_id) REFERENCES project(id_project) ON DELETE CASCADE,
    FOREIGN KEY (study_id) REFERENCES study(id_study) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ============================================
-- 6. Sample metadata
-- ============================================

CREATE TABLE sample_metadata (
    id_sample_metadata INT AUTO_INCREMENT PRIMARY KEY,
    acronym_sample_id VARCHAR(255),
    donor_id VARCHAR(255),
    study_id INT,
    comments TEXT,
    FOREIGN KEY (study_id) REFERENCES study(id_study)
) ENGINE=InnoDB;

-- ============================================
-- 7. Analysis tables (depend on sample_metadata)
-- ============================================

CREATE TABLE sequence_analysis (
    id_sequence_analysis INT AUTO_INCREMENT PRIMARY KEY,
    sample_metadata_id INT,
    run_id VARCHAR(255),
    FOREIGN KEY (sample_metadata_id) REFERENCES sample_metadata(id_sample_metadata)
) ENGINE=InnoDB;

CREATE TABLE proteomic_analysis (
    id_proteomic_analysis INT AUTO_INCREMENT PRIMARY KEY,
    sample_metadata_id INT,
    proteomic_run_id INT,
    FOREIGN KEY (sample_metadata_id) REFERENCES sample_metadata(id_sample_metadata)
) ENGINE=InnoDB;

CREATE TABLE metabolomic_analysis (
    id_metabolome INT AUTO_INCREMENT PRIMARY KEY,
    sample_metadata_id INT,
    metabolomic_run_id INT,
    FOREIGN KEY (sample_metadata_id) REFERENCES sample_metadata(id_sample_metadata)
) ENGINE=InnoDB;

CREATE TABLE image_analysis (
    id_image_analysis INT AUTO_INCREMENT PRIMARY KEY,
    sample_metadata_id INT,
    technology VARCHAR(255),
    FOREIGN KEY (sample_metadata_id) REFERENCES sample_metadata(id_sample_metadata)
) ENGINE=InnoDB;

-- ============================================
-- 8. Submission & delivery
-- ============================================

CREATE TABLE samples_submission (
    id_samples_submission INT AUTO_INCREMENT PRIMARY KEY,
    sample_metadata_id INT,
    project_id INT,
    FOREIGN KEY (sample_metadata_id) REFERENCES sample_metadata(id_sample_metadata),
    FOREIGN KEY (project_id) REFERENCES project(id_project)
) ENGINE=InnoDB;

CREATE TABLE delivery (
    id_delivery INT AUTO_INCREMENT PRIMARY KEY,
    company_name VARCHAR(255),
    price INT,
    status VARCHAR(255),
    sample_submission_id INT,
    FOREIGN KEY (sample_submission_id) REFERENCES samples_submission(id_samples_submission)
) ENGINE=InnoDB;

-- ============================================
-- 9. INSERTS (KEPT COMMENTEDuseruser)
-- ============================================


-- Seed role
INSERT INTO role (role_name, role_description) VALUES
('Admin', 'Administrative access'),
('Project_pi', 'Project investigator'),
('Study_pi', 'Study investigator'),
('Participant', 'Participant in study');

-- Seed user
INSERT INTO user (id_user, user_name, user_surname, user_email, user_password, user_position) VALUES
(1, 'root', 'root', 'root@email.com', 'root', 'admin'),
(2, 'Hanna', 'Johannessen', 'hanna.johannessen@studmed.uio.no', 'root', 'PhD student'),
(3, 'Sinan', 'Umu', 's.u.umu@medisin.uio.no', 'root', 'Researcher'),
(4, 'Diana', 'Domanska', 'dianadom@uio.no', 'root', 'Researcher');