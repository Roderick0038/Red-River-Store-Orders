import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { format } from 'date-fns';
import { Loader2, CheckCircle2, Trash2 } from 'lucide-react';
import type { Order } from '../types/order';
import { OrderTabs } from './OrderTabs';

export function OrderList() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'pending' | 'fulfilled'>('pending');

  useEffect(() => {
    fetchOrders();
  }, [activeTab]);

  async function fetchOrders() {
    try {
      setLoading(true);
      setError(null);
      
      const { data, error } = await supabase
        .from('orders')
        .select('*')
        .eq('status', activeTab)
        .order('order_date', { ascending: false });

      if (error) throw error;
      setOrders(data || []);
    } catch (err: any) {
      console.error('Error fetching orders:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function markAsFulfilled(orderId: string) {
    try {
      const now = new Date().toISOString();
      
      const { error } = await supabase
        .from('orders')
        .update({ 
          status: 'fulfilled',
          fulfilled_at: now
        })
        .eq('id', orderId)
        .eq('status', 'pending');

      if (error) throw error;

      // Refresh the orders list after successful update
      await fetchOrders();
      
    } catch (err: any) {
      console.error('Error updating order:', err);
      alert('Failed to update order status. Please try again.');
    }
  }

  async function deleteOrder(orderId: string) {
    if (!window.confirm('Are you sure you want to delete this order?')) {
      return;
    }

    try {
      const { error } = await supabase
        .from('orders')
        .delete()
        .eq('id', orderId)
        .eq('status', 'pending');

      if (error) throw error;

      // Refresh the orders list after successful deletion
      await fetchOrders();
    } catch (err: any) {
      console.error('Error deleting order:', err);
      alert('Failed to delete order. Please try again.');
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center p-8">
        <Loader2 className="animate-spin h-8 w-8 text-red-600" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 bg-red-50 text-red-600 rounded-md">
        Error loading orders: {error}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <OrderTabs activeTab={activeTab} onTabChange={setActiveTab} />
      
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Store</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Product</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Qty</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Schedule</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Cross Dock</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Notes</th>
              {activeTab === 'pending' && (
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              )}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {orders.map((order) => (
              <tr key={order.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {format(new Date(order.order_date), 'MM/dd/yyyy HH:mm')}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{order.name}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{order.store}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{order.product_number}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{order.description}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{order.quantity}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{order.schedule_arrival}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {order.cross_dock ? 'Yes' : 'No'}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{order.notes || '-'}</td>
                {activeTab === 'pending' && (
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    <div className="flex items-center space-x-4">
                      <button
                        onClick={() => markAsFulfilled(order.id)}
                        className="flex items-center text-green-600 hover:text-green-700"
                      >
                        <CheckCircle2 className="h-5 w-5 mr-1" />
                        Mark Fulfilled
                      </button>
                      <button
                        onClick={() => deleteOrder(order.id)}
                        className="flex items-center text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="h-5 w-5 mr-1" />
                        Delete
                      </button>
                    </div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
        {orders.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            No {activeTab} orders found
          </div>
        )}
      </div>
    </div>
  );
}