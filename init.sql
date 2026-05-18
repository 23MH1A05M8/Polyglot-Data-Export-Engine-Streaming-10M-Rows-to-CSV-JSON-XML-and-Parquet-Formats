CREATE DATABASE IF NOT EXISTS exportdb;

USE exportdb;

CREATE TABLE IF NOT EXISTS records (

    id BIGINT AUTO_INCREMENT PRIMARY KEY,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    name VARCHAR(255),

    value DECIMAL(18,4),

    metadata JSON

);

-- INSERT INTO records (name, value, metadata)
-- VALUES
-- (
--  'User-1',
--  100.50,
--  JSON_OBJECT(
--    'department', 'engineering',
--    'active', true
--  )
-- );


-- INSERT INTO records (name, value, metadata)
-- VALUES

-- (
--  'User-1',
--  100.50,
--  JSON_OBJECT(
--    'department', 'engineering',
--    'active', true
--  )
-- ),

-- (
--  'User-2',
--  200.75,
--  JSON_OBJECT(
--    'department', 'marketing',
--    'active', true
--  )
-- ),

-- (
--  'User-3',
--  300.25,
--  JSON_OBJECT(
--    'department', 'sales',
--    'active', false
--  )
-- );


INSERT INTO records (name, value, metadata)

SELECT

    CONCAT('User-', t1.num + t2.num * 10),

    RAND() * 1000,

    JSON_OBJECT(
        'department', 'engineering',
        'active', true
    )

FROM

(
    SELECT 0 num UNION ALL
    SELECT 1 UNION ALL
    SELECT 2 UNION ALL
    SELECT 3 UNION ALL
    SELECT 4 UNION ALL
    SELECT 5 UNION ALL
    SELECT 6 UNION ALL
    SELECT 7 UNION ALL
    SELECT 8 UNION ALL
    SELECT 9
) t1

CROSS JOIN

(
    SELECT 0 num UNION ALL
    SELECT 1 UNION ALL
    SELECT 2 UNION ALL
    SELECT 3 UNION ALL
    SELECT 4 UNION ALL
    SELECT 5 UNION ALL
    SELECT 6 UNION ALL
    SELECT 7 UNION ALL
    SELECT 8 UNION ALL
    SELECT 9
) t2;