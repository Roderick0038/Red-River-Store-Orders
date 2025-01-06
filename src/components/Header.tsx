import React from 'react';
import { Truck } from 'lucide-react';

export function Header() {
  return (
    <header className="bg-red-600 shadow">
      <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center">
          <Truck className="h-8 w-8 text-white mr-3" />
          <h1 className="text-3xl font-bold text-white">Red River Store Orders</h1>
        </div>
      </div>
    </header>
  );
}