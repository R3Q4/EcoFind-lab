CREATE TABLE accounts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    password TEXT NOT NULL,
    username VARCHAR(20),
    role VARCHAR(20) NOT NULL DEFAULT 'user'
);
ALTER TABLE accounts ADD COLUMN verified BOOLEAN DEFAULT FALSE

ALTER TABLE accounts ADD COLUMN gender VARCHAR(10) DEFAULT 'Male'


CREATE TABLE users(
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    privacy TINYINT NOT NULL,
    donated INT default 0,
    repaired INT default 0,
    resold INT default 0,
    pic VARCHAR(255) DEFAULT NULL,
    username VARCHAR(20) DEFAULT 'Anonymous'
);
 
WHERE username IS NULL OR username = '';
CREATE TABLE enquiries(
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT UNIQUE,
    subject VARCHAR(255) NOT NULL,
    category VARCHAR(100) NOT NULL,
    message TEXT NOT NULL,
    reply TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    replied_at TIMESTAMP NuLL DEFAULT NULL,
    status ENUM('Pending','Resolved', 'Completed','Closed') DEFAULT 'Pending'
)

CREATE TABLE donations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    item_name VARCHAR(255) NOT NULL,
    quantity INT NOT NULL DEFAULT 1,
    donation_center VARCHAR(255),
    donated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)

CREATE TABLE shares (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    img VARCHAR(255),
    shared_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    title VARCHAR(255),
    tag VARCHAR(100) 
)

CREATE TABLE comments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    post_id INT ,
    user_id INT,
    message TEXT,
    commented_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE likes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    post_id INT,
    user_id INT,
    UNIQUE(post_id, user_id)
);
