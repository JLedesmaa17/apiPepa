-- phpMyAdmin SQL Dump
-- version 5.2.0
-- https://www.phpmyadmin.net/
--
-- Servidor: 127.0.0.1
-- Tiempo de generación: 29-09-2025 a las 20:47:36
-- Versión del servidor: 10.4.25-MariaDB
-- Versión de PHP: 8.1.10

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `tramitesfacil_db`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `citas`
--

CREATE TABLE `citas` (
  `cita_id` int(11) NOT NULL,
  `usuario_id` int(11) NOT NULL,
  `oficina_id` int(11) NOT NULL,
  `tramite_id` int(11) NOT NULL,
  `fecha_cita` date NOT NULL,
  `hora_cita` time NOT NULL,
  `estado` enum('pendiente','confirmada','cancelada','completada') DEFAULT 'pendiente',
  `fecha_creacion` timestamp NOT NULL DEFAULT current_timestamp(),
  `fecha_actualizacion` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Volcado de datos para la tabla `citas`
--

INSERT INTO `citas` (`cita_id`, `usuario_id`, `oficina_id`, `tramite_id`, `fecha_cita`, `hora_cita`, `estado`, `fecha_creacion`, `fecha_actualizacion`) VALUES
(1, 1, 1, 1, '2024-01-15', '10:00:00', 'confirmada', '2025-09-29 18:45:33', '2025-09-29 18:45:33'),
(2, 2, 2, 2, '2024-01-16', '11:30:00', 'pendiente', '2025-09-29 18:45:33', '2025-09-29 18:45:33'),
(3, 3, 3, 3, '2024-01-17', '09:15:00', 'pendiente', '2025-09-29 18:45:33', '2025-09-29 18:45:33');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `horarios`
--

CREATE TABLE `horarios` (
  `horario_id` int(11) NOT NULL,
  `oficina_id` int(11) NOT NULL,
  `dia_semana` enum('lunes','martes','miercoles','jueves','viernes','sabado','domingo') NOT NULL,
  `hora_inicio` time NOT NULL,
  `hora_fin` time NOT NULL,
  `activo` tinyint(1) DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Volcado de datos para la tabla `horarios`
--

INSERT INTO `horarios` (`horario_id`, `oficina_id`, `dia_semana`, `hora_inicio`, `hora_fin`, `activo`) VALUES
(1, 1, 'lunes', '08:00:00', '16:00:00', 1),
(2, 1, 'martes', '08:00:00', '16:00:00', 1),
(3, 1, 'miercoles', '08:00:00', '16:00:00', 1),
(4, 1, 'jueves', '08:00:00', '16:00:00', 1),
(5, 1, 'viernes', '08:00:00', '16:00:00', 1),
(6, 2, 'lunes', '09:00:00', '15:00:00', 1),
(7, 2, 'martes', '09:00:00', '15:00:00', 1),
(8, 2, 'miercoles', '09:00:00', '15:00:00', 1),
(9, 2, 'jueves', '09:00:00', '15:00:00', 1),
(10, 2, 'viernes', '09:00:00', '15:00:00', 1),
(11, 3, 'lunes', '08:30:00', '14:30:00', 1),
(12, 3, 'martes', '08:30:00', '14:30:00', 1),
(13, 3, 'miercoles', '08:30:00', '14:30:00', 1),
(14, 3, 'jueves', '08:30:00', '14:30:00', 1),
(15, 3, 'viernes', '08:30:00', '14:30:00', 1);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `oficinas`
--

CREATE TABLE `oficinas` (
  `oficina_id` int(11) NOT NULL,
  `nombre` varchar(200) NOT NULL,
  `direccion` text NOT NULL,
  `telefono` varchar(20) DEFAULT NULL,
  `email` varchar(150) DEFAULT NULL,
  `ciudad` varchar(100) NOT NULL,
  `provincia` varchar(100) NOT NULL,
  `horario_apertura` time DEFAULT NULL,
  `horario_cierre` time DEFAULT NULL,
  `fecha_creacion` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Volcado de datos para la tabla `oficinas`
--

INSERT INTO `oficinas` (`oficina_id`, `nombre`, `direccion`, `telefono`, `email`, `ciudad`, `provincia`, `horario_apertura`, `horario_cierre`, `fecha_creacion`) VALUES
(1, 'ANSES - Oficina Centro', 'Av. Córdoba 720, CABA', '+541143567890', 'centro@anses.gob.ar', 'Ciudad Autónoma de Buenos Aires', 'CABA', '08:00:00', '16:00:00', '2025-09-29 18:45:33'),
(2, 'RENAPER - San Telmo', 'Defensa 362, CABA', '+541143567891', 'santelmo@renaper.gob.ar', 'Ciudad Autónoma de Buenos Aires', 'CABA', '09:00:00', '15:00:00', '2025-09-29 18:45:33'),
(3, 'Registro Civil - Palermo', 'Av. Las Heras 2357, CABA', '+541143567892', 'palermo@registrocivil.gob.ar', 'Ciudad Autónoma de Buenos Aires', 'CABA', '08:30:00', '14:30:00', '2025-09-29 18:45:33');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `oficina_tramites`
--

CREATE TABLE `oficina_tramites` (
  `oficina_id` int(11) NOT NULL,
  `tramite_id` int(11) NOT NULL,
  `disponible` tinyint(1) DEFAULT 1,
  `fecha_creacion` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Volcado de datos para la tabla `oficina_tramites`
--

INSERT INTO `oficina_tramites` (`oficina_id`, `tramite_id`, `disponible`, `fecha_creacion`) VALUES
(1, 1, 1, '2025-09-29 18:45:33'),
(1, 4, 1, '2025-09-29 18:45:33'),
(2, 2, 1, '2025-09-29 18:45:33'),
(2, 4, 1, '2025-09-29 18:45:33'),
(3, 3, 1, '2025-09-29 18:45:33'),
(3, 5, 1, '2025-09-29 18:45:33');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `tramites`
--

CREATE TABLE `tramites` (
  `tramite_id` int(11) NOT NULL,
  `nombre` varchar(200) NOT NULL,
  `descripcion` text NOT NULL,
  `precio` decimal(10,2) DEFAULT 0.00,
  `duracion_estimada` varchar(50) DEFAULT NULL,
  `requisitos` text DEFAULT NULL,
  `fecha_creacion` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Volcado de datos para la tabla `tramites`
--

INSERT INTO `tramites` (`tramite_id`, `nombre`, `descripcion`, `precio`, `duracion_estimada`, `requisitos`, `fecha_creacion`) VALUES
(1, 'Solicitud de Jubilación', 'Trámite para solicitar jubilación por edad o años de servicio', '0.00', '30-45 minutos', 'DNI, CUIL, Certificado de servicios, Últimos recibos de sueldo', '2025-09-29 18:45:33'),
(2, 'Renovación de DNI', 'Renovación del Documento Nacional de Identidad', '850.00', '15-20 minutos', 'DNI vencido, Partida de nacimiento (solo si es necesaria), Foto carnet', '2025-09-29 18:45:33'),
(3, 'Certificado de Nacimiento', 'Obtención de certificado de nacimiento', '120.00', '10-15 minutos', 'DNI del solicitante, Datos completos del registrado', '2025-09-29 18:45:33'),
(4, 'CUIL/CUIT', 'Obtención o duplicado de CUIL/CUIT', '0.00', '15-20 minutos', 'DNI, Partida de nacimiento', '2025-09-29 18:45:33'),
(5, 'Certificado de Matrimonio', 'Obtención de certificado de matrimonio', '150.00', '10-15 minutos', 'DNI de ambos cónyuges, Datos del matrimonio', '2025-09-29 18:45:33');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `usuarios`
--

CREATE TABLE `usuarios` (
  `usuario_id` int(11) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `apellido` varchar(100) NOT NULL,
  `email` varchar(150) NOT NULL,
  `telefono` varchar(20) DEFAULT NULL,
  `dni` varchar(20) NOT NULL,
  `direccion` text DEFAULT NULL,
  `password` varchar(255) DEFAULT NULL,
  `fecha_registro` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Volcado de datos para la tabla `usuarios`
--

INSERT INTO `usuarios` (`usuario_id`, `nombre`, `apellido`, `email`, `telefono`, `dni`, `direccion`, `password`, `fecha_registro`) VALUES
(1, 'Juan', 'Pérez', 'juan.perez@email.com', '+54911234567', '12345678', 'Av. Corrientes 1234, CABA', NULL, '2025-09-29 18:45:32'),
(2, 'María', 'González', 'maria.gonzalez@email.com', '+54911234568', '87654321', 'Calle Falsa 123, CABA', NULL, '2025-09-29 18:45:32'),
(3, 'Carlos', 'Rodríguez', 'carlos.rodriguez@email.com', '+54911234569', '11223344', 'San Martín 456, CABA', NULL, '2025-09-29 18:45:32');

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `citas`
--
ALTER TABLE `citas`
  ADD PRIMARY KEY (`cita_id`),
  ADD KEY `usuario_id` (`usuario_id`),
  ADD KEY `oficina_id` (`oficina_id`),
  ADD KEY `tramite_id` (`tramite_id`);

--
-- Indices de la tabla `horarios`
--
ALTER TABLE `horarios`
  ADD PRIMARY KEY (`horario_id`),
  ADD KEY `oficina_id` (`oficina_id`);

--
-- Indices de la tabla `oficinas`
--
ALTER TABLE `oficinas`
  ADD PRIMARY KEY (`oficina_id`);

--
-- Indices de la tabla `oficina_tramites`
--
ALTER TABLE `oficina_tramites`
  ADD PRIMARY KEY (`oficina_id`,`tramite_id`),
  ADD KEY `tramite_id` (`tramite_id`);

--
-- Indices de la tabla `tramites`
--
ALTER TABLE `tramites`
  ADD PRIMARY KEY (`tramite_id`);

--
-- Indices de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  ADD PRIMARY KEY (`usuario_id`),
  ADD UNIQUE KEY `email` (`email`),
  ADD UNIQUE KEY `dni` (`dni`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `citas`
--
ALTER TABLE `citas`
  MODIFY `cita_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT de la tabla `horarios`
--
ALTER TABLE `horarios`
  MODIFY `horario_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=16;

--
-- AUTO_INCREMENT de la tabla `oficinas`
--
ALTER TABLE `oficinas`
  MODIFY `oficina_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT de la tabla `tramites`
--
ALTER TABLE `tramites`
  MODIFY `tramite_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  MODIFY `usuario_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- Restricciones para tablas volcadas
--

--
-- Filtros para la tabla `citas`
--
ALTER TABLE `citas`
  ADD CONSTRAINT `citas_ibfk_1` FOREIGN KEY (`usuario_id`) REFERENCES `usuarios` (`usuario_id`) ON DELETE CASCADE,
  ADD CONSTRAINT `citas_ibfk_2` FOREIGN KEY (`oficina_id`) REFERENCES `oficinas` (`oficina_id`) ON DELETE CASCADE,
  ADD CONSTRAINT `citas_ibfk_3` FOREIGN KEY (`tramite_id`) REFERENCES `tramites` (`tramite_id`) ON DELETE CASCADE;

--
-- Filtros para la tabla `horarios`
--
ALTER TABLE `horarios`
  ADD CONSTRAINT `horarios_ibfk_1` FOREIGN KEY (`oficina_id`) REFERENCES `oficinas` (`oficina_id`) ON DELETE CASCADE;

--
-- Filtros para la tabla `oficina_tramites`
--
ALTER TABLE `oficina_tramites`
  ADD CONSTRAINT `oficina_tramites_ibfk_1` FOREIGN KEY (`oficina_id`) REFERENCES `oficinas` (`oficina_id`) ON DELETE CASCADE,
  ADD CONSTRAINT `oficina_tramites_ibfk_2` FOREIGN KEY (`tramite_id`) REFERENCES `tramites` (`tramite_id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
