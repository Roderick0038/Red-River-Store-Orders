import React from 'react';
import { useForm } from 'react-hook-form';
import { format } from 'date-fns';
import { supabase } from '../lib/supabase';
import { Loader2 } from 'lucide-react';

const stores = [
  { id: '22', name: 'Fort Worth 22' },
  { id: '27', name: 'Grand Prairie 27' },
  { id: '28', name: 'Houston 28' },
  { id: '29', name: 'San Antonio 29' },
  { id: '30', name: 'OKC 30' },
  { id: '32', name: 'Little Rock 32' },
  { id: '33', name: 'Kansas 33' },
  { id: '35', name: 'Laredo 35' },
  { id: '36', name: 'Tulsa 36' },
  { id: '39', name: 'Austin 39' },
];

const scheduleOptions = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Will Call Pick Up'];

export function OrderForm() {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm();

  const onSubmit = async (data: any) => {
    try {
      const { error } = await supabase.from('orders').insert([{
        ...data,
        user_id: null,
        order_date: new Date().toISOString(),
      }]);

      if (error) throw error;

      alert('Order submitted successfully!');
      reset();
    } catch (error) {
      console.error('Error:', error);
      alert('Failed to submit order. Please try again.');
    }
  };

  return (
    <div className="space-y-8">
      <div className="mb-6">
        <div className="commonninja_component pid-239d7b1b-13d5-48c0-8512-1a5736b328cb"></div>
      </div>
      
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-md">
        {/* Form fields remain the same */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Your Name</label>
          <input
            type="text"
            {...register('name', { required: 'Name is required' })}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
          />
          {errors.name && <p className="mt-1 text-sm text-blue-600">{errors.name.message as string}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Store</label>
          <select
            {...register('store', { required: 'Store is required' })}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
          >
            <option value="">Select a store</option>
            {stores.map((store) => (
              <option key={store.id} value={store.name}>{store.name}</option>
            ))}
          </select>
          {errors.store && <p className="mt-1 text-sm text-blue-600">{errors.store.message as string}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Today's Date</label>
          <input
            type="text"
            readOnly
            value={format(new Date(), 'MM/dd/yyyy HH:mm')}
            className="mt-1 block w-full rounded-md border-gray-300 bg-gray-50 shadow-sm"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Product Number</label>
          <input
            type="text"
            {...register('product_number', { required: 'Product number is required' })}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
          />
          {errors.product_number && <p className="mt-1 text-sm text-blue-600">{errors.product_number.message as string}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Description</label>
          <input
            type="text"
            {...register('description', { required: 'Description is required' })}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
          />
          {errors.description && <p className="mt-1 text-sm text-blue-600">{errors.description.message as string}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Quantity</label>
          <input
            type="number"
            {...register('quantity', { required: 'Quantity is required', min: 1 })}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
          />
          {errors.quantity && <p className="mt-1 text-sm text-blue-600">{errors.quantity.message as string}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Schedule Arrival</label>
          <select
            {...register('schedule_arrival', { required: 'Schedule arrival is required' })}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
          >
            <option value="">Select arrival day</option>
            {scheduleOptions.map((day) => (
              <option key={day} value={day}>{day}</option>
            ))}
          </select>
          {errors.schedule_arrival && <p className="mt-1 text-sm text-blue-600">{errors.schedule_arrival.message as string}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Notes</label>
          <textarea
            {...register('notes')}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
            rows={3}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Cross Dock</label>
          <select
            {...register('cross_dock')}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
          >
            <option value="false">No</option>
            <option value="true">Yes</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" />
              Submitting...
            </>
          ) : (
            'Submit Order'
          )}
        </button>
      </form>

      <div className="mt-8">
        <photo-gallery widgetid="16559" class="widgio-widget"></photo-gallery>
      </div>
    </div>
  );
}