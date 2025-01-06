/*
  # Update Orders Table RLS Policies

  1. Security Changes
    - Drop existing RLS policies
    - Create new comprehensive RLS policies for orders table
      - Allow users to insert their own orders
      - Allow users to read their own orders
      - Allow users to update their own orders
      - Allow users to delete their own orders

  2. Notes
    - Ensures proper access control for orders
    - Each user can only access their own orders
    - Maintains data isolation between users
*/

-- Drop existing policies if they exist
DROP POLICY IF EXISTS "Users can create their own orders" ON orders;
DROP POLICY IF EXISTS "Users can read their own orders" ON orders;

-- Create comprehensive RLS policies
CREATE POLICY "Users can create their own orders"
  ON orders
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can read their own orders"
  ON orders
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update their own orders"
  ON orders
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete their own orders"
  ON orders
  FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);