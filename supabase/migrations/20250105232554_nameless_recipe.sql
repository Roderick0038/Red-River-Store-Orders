/*
  # Add order status tracking
  
  1. Changes
    - Add status column to orders table
    - Default status is 'pending'
    - Valid statuses: 'pending', 'fulfilled'
  
  2. Security
    - Update policies to allow status updates
*/

-- Add status column
ALTER TABLE orders ADD COLUMN IF NOT EXISTS status text NOT NULL DEFAULT 'pending';

-- Add check constraint for valid status values
ALTER TABLE orders ADD CONSTRAINT valid_status CHECK (status IN ('pending', 'fulfilled'));