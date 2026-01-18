import React, { useState, useEffect, lazy, Suspense } from 'react';
import { Camera, BarChart3, Home, Building2, Calendar, Users, Star, Settings, LogOut, Search, Bell, Menu, X, TrendingUp, AlertCircle, CheckCircle, Clock, DollarSign, Filter, Download, Eye, Edit, Trash2, Plus, ChevronRight, RefreshCw } from 'lucide-react';

// API Configuration
const API_BASE = 'https://your-api-domain.com/admin/api';

// Lazy loaded components
const Dashboard = lazy(() => Promise.resolve({ default: DashboardContent }));
const Analytics = lazy(() => Promise.resolve({ default: AnalyticsContent }));
const Hostels = lazy(() => Promise.resolve({ default: HostelsContent }));
const Bookings = lazy(() => Promise.resolve({ default: BookingsContent }));
const Students = lazy(() => Promise.resolve({ default: StudentsContent }));
const Reviews = lazy(() => Promise.resolve({ default: ReviewsContent }));
const SettingsPage = lazy(() => Promise.resolve({ default: SettingsContent }));

// Loading Spinner Component
const LoadingSpinner = () => (
  <div className="flex items-center justify-center min-h-screen">
    <div className="w-16 h-16 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
  </div>
);

// Main App Component
export default function AdminApp() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentScreen, setCurrentScreen] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Check authentication status
    const token = localStorage.getItem('admin_token');
    if (token) {
      setIsAuthenticated(true);
      setUser({ name: 'Admin', role: 'Super Admin' });
    }
  }, []);

  const handleLogin = (credentials) => {
    // Simulate login
    localStorage.setItem('admin_token', 'dummy_token');
    setIsAuthenticated(true);
    setUser({ name: 'Admin', role: 'Super Admin' });
  };

  const handleLogout = () => {
    localStorage.removeItem('admin_token');
    setIsAuthenticated(false);
    setUser(null);
    setCurrentScreen('dashboard');
  };

  if (!isAuthenticated) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed lg:static inset-y-0 left-0 z-50
        w-72 bg-white border-r border-gray-200
        transform transition-transform duration-300 ease-in-out
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center">
                <Building2 className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">Hostelo Hub</span>
            </div>
            <button 
              className="lg:hidden p-2 hover:bg-gray-100 rounded-lg"
              onClick={() => setSidebarOpen(false)}
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto p-4">
            <div className="space-y-6">
              <NavSection title="Main">
                <NavItem 
                  icon={<Home className="w-5 h-5" />}
                  label="Dashboard"
                  active={currentScreen === 'dashboard'}
                  onClick={() => { setCurrentScreen('dashboard'); setSidebarOpen(false); }}
                />
                <NavItem 
                  icon={<BarChart3 className="w-5 h-5" />}
                  label="Analytics"
                  active={currentScreen === 'analytics'}
                  onClick={() => { setCurrentScreen('analytics'); setSidebarOpen(false); }}
                />
              </NavSection>

              <NavSection title="Management">
                <NavItem 
                  icon={<Building2 className="w-5 h-5" />}
                  label="Hostels"
                  active={currentScreen === 'hostels'}
                  onClick={() => { setCurrentScreen('hostels'); setSidebarOpen(false); }}
                />
                <NavItem 
                  icon={<Calendar className="w-5 h-5" />}
                  label="Bookings"
                  badge={3}
                  active={currentScreen === 'bookings'}
                  onClick={() => { setCurrentScreen('bookings'); setSidebarOpen(false); }}
                />
                <NavItem 
                  icon={<Users className="w-5 h-5" />}
                  label="Students"
                  active={currentScreen === 'students'}
                  onClick={() => { setCurrentScreen('students'); setSidebarOpen(false); }}
                />
                <NavItem 
                  icon={<Star className="w-5 h-5" />}
                  label="Reviews"
                  badge={5}
                  active={currentScreen === 'reviews'}
                  onClick={() => { setCurrentScreen('reviews'); setSidebarOpen(false); }}
                />
              </NavSection>

              <NavSection title="Configuration">
                <NavItem 
                  icon={<Settings className="w-5 h-5" />}
                  label="Settings"
                  active={currentScreen === 'settings'}
                  onClick={() => { setCurrentScreen('settings'); setSidebarOpen(false); }}
                />
              </NavSection>
            </div>
          </nav>

          {/* User Profile */}
          <div className="p-4 border-t border-gray-200">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center text-white font-semibold">
                  A
                </div>
                <div>
                  <div className="text-sm font-semibold text-gray-900">{user?.name}</div>
                  <div className="text-xs text-gray-500">{user?.role}</div>
                </div>
              </div>
              <button 
                onClick={handleLogout}
                className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
              >
                <LogOut className="w-4 h-4 text-gray-600" />
              </button>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="bg-white border-b border-gray-200 px-4 lg:px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4 flex-1">
              <button 
                className="lg:hidden p-2 hover:bg-gray-100 rounded-lg"
                onClick={() => setSidebarOpen(true)}
              >
                <Menu className="w-6 h-6" />
              </button>
              
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search hostels, students, bookings..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>

            <button className="relative p-2 hover:bg-gray-100 rounded-lg ml-4">
              <Bell className="w-6 h-6 text-gray-600" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-6">
          <Suspense fallback={<LoadingSpinner />}>
            {currentScreen === 'dashboard' && <Dashboard />}
            {currentScreen === 'analytics' && <Analytics />}
            {currentScreen === 'hostels' && <Hostels />}
            {currentScreen === 'bookings' && <Bookings />}
            {currentScreen === 'students' && <Students />}
            {currentScreen === 'reviews' && <Reviews />}
            {currentScreen === 'settings' && <SettingsPage />}
          </Suspense>
        </main>
      </div>
    </div>
  );
}

// Navigation Components
function NavSection({ title, children }) {
  return (
    <div>
      <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 px-3">
        {title}
      </div>
      <div className="space-y-1">
        {children}
      </div>
    </div>
  );
}

function NavItem({ icon, label, badge, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`
        w-full flex items-center justify-between px-3 py-2.5 rounded-lg
        transition-colors duration-150
        ${active 
          ? 'bg-indigo-50 text-indigo-600 font-medium' 
          : 'text-gray-700 hover:bg-gray-50'
        }
      `}
    >
      <div className="flex items-center gap-3">
        {icon}
        <span className="text-sm">{label}</span>
      </div>
      {badge && (
        <span className="bg-red-500 text-white text-xs font-semibold px-2 py-0.5 rounded-full">
          {badge}
        </span>
      )}
    </button>
  );
}

// Login Screen
function LoginScreen({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      onLogin({ username, password });
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 to-purple-700 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden">
        <div className="p-8">
          <div className="flex items-center justify-center mb-8">
            <div className="w-16 h-16 bg-indigo-600 rounded-xl flex items-center justify-center">
              <Building2 className="w-10 h-10 text-white" />
            </div>
          </div>
          
          <h1 className="text-3xl font-bold text-center text-gray-900 mb-2">Welcome Back</h1>
          <p className="text-center text-gray-600 mb-8">Sign in to your admin account</p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="Enter your username"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="Enter your password"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors disabled:opacity-50"
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

// Dashboard Content
function DashboardContent() {
  const [stats, setStats] = useState({
    students: { total: 1234, active: 892, growth: 15 },
    hostels: { active: 45, featured: 12 },
    bookings: { total: 567, pending: 23, confirmed: 445 },
    revenue: { total: 1234567, last7: 98765 }
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">Dashboard Overview</h1>
        <p className="text-gray-600 mt-1">Welcome back! Here's what's happening with your hostels today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={<Users className="w-6 h-6" />}
          label="Total Students"
          value={stats.students.total.toLocaleString()}
          change={`+${stats.students.growth}%`}
          positive
          bgColor="bg-blue-50"
          iconColor="text-blue-600"
        />
        <StatCard
          icon={<Building2 className="w-6 h-6" />}
          label="Active Hostels"
          value={stats.hostels.active}
          bgColor="bg-green-50"
          iconColor="text-green-600"
        />
        <StatCard
          icon={<Calendar className="w-6 h-6" />}
          label="Total Bookings"
          value={stats.bookings.total}
          change={`${stats.bookings.pending} pending`}
          bgColor="bg-amber-50"
          iconColor="text-amber-600"
        />
        <StatCard
          icon={<DollarSign className="w-6 h-6" />}
          label="Total Revenue"
          value={`₹${(stats.revenue.total / 1000).toFixed(1)}K`}
          bgColor="bg-indigo-50"
          iconColor="text-indigo-600"
        />
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <QuickActionCard icon={<Plus />} label="Add Hostel" />
        <QuickActionCard icon={<Calendar />} label="View Bookings" />
        <QuickActionCard icon={<Users />} label="Manage Students" />
        <QuickActionCard icon={<BarChart3 />} label="View Analytics" />
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h2>
        <div className="space-y-4">
          <ActivityItem
            icon={<CheckCircle className="w-5 h-5 text-green-600" />}
            title="New booking confirmed"
            description="Student booked Sunshine Hostel"
            time="5 minutes ago"
          />
          <ActivityItem
            icon={<Star className="w-5 h-5 text-amber-500" />}
            title="New review received"
            description="5-star review for Green Valley Hostel"
            time="1 hour ago"
          />
          <ActivityItem
            icon={<Users className="w-5 h-5 text-blue-600" />}
            title="New student registered"
            description="Rahul Kumar joined the platform"
            time="2 hours ago"
          />
        </div>
      </div>
    </div>
  );
}

// Analytics Content
function AnalyticsContent() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">Analytics</h1>
        <p className="text-gray-600 mt-1">Deep insights into your business performance</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <MetricCard label="Conversion Rate" value="24.5%" trend="+3.2%" positive />
        <MetricCard label="Avg Booking Value" value="₹8,450" trend="+8.2%" positive />
        <MetricCard label="Customer Satisfaction" value="4.6/5" trend="+0.3" positive />
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-gray-900">Revenue Trend</h2>
          <div className="flex gap-2">
            <button className="px-3 py-1.5 text-sm bg-indigo-600 text-white rounded-lg">7 Days</button>
            <button className="px-3 py-1.5 text-sm border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">30 Days</button>
          </div>
        </div>
        <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
          <BarChart3 className="w-12 h-12 text-gray-300" />
        </div>
      </div>
    </div>
  );
}

// Hostels Content
function HostelsContent() {
  const hostels = [
    { id: 1, name: 'Sunshine Hostel', city: 'Patna', type: 'Boys', capacity: '25/30', rating: 4.5, verified: true },
    { id: 2, name: 'Green Valley', city: 'Kota', type: 'Girls', capacity: '18/20', rating: 4.8, verified: true },
    { id: 3, name: 'City Center PG', city: 'Lucknow', type: 'Unisex', capacity: '40/50', rating: 4.3, verified: false },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">Hostels</h1>
          <p className="text-gray-600 mt-1">Manage all hostels on your platform</p>
        </div>
        <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-indigo-700 flex items-center gap-2">
          <Plus className="w-4 h-4" />
          <span className="hidden sm:inline">Add Hostel</span>
        </button>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search hostels..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
          <Filter className="w-4 h-4" />
          Filters
        </button>
      </div>

      <div className="space-y-3">
        {hostels.map(hostel => (
          <HostelCard key={hostel.id} hostel={hostel} />
        ))}
      </div>
    </div>
  );
}

// Bookings Content
function BookingsContent() {
  const bookings = [
    { id: 1, student: 'Raj Kumar', hostel: 'Sunshine Hostel', amount: 8500, status: 'confirmed', date: '2025-01-10' },
    { id: 2, student: 'Priya Singh', hostel: 'Green Valley', amount: 9200, status: 'pending', date: '2025-01-12' },
    { id: 3, student: 'Amit Sharma', hostel: 'City Center PG', amount: 7800, status: 'completed', date: '2025-01-08' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">Bookings</h1>
        <p className="text-gray-600 mt-1">Manage and track all student bookings</p>
      </div>

      <div className="flex gap-3 overflow-x-auto pb-2">
        <FilterChip label="All" active />
        <FilterChip label="Pending" count={3} />
        <FilterChip label="Confirmed" />
        <FilterChip label="Completed" />
      </div>

      <div className="space-y-3">
        {bookings.map(booking => (
          <BookingCard key={booking.id} booking={booking} />
        ))}
      </div>
    </div>
  );
}

// Students Content
function StudentsContent() {
  const students = [
    { id: 1, name: 'Raj Kumar', email: 'raj@example.com', city: 'Patna', phone: '9876543210', status: 'active' },
    { id: 2, name: 'Priya Singh', email: 'priya@example.com', city: 'Kota', phone: '9876543211', status: 'active' },
    { id: 3, name: 'Amit Sharma', email: 'amit@example.com', city: 'Lucknow', phone: '9876543212', status: 'inactive' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">Students</h1>
        <p className="text-gray-600 mt-1">Manage all registered students</p>
      </div>

      <div className="space-y-3">
        {students.map(student => (
          <StudentCard key={student.id} student={student} />
        ))}
      </div>
    </div>
  );
}

// Reviews Content
function ReviewsContent() {
  const reviews = [
    { id: 1, student: 'Raj Kumar', hostel: 'Sunshine Hostel', rating: 5, text: 'Great facilities and friendly staff!', status: 'pending' },
    { id: 2, student: 'Priya Singh', hostel: 'Green Valley', rating: 4, text: 'Good location, clean rooms.', status: 'approved' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">Reviews</h1>
        <p className="text-gray-600 mt-1">Moderate and manage customer reviews</p>
      </div>

      <div className="space-y-3">
        {reviews.map(review => (
          <ReviewCard key={review.id} review={review} />
        ))}
      </div>
    </div>
  );
}

// Settings Content
function SettingsContent() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">Settings</h1>
        <p className="text-gray-600 mt-1">Configure your platform settings</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 divide-y divide-gray-200">
        <SettingItem icon={<Users />} title="Account Settings" description="Manage your account details" />
        <SettingItem icon={<Bell />} title="Notifications" description="Configure notification preferences" />
        <SettingItem icon={<Settings />} title="Platform Settings" description="General platform configuration" />
      </div>
    </div>
  );
}

// Reusable Components
function StatCard({ icon, label, value, change, positive, bgColor, iconColor }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
      <div className="flex items-center justify-between mb-3">
        <div className={`${bgColor} ${iconColor} p-2.5 rounded-lg`}>
          {icon}
        </div>
        {change && (
          <div className={`text-xs font-semibold ${positive ? 'text-green-600' : 'text-red-600'}`}>
            {change}
          </div>
        )}
      </div>
      <div className="text-sm text-gray-600 mb-1">{label}</div>
      <div className="text-2xl font-bold text-gray-900">{value}</div>
    </div>
  );
}

function QuickActionCard({ icon, label }) {
  return (
    <button className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 hover:shadow-md transition-shadow">
      <div className="flex flex-col items-center gap-2">
        <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-lg flex items-center justify-center">
          {icon}
        </div>
        <span className="text-sm font-medium text-gray-700">{label}</span>
      </div>
    </button>
  );
}

function ActivityItem({ icon, title, description, time }) {
  return (
    <div className="flex items-start gap-4">
      <div className="mt-0.5">{icon}</div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-gray-900">{title}</p>
        <p className="text-sm text-gray-600">{description}</p>
        <p className="text-xs text-gray-400 mt-1">{time}</p>
      </div>
    </div>
  );
}

function MetricCard({ label, value, trend, positive }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
      <div className="text-sm text-gray-600 mb-2">{label}</div>
      <div className="text-3xl font-bold text-gray-900 mb-2">{value}</div>
      <div className={`text-sm font-semibold ${positive ? 'text-green-600' : 'text-red-600'}`}>
        {trend}
      </div>
    </div>
  );
}

function HostelCard({ hostel }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
      <div className="flex items-start justify-between">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <h3 className="text-base font-semibold text-gray-900">{hostel.name}</h3>
            {hostel.verified && (
              <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
            )}
          </div>
          <div className="flex flex-wrap items-center gap-3 text-sm text-gray-600">
            <span>{hostel.city}</span>
            <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 text-xs font-medium">
              {hostel.type}
            </span>
            <span>{hostel.capacity}</span>
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              <span className="font-medium">{hostel.rating}</span>
            </div>
          </div>
        </div>
        <div className="flex gap-2 ml-4">
          <button className="p-2 hover:bg-gray-100 rounded-lg">
            <Eye className="w-4 h-4 text-gray-600" />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-lg">
            <Edit className="w-4 h-4 text-gray-600" />
          </button>
        </div>
      </div>
    </div>
  );
}

function BookingCard({ booking }) {
  const statusColors = {
    pending: 'bg-amber-50 text-amber-700',
    confirmed: 'bg-blue-50 text-blue-700',
    completed: 'bg-green-50 text-green-700',
    cancelled: 'bg-red-50 text-red-700'
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1 min-w-0">
          <h3 className="text-base font-semibold text-gray-900 mb-1">#{booking.id}</h3>
          <p className="text-sm text-gray-600">{booking.student}</p>
        </div>
        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${statusColors[booking.status]}`}>
          {booking.status}
        </span>
      </div>
      <div className="space-y-2 text-sm text-gray-600">
        <div className="flex items-center justify-between">
          <span>Hostel</span>
          <span className="font-medium text-gray-900">{booking.hostel}</span>
        </div>
        <div className="flex items-center justify-between">
          <span>Amount</span>
          <span className="font-semibold text-gray-900">₹{booking.amount.toLocaleString()}</span>
        </div>
        <div className="flex items-center justify-between">
          <span>Date</span>
          <span>{new Date(booking.date).toLocaleDateString()}</span>
        </div>
      </div>
      <div className="flex gap-2 mt-4 pt-4 border-t border-gray-200">
        <button className="flex-1 px-3 py-2 bg-indigo-50 text-indigo-600 rounded-lg text-sm font-medium hover:bg-indigo-100">
          View Details
        </button>
        {booking.status === 'pending' && (
          <button className="flex-1 px-3 py-2 bg-green-50 text-green-600 rounded-lg text-sm font-medium hover:bg-green-100">
            Approve
          </button>
        )}
      </div>
    </div>
  );
}

function StudentCard({ student }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 bg-indigo-600 rounded-full flex items-center justify-center text-white font-semibold text-lg flex-shrink-0">
          {student.name.charAt(0)}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-base font-semibold text-gray-900 mb-1">{student.name}</h3>
          <p className="text-sm text-gray-600 truncate">{student.email}</p>
          <div className="flex items-center gap-3 mt-1 text-xs text-gray-500">
            <span>{student.city}</span>
            <span>{student.phone}</span>
          </div>
        </div>
        <div className="flex flex-col items-end gap-2">
          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
            student.status === 'active' ? 'bg-green-50 text-green-700' : 'bg-gray-50 text-gray-700'
          }`}>
            {student.status}
          </span>
          <button className="p-2 hover:bg-gray-100 rounded-lg">
            <Eye className="w-4 h-4 text-gray-600" />
          </button>
        </div>
      </div>
    </div>
  );
}

function ReviewCard({ review }) {
  const stars = Array.from({ length: 5 }, (_, i) => i < review.rating);
  
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <h3 className="text-base font-semibold text-gray-900">{review.student}</h3>
            <div className="flex">
              {stars.map((filled, i) => (
                <Star key={i} className={`w-4 h-4 ${filled ? 'fill-amber-400 text-amber-400' : 'text-gray-300'}`} />
              ))}
            </div>
          </div>
          <p className="text-sm text-gray-600 mb-2">{review.hostel}</p>
          <p className="text-sm text-gray-700">{review.text}</p>
        </div>
      </div>
      {review.status === 'pending' && (
        <div className="flex gap-2 mt-4 pt-4 border-t border-gray-200">
          <button className="flex-1 px-3 py-2 bg-green-50 text-green-600 rounded-lg text-sm font-medium hover:bg-green-100">
            Approve
          </button>
          <button className="flex-1 px-3 py-2 bg-red-50 text-red-600 rounded-lg text-sm font-medium hover:bg-red-100">
            Reject
          </button>
        </div>
      )}
    </div>
  );
}

function FilterChip({ label, active, count }) {
  return (
    <button className={`
      px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap
      ${active 
        ? 'bg-indigo-600 text-white' 
        : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
      }
    `}>
      {label}
      {count && <span className="ml-2 px-1.5 py-0.5 bg-white bg-opacity-20 rounded text-xs">{count}</span>}
    </button>
  );
}

function SettingItem({ icon, title, description }) {
  return (
    <button className="w-full flex items-center gap-4 p-4 hover:bg-gray-50 transition-colors">
      <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center text-gray-600">
        {icon}
      </div>
      <div className="flex-1 text-left">
        <h3 className="text-sm font-semibold text-gray-900">{title}</h3>
        <p className="text-xs text-gray-600 mt-0.5">{description}</p>
      </div>
      <ChevronRight className="w-5 h-5 text-gray-400" />
    </button>
  );
}