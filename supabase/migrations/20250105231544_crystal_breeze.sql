/*
  # Allow anonymous orders

  1. Schema Changes
    - Make user_id column nullable
    - Remove foreign key constraint to auth.users
  
  2. Security
    - Update RLS policies to allow anonymous orders
    - Keep existing policies for authenticated users
*/

-- Make user_id nullable and remove foreign key constraint
ALTER TABLE orders 
  ALTER COLUMN user_id DROP NOT NULL,
  DROP CONSTRAINT orders_user_id_fkey;

-- Drop existing policies
DROP POLICY IF EXISTS "Users can create their own orders" ON orders;
DROP POLICY IF EXISTS "Users can read their own orders" ON orders;
DROP POLICY IF EXISTS "Users can update their own orders" ON orders;
DROP POLICY IF EXISTS "Users can delete their own orders" ON orders;

-- Create new policies that allow anonymous orders
CREATE POLICY "Allow anonymous order creation"
  ON orders
  FOR INSERT
  TO public
  WITH CHECK (true);

CREATE POLICY "Allow reading orders"
  ON orders
  FOR SELECT
  TO public
  USING (
    CASE 
      WHEN auth.uid() IS NULL THEN user_id IS NULL
      ELSE auth.uid() = user_id
    END
  );

CREATE POLICY "Allow updating own orders"
  ON orders
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Allow deleting own orders"
  ON orders
  FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);