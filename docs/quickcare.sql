-- phpMyAdmin SQL Dump
-- version 5.2.3
-- https://www.phpmyadmin.net/
--
-- Host: localhost:3306
-- Generation Time: Nov 29, 2026 at 02:29 PM
-- Server version: 8.4.3
-- PHP Version: 8.3.36

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `quickcare`
--

-- --------------------------------------------------------

--
-- Table structure for table `appointments`
--

CREATE TABLE `appointments` (
  `id` bigint UNSIGNED NOT NULL,
  `user_id` bigint UNSIGNED NOT NULL,
  `department_id` bigint UNSIGNED NOT NULL,
  `doctor_id` bigint UNSIGNED DEFAULT NULL,
  `appointment_date` date NOT NULL,
  `complaint` text COLLATE utf8mb4_unicode_ci,
  `priority` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'routine',
  `status` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'pending',
  `staff_note` text COLLATE utf8mb4_unicode_ci,
  `queue_number` int UNSIGNED DEFAULT NULL,
  `called_at` timestamp NULL DEFAULT NULL,
  `skip_count` tinyint UNSIGNED NOT NULL DEFAULT '0',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `appointments`
--

INSERT INTO `appointments` (`id`, `user_id`, `department_id`, `doctor_id`, `appointment_date`, `complaint`, `priority`, `status`, `staff_note`, `queue_number`, `called_at`, `skip_count`, `created_at`, `updated_at`) VALUES
(1, 2, 1, 1, '2026-11-22', 'Cough', 'urgent', 'confirmed', 'No.1', 2, NULL, 1, '2026-11-21 09:32:47', '2026-11-21 09:45:04'),
(2, 3, 1, NULL, '2026-11-21', 'demam dan batuk', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(3, 3, 2, NULL, '2026-11-22', 'kulit gatal', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(4, 3, 3, NULL, '2026-11-23', 'sakit gigi', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(5, 12, 2, NULL, '2026-11-21', 'kulit gatal', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(6, 12, 3, NULL, '2026-11-22', 'sakit gigi', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(7, 12, 4, NULL, '2026-11-23', 'mata merah', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(8, 102, 3, NULL, '2026-11-21', 'sakit gigi', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(9, 102, 4, NULL, '2026-11-22', 'mata merah', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(10, 102, 5, NULL, '2026-11-23', 'kontrol kehamilan', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(11, 13, 4, NULL, '2026-11-21', 'mata merah', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(12, 13, 5, NULL, '2026-11-22', 'kontrol kehamilan', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(13, 13, 1, NULL, '2026-11-23', 'pusing', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(14, 14, 5, NULL, '2026-11-21', 'kontrol kehamilan', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(15, 14, 1, NULL, '2026-11-22', 'pusing', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(16, 14, 2, NULL, '2026-11-23', 'demam dan batuk', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(17, 15, 1, NULL, '2026-11-21', 'pusing', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(18, 15, 2, NULL, '2026-11-22', 'demam dan batuk', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(19, 15, 3, NULL, '2026-11-23', 'kulit gatal', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(20, 16, 2, NULL, '2026-11-21', 'demam dan batuk', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(21, 16, 3, NULL, '2026-11-22', 'kulit gatal', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(22, 16, 4, NULL, '2026-11-23', 'sakit gigi', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(23, 17, 3, NULL, '2026-11-21', 'kulit gatal', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(24, 17, 4, NULL, '2026-11-22', 'sakit gigi', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(25, 17, 5, NULL, '2026-11-23', 'mata merah', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(26, 18, 4, NULL, '2026-11-21', 'sakit gigi', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(27, 18, 5, NULL, '2026-11-22', 'mata merah', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(28, 18, 1, NULL, '2026-11-23', 'kontrol kehamilan', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(29, 19, 5, NULL, '2026-11-21', 'mata merah', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(30, 19, 1, NULL, '2026-11-22', 'kontrol kehamilan', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(31, 19, 2, NULL, '2026-11-23', 'pusing', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(32, 20, 1, NULL, '2026-11-21', 'kontrol kehamilan', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(33, 20, 2, NULL, '2026-11-22', 'pusing', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(34, 20, 3, NULL, '2026-11-23', 'demam dan batuk', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(35, 21, 2, NULL, '2026-11-21', 'pusing', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(36, 21, 3, NULL, '2026-11-22', 'demam dan batuk', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(37, 21, 4, NULL, '2026-11-23', 'kulit gatal', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(38, 4, 3, NULL, '2026-11-21', 'demam dan batuk', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(39, 4, 4, NULL, '2026-11-22', 'kulit gatal', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(40, 4, 5, NULL, '2026-11-23', 'sakit gigi', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(41, 22, 4, NULL, '2026-11-21', 'kulit gatal', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(42, 22, 5, NULL, '2026-11-22', 'sakit gigi', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(43, 22, 1, NULL, '2026-11-23', 'mata merah', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(44, 23, 5, NULL, '2026-11-21', 'sakit gigi', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(45, 23, 1, NULL, '2026-11-22', 'mata merah', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(46, 23, 2, NULL, '2026-11-23', 'kontrol kehamilan', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(47, 24, 1, NULL, '2026-11-21', 'mata merah', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(48, 24, 2, NULL, '2026-11-22', 'kontrol kehamilan', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(49, 24, 3, NULL, '2026-11-23', 'pusing', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(50, 25, 2, NULL, '2026-11-21', 'kontrol kehamilan', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(51, 25, 3, NULL, '2026-11-22', 'pusing', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(52, 25, 4, NULL, '2026-11-23', 'demam dan batuk', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(53, 26, 3, NULL, '2026-11-21', 'pusing', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(54, 26, 4, NULL, '2026-11-22', 'demam dan batuk', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(55, 26, 5, NULL, '2026-11-23', 'kulit gatal', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(56, 27, 4, NULL, '2026-11-21', 'demam dan batuk', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(57, 27, 5, NULL, '2026-11-22', 'kulit gatal', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(58, 27, 1, NULL, '2026-11-23', 'sakit gigi', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(59, 28, 5, NULL, '2026-11-21', 'kulit gatal', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(60, 28, 1, NULL, '2026-11-22', 'sakit gigi', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(61, 28, 2, NULL, '2026-11-23', 'mata merah', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(62, 29, 1, NULL, '2026-11-21', 'sakit gigi', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(63, 29, 2, NULL, '2026-11-22', 'mata merah', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(64, 29, 3, NULL, '2026-11-23', 'kontrol kehamilan', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(65, 30, 2, NULL, '2026-11-21', 'mata merah', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(66, 30, 3, NULL, '2026-11-22', 'kontrol kehamilan', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(67, 30, 4, NULL, '2026-11-23', 'pusing', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(68, 31, 3, NULL, '2026-11-21', 'kontrol kehamilan', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(69, 31, 4, NULL, '2026-11-22', 'pusing', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(70, 31, 5, NULL, '2026-11-23', 'demam dan batuk', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(71, 5, 4, NULL, '2026-11-21', 'pusing', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(72, 5, 5, NULL, '2026-11-22', 'demam dan batuk', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(73, 5, 1, NULL, '2026-11-23', 'kulit gatal', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(74, 32, 5, NULL, '2026-11-21', 'demam dan batuk', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(75, 32, 1, NULL, '2026-11-22', 'kulit gatal', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(76, 32, 2, NULL, '2026-11-23', 'sakit gigi', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(77, 33, 1, NULL, '2026-11-21', 'kulit gatal', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(78, 33, 2, NULL, '2026-11-22', 'sakit gigi', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(79, 33, 3, NULL, '2026-11-23', 'mata merah', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(80, 34, 2, NULL, '2026-11-21', 'sakit gigi', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(81, 34, 3, NULL, '2026-11-22', 'mata merah', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(82, 34, 4, NULL, '2026-11-23', 'kontrol kehamilan', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(83, 35, 3, NULL, '2026-11-21', 'mata merah', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(84, 35, 4, NULL, '2026-11-22', 'kontrol kehamilan', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(85, 35, 5, NULL, '2026-11-23', 'pusing', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(86, 36, 4, NULL, '2026-11-21', 'kontrol kehamilan', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(87, 36, 5, NULL, '2026-11-22', 'pusing', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(88, 36, 1, NULL, '2026-11-23', 'demam dan batuk', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(89, 37, 5, NULL, '2026-11-21', 'pusing', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(90, 37, 1, NULL, '2026-11-22', 'demam dan batuk', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(91, 37, 2, NULL, '2026-11-23', 'kulit gatal', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(92, 38, 1, NULL, '2026-11-21', 'demam dan batuk', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(93, 38, 2, NULL, '2026-11-22', 'kulit gatal', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(94, 38, 3, NULL, '2026-11-23', 'sakit gigi', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(95, 39, 2, NULL, '2026-11-21', 'kulit gatal', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(96, 39, 3, NULL, '2026-11-22', 'sakit gigi', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(97, 39, 4, NULL, '2026-11-23', 'mata merah', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(98, 40, 3, NULL, '2026-11-21', 'sakit gigi', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(99, 40, 4, NULL, '2026-11-22', 'mata merah', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(100, 40, 5, NULL, '2026-11-23', 'kontrol kehamilan', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(101, 41, 4, NULL, '2026-11-21', 'mata merah', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(102, 41, 5, NULL, '2026-11-22', 'kontrol kehamilan', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(103, 41, 1, NULL, '2026-11-23', 'pusing', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(104, 6, 5, NULL, '2026-11-21', 'kontrol kehamilan', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(105, 6, 1, NULL, '2026-11-22', 'pusing', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(106, 6, 2, NULL, '2026-11-23', 'demam dan batuk', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(107, 42, 1, NULL, '2026-11-21', 'pusing', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(108, 42, 2, NULL, '2026-11-22', 'demam dan batuk', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(109, 42, 3, NULL, '2026-11-23', 'kulit gatal', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(110, 43, 2, NULL, '2026-11-21', 'demam dan batuk', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(111, 43, 3, NULL, '2026-11-22', 'kulit gatal', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(112, 43, 4, NULL, '2026-11-23', 'sakit gigi', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(113, 44, 3, NULL, '2026-11-21', 'kulit gatal', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(114, 44, 4, NULL, '2026-11-22', 'sakit gigi', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(115, 44, 5, NULL, '2026-11-23', 'mata merah', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(116, 45, 4, NULL, '2026-11-21', 'sakit gigi', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(117, 45, 5, NULL, '2026-11-22', 'mata merah', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(118, 45, 1, NULL, '2026-11-23', 'kontrol kehamilan', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(119, 46, 5, NULL, '2026-11-21', 'mata merah', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(120, 46, 1, NULL, '2026-11-22', 'kontrol kehamilan', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(121, 46, 2, NULL, '2026-11-23', 'pusing', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(122, 47, 1, NULL, '2026-11-21', 'kontrol kehamilan', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(123, 47, 2, NULL, '2026-11-22', 'pusing', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(124, 47, 3, NULL, '2026-11-23', 'demam dan batuk', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(125, 48, 2, NULL, '2026-11-21', 'pusing', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(126, 48, 3, NULL, '2026-11-22', 'demam dan batuk', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(127, 48, 4, NULL, '2026-11-23', 'kulit gatal', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(128, 49, 3, NULL, '2026-11-21', 'demam dan batuk', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(129, 49, 4, NULL, '2026-11-22', 'kulit gatal', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(130, 49, 5, NULL, '2026-11-23', 'sakit gigi', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(131, 50, 4, NULL, '2026-11-21', 'kulit gatal', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(132, 50, 5, NULL, '2026-11-22', 'sakit gigi', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(133, 50, 1, NULL, '2026-11-23', 'mata merah', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(134, 51, 5, NULL, '2026-11-21', 'sakit gigi', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(135, 51, 1, NULL, '2026-11-22', 'mata merah', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(136, 51, 2, NULL, '2026-11-23', 'kontrol kehamilan', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(137, 7, 1, NULL, '2026-11-21', 'mata merah', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(138, 7, 2, NULL, '2026-11-22', 'kontrol kehamilan', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(139, 7, 3, NULL, '2026-11-23', 'pusing', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(140, 52, 2, NULL, '2026-11-21', 'kontrol kehamilan', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(141, 52, 3, NULL, '2026-11-22', 'pusing', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(142, 52, 4, NULL, '2026-11-23', 'demam dan batuk', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(143, 53, 3, NULL, '2026-11-21', 'pusing', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(144, 53, 4, NULL, '2026-11-22', 'demam dan batuk', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(145, 53, 5, NULL, '2026-11-23', 'kulit gatal', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(146, 54, 4, NULL, '2026-11-21', 'demam dan batuk', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(147, 54, 5, NULL, '2026-11-22', 'kulit gatal', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(148, 54, 1, NULL, '2026-11-23', 'sakit gigi', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(149, 55, 5, NULL, '2026-11-21', 'kulit gatal', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(150, 55, 1, NULL, '2026-11-22', 'sakit gigi', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(151, 55, 2, NULL, '2026-11-23', 'mata merah', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(152, 56, 1, NULL, '2026-11-21', 'sakit gigi', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(153, 56, 2, NULL, '2026-11-22', 'mata merah', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(154, 56, 3, NULL, '2026-11-23', 'kontrol kehamilan', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(155, 57, 2, NULL, '2026-11-21', 'mata merah', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(156, 57, 3, NULL, '2026-11-22', 'kontrol kehamilan', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(157, 57, 4, NULL, '2026-11-23', 'pusing', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(158, 58, 3, NULL, '2026-11-21', 'kontrol kehamilan', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(159, 58, 4, NULL, '2026-11-22', 'pusing', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(160, 58, 5, NULL, '2026-11-23', 'demam dan batuk', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(161, 59, 4, NULL, '2026-11-21', 'pusing', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(162, 59, 5, NULL, '2026-11-22', 'demam dan batuk', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(163, 59, 1, NULL, '2026-11-23', 'kulit gatal', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(164, 60, 5, NULL, '2026-11-21', 'demam dan batuk', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(165, 60, 1, NULL, '2026-11-22', 'kulit gatal', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(166, 60, 2, NULL, '2026-11-23', 'sakit gigi', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(167, 61, 1, NULL, '2026-11-21', 'kulit gatal', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(168, 61, 2, NULL, '2026-11-22', 'sakit gigi', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(169, 61, 3, NULL, '2026-11-23', 'mata merah', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(170, 8, 2, NULL, '2026-11-21', 'sakit gigi', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(171, 8, 3, NULL, '2026-11-22', 'mata merah', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(172, 8, 4, NULL, '2026-11-23', 'kontrol kehamilan', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(173, 62, 3, NULL, '2026-11-21', 'mata merah', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(174, 62, 4, NULL, '2026-11-22', 'kontrol kehamilan', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(175, 62, 5, NULL, '2026-11-23', 'pusing', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(176, 63, 4, NULL, '2026-11-21', 'kontrol kehamilan', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(177, 63, 5, NULL, '2026-11-22', 'pusing', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(178, 63, 1, NULL, '2026-11-23', 'demam dan batuk', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(179, 64, 5, NULL, '2026-11-21', 'pusing', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(180, 64, 1, NULL, '2026-11-22', 'demam dan batuk', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(181, 64, 2, NULL, '2026-11-23', 'kulit gatal', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(182, 65, 1, NULL, '2026-11-21', 'demam dan batuk', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(183, 65, 2, NULL, '2026-11-22', 'kulit gatal', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(184, 65, 3, NULL, '2026-11-23', 'sakit gigi', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(185, 66, 2, NULL, '2026-11-21', 'kulit gatal', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(186, 66, 3, NULL, '2026-11-22', 'sakit gigi', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(187, 66, 4, NULL, '2026-11-23', 'mata merah', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(188, 67, 3, NULL, '2026-11-21', 'sakit gigi', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(189, 67, 4, NULL, '2026-11-22', 'mata merah', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(190, 67, 5, NULL, '2026-11-23', 'kontrol kehamilan', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(191, 68, 4, NULL, '2026-11-21', 'mata merah', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(192, 68, 5, NULL, '2026-11-22', 'kontrol kehamilan', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(193, 68, 1, NULL, '2026-11-23', 'pusing', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(194, 69, 5, NULL, '2026-11-21', 'kontrol kehamilan', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(195, 69, 1, NULL, '2026-11-22', 'pusing', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(196, 69, 2, NULL, '2026-11-23', 'demam dan batuk', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(197, 70, 1, NULL, '2026-11-21', 'pusing', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(198, 70, 2, NULL, '2026-11-22', 'demam dan batuk', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(199, 70, 3, NULL, '2026-11-23', 'kulit gatal', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(200, 71, 2, NULL, '2026-11-21', 'demam dan batuk', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(201, 71, 3, NULL, '2026-11-22', 'kulit gatal', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(202, 71, 4, NULL, '2026-11-23', 'sakit gigi', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(203, 9, 3, NULL, '2026-11-21', 'kulit gatal', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(204, 9, 4, NULL, '2026-11-22', 'sakit gigi', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(205, 9, 5, NULL, '2026-11-23', 'mata merah', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(206, 72, 4, NULL, '2026-11-21', 'sakit gigi', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(207, 72, 5, NULL, '2026-11-22', 'mata merah', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(208, 72, 1, NULL, '2026-11-23', 'kontrol kehamilan', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(209, 73, 5, NULL, '2026-11-21', 'mata merah', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(210, 73, 1, NULL, '2026-11-22', 'kontrol kehamilan', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(211, 73, 2, NULL, '2026-11-23', 'pusing', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(212, 74, 1, NULL, '2026-11-21', 'kontrol kehamilan', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(213, 74, 2, NULL, '2026-11-22', 'pusing', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(214, 74, 3, NULL, '2026-11-23', 'demam dan batuk', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(215, 75, 2, NULL, '2026-11-21', 'pusing', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(216, 75, 3, NULL, '2026-11-22', 'demam dan batuk', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(217, 75, 4, NULL, '2026-11-23', 'kulit gatal', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(218, 76, 3, NULL, '2026-11-21', 'demam dan batuk', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(219, 76, 4, NULL, '2026-11-22', 'kulit gatal', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(220, 76, 5, NULL, '2026-11-23', 'sakit gigi', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(221, 77, 4, NULL, '2026-11-21', 'kulit gatal', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(222, 77, 5, NULL, '2026-11-22', 'sakit gigi', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(223, 77, 1, NULL, '2026-11-23', 'mata merah', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(224, 78, 5, NULL, '2026-11-21', 'sakit gigi', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(225, 78, 1, NULL, '2026-11-22', 'mata merah', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(226, 78, 2, NULL, '2026-11-23', 'kontrol kehamilan', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(227, 79, 1, NULL, '2026-11-21', 'mata merah', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(228, 79, 2, NULL, '2026-11-22', 'kontrol kehamilan', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(229, 79, 3, NULL, '2026-11-23', 'pusing', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(230, 80, 2, NULL, '2026-11-21', 'kontrol kehamilan', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(231, 80, 3, NULL, '2026-11-22', 'pusing', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(232, 80, 4, NULL, '2026-11-23', 'demam dan batuk', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(233, 81, 3, NULL, '2026-11-21', 'pusing', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(234, 81, 4, NULL, '2026-11-22', 'demam dan batuk', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(235, 81, 5, NULL, '2026-11-23', 'kulit gatal', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(236, 10, 4, NULL, '2026-11-21', 'demam dan batuk', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(237, 10, 5, NULL, '2026-11-22', 'kulit gatal', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(238, 10, 1, NULL, '2026-11-23', 'sakit gigi', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(239, 82, 5, NULL, '2026-11-21', 'kulit gatal', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(240, 82, 1, NULL, '2026-11-22', 'sakit gigi', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(241, 82, 2, NULL, '2026-11-23', 'mata merah', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(242, 83, 1, NULL, '2026-11-21', 'sakit gigi', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(243, 83, 2, NULL, '2026-11-22', 'mata merah', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(244, 83, 3, NULL, '2026-11-23', 'kontrol kehamilan', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(245, 84, 2, NULL, '2026-11-21', 'mata merah', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(246, 84, 3, NULL, '2026-11-22', 'kontrol kehamilan', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(247, 84, 4, NULL, '2026-11-23', 'pusing', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(248, 85, 3, NULL, '2026-11-21', 'kontrol kehamilan', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(249, 85, 4, NULL, '2026-11-22', 'pusing', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(250, 85, 5, NULL, '2026-11-23', 'demam dan batuk', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(251, 86, 4, NULL, '2026-11-21', 'pusing', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(252, 86, 5, NULL, '2026-11-22', 'demam dan batuk', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(253, 86, 1, NULL, '2026-11-23', 'kulit gatal', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(254, 87, 5, NULL, '2026-11-21', 'demam dan batuk', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(255, 87, 1, NULL, '2026-11-22', 'kulit gatal', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(256, 87, 2, NULL, '2026-11-23', 'sakit gigi', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(257, 88, 1, NULL, '2026-11-21', 'kulit gatal', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(258, 88, 2, NULL, '2026-11-22', 'sakit gigi', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(259, 88, 3, NULL, '2026-11-23', 'mata merah', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(260, 89, 2, NULL, '2026-11-21', 'sakit gigi', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(261, 89, 3, NULL, '2026-11-22', 'mata merah', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(262, 89, 4, NULL, '2026-11-23', 'kontrol kehamilan', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(263, 90, 3, NULL, '2026-11-21', 'mata merah', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(264, 90, 4, NULL, '2026-11-22', 'kontrol kehamilan', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(265, 90, 5, NULL, '2026-11-23', 'pusing', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(266, 91, 4, NULL, '2026-11-21', 'kontrol kehamilan', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(267, 91, 5, NULL, '2026-11-22', 'pusing', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(268, 91, 1, NULL, '2026-11-23', 'demam dan batuk', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(269, 11, 5, NULL, '2026-11-21', 'pusing', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(270, 11, 1, NULL, '2026-11-22', 'demam dan batuk', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(271, 11, 2, NULL, '2026-11-23', 'kulit gatal', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(272, 92, 1, NULL, '2026-11-21', 'demam dan batuk', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(273, 92, 2, NULL, '2026-11-22', 'kulit gatal', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(274, 92, 3, NULL, '2026-11-23', 'sakit gigi', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(275, 93, 2, NULL, '2026-11-21', 'kulit gatal', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(276, 93, 3, NULL, '2026-11-22', 'sakit gigi', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(277, 93, 4, NULL, '2026-11-23', 'mata merah', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(278, 94, 3, NULL, '2026-11-21', 'sakit gigi', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(279, 94, 4, NULL, '2026-11-22', 'mata merah', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(280, 94, 5, NULL, '2026-11-23', 'kontrol kehamilan', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(281, 95, 4, NULL, '2026-11-21', 'mata merah', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(282, 95, 5, NULL, '2026-11-22', 'kontrol kehamilan', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(283, 95, 1, NULL, '2026-11-23', 'pusing', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(284, 96, 5, NULL, '2026-11-21', 'kontrol kehamilan', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(285, 96, 1, NULL, '2026-11-22', 'pusing', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(286, 96, 2, NULL, '2026-11-23', 'demam dan batuk', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(287, 97, 1, NULL, '2026-11-21', 'pusing', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(288, 97, 2, NULL, '2026-11-22', 'demam dan batuk', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(289, 97, 3, NULL, '2026-11-23', 'kulit gatal', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(290, 98, 2, NULL, '2026-11-21', 'demam dan batuk', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(291, 98, 3, NULL, '2026-11-22', 'kulit gatal', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(292, 98, 4, NULL, '2026-11-23', 'sakit gigi', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(293, 99, 3, NULL, '2026-11-21', 'kulit gatal', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(294, 99, 4, NULL, '2026-11-22', 'sakit gigi', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(295, 99, 5, NULL, '2026-11-23', 'mata merah', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(296, 100, 4, NULL, '2026-11-21', 'sakit gigi', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(297, 100, 5, NULL, '2026-11-22', 'mata merah', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(298, 100, 1, NULL, '2026-11-23', 'kontrol kehamilan', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(299, 101, 5, NULL, '2026-11-21', 'mata merah', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(300, 101, 1, NULL, '2026-11-22', 'kontrol kehamilan', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(301, 101, 2, NULL, '2026-11-23', 'pusing', 'routine', 'pending', NULL, NULL, NULL, 0, '2026-11-21 09:46:37', '2026-11-21 09:46:37');

-- --------------------------------------------------------

--
-- Table structure for table `cache`
--

CREATE TABLE `cache` (
  `key` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `value` mediumtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `expiration` bigint NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `cache_locks`
--

CREATE TABLE `cache_locks` (
  `key` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `owner` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `expiration` bigint NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `departments`
--

CREATE TABLE `departments` (
  `id` bigint UNSIGNED NOT NULL,
  `hospital_id` bigint UNSIGNED NOT NULL,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` text COLLATE utf8mb4_unicode_ci,
  `common_conditions` text COLLATE utf8mb4_unicode_ci,
  `keywords` text COLLATE utf8mb4_unicode_ci,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `departments`
--

INSERT INTO `departments` (`id`, `hospital_id`, `name`, `description`, `common_conditions`, `keywords`, `created_at`, `updated_at`) VALUES
(1, 1, 'General Medicine', 'General check-ups and first consultation for common health complaints.', 'Fever, cough, cold, headache, fatigue, stomach ache, general check-up', 'fever,cough,cold,flu,headache,tired,fatigue,stomach,nausea,check-up,demam,batuk,pilek,pusing,mual', '2026-11-21 09:31:07', '2026-11-21 09:31:07'),
(2, 1, 'Dermatology', 'Skin, hair and nail problems.', 'Rash, itching, acne, eczema, skin allergy, fungal infection, hair loss', 'skin,rash,itch,itchy,acne,eczema,allergy,fungus,hair loss,gatal,ruam,jerawat,kulit', '2026-11-21 09:31:07', '2026-11-21 09:31:07'),
(3, 2, 'Dental Clinic', 'Teeth and gum care.', 'Toothache, cavities, swollen gums, tooth extraction, dental cleaning', 'tooth,teeth,gum,toothache,cavity,dental,mouth,gigi,sakit gigi,gusi', '2026-11-21 09:31:07', '2026-11-21 09:31:07'),
(4, 3, 'Eye Clinic', 'Eye examination and treatment.', 'Blurred vision, red eye, eye pain, dry eyes, glasses check', 'eye,vision,blurry,red eye,glasses,sight,mata,buram,perih,kacamata', '2026-11-21 09:31:07', '2026-11-21 09:31:07'),
(5, 4, 'Maternal & Child Health', 'Care for pregnant women, mothers and young children.', 'Pregnancy check-up, child immunization, child growth, child fever', 'pregnant,pregnancy,baby,child,infant,immunization,vaccine,hamil,bayi,anak,imunisasi', '2026-11-21 09:31:07', '2026-11-21 09:31:07');

-- --------------------------------------------------------

--
-- Table structure for table `doctors`
--

CREATE TABLE `doctors` (
  `id` bigint UNSIGNED NOT NULL,
  `department_id` bigint UNSIGNED NOT NULL,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `specialization` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `photo_url` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `doctors`
--

INSERT INTO `doctors` (`id`, `department_id`, `name`, `specialization`, `photo_url`, `is_active`, `created_at`, `updated_at`) VALUES
(1, 1, 'dr. Rina Wulandari', 'General Practitioner', NULL, 1, '2026-11-21 09:31:07', '2026-11-21 09:31:07'),
(2, 2, 'dr. Bayu Pratama', 'Dermatologist', NULL, 1, '2026-11-21 09:31:07', '2026-11-21 09:31:07'),
(3, 3, 'drg. Maya Lestari', 'Dentist', NULL, 1, '2026-11-21 09:31:07', '2026-11-21 09:31:07'),
(4, 4, 'dr. Hendra Kusuma', 'Ophthalmologist', NULL, 1, '2026-11-21 09:31:07', '2026-11-21 09:31:07'),
(5, 5, 'dr. Siti Aminah', 'Obstetrician', NULL, 1, '2026-11-21 09:31:07', '2026-11-21 09:31:07');

-- --------------------------------------------------------

--
-- Table structure for table `doctor_leaves`
--

CREATE TABLE `doctor_leaves` (
  `id` bigint UNSIGNED NOT NULL,
  `doctor_id` bigint UNSIGNED NOT NULL,
  `leave_date` date NOT NULL,
  `reason` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `doctor_leaves`
--

INSERT INTO `doctor_leaves` (`id`, `doctor_id`, `leave_date`, `reason`, `created_at`, `updated_at`) VALUES
(1, 2, '2026-11-22', 'Medical conference', '2026-11-21 09:31:07', '2026-11-21 09:31:07'),
(2, 5, '2026-11-22', 'Annual leave', '2026-11-21 09:31:07', '2026-11-21 09:31:07');

-- --------------------------------------------------------

--
-- Table structure for table `failed_jobs`
--

CREATE TABLE `failed_jobs` (
  `id` bigint UNSIGNED NOT NULL,
  `uuid` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `connection` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `queue` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `payload` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `exception` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `failed_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `hospitals`
--

CREATE TABLE `hospitals` (
  `id` bigint UNSIGNED NOT NULL,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `type` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'general_hospital',
  `address` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `city` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `image_url` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `hospitals`
--

INSERT INTO `hospitals` (`id`, `name`, `type`, `address`, `city`, `image_url`, `is_active`, `created_at`, `updated_at`) VALUES
(1, 'Sample General Hospital', 'general_hospital', 'Jl. Contoh No. 1', 'Yogyakarta', NULL, 1, '2026-11-21 09:31:07', '2026-11-21 09:31:07'),
(2, 'Sample Dental Hospital', 'dental_hospital', 'Jl. Contoh No. 2', 'Sleman', NULL, 1, '2026-11-21 09:31:07', '2026-11-21 09:31:07'),
(3, 'Sample Eye Hospital', 'eye_hospital', 'Jl. Contoh No. 3', 'Bantul', NULL, 1, '2026-11-21 09:31:07', '2026-11-21 09:31:07'),
(4, 'Sample Mother & Child Hospital', 'maternal_child_hospital', 'Jl. Contoh No. 4', 'Yogyakarta', NULL, 1, '2026-11-21 09:31:07', '2026-11-21 09:31:07');

-- --------------------------------------------------------

--
-- Table structure for table `jobs`
--

CREATE TABLE `jobs` (
  `id` bigint UNSIGNED NOT NULL,
  `queue` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `payload` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `attempts` smallint UNSIGNED NOT NULL,
  `reserved_at` int UNSIGNED DEFAULT NULL,
  `available_at` int UNSIGNED NOT NULL,
  `created_at` int UNSIGNED NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `job_batches`
--

CREATE TABLE `job_batches` (
  `id` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `total_jobs` int NOT NULL,
  `pending_jobs` int NOT NULL,
  `failed_jobs` int NOT NULL,
  `failed_job_ids` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `options` mediumtext COLLATE utf8mb4_unicode_ci,
  `cancelled_at` int DEFAULT NULL,
  `created_at` int NOT NULL,
  `finished_at` int DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `migrations`
--

CREATE TABLE `migrations` (
  `id` int UNSIGNED NOT NULL,
  `migration` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `batch` int NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `migrations`
--

INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES
(1, '0001_01_01_000000_create_users_table', 1),
(2, '0001_01_01_000001_create_cache_table', 1),
(3, '0001_01_01_000002_create_jobs_table', 1),
(4, '2026_11_15_103757_add_role_to_users_table', 1),
(5, '2026_11_15_105811_create_hospitals_table', 1),
(6, '2026_11_15_110111_create_departments_table', 1),
(7, '2026_11_15_110235_create_doctors_table', 1),
(8, '2026_11_16_023432_create_personal_access_tokens_table', 1),
(9, '2026_11_18_053325_create_appointments_table', 1),
(10, '2026_11_19_150000_create_user_notifications_table', 1),
(11, '2026_11_21_160000_create_doctor_leaves_table', 1);

-- --------------------------------------------------------

--
-- Table structure for table `password_reset_tokens`
--

CREATE TABLE `password_reset_tokens` (
  `email` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `token` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `personal_access_tokens`
--

CREATE TABLE `personal_access_tokens` (
  `id` bigint UNSIGNED NOT NULL,
  `tokenable_type` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `tokenable_id` bigint UNSIGNED NOT NULL,
  `name` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `token` varchar(64) COLLATE utf8mb4_unicode_ci NOT NULL,
  `abilities` text COLLATE utf8mb4_unicode_ci,
  `last_used_at` timestamp NULL DEFAULT NULL,
  `expires_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `personal_access_tokens`
--

INSERT INTO `personal_access_tokens` (`id`, `tokenable_type`, `tokenable_id`, `name`, `token`, `abilities`, `last_used_at`, `expires_at`, `created_at`, `updated_at`) VALUES
(1, 'App\\Models\\User', 2, 'quickcare', 'c0a78320eccdd07648c606d47e58c2593d99d9698a93b5716d31b5c0b45279be', '[\"*\"]', '2026-11-21 09:32:48', NULL, '2026-11-21 09:32:13', '2026-11-21 09:32:48'),
(2, 'App\\Models\\User', 1, 'quickcare', '1df2e113cf35e218b4b3e13ce0793302c2d71f01ec508beb42c9d934aba20ba8', '[\"*\"]', '2026-11-21 09:51:51', NULL, '2026-11-21 09:33:04', '2026-11-21 09:51:51');

-- --------------------------------------------------------

--
-- Table structure for table `sessions`
--

CREATE TABLE `sessions` (
  `id` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `user_id` bigint UNSIGNED DEFAULT NULL,
  `ip_address` varchar(45) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `user_agent` text COLLATE utf8mb4_unicode_ci,
  `payload` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `last_activity` int NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `sessions`
--

INSERT INTO `sessions` (`id`, `user_id`, `ip_address`, `user_agent`, `payload`, `last_activity`) VALUES
('mkZUo4EDWx5fPA70K8N9kw5HappRCMjsVdlhdudx', NULL, '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Code/1.147.0 Chrome/150.0.7871.250 Electron/43.8.9 Safari/537.36', 'eyJfdG9rZW4iOiJTUmVUenlsRGJwTUxSUm9yalBlbnZvTzB4Z2RpWVlVdVVuNmx3TFlwIiwiX3ByZXZpb3VzIjp7InVybCI6Imh0dHA6XC9cLzEyNy4wLjAuMTo4MDAwXC9hcHBcL2xvZ2luLmh0bWwiLCJyb3V0ZSI6bnVsbH0sIl9mbGFzaCI6eyJvbGQiOltdLCJuZXciOltdfX0=', 1795591409);

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` bigint UNSIGNED NOT NULL,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email_verified_at` timestamp NULL DEFAULT NULL,
  `password` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `role` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'citizen',
  `remember_token` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `name`, `email`, `email_verified_at`, `password`, `role`, `remember_token`, `created_at`, `updated_at`) VALUES
(1, 'Hospital Staff', 'staff@quickcare.test', NULL, '$2y$12$bkQZvIPhmfB4qSV6//d4rOdQFAsquVW138GqyFPoIfSzLbudyqT5K', 'staff', NULL, '2026-11-21 09:31:07', '2026-11-21 09:31:07'),
(2, 'Demo Citizen', 'citizen@quickcare.test', NULL, '$2y$12$ZFa5d.svScevjNaK6x51j.BAy4Xu2OUDIhVNllSNhdjFce2Tbx73u', 'citizen', NULL, '2026-11-21 09:31:07', '2026-11-21 09:31:07'),
(3, 'Load Test Citizen 1', 'loadtest1@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(4, 'Load Test Citizen 2', 'loadtest2@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(5, 'Load Test Citizen 3', 'loadtest3@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(6, 'Load Test Citizen 4', 'loadtest4@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(7, 'Load Test Citizen 5', 'loadtest5@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(8, 'Load Test Citizen 6', 'loadtest6@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(9, 'Load Test Citizen 7', 'loadtest7@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(10, 'Load Test Citizen 8', 'loadtest8@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(11, 'Load Test Citizen 9', 'loadtest9@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(12, 'Load Test Citizen 10', 'loadtest10@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(13, 'Load Test Citizen 11', 'loadtest11@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(14, 'Load Test Citizen 12', 'loadtest12@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(15, 'Load Test Citizen 13', 'loadtest13@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(16, 'Load Test Citizen 14', 'loadtest14@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(17, 'Load Test Citizen 15', 'loadtest15@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(18, 'Load Test Citizen 16', 'loadtest16@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(19, 'Load Test Citizen 17', 'loadtest17@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(20, 'Load Test Citizen 18', 'loadtest18@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(21, 'Load Test Citizen 19', 'loadtest19@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(22, 'Load Test Citizen 20', 'loadtest20@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(23, 'Load Test Citizen 21', 'loadtest21@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(24, 'Load Test Citizen 22', 'loadtest22@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(25, 'Load Test Citizen 23', 'loadtest23@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(26, 'Load Test Citizen 24', 'loadtest24@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(27, 'Load Test Citizen 25', 'loadtest25@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(28, 'Load Test Citizen 26', 'loadtest26@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(29, 'Load Test Citizen 27', 'loadtest27@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(30, 'Load Test Citizen 28', 'loadtest28@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(31, 'Load Test Citizen 29', 'loadtest29@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(32, 'Load Test Citizen 30', 'loadtest30@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(33, 'Load Test Citizen 31', 'loadtest31@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(34, 'Load Test Citizen 32', 'loadtest32@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(35, 'Load Test Citizen 33', 'loadtest33@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(36, 'Load Test Citizen 34', 'loadtest34@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(37, 'Load Test Citizen 35', 'loadtest35@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(38, 'Load Test Citizen 36', 'loadtest36@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(39, 'Load Test Citizen 37', 'loadtest37@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(40, 'Load Test Citizen 38', 'loadtest38@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(41, 'Load Test Citizen 39', 'loadtest39@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(42, 'Load Test Citizen 40', 'loadtest40@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(43, 'Load Test Citizen 41', 'loadtest41@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(44, 'Load Test Citizen 42', 'loadtest42@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(45, 'Load Test Citizen 43', 'loadtest43@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(46, 'Load Test Citizen 44', 'loadtest44@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(47, 'Load Test Citizen 45', 'loadtest45@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(48, 'Load Test Citizen 46', 'loadtest46@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(49, 'Load Test Citizen 47', 'loadtest47@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(50, 'Load Test Citizen 48', 'loadtest48@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(51, 'Load Test Citizen 49', 'loadtest49@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(52, 'Load Test Citizen 50', 'loadtest50@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(53, 'Load Test Citizen 51', 'loadtest51@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(54, 'Load Test Citizen 52', 'loadtest52@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(55, 'Load Test Citizen 53', 'loadtest53@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(56, 'Load Test Citizen 54', 'loadtest54@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(57, 'Load Test Citizen 55', 'loadtest55@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(58, 'Load Test Citizen 56', 'loadtest56@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(59, 'Load Test Citizen 57', 'loadtest57@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(60, 'Load Test Citizen 58', 'loadtest58@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(61, 'Load Test Citizen 59', 'loadtest59@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(62, 'Load Test Citizen 60', 'loadtest60@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(63, 'Load Test Citizen 61', 'loadtest61@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(64, 'Load Test Citizen 62', 'loadtest62@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(65, 'Load Test Citizen 63', 'loadtest63@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(66, 'Load Test Citizen 64', 'loadtest64@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(67, 'Load Test Citizen 65', 'loadtest65@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(68, 'Load Test Citizen 66', 'loadtest66@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(69, 'Load Test Citizen 67', 'loadtest67@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(70, 'Load Test Citizen 68', 'loadtest68@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(71, 'Load Test Citizen 69', 'loadtest69@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(72, 'Load Test Citizen 70', 'loadtest70@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(73, 'Load Test Citizen 71', 'loadtest71@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(74, 'Load Test Citizen 72', 'loadtest72@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(75, 'Load Test Citizen 73', 'loadtest73@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(76, 'Load Test Citizen 74', 'loadtest74@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(77, 'Load Test Citizen 75', 'loadtest75@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(78, 'Load Test Citizen 76', 'loadtest76@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(79, 'Load Test Citizen 77', 'loadtest77@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(80, 'Load Test Citizen 78', 'loadtest78@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(81, 'Load Test Citizen 79', 'loadtest79@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(82, 'Load Test Citizen 80', 'loadtest80@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(83, 'Load Test Citizen 81', 'loadtest81@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(84, 'Load Test Citizen 82', 'loadtest82@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(85, 'Load Test Citizen 83', 'loadtest83@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(86, 'Load Test Citizen 84', 'loadtest84@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(87, 'Load Test Citizen 85', 'loadtest85@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(88, 'Load Test Citizen 86', 'loadtest86@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(89, 'Load Test Citizen 87', 'loadtest87@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(90, 'Load Test Citizen 88', 'loadtest88@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(91, 'Load Test Citizen 89', 'loadtest89@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(92, 'Load Test Citizen 90', 'loadtest90@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(93, 'Load Test Citizen 91', 'loadtest91@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(94, 'Load Test Citizen 92', 'loadtest92@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(95, 'Load Test Citizen 93', 'loadtest93@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(96, 'Load Test Citizen 94', 'loadtest94@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(97, 'Load Test Citizen 95', 'loadtest95@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(98, 'Load Test Citizen 96', 'loadtest96@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(99, 'Load Test Citizen 97', 'loadtest97@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(100, 'Load Test Citizen 98', 'loadtest98@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(101, 'Load Test Citizen 99', 'loadtest99@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37'),
(102, 'Load Test Citizen 100', 'loadtest100@quickcare.test', NULL, '$2y$12$wCNh9mlC2xRcIAn9xQXhlOO.8yqC3qqRtAt6Con.SI.PfXsi7xt0u', 'citizen', NULL, '2026-11-21 09:46:37', '2026-11-21 09:46:37');

-- --------------------------------------------------------

--
-- Table structure for table `user_notifications`
--

CREATE TABLE `user_notifications` (
  `id` bigint UNSIGNED NOT NULL,
  `user_id` bigint UNSIGNED NOT NULL,
  `appointment_id` bigint UNSIGNED DEFAULT NULL,
  `title` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `message` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `read_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `user_notifications`
--

INSERT INTO `user_notifications` (`id`, `user_id`, `appointment_id`, `title`, `message`, `read_at`, `created_at`, `updated_at`) VALUES
(1, 2, 1, 'Request confirmed', 'General Medicine · 22 Nov 2026 · Queue #1 · dr. Rina Wulandari', NULL, '2026-11-21 09:33:24', '2026-11-21 09:33:24'),
(2, 2, 1, 'It\'s your turn', 'General Medicine · 22 Nov 2026 · Queue #1. Please come within 10 minutes.', NULL, '2026-11-21 09:34:02', '2026-11-21 09:34:02'),
(3, 2, 1, 'Moved to the end of the queue', 'General Medicine · 22 Nov 2026. You did not arrive within 10 minutes. New queue number: #2.', NULL, '2026-11-21 09:45:04', '2026-11-21 09:45:04');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `appointments`
--
ALTER TABLE `appointments`
  ADD PRIMARY KEY (`id`),
  ADD KEY `appointments_user_id_foreign` (`user_id`),
  ADD KEY `appointments_department_id_foreign` (`department_id`),
  ADD KEY `appointments_doctor_id_foreign` (`doctor_id`),
  ADD KEY `appointments_appointment_date_department_id_status_index` (`appointment_date`,`department_id`,`status`);

--
-- Indexes for table `cache`
--
ALTER TABLE `cache`
  ADD PRIMARY KEY (`key`),
  ADD KEY `cache_expiration_index` (`expiration`);

--
-- Indexes for table `cache_locks`
--
ALTER TABLE `cache_locks`
  ADD PRIMARY KEY (`key`),
  ADD KEY `cache_locks_expiration_index` (`expiration`);

--
-- Indexes for table `departments`
--
ALTER TABLE `departments`
  ADD PRIMARY KEY (`id`),
  ADD KEY `departments_hospital_id_foreign` (`hospital_id`);

--
-- Indexes for table `doctors`
--
ALTER TABLE `doctors`
  ADD PRIMARY KEY (`id`),
  ADD KEY `doctors_department_id_foreign` (`department_id`);

--
-- Indexes for table `doctor_leaves`
--
ALTER TABLE `doctor_leaves`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `doctor_leaves_doctor_id_leave_date_unique` (`doctor_id`,`leave_date`);

--
-- Indexes for table `failed_jobs`
--
ALTER TABLE `failed_jobs`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `failed_jobs_uuid_unique` (`uuid`),
  ADD KEY `failed_jobs_connection_queue_failed_at_index` (`connection`,`queue`,`failed_at`);

--
-- Indexes for table `hospitals`
--
ALTER TABLE `hospitals`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `jobs`
--
ALTER TABLE `jobs`
  ADD PRIMARY KEY (`id`),
  ADD KEY `jobs_queue_index` (`queue`);

--
-- Indexes for table `job_batches`
--
ALTER TABLE `job_batches`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `migrations`
--
ALTER TABLE `migrations`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `password_reset_tokens`
--
ALTER TABLE `password_reset_tokens`
  ADD PRIMARY KEY (`email`);

--
-- Indexes for table `personal_access_tokens`
--
ALTER TABLE `personal_access_tokens`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `personal_access_tokens_token_unique` (`token`),
  ADD KEY `personal_access_tokens_tokenable_type_tokenable_id_index` (`tokenable_type`,`tokenable_id`),
  ADD KEY `personal_access_tokens_expires_at_index` (`expires_at`);

--
-- Indexes for table `sessions`
--
ALTER TABLE `sessions`
  ADD PRIMARY KEY (`id`),
  ADD KEY `sessions_user_id_index` (`user_id`),
  ADD KEY `sessions_last_activity_index` (`last_activity`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `users_email_unique` (`email`);

--
-- Indexes for table `user_notifications`
--
ALTER TABLE `user_notifications`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_notifications_appointment_id_foreign` (`appointment_id`),
  ADD KEY `user_notifications_user_id_read_at_index` (`user_id`,`read_at`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `appointments`
--
ALTER TABLE `appointments`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=302;

--
-- AUTO_INCREMENT for table `departments`
--
ALTER TABLE `departments`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `doctors`
--
ALTER TABLE `doctors`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `doctor_leaves`
--
ALTER TABLE `doctor_leaves`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `failed_jobs`
--
ALTER TABLE `failed_jobs`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `hospitals`
--
ALTER TABLE `hospitals`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `jobs`
--
ALTER TABLE `jobs`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `migrations`
--
ALTER TABLE `migrations`
  MODIFY `id` int UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=12;

--
-- AUTO_INCREMENT for table `personal_access_tokens`
--
ALTER TABLE `personal_access_tokens`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=103;

--
-- AUTO_INCREMENT for table `user_notifications`
--
ALTER TABLE `user_notifications`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `appointments`
--
ALTER TABLE `appointments`
  ADD CONSTRAINT `appointments_department_id_foreign` FOREIGN KEY (`department_id`) REFERENCES `departments` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `appointments_doctor_id_foreign` FOREIGN KEY (`doctor_id`) REFERENCES `doctors` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `appointments_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `departments`
--
ALTER TABLE `departments`
  ADD CONSTRAINT `departments_hospital_id_foreign` FOREIGN KEY (`hospital_id`) REFERENCES `hospitals` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `doctors`
--
ALTER TABLE `doctors`
  ADD CONSTRAINT `doctors_department_id_foreign` FOREIGN KEY (`department_id`) REFERENCES `departments` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `doctor_leaves`
--
ALTER TABLE `doctor_leaves`
  ADD CONSTRAINT `doctor_leaves_doctor_id_foreign` FOREIGN KEY (`doctor_id`) REFERENCES `doctors` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `user_notifications`
--
ALTER TABLE `user_notifications`
  ADD CONSTRAINT `user_notifications_appointment_id_foreign` FOREIGN KEY (`appointment_id`) REFERENCES `appointments` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `user_notifications_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
