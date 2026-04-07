-- Schema for RealTSS

CREATE DATABASE IF NOT EXISTS realtss_schemav11;
USE realtss_schemav11;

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
    project_department VARCHAR(255),
    project_organisation VARCHAR(255),
    project_elab VARCHAR(50),
    medinsight_project TINYINT,
    project_description TEXT,
    progress INT DEFAULT 0,
    status VARCHAR(50),
    date_creation DATETIME DEFAULT CURRENT_TIMESTAMP,
    date_modif DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    id_project_pi INT,
    FOREIGN KEY (id_project_pi) REFERENCES user(id_user)
) ENGINE=InnoDB;
