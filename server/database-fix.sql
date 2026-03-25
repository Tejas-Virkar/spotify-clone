-- Fix the user_library table to support longer item_type values
ALTER TABLE user_library MODIFY COLUMN item_type VARCHAR(50) NOT NULL;

-- Add some sample data for testing
INSERT INTO user_library (user_id, item_type, item_id, saved_at) VALUES 
(1, 'song', 1, NOW()),
(1, 'song', 2, NOW()),
(1, 'song', 3, NOW())
ON DUPLICATE KEY UPDATE saved_at = NOW();
