CREATE DATABASE ARUTMS ;

USE ARUTMS;
CREATE TABLE users( 
    userid INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('manager','user','driver') NOT NULL
    );
    
    CREATE TABLE vehicles( 
    vehicleid INT AUTO_INCREMENT PRIMARY KEY,
    driverid INT NOT NULL,
    vehiclename VARCHAR(50) NOT NULL,
    type ENUM('ambulance', 'bus','material',) NOT NULL,
    pnumber VARCHAR(50) NOT NULL UNIQUE,
    status ENUM('available','busy','maintenance') DEFAULT 'available',
        FOREIGN KEY(driverid)
        REFERENCES users(userid),
        UNIQUE (driverid),
        UNIQUE (type)
    );
    
    CREATE TABLE services( 
    serviceid INT AUTO_INCREMENT PRIMARY KEY,
    userid INT NOT NULL, 
    vehicleid INT NOT NULL,
    destination VARCHAR(255) NOT NULL,
    purpose VARCHAR(255) NOT NULL,
    status ENUM('assigned','in_progress','user_confirmed','verified','canceled') DEFAULT 'assigned',
    userconfirmedat DATETIME DEFAULT NULL,
        FOREIGN KEY (userid)
        REFERENCES users(userid),
        FOREIGN KEY (vehicleid)
        REFERENCES vehicles(vehicleid)
    )

    ALTER TABLE vehicles
DROP INDEX type;