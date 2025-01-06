import React from 'react';
import { ListFilter, CheckCircle2 } from 'lucide-react';

interface OrderTabsProps {
  activeTab: 'pending' | 'fulfilled';
  onTabChange: (tab: 'pending' | 'fulfilled') => void;
}

export function OrderTabs({ activeTab, onTabChange }: OrderTabsProps) {
  return (
    <div className="border-b border-gray-200">
      <nav className="-mb-px flex space-x-8">
        <button
          onClick={() => onTabChange('pending')}
          className={`
            flex items-center py-4 px-1 border-b-2 font-medium text-sm
            ${activeTab === 'pending'
              ? 'border-red-500 text-red-600'
              : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}
          `}
        >
          <ListFilter className="h-5 w-5 mr-2" />
          Pending Orders
        </button>
        <button
          onClick={() => onTabChange('fulfilled')}
          className={`
            flex items-center py-4 px-1 border-b-2 font-medium text-sm
            ${activeTab === 'fulfilled'
              ? 'border-red-500 text-red-600'
              : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}
          `}
        >
          <CheckCircle2 className="h-5 w-5 mr-2" />
          Fulfilled Orders
        </button>
      </nav>
    </div>
  );
}