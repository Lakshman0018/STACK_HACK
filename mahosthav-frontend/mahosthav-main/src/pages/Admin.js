import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Flower2, Shield, CheckCircle, XCircle, Mail, User, CreditCard, Calendar, ArrowLeft, Filter, LogOut, AlertCircle } from 'lucide-react';
import Footer from '../components/Footer';

function Admin() {
  const navigate = useNavigate();
  const [registrations, setRegistrations] = useState([]);
  const [filter, setFilter] = useState('all');
  const [emailSent, setEmailSent] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    paid: 0,
    revenue: 0
  });

  // Fetch registrations from backend
  useEffect(() => {
    fetchRegistrations();
  }, []);

  const fetchRegistrations = async () => {
    try {
      setIsLoading(true);
      const token = sessionStorage.getItem('adminToken');
      
      const response = await fetch('http://localhost:5000/api/admin/dashboard', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      const data = await response.json();

      if (response.ok && data.ok) {
        setRegistrations(data.participants);
        setStats(data.stats);
      } else {
        setError(data.error || 'Failed to fetch registrations');
      }
    } catch (error) {
      console.error('Fetch error:', error);
      setError('Failed to load registrations. Please check your connection.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem('adminAuthenticated');
    sessionStorage.removeItem('adminLoginTime');
    sessionStorage.removeItem('adminToken');
    sessionStorage.removeItem('adminUsername');
    navigate('/admin/login');
  };

  const handleMarkAsPaid = async (participant) => {
    try {
      const token = sessionStorage.getItem('adminToken');
      
      // Use the new flexible endpoint that matches by phone, full_name, or college_id
      const response = await fetch(`http://localhost:5000/api/admin/participants/approve-by-details`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ 
          phone: participant.phone,
          full_name: participant.full_name,
          college_id: participant.college_id,
          paid_status: 'paid' 
        })
      });

      const data = await response.json();

      if (response.ok && data.ok) {
        // Update local state using the participant's MHID
        setRegistrations((prev) =>
          prev.map((reg) =>
            reg.mhid === participant.mhid ? { ...reg, paid_status: 'paid' } : reg
          )
        );
        
        // Update stats
        setStats(prev => ({
          ...prev,
          paid: prev.paid + 1,
          pending: prev.pending - 1,
          revenue: prev.revenue + (participant?.registration_fee || 0)
        }));
        
        // Show success notification
        setEmailSent(participant);
        setTimeout(() => setEmailSent(null), 3000);
      } else {
        alert(data.error || 'Failed to update payment status');
      }
    } catch (error) {
      console.error('Update error:', error);
      alert('Failed to update payment status. Please try again.');
    }
  };

  const getFilteredRegistrations = () => {
    if (filter === 'all') return registrations;
    return registrations.filter(reg => reg.paid_status === filter);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-yellow-50">
      {/* Header */}
      <div className="bg-gradient-animated text-white py-12 px-4">
        <div className="container mx-auto">
          <div className="flex justify-between items-start mb-6">
            <Link
              to="/home"
              className="inline-flex items-center space-x-2 text-white/80 hover:text-white transition-colors group"
            >
              <ArrowLeft className="group-hover:-translate-x-1 transition-transform" size={20} />
              <span>Back to Home</span>
            </Link>
            
            <button
              onClick={handleLogout}
              className="inline-flex items-center space-x-2 px-4 py-2 bg-white/10 hover:bg-white/20 backdrop-blur-lg rounded-lg transition-all duration-300 border border-white/20"
            >
              <LogOut size={18} />
              <span>Logout</span>
            </button>
          </div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 backdrop-blur-lg rounded-full mb-4 animate-float">
              <Shield size={32} />
            </div>
            <h1 className="text-3xl md:text-5xl font-extrabold mb-2 text-shadow-lg">
              Admin Dashboard
            </h1>
            <p className="text-lg md:text-xl text-purple-100">
              Manage event registrations and payments
            </p>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border-2 border-red-200 rounded-lg flex items-center space-x-3">
            <AlertCircle className="text-red-600" size={24} />
            <p className="text-red-800">{error}</p>
          </div>
        )}

        {/* Loading State */}
        {isLoading ? (
          <div className="flex items-center justify-center py-20">
            <div className="w-16 h-16 border-4 border-lotus-purple-200 border-t-lotus-purple-600 rounded-full animate-spin"></div>
          </div>
        ) : (
          <>
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {[
            { label: 'Total Registrations', value: stats.total, icon: User, color: 'from-blue-500 to-blue-600' },
            { label: 'Pending', value: stats.pending, icon: Calendar, color: 'from-yellow-500 to-orange-600' },
            { label: 'Confirmed', value: stats.paid, icon: CheckCircle, color: 'from-green-500 to-green-600' },
            { label: 'Revenue', value: `₹${stats.revenue}`, icon: CreditCard, color: 'from-purple-500 to-pink-600' }
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-lg p-6 border-2 border-purple-100 hover:shadow-xl transition-all duration-300"
            >
              <div className={`inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r ${stat.color} rounded-lg mb-3`}>
                <stat.icon className="text-white" size={24} />
              </div>
              <div className="text-3xl font-bold text-gray-800 mb-1">{stat.value}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-xl shadow-lg p-4 mb-6 border-2 border-purple-100"
        >
          <div className="flex items-center space-x-4">
            <Filter className="text-lotus-purple-600" size={20} />
            <span className="font-semibold text-gray-700">Filter by Status:</span>
            <div className="flex space-x-2">
              {[
                { id: 'all', label: 'All' },
                { id: 'pending', label: 'Pending' },
                { id: 'paid', label: 'Paid' }
              ].map((filterOption) => (
                <button
                  key={filterOption.id}
                  onClick={() => setFilter(filterOption.id)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                    filter === filterOption.id
                      ? 'bg-lotus-purple-600 text-white shadow-md'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {filterOption.label}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Email Notification */}
        <AnimatePresence>
          {emailSent && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="mb-6 p-4 bg-green-50 border-2 border-green-400 rounded-xl flex items-center space-x-3 shadow-lg"
            >
              <Mail className="text-green-600" size={24} />
              <div className="flex-1">
                <p className="text-green-800 font-semibold">
                  Payment approved for {emailSent.full_name}
                </p>
                <p className="text-green-700 text-sm">
                  {emailSent.full_name} ({emailSent.mhid}) has been marked as paid.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Registrations Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white rounded-xl shadow-lg overflow-hidden border-2 border-purple-100"
        >
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-lotus-purple-600 to-lotus-pink-600 text-white">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold">MH-ID</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">Name</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">Events</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">Fee</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">Status</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <AnimatePresence mode="popLayout">
                  {getFilteredRegistrations().map((reg, index) => (
                    <motion.tr
                      key={reg.mhid}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      transition={{ delay: index * 0.05 }}
                      className="hover:bg-purple-50 transition-colors duration-200"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-2">
                          <CreditCard className="text-lotus-purple-600" size={16} />
                          <span className="font-medium text-gray-900">{reg.mhid}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div>
                          <div className="font-medium text-gray-900">{reg.full_name}</div>
                          <div className="text-sm text-gray-500">{reg.email}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="space-y-1">
                          {(reg.event_names && reg.event_names.length > 0) ? (
                            reg.event_names.map((event, i) => (
                              <div key={i} className="text-sm text-gray-700 flex items-center">
                                <span className="w-2 h-2 bg-lotus-purple-400 rounded-full mr-2"></span>
                                {event}
                              </div>
                            ))
                          ) : (
                            <div className="text-sm text-gray-500 italic">No events</div>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="font-bold text-green-600">₹{reg.registration_fee || 0}</span>
                      </td>
                      <td className="px-6 py-4">
                        {reg.paid_status === 'paid' ? (
                          <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                            <CheckCircle size={14} className="mr-1" />
                            Paid
                          </span>
                        ) : (
                          <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-yellow-100 text-yellow-800">
                            <XCircle size={14} className="mr-1" />
                            Pending
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        {reg.paid_status === 'pending' ? (
                          <button
                            onClick={() => handleMarkAsPaid(reg)}
                            className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-green-500 to-green-600 text-white text-sm font-medium rounded-lg hover:from-green-600 hover:to-green-700 transform hover:scale-105 transition-all duration-300 shadow-md hover:shadow-lg"
                          >
                            <CheckCircle size={16} className="mr-1" />
                            Mark as Paid
                          </button>
                        ) : (
                          <span className="text-green-600 font-medium flex items-center">
                            <CheckCircle size={16} className="mr-1" />
                            Approved
                          </span>
                        )}
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </tbody>
            </table>
          </div>

          {getFilteredRegistrations().length === 0 && (
            <div className="text-center py-12">
              <Flower2 className="text-gray-300 mx-auto mb-4" size={48} />
              <p className="text-gray-500 text-lg">No registrations found</p>
            </div>
          )}
        </motion.div>
        </>
        )}
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default Admin;
