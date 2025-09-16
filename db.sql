-- Adminer 5.3.0 MySQL 8.0.32 dump

SET NAMES utf8;
SET time_zone = '+00:00';
SET foreign_key_checks = 0;
SET sql_mode = 'NO_AUTO_VALUE_ON_ZERO';

SET NAMES utf8mb4;

DROP TABLE IF EXISTS `classroom`;
CREATE TABLE `classroom` (
  `classroomid` int NOT NULL AUTO_INCREMENT COMMENT 'เลขห้อง',
  `classname` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL COMMENT 'ชื่อห้อง',
  `academic_year` year NOT NULL COMMENT 'ปีการศึกษา',
  `homeroom_teacher` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL COMMENT 'ชื่อครูประจำชั้น',
  PRIMARY KEY (`classroomid`) USING BTREE,
  KEY `idx_classroom_id` (`classroomid`) USING BTREE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ตารางห้องเรียน';

INSERT INTO `classroom` (`classroomid`, `classname`, `academic_year`, `homeroom_teacher`) VALUES
(1,	'ป.1/1',	'2024',	'ครูสมพร'),
(2,	'ป.1/2',	'2024',	'ครูสมชาย'),
(3,	'ป.2/1',	'2024',	'ครูนงนุช'),
(4,	'ป.2/2',	'2024',	'ครูสมศรี'),
(5,	'ป.3/1',	'2024',	'ครูดำรง'),
(6,	'ป.3/2',	'2024',	'ครูสุรชัย'),
(7,	'ป.4/1',	'2024',	'ครูจิตติมา'),
(8,	'ป.4/2',	'2024',	'ครูสมหญิง'),
(9,	'ป.5/1',	'2024',	'ครูมยุรี'),
(10,	'ป.5/2',	'2024',	'ครูภูมิพัฒน์'),
(11,	'ป.6/1',	'2024',	'ครูสุดารัตน์'),
(12,	'ป.6/2',	'2024',	'ครูธนภรณ์'),
(13,	'ม.1/1',	'2024',	'ครูศักดา'),
(14,	'ม.2/1',	'2024',	'ครูวิชาญ'),
(15,	'ม.3/1',	'2024',	'ครูวิไล');

DROP TABLE IF EXISTS `gender`;
CREATE TABLE `gender` (
  `genderid` int NOT NULL AUTO_INCREMENT,
  `gendername` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  PRIMARY KEY (`genderid`) USING BTREE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ตารางเพศ';

INSERT INTO `gender` (`genderid`, `gendername`) VALUES
(1,	'ชาย'),
(2,	'หญิง');

DROP TABLE IF EXISTS `gradelevel`;
CREATE TABLE `gradelevel` (
  `gradelevelid` int NOT NULL AUTO_INCREMENT,
  `levelname` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  PRIMARY KEY (`gradelevelid`) USING BTREE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ตารางระดับชั้น';

INSERT INTO `gradelevel` (`gradelevelid`, `levelname`) VALUES
(1,	'ป.1'),
(2,	'ป.2'),
(3,	'ป.3'),
(4,	'ป.4'),
(5,	'ป.5'),
(6,	'ป.6'),
(7,	'ม.1'),
(8,	'ม.2'),
(9,	'ม.3');

DROP TABLE IF EXISTS `prefix`;
CREATE TABLE `prefix` (
  `prefixid` int NOT NULL AUTO_INCREMENT,
  `prefixname` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  PRIMARY KEY (`prefixid`) USING BTREE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ตารางคำนำหน้าชื่อ';

INSERT INTO `prefix` (`prefixid`, `prefixname`) VALUES
(1,	'ด.ช.'),
(2,	'ด.ญ.'),
(3,	'นาย'),
(4,	'นางสาว');

DROP TABLE IF EXISTS `student`;
CREATE TABLE `student` (
  `studentid` int NOT NULL AUTO_INCREMENT COMMENT 'เลขประจำตัวนักเรียน',
  `prefixid` int DEFAULT NULL COMMENT 'คำนำหน้าชื่อ',
  `firstname` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL COMMENT 'ชื่อนักเรียน',
  `lastname` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL COMMENT 'นามสกุลนักเรียน',
  `genderid` int DEFAULT NULL COMMENT 'เพศ',
  `birthdate` date NOT NULL COMMENT 'วันเกิดนักเรียน',
  `gradelevelid` int DEFAULT NULL COMMENT 'ระดับชั้นนักเรียน',
  PRIMARY KEY (`studentid`) USING BTREE,
  KEY `prefixid` (`prefixid`) USING BTREE,
  KEY `genderid` (`genderid`) USING BTREE,
  KEY `gradelevelid` (`gradelevelid`) USING BTREE,
  KEY `idx_student_id` (`studentid`) USING BTREE,
  CONSTRAINT `student_ibfk_1` FOREIGN KEY (`prefixid`) REFERENCES `prefix` (`prefixid`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `student_ibfk_2` FOREIGN KEY (`genderid`) REFERENCES `gender` (`genderid`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `student_ibfk_3` FOREIGN KEY (`gradelevelid`) REFERENCES `gradelevel` (`gradelevelid`) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ตารางนักเรียน';

INSERT INTO `student` (`studentid`, `prefixid`, `firstname`, `lastname`, `genderid`, `birthdate`, `gradelevelid`) VALUES
(1,	1,	'สมชาย',	'ใจดี',	1,	'2017-05-15',	1),
(2,	2,	'สมหญิง',	'ใจงาม',	2,	'2017-03-22',	1),
(3,	1,	'วิทยา',	'แสนดี',	1,	'2016-07-10',	2),
(4,	2,	'นงนุช',	'ดีใจ',	2,	'2016-01-25',	2),
(5,	1,	'สมศักดิ์',	'เยี่ยมยอด',	1,	'2015-12-15',	3),
(6,	2,	'นรีรัตน์',	'งามดี',	2,	'2015-02-14',	3),
(7,	1,	'ดำรง',	'รักษ์ดี',	1,	'2014-09-20',	4),
(8,	2,	'มยุรี',	'รักงาม',	2,	'2014-06-10',	4),
(9,	1,	'สุรชัย',	'มั่นคง',	1,	'2013-11-05',	5),
(10,	2,	'จิตติมา',	'ใจเย็น',	2,	'2013-03-18',	5),
(11,	1,	'ชัชชัย',	'รุ่งเรือง',	1,	'2012-04-25',	6),
(12,	2,	'สมหญิง',	'รุ่งโรจน์',	2,	'2012-02-10',	6),
(13,	1,	'ภูมิพัฒน์',	'ยอดเยี่ยม',	1,	'2011-06-30',	7),
(14,	2,	'สมจิต',	'ดีงาม',	2,	'2010-05-20',	8),
(15,	1,	'วีระ',	'มั่นดี',	1,	'2009-08-05',	9),
(16,	2,	'วิไล',	'สวยดี',	2,	'2009-07-25',	9),
(17,	1,	'วิชาญ',	'เก่งดี',	1,	'2011-10-15',	7),
(18,	2,	'สุดารัตน์',	'ดีใจ',	2,	'2010-09-10',	8),
(19,	1,	'ศักดา',	'ดีเด่น',	1,	'2012-11-25',	6),
(20,	2,	'ธนภรณ์',	'เก่งงาม',	2,	'2011-12-05',	7);

DROP TABLE IF EXISTS `student_classroom`;
CREATE TABLE `student_classroom` (
  `student_classroom_id` int NOT NULL AUTO_INCREMENT COMMENT 'รหัสนักเรียนในห้อง',
  `studentid` int NOT NULL COMMENT 'รหัสนักเรียน',
  `classroomid` int NOT NULL COMMENT 'รหัสห้องเรียน',
  PRIMARY KEY (`student_classroom_id`) USING BTREE,
  KEY `studentid` (`studentid`) USING BTREE,
  KEY `classroomid` (`classroomid`) USING BTREE,
  KEY `idx_student_classroom_id` (`student_classroom_id`) USING BTREE,
  CONSTRAINT `student_classroom_ibfk_1` FOREIGN KEY (`studentid`) REFERENCES `student` (`studentid`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `student_classroom_ibfk_2` FOREIGN KEY (`classroomid`) REFERENCES `classroom` (`classroomid`) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ตารางเก็บนักเรียนในห้องเรียน';

INSERT INTO `student_classroom` (`student_classroom_id`, `studentid`, `classroomid`) VALUES
(1,	1,	1),
(2,	2,	1),
(3,	3,	2),
(4,	4,	2),
(5,	5,	3),
(6,	6,	3),
(7,	7,	4),
(8,	8,	4),
(9,	9,	5),
(10,	10,	5),
(11,	11,	6),
(12,	12,	6);

-- 2025-09-14 10:08:09 UTC