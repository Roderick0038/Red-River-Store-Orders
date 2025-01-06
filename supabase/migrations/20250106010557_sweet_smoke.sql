/*
  # Add fulfilled_at timestamp
  
  1. Changes
    - Add fulfilled_at timestamp column to track when orders are fulfilled
    - Create index for faster queries on fulfilled orders
    
  2. Indexes
    - Add index on fulfilled_at for better performance
*/

-- Add fulfilled_at column
ALTER TABLE orders 
ADD COLUMN IF NOT EXISTS fulfilled_at timestamptz;

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_orders_fulfilled_at 
ON orders(fulfilled_at);