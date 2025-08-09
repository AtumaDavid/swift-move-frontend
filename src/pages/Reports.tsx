import React, { useState, useEffect } from 'react';
import { Package, Clock, CheckCircle, Users, Download } from 'lucide-react';

interface ReportData {
  deliveryStats: {
    total: number;
    pending: number;
    assigned: number;
    picked_up: number;
    in_transit: number;
    delivered: number;
    cancelled: number;
  };
  performanceMetrics: {
    averageDeliveryTime: number;
    onTimeDeliveryRate: number;
    customerSatisfaction: number;
  };
  driverStats: {
    totalDrivers: number;
    activeDrivers: number;
    topPerformers: Array<{
      name: string;
      deliveries: number;
      rating: number;
    }>;
  };
}

const Reports: React.FC = () => {
  const [reportData, setReportData] = useState<ReportData | null>(null);
  const [loading, setLoading] = useState(true);
  const [dateRange, setDateRange] = useState('7'); // days
  const [reportType, setReportType] = useState('overview');

  useEffect(() => {
    fetchReportData();
  }, [dateRange, reportType]);

  const fetchReportData = async () => {
    try {
      // Mock data for now - this would come from backend analytics endpoints
      setReportData({
        deliveryStats: {
          total: 156,
          pending: 12,
          assigned: 8,
          picked_up: 15,
          in_transit: 23,
          delivered: 89,
          cancelled: 9,
        },
        performanceMetrics: {
          averageDeliveryTime: 4.2,
          onTimeDeliveryRate: 87.5,
          customerSatisfaction: 4.6,
        },
        driverStats: {
          totalDrivers: 15,
          activeDrivers: 12,
          topPerformers: [
            { name: 'John Doe', deliveries: 23, rating: 4.8 },
            { name: 'Jane Smith', deliveries: 19, rating: 4.7 },
            { name: 'Mike Johnson', deliveries: 17, rating: 4.6 },
          ],
        },
      });
    } catch (error) {
      console.error('Error fetching report data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleExportReport = () => {
    // This would generate and download a report
    console.log('Exporting report...');
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
      </div>
    );
  }

  if (!reportData) {
    return (
      <div className="text-center py-12">
        <p className="text-sm text-gray-500">No report data available.</p>
      </div>
    );
  }

  return (
    <div>
      <div className="sm:flex sm:items-center">
        <div className="sm:flex-auto">
          <h1 className="text-2xl font-bold text-gray-900">
            Reports & Analytics
          </h1>
          <p className="mt-2 text-sm text-gray-700">
            Comprehensive insights into your delivery operations.
          </p>
        </div>
        <div className="mt-4 sm:mt-0 sm:ml-16 sm:flex-none">
          <button
            onClick={handleExportReport}
            className="inline-flex items-center justify-center rounded-md border border-transparent bg-primary-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 sm:w-auto"
          >
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="mt-6 flex flex-col sm:flex-row gap-4">
        <div className="relative">
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="block w-full pl-3 pr-10 py-2 text-base border border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md"
          >
            <option value="7">Last 7 days</option>
            <option value="30">Last 30 days</option>
            <option value="90">Last 3 months</option>
            <option value="365">Last year</option>
          </select>
        </div>
        <div className="relative">
          <select
            value={reportType}
            onChange={(e) => setReportType(e.target.value)}
            className="block w-full pl-3 pr-10 py-2 text-base border border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md"
          >
            <option value="overview">Overview</option>
            <option value="deliveries">Delivery Performance</option>
            <option value="drivers">Driver Analytics</option>
            <option value="customers">Customer Insights</option>
          </select>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Package className="h-6 w-6 text-gray-400" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    Total Deliveries
                  </dt>
                  <dd className="text-lg font-medium text-gray-900">
                    {reportData.deliveryStats.total}
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Clock className="h-6 w-6 text-gray-400" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    Avg Delivery Time
                  </dt>
                  <dd className="text-lg font-medium text-gray-900">
                    {reportData.performanceMetrics.averageDeliveryTime}h
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <CheckCircle className="h-6 w-6 text-gray-400" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    On-Time Rate
                  </dt>
                  <dd className="text-lg font-medium text-gray-900">
                    {reportData.performanceMetrics.onTimeDeliveryRate}%
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Users className="h-6 w-6 text-gray-400" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    Active Drivers
                  </dt>
                  <dd className="text-lg font-medium text-gray-900">
                    {reportData.driverStats.activeDrivers}
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* Delivery Status Chart */}
        <div className="bg-white shadow rounded-lg p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            Delivery Status Distribution
          </h3>
          <div className="space-y-3">
            {Object.entries(reportData.deliveryStats)
              .filter(([key]) => key !== 'total')
              .map(([status, count]) => (
                <div key={status} className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-700 capitalize">
                    {status.replace('_', ' ')}
                  </span>
                  <div className="flex items-center space-x-2">
                    <div className="w-32 bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-primary-600 h-2 rounded-full"
                        style={{
                          width: `${
                            (count / reportData.deliveryStats.total) * 100
                          }%`,
                        }}
                      ></div>
                    </div>
                    <span className="text-sm text-gray-500 w-8">{count}</span>
                  </div>
                </div>
              ))}
          </div>
        </div>

        {/* Top Performers */}
        <div className="bg-white shadow rounded-lg p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            Top Performing Drivers
          </h3>
          <div className="space-y-4">
            {reportData.driverStats.topPerformers.map((driver, index) => (
              <div
                key={driver.name}
                className="flex items-center justify-between"
              >
                <div className="flex items-center space-x-3">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                      <span className="text-sm font-medium text-primary-600">
                        {index + 1}
                      </span>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      {driver.name}
                    </p>
                    <p className="text-sm text-gray-500">
                      {driver.deliveries} deliveries
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">
                    ⭐ {driver.rating}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
