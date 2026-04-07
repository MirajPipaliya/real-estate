import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';
import axios from 'axios';
import { Home, Users, MessageSquare, PlusCircle, Settings, BarChart, Trash2 } from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [properties, setProperties] = useState([]);
  const [usersList, setUsersList] = useState([]);
  const [formData, setFormData] = useState({ title: '', price: '', description: '' });
  const [loading, setLoading] = useState(false);

  // Simple Redirect if not authenticated (Bypassed if mock user active)
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Fetch properties and users for Admin Management
  useEffect(() => {
    if (activeTab === 'properties') {
      fetchProperties();
    } else if (activeTab === 'users') {
      fetchUsers();
    }
  }, [activeTab]);

  const fetchProperties = async () => {
    try {
      const res = await axios.get('http://localhost:8000/api/properties');
      setProperties(res.data);
    } catch (error) {
      console.error("Error fetching properties for admin panel", error);
    }
  };

  const handleAddProperty = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const newProp = {
        title: formData.title,
        description: formData.description,
        price: Number(formData.price),
        property_type: "House",
        status: "For Sale"
      };
      
      const token = localStorage.getItem('token');
      await axios.post('http://localhost:8000/api/properties', newProp, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      alert("Property Listed Successfully!");
      setFormData({ title: '', price: '', description: '' });
      setActiveTab('properties'); // auto-redirect back to table
    } catch (error) {
      alert("Failed to add property.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteProperty = async (id) => {
    if(!window.confirm("Are you sure you want to delete this property?")) return;
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`http://localhost:8000/api/properties/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setProperties(properties.filter(p => p.id !== id));
    } catch (error) {
      alert("Failed to delete property");
    }
  };

  const fetchUsers = async () => {
    try {
      const res = await axios.get('http://localhost:8000/api/auth/users');
      setUsersList(res.data);
    } catch (error) {
      console.error("Error fetching users", error);
    }
  };

  const handleDeleteUser = async (id) => {
    if(!window.confirm("Are you sure you want to permanently delete this user?")) return;
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`http://localhost:8000/api/auth/users/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setUsersList(usersList.filter(u => u.id !== id));
    } catch (error) {
      alert("Failed to delete user");
    }
  };

  const stats = [
    { label: 'Total Properties Managed', value: properties.length || '0', icon: Home },
    { label: 'Active Users', value: usersList.length || '0', icon: Users },
    { label: 'New Inquiries', value: '45', icon: MessageSquare },
  ];

  return (
    <div className="min-h-screen bg-earth/5 pt-8 pb-20 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar */}
          <div className="w-full md:w-64 space-y-2">
            <div className="glass p-6 rounded-3xl mb-4 border border-white/40 shadow-sm">
                <div className="w-16 h-16 bg-cognac text-white rounded-full flex items-center justify-center text-2xl font-serif font-bold mb-4">
                    {user?.email?.charAt(0).toUpperCase() || 'U'}
                </div>
                <h3 className="font-bold text-earth text-lg truncate">{user?.email}</h3>
                <p className="text-earth/60 capitalize text-sm">{user?.role} Account</p>
            </div>

            <div className="glass rounded-3xl overflow-hidden border border-white/40 shadow-sm">
                <button 
                  onClick={() => setActiveTab('overview')} 
                  className={`w-full flex items-center px-6 py-4 text-left transition-colors ${activeTab === 'overview' ? 'bg-cognac/10 text-cognac' : 'text-earth hover:bg-earth/5'}`}
                >
                    <BarChart className="h-5 w-5 mr-3" /> Overview
                </button>
                <button 
                  onClick={() => setActiveTab('properties')} 
                  className={`w-full flex items-center px-6 py-4 text-left transition-colors ${activeTab === 'properties' ? 'bg-cognac/10 text-cognac' : 'text-earth hover:bg-earth/5'}`}
                >
                    <Home className="h-5 w-5 mr-3" /> Manage Properties
                </button>
                {(user.role === 'admin') && (
                  <button 
                    onClick={() => setActiveTab('users')} 
                    className={`w-full flex items-center px-6 py-4 text-left transition-colors ${activeTab === 'users' ? 'bg-cognac/10 text-cognac' : 'text-earth hover:bg-earth/5'}`}
                  >
                      <Users className="h-5 w-5 mr-3" /> Manage Users
                  </button>
                )}
                <button 
                  onClick={() => setActiveTab('inquiries')} 
                  className={`w-full flex items-center px-6 py-4 text-left transition-colors ${activeTab === 'inquiries' ? 'bg-cognac/10 text-cognac' : 'text-earth hover:bg-earth/5'}`}
                >
                    <MessageSquare className="h-5 w-5 mr-3" /> Inquiries
                </button>
                {(user.role === 'admin' || user.role === 'agent') && (
                    <button 
                      onClick={() => setActiveTab('add')} 
                      className={`w-full flex items-center px-6 py-4 text-left transition-colors ${activeTab === 'add' ? 'bg-cognac/10 text-cognac' : 'text-earth hover:bg-earth/5'}`}
                    >
                        <PlusCircle className="h-5 w-5 mr-3" /> Add Property
                    </button>
                )}
                
                <button 
                  onClick={() => setActiveTab('settings')} 
                  className={`w-full flex items-center px-6 py-4 text-left transition-colors ${activeTab === 'settings' ? 'bg-cognac/10 text-cognac' : 'text-earth hover:bg-earth/5'}`}
                >
                    <Settings className="h-5 w-5 mr-3" /> Settings
                </button>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="flex-1">
            <h1 className="heading-secondary mb-8 capitalize">{activeTab.replace("-", " ")}</h1>
            
            {activeTab === 'overview' && (
              <div className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {stats.map((stat, i) => {
                          const Icon = stat.icon;
                          return (
                          <div key={i} className="glass p-6 rounded-3xl border border-white/40 flex items-center shadow-sm hover:-translate-y-1 transition-transform">
                              <div className="w-12 h-12 rounded-full bg-sky/50 flex items-center justify-center mr-4">
                                  <Icon className="h-6 w-6 text-cognac" />
                              </div>
                              <div>
                                  <div className="text-earth/60 text-sm font-medium">{stat.label}</div>
                                  <div className="text-3xl font-bold text-earth text-shadow-sm">{stat.value}</div>
                              </div>
                          </div>
                      )})}
                  </div>
              </div>
            )}
            
            {activeTab === 'properties' && (
               <div className="glass p-8 rounded-3xl border border-white/40 min-h-[400px]">
                   {properties.length === 0 ? (
                       <div className="text-center py-20 text-earth/60">
                           <Home className="h-12 w-12 mx-auto mb-4 opacity-50" />
                           <p>No properties found in database.</p>
                       </div>
                   ) : (
                       <div className="space-y-4">
                           {properties.map((prop) => (
                               <div key={prop.id} className="flex items-center justify-between p-4 bg-white/40 rounded-2xl border border-earth/5 hover:bg-white/60 transition">
                                   <div>
                                       <h4 className="font-bold text-earth text-lg">{prop.title}</h4>
                                       <p className="text-sm text-earth/60">₹{prop.price.toLocaleString('en-IN')}</p>
                                   </div>
                                   <div className="flex gap-4">
                                       <button onClick={() => handleDeleteProperty(prop.id)} className="text-red-500 hover:text-red-700 bg-red-50 px-4 py-2 rounded-lg font-medium text-sm border border-red-100 flex items-center transition">
                                           <Trash2 className="w-4 h-4 mr-2" /> Delete
                                       </button>
                                   </div>
                               </div>
                           ))}
                       </div>
                   )}
               </div>
            )}

            {activeTab === 'users' && (
               <div className="glass p-8 rounded-3xl border border-white/40 min-h-[400px]">
                   {usersList.length === 0 ? (
                       <div className="text-center py-20 text-earth/60">
                           <Users className="h-12 w-12 mx-auto mb-4 opacity-50" />
                           <p>No users found in database.</p>
                       </div>
                   ) : (
                       <div className="space-y-4">
                           {usersList.map((u) => (
                               <div key={u.id} className="flex items-center justify-between p-4 bg-white/40 rounded-2xl border border-earth/5 hover:bg-white/60 transition">
                                   <div>
                                       <h4 className="font-bold text-earth text-lg">{u.email}</h4>
                                       <div className="flex items-center gap-2 mt-1">
                                           <span className="text-xs uppercase bg-black/5 px-2 py-1 rounded-md text-earth/80 font-bold">{u.role}</span>
                                           <span className={`text-xs uppercase px-2 py-1 rounded-md font-bold ${u.is_active ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                               {u.is_active ? 'Active' : 'Pending OTP'}
                                           </span>
                                       </div>
                                   </div>
                                   <div className="flex gap-4">
                                       <button onClick={() => handleDeleteUser(u.id)} className="text-red-500 hover:text-red-700 bg-red-50 px-4 py-2 rounded-lg font-medium text-sm border border-red-100 flex items-center transition">
                                           <Trash2 className="w-4 h-4 mr-2" /> Revoke
                                       </button>
                                   </div>
                               </div>
                           ))}
                       </div>
                   )}
               </div>
            )}

            {activeTab === 'inquiries' && (
               <div className="glass p-8 rounded-3xl border border-white/40 text-center py-20 text-earth/60">
                   <MessageSquare className="h-12 w-12 mx-auto mb-4 opacity-50" />
                   <p>No new messages.</p>
               </div>
            )}
            
            {activeTab === 'add' && (
               <div className="glass p-8 rounded-3xl border border-white/40">
                   <h3 className="text-xl font-bold text-earth mb-6">List a New Property</h3>
                   <form onSubmit={handleAddProperty} className="space-y-6 max-w-2xl">
                       <div className="grid grid-cols-2 gap-6">
                           <div>
                               <label className="block text-sm font-medium text-earth/80 mb-2">Title</label>
                               <input 
                                 type="text" 
                                 required
                                 value={formData.title}
                                 onChange={(e) => setFormData({...formData, title: e.target.value})}
                                 className="w-full px-4 py-3 bg-white/50 border border-earth/10 rounded-xl focus:ring-2 focus:ring-cognac outline-none" 
                               />
                           </div>
                           <div>
                               <label className="block text-sm font-medium text-earth/80 mb-2">Price (₹)</label>
                               <input 
                                 type="number" 
                                 required
                                 value={formData.price}
                                 onChange={(e) => setFormData({...formData, price: e.target.value})}
                                 className="w-full px-4 py-3 bg-white/50 border border-earth/10 rounded-xl focus:ring-2 focus:ring-cognac outline-none" 
                               />
                           </div>
                       </div>
                       <div>
                            <label className="block text-sm font-medium text-earth/80 mb-2">Description</label>
                            <textarea 
                              rows="4" 
                              required
                              value={formData.description}
                              onChange={(e) => setFormData({...formData, description: e.target.value})}
                              className="w-full px-4 py-3 bg-white/50 border border-earth/10 rounded-xl focus:ring-2 focus:ring-cognac outline-none resize-none"
                            ></textarea>
                       </div>
                       <button disabled={loading} type="submit" className="bg-cognac hover:bg-earth text-white px-8 py-3 rounded-xl font-medium transition-colors disabled:opacity-50">
                           {loading ? 'Listing...' : 'Submit Listing'}
                       </button>
                   </form>
               </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
