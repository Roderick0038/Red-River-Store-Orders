/*
  # Create orders table and authentication

  1. New Tables
    - `orders`
      - `id` (uuid, primary key)
      - `user_id` (uuid, foreign key to auth.users)
      - `name` (text)
      - `store` (text)
      - `order_date` (timestamptz)
      - `product_number` (text)
      - `description` (text)
      - `quantity` (integer)
      - `schedule_arrival` (text)
      - `notes` (text)
      - `cross_dock` (boolean)
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on `orders` table
    - Add policies for authenticated users to:
      - Create their own orders
      - Read their own orders
*/

CREATE TABLE orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users NOT NULL,
  name text NOT NULL,
  store text NOT NULL,
  order_date timestamptz NOT NULL,
  product_number text NOT NULL,
  description text NOT NULL,
  quantity integer NOT NULL,
  schedule_arrival text NOT NULL,
  notes text,
  cross_dock boolean NOT NULL DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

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