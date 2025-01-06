/*
  # Add index for order status

  1. Changes
    - Add index on status column for better query performance
    - Update any null status values to 'pending'
  
  2. Performance
    - Index improves filtering performance by status
*/

-- Update any null status values to 'pending'
UPDATE orders SET status = 'pending' WHERE status IS NULL;

-- Create index for faster status filtering
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);