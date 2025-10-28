import React, {useState, useEffect} from 'react';
import { 
    CheckCircle,
    TicketCheckIcon,
    LogOut,
    Home,
    LayoutDashboard,
    Clock,
    AlertCircle,
    TrendingUp,
    Plus,
    ArrowRight
    } from 'lucide-react';


function Dashboard({ user, onLogout, onNavigate}) {
    const [tickets, setTickets] = useState([]);
    const [loading, setLoading] = useState(true);

//Load tickets from localStorage
    useEffect(()=> {
        if (user){
            const allTickets = JSON.parse(localStorage.getItem('tickets') || '[]');
            const userTickets = allTickets.filter(ticket => ticket.userId === user.id);
            setTickets(userTickets);
            setLoading(false);
        }
    }, [user]);
    //Calculate statistics
    const stats = {
        total: tickets.length,
        open: tickets.filter(t => t.status === 'Open').length,
        inProgress: tickets.filter (t => t.status === 'In Progress').length,
        resolved: tickets.filter(t=> t.status === 'closed' || t.status === 'resolved').length,
    };
    //Calculate completion rate
    const completionRate = stats.total > 0 ? Math.round((stats.resolved / stats.total) * 100) : 0;
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-[1440px] mx-auto">
        {/* Header */}
        <header className="bg-white shadow-sm border-b border-gray-200">
          <div className="px-6 lg:px-12 py-4 flex justify-between items-center">
            {/*Logo */}
            <div className="flex items-center gap-3">
              <TicketCheckIcon className="w-8 h-8 text-indigo-600" />
              <span className="text-2xl font-bold text-gray-800">TicketFlow</span>
            </div>
            {/* User Info & Actions */}
            <div className="flex items-center gap-4">
                <div className="hidden md:block text-right">
                    <p className='text-sm text-gray-500'>Welcome back,</p>
                    <p className='text-sm font-semibold text-gray-900'>{user.name}!</p>
                </div>
             
              <button
                onClick={onLogout}
                className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all font-medium"
              >
                <LogOut className="w-5 h-5" />
                <span className='hidden sm:inline'>Logout</span>
              </button>
            </div>
          </div>
        </header>

        {/* Main Dashboard Content */}
        <main className='px-6 lg:px-12 py-8'>

        {/* Page Title & Quick Actions */}
        <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Dashboard</h1>
              <p className="text-gray-600">Overview of your ticket management system</p>
            </div>
            
            {/* Quick Action Button */}
            <button
              onClick={() => onNavigate('tickets')}
              className="flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-all shadow-lg hover:shadow-xl hover:scale-105 font-semibold"
            >
              <Plus className="w-5 h-5" />
              <span>New Ticket</span>
            </button>
          </div>

          {/* Statistics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            
            {/* Total Tickets Card */}
            <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition-shadow border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                  <TicketCheckIcon className="w-6 h-6 text-blue-600" />
                </div>
                <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                  ALL
                </span>
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">{stats.total}</h3>
              <p className="text-sm text-gray-600 font-medium">Total Tickets</p>
            </div>

            {/* Open Tickets Card */}
            <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition-shadow border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center">
                  <AlertCircle className="w-6 h-6 text-yellow-600" />
                </div>
                <span className="text-xs font-semibold text-yellow-600 bg-yellow-50 px-3 py-1 rounded-full">
                  OPEN
                </span>
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">{stats.open}</h3>
              <p className="text-sm text-gray-600 font-medium">Open Tickets</p>
            </div>

            {/* In Progress Card */}
            <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition-shadow border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                  <Clock className="w-6 h-6 text-purple-600" />
                </div>
                <span className="text-xs font-semibold text-purple-600 bg-purple-50 px-3 py-1 rounded-full">
                  ACTIVE
                </span>
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">{stats.inProgress}</h3>
              <p className="text-sm text-gray-600 font-medium">In Progress</p>
            </div>

            {/* Resolved Tickets Card */}
            <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition-shadow border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                </div>
                <span className="text-xs font-semibold text-green-600 bg-green-50 px-3 py-1 rounded-full">
                  DONE
                </span>
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">{stats.resolved}</h3>
              <p className="text-sm text-gray-600 font-medium">Resolved Tickets</p>
            </div>
          </div>

          {/* Navigation Cards / Quick Links */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            
            {/* Ticket Management Link */}
            <div 
              onClick={() => onNavigate('tickets')}
              className="bg-linear-to-br from-indigo-500 to-purple-600 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all cursor-pointer group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <LayoutDashboard className="w-7 h-7 text-white" />
                </div>
                <ArrowRight className="w-6 h-6 text-white/80 group-hover:translate-x-1 transition-transform" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Ticket Management</h3>
              <p className="text-indigo-100 mb-4">Create, view, edit, and manage all your support tickets in one place.</p>
              <div className="flex items-center gap-2 text-white font-semibold">
                <span>Manage Tickets</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>

            {/* Performance Overview */}
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-200">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-1">Performance</h3>
                  <p className="text-sm text-gray-600">Your ticket resolution rate</p>
                </div>
                <div className="w-14 h-14 bg-indigo-100 rounded-xl flex items-center justify-center">
                  <TrendingUp className="w-7 h-7 text-indigo-600" />
                </div>
              </div>

              {/* Completion Rate */}
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-600">Completion Rate</span>
                  <span className="text-2xl font-bold text-indigo-600">{completionRate}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div 
                    className="bg-linear-to-r from-indigo-500 to-purple-600 h-3 rounded-full transition-all duration-500"
                    style={{ width: `${completionRate}%` }}
                  ></div>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-200">
                <div className="text-center">
                  <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
                  <p className="text-xs text-gray-600">Total</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-yellow-600">{stats.open + stats.inProgress}</p>
                  <p className="text-xs text-gray-600">Active</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-green-600">{stats.resolved}</p>
                  <p className="text-xs text-gray-600">Resolved</p>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Tickets */}
          <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 border border-gray-200">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-1">Recent Tickets</h2>
                <p className="text-sm text-gray-600">Your latest support requests</p>
              </div>
              <button
                onClick={() => onNavigate('tickets')}
                className="text-indigo-600 hover:text-indigo-700 font-semibold text-sm flex items-center gap-1 hover:gap-2 transition-all"
              >
                View All
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {loading ? (
              <div className="text-center py-12">
                <div className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin mx-auto mb-4"></div>
                <p className="text-gray-600">Loading tickets...</p>
              </div>
            ) : tickets.length === 0 ? (
              <div className="text-center py-12">
                <TicketCheckIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No tickets yet</h3>
                <p className="text-gray-600 mb-6">Create your first ticket to get started</p>
                <button
                  onClick={() => onNavigate('tickets')}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-all font-semibold"
                >
                  <Plus className="w-5 h-5" />
                  Create Ticket
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {tickets.slice(0, 5).map((ticket) => (
                  <div 
                    key={ticket.id} 
                    className="flex items-center justify-between p-4 bg-gray-50 hover:bg-gray-100 rounded-xl transition-all cursor-pointer border border-gray-200"
                    onClick={() => onNavigate('tickets')}
                  >
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 mb-1">{ticket.title}</h3>
                      <div className="flex items-center gap-3 text-sm">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          ticket.priority === 'high' ? 'bg-red-100 text-red-700' :
                          ticket.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-green-100 text-green-700'
                        }`}>
                          {ticket.priority}
                        </span>
                        <span className="text-gray-500">
                          {new Date(ticket.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                    <span className={`px-4 py-2 rounded-lg text-sm font-medium ${
                      ticket.status === 'open' ? 'bg-yellow-100 text-yellow-800' :
                      ticket.status === 'in-progress' ? 'bg-purple-100 text-purple-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {ticket.status === 'in-progress' ? 'In Progress' : ticket.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Quick Actions Footer */}
          <div className="mt-8 p-6 bg-linear-to-r from-indigo-50 to-purple-50 rounded-2xl border border-indigo-100">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-1">Need help getting started?</h3>
                <p className="text-sm text-gray-600">Check out our guide or create your first ticket</p>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => onNavigate('hero')}
                  className="flex items-center gap-2 px-5 py-2.5 bg-white text-gray-700 rounded-lg hover:bg-gray-50 transition-all font-medium shadow-sm"
                >
                  <Home className="w-4 h-4" />
                  Home
                </button>
                <button
                  onClick={() => onNavigate('tickets')}
                  className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-all font-medium shadow-md"
                >
                  <LayoutDashboard className="w-4 h-4" />
                  Manage Tickets
                </button>
              </div>
            </div>
          </div>

        </main>
      </div>
    </div>
  );
};

export default Dashboard;
