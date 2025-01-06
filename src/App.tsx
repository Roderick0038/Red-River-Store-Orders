import React, { useState } from 'react';
import { OrderForm } from './components/OrderForm';
import { OrderList } from './components/OrderList';
import { Header } from './components/Header';
import { ListFilter, PlusCircle } from 'lucide-react';

export default function App() {
  const [showOrders, setShowOrders] = useState(false);

  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="mb-6 flex justify-end">
          <button
            onClick={() => setShowOrders(!showOrders)}
            className="flex items-center px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
          >
            {showOrders ? (
              <>
                <PlusCircle className="h-5 w-5 mr-2" />
                New Order
              </>
            ) : (
              <>
                <ListFilter className="h-5 w-5 mr-2" />
                View Orders
              </>
            )}
          </button>
        </div>
        {showOrders ? <OrderList /> : <OrderForm />}
      </main>
    </div>
  );
}