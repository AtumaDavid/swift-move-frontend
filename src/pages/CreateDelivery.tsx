import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import axios from 'axios';
import toast from 'react-hot-toast';
import { ArrowLeft } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface DeliveryForm {
  customerName: string;
  customerPhone: string;
  pickupAddress: string;
  destinationAddress: string;
  priority: 'low' | 'medium' | 'high';
  estimatedDeliveryTime: string;
  notes: string;
}

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const CreateDelivery: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { user } = useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<DeliveryForm>();

  const onSubmit = async (data: DeliveryForm) => {
    setLoading(true);
    try {
      const payload = {
        ...data,
        estimatedDeliveryTime: data.estimatedDeliveryTime
          ? new Date(data.estimatedDeliveryTime).toISOString()
          : undefined,
      };

      await axios.post(`${API_URL}/deliveries`, payload);
      toast.success('Delivery created successfully!');
      navigate('/deliveries');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to create delivery');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="mb-8">
        <button
          onClick={() => navigate('/deliveries')}
          className="inline-flex items-center text-sm text-gray-500 hover:text-gray-700 mb-4"
        >
          <ArrowLeft className="h-4 w-4 mr-1" />
          Back to deliveries
        </button>
        <h1 className="text-2xl font-bold text-gray-900">
          {user?.role === 'agent'
            ? 'Request New Delivery'
            : 'Create New Delivery'}
        </h1>
        <p className="mt-1 text-sm text-gray-600">
          {user?.role === 'agent'
            ? 'Submit a new delivery request'
            : 'Add a new delivery to the system'}
        </p>
      </div>

      <div className="max-w-2xl">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="bg-white shadow px-4 py-5 sm:rounded-lg sm:p-6">
            <div className="md:grid md:grid-cols-3 md:gap-6">
              <div className="md:col-span-1">
                <h3 className="text-lg font-medium leading-6 text-gray-900">
                  Customer Information
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  Details about the customer and delivery addresses.
                </p>
              </div>
              <div className="mt-5 md:mt-0 md:col-span-2">
                <div className="grid grid-cols-6 gap-6">
                  <div className="col-span-6 sm:col-span-4">
                    <label
                      htmlFor="customerName"
                      className="block text-sm font-medium text-gray-700"
                    >
                      Customer Name *
                    </label>
                    <input
                      {...register('customerName', {
                        required: 'Customer name is required',
                      })}
                      type="text"
                      className="mt-1 focus:ring-primary-500 focus:border-primary-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
                      placeholder="Enter customer name"
                    />
                    {errors.customerName && (
                      <p className="mt-1 text-sm text-red-600">
                        {errors.customerName.message}
                      </p>
                    )}
                  </div>

                  <div className="col-span-6 sm:col-span-2">
                    <label
                      htmlFor="customerPhone"
                      className="block text-sm font-medium text-gray-700"
                    >
                      Phone Number *
                    </label>
                    <input
                      {...register('customerPhone', {
                        required: 'Phone number is required',
                      })}
                      type="tel"
                      className="mt-1 focus:ring-primary-500 focus:border-primary-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
                      placeholder="Enter phone number"
                    />
                    {errors.customerPhone && (
                      <p className="mt-1 text-sm text-red-600">
                        {errors.customerPhone.message}
                      </p>
                    )}
                  </div>

                  <div className="col-span-6">
                    <label
                      htmlFor="pickupAddress"
                      className="block text-sm font-medium text-gray-700"
                    >
                      Pickup Address *
                    </label>
                    <input
                      {...register('pickupAddress', {
                        required: 'Pickup address is required',
                      })}
                      type="text"
                      className="mt-1 focus:ring-primary-500 focus:border-primary-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
                      placeholder="Enter pickup address"
                    />
                    {errors.pickupAddress && (
                      <p className="mt-1 text-sm text-red-600">
                        {errors.pickupAddress.message}
                      </p>
                    )}
                  </div>

                  <div className="col-span-6">
                    <label
                      htmlFor="destinationAddress"
                      className="block text-sm font-medium text-gray-700"
                    >
                      Destination Address *
                    </label>
                    <input
                      {...register('destinationAddress', {
                        required: 'Destination address is required',
                      })}
                      type="text"
                      className="mt-1 focus:ring-primary-500 focus:border-primary-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
                      placeholder="Enter destination address"
                    />
                    {errors.destinationAddress && (
                      <p className="mt-1 text-sm text-red-600">
                        {errors.destinationAddress.message}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white shadow px-4 py-5 sm:rounded-lg sm:p-6">
            <div className="md:grid md:grid-cols-3 md:gap-6">
              <div className="md:col-span-1">
                <h3 className="text-lg font-medium leading-6 text-gray-900">
                  Delivery Details
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  Additional information about the delivery.
                </p>
              </div>
              <div className="mt-5 md:mt-0 md:col-span-2">
                <div className="grid grid-cols-6 gap-6">
                  <div className="col-span-6 sm:col-span-3">
                    <label
                      htmlFor="priority"
                      className="block text-sm font-medium text-gray-700"
                    >
                      Priority
                    </label>
                    <select
                      {...register('priority')}
                      className="mt-1 block w-full py-2 px-3 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                    >
                      <option value="low">Low</option>
                      <option value="medium">Medium</option>
                      <option value="high">High</option>
                    </select>
                  </div>

                  <div className="col-span-6 sm:col-span-3">
                    <label
                      htmlFor="estimatedDeliveryTime"
                      className="block text-sm font-medium text-gray-700"
                    >
                      Estimated Delivery Time
                    </label>
                    <input
                      {...register('estimatedDeliveryTime')}
                      type="datetime-local"
                      className="mt-1 focus:ring-primary-500 focus:border-primary-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
                    />
                  </div>

                  <div className="col-span-6">
                    <label
                      htmlFor="notes"
                      className="block text-sm font-medium text-gray-700"
                    >
                      Notes
                    </label>
                    <textarea
                      {...register('notes')}
                      rows={3}
                      className="mt-1 shadow-sm focus:ring-primary-500 focus:border-primary-500 block w-full sm:text-sm border border-gray-300 rounded-md"
                      placeholder="Any additional notes or instructions..."
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end space-x-3">
            <button
              type="button"
              onClick={() => navigate('/deliveries')}
              className="bg-white py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Creating...' : 'Create Delivery'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateDelivery;
