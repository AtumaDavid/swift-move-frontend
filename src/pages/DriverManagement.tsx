import React, { useState, useEffect } from 'react';
import { Search, MapPin, Clock, Star, Phone, Mail } from 'lucide-react';
import toast from 'react-hot-toast';

interface Driver {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  isActive: boolean;
  currentLocation?: {
    lat: number;
    lng: number;
    address: string;
  };
  stats: {
    totalDeliveries: number;
    completedDeliveries: number;
    averageRating: number;
    onTimeRate: number;
  };
  currentDelivery?: {
    _id: string;
    customerName: string;
    status: string;
    estimatedTime: string;
  };
}

const DriverManagement: React.FC = () => {
  const [drivers, setDrivers] = useState<Driver[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  useEffect(() => {
    fetchDrivers();
  }, [statusFilter]);

  const fetchDrivers = async () => {
    try {
      // Mock data for now - this would come from backend
      setDrivers([
        {
          _id: '1',
          name: 'John Doe',
          email: 'john@example.com',
          phone: '+1234567890',
          isActive: true,
          currentLocation: {
            lat: 40.7128,
            lng: -74.006,
            address: '123 Main St, New York, NY',
          },
          stats: {
            totalDeliveries: 156,
            completedDeliveries: 142,
            averageRating: 4.8,
            onTimeRate: 94.2,
          },
          currentDelivery: {
            _id: 'del1',
            customerName: 'Alice Johnson',
            status: 'in_transit',
            estimatedTime: '15 mins',
          },
        },
        {
          _id: '2',
          name: 'Jane Smith',
          email: 'jane@example.com',
          phone: '+1234567891',
          isActive: true,
          currentLocation: {
            lat: 40.7589,
            lng: -73.9851,
            address: '456 Park Ave, New York, NY',
          },
          stats: {
            totalDeliveries: 134,
            completedDeliveries: 128,
            averageRating: 4.7,
            onTimeRate: 91.8,
          },
        },
        {
          _id: '3',
          name: 'Mike Johnson',
          email: 'mike@example.com',
          phone: '+1234567892',
          isActive: false,
          stats: {
            totalDeliveries: 89,
            completedDeliveries: 85,
            averageRating: 4.6,
            onTimeRate: 88.5,
          },
        },
      ]);
    } catch (error) {
      console.error('Error fetching drivers:', error);
      toast.error('Failed to fetch drivers');
    } finally {
      setLoading(false);
    }
  };

  const handleToggleDriverStatus = async (
    driverId: string,
    isActive: boolean
  ) => {
    try {
      // This would call the backend API
      await new Promise((resolve) => setTimeout(resolve, 500)); // Mock API call
      toast.success(
        `Driver ${isActive ? 'activated' : 'deactivated'} successfully`
      );
      fetchDrivers();
    } catch (error: any) {
      toast.error('Failed to update driver status');
    }
  };

  const filteredDrivers = drivers.filter((driver) => {
    const matchesSearch =
      driver.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      driver.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus =
      statusFilter === '' ||
      (statusFilter === 'active' && driver.isActive) ||
      (statusFilter === 'inactive' && !driver.isActive) ||
      (statusFilter === 'busy' && driver.currentDelivery) ||
      (statusFilter === 'available' &&
        !driver.currentDelivery &&
        driver.isActive);

    return matchesSearch && matchesStatus;
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="sm:flex sm:items-center">
        <div className="sm:flex-auto">
          <h1 className="text-2xl font-bold text-gray-900">
            Driver Management
          </h1>
          <p className="mt-2 text-sm text-gray-700">
            Monitor driver locations, performance, and availability.
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="mt-6 flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="Search drivers..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
          />
        </div>
        <div className="relative">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="block w-full pl-3 pr-10 py-2 text-base border border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md"
          >
            <option value="">All Drivers</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="available">Available</option>
            <option value="busy">Busy</option>
          </select>
        </div>
      </div>

      {/* Driver Cards */}
      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredDrivers.map((driver) => (
          <div
            key={driver._id}
            className="bg-white overflow-hidden shadow rounded-lg"
          >
            <div className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <div className="h-10 w-10 rounded-full bg-gray-300 flex items-center justify-center">
                      <span className="text-sm font-medium text-gray-700">
                        {driver.name
                          .split(' ')
                          .map((n) => n[0])
                          .join('')}
                      </span>
                    </div>
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-medium text-gray-900">
                      {driver.name}
                    </h3>
                    <div className="flex items-center mt-1">
                      <span
                        className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          driver.isActive
                            ? driver.currentDelivery
                              ? 'bg-yellow-100 text-yellow-800'
                              : 'bg-green-100 text-green-800'
                            : 'bg-red-100 text-red-800'
                        }`}
                      >
                        {driver.isActive
                          ? driver.currentDelivery
                            ? 'Busy'
                            : 'Available'
                          : 'Inactive'}
                      </span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() =>
                    handleToggleDriverStatus(driver._id, !driver.isActive)
                  }
                  className={`px-3 py-1 text-xs font-medium rounded-md ${
                    driver.isActive
                      ? 'bg-red-100 text-red-800 hover:bg-red-200'
                      : 'bg-green-100 text-green-800 hover:bg-green-200'
                  }`}
                >
                  {driver.isActive ? 'Deactivate' : 'Activate'}
                </button>
              </div>

              <div className="mt-4 space-y-3">
                <div className="flex items-center text-sm text-gray-500">
                  <Mail className="h-4 w-4 mr-2" />
                  {driver.email}
                </div>
                {driver.phone && (
                  <div className="flex items-center text-sm text-gray-500">
                    <Phone className="h-4 w-4 mr-2" />
                    {driver.phone}
                  </div>
                )}
                {driver.currentLocation && (
                  <div className="flex items-center text-sm text-gray-500">
                    <MapPin className="h-4 w-4 mr-2" />
                    {driver.currentLocation.address}
                  </div>
                )}
              </div>

              {driver.currentDelivery && (
                <div className="mt-4 p-3 bg-yellow-50 rounded-md">
                  <h4 className="text-sm font-medium text-yellow-800">
                    Current Delivery
                  </h4>
                  <p className="text-sm text-yellow-700 mt-1">
                    To: {driver.currentDelivery.customerName}
                  </p>
                  <div className="flex items-center mt-2">
                    <Clock className="h-4 w-4 text-yellow-600 mr-1" />
                    <span className="text-sm text-yellow-700">
                      ETA: {driver.currentDelivery.estimatedTime}
                    </span>
                  </div>
                </div>
              )}

              <div className="mt-4 grid grid-cols-2 gap-4">
                <div className="text-center">
                  <p className="text-2xl font-semibold text-gray-900">
                    {driver.stats.completedDeliveries}
                  </p>
                  <p className="text-sm text-gray-500">Completed</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center">
                    <Star className="h-4 w-4 text-yellow-400 mr-1" />
                    <p className="text-2xl font-semibold text-gray-900">
                      {driver.stats.averageRating}
                    </p>
                  </div>
                  <p className="text-sm text-gray-500">Rating</p>
                </div>
              </div>

              <div className="mt-4">
                <div className="flex justify-between text-sm text-gray-500 mb-1">
                  <span>On-time Rate</span>
                  <span>{driver.stats.onTimeRate}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-green-600 h-2 rounded-full"
                    style={{ width: `${driver.stats.onTimeRate}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredDrivers.length === 0 && (
        <div className="text-center py-12">
          <p className="text-sm text-gray-500">No drivers found.</p>
        </div>
      )}
    </div>
  );
};

export default DriverManagement;
