import React, { useState } from 'react';
import Navbar from './Navbar';
import Login from './Login';
import AdminModule from './AdminModule';
import { 
  LayoutDashboard, Home as HomeIcon, Map as MapIcon, 
  Users, ShieldCheck, ClipboardList, MapPinned, 
  Star, Search, Bell, Plus, Send, MessageSquare
} from 'lucide-react';

const App = () => {
  const [user, setUser] = useState(null);

  // --- GLOBAL DATA STATE ---
  const [homestays, setHomestays] = useState([
    { id: 1, name: "Cozy Mountain Retreat", host: "Amit Kumar", location: "Manali", status: "Pending", price: 1500, rating: 4.8, img: "https://images.unsplash.com/photo-1542718610-a1d656d1884c?auto=format&fit=crop&w=600" },
    { id: 2, name: "Beachside Paradise", host: "Sarah Jones", location: "Goa", status: "Approved", price: 3500, rating: 4.9, img: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=600" },
    { id: 3, name: "Forest Log Cabin", host: "Vikas Singh", location: "Coorg", status: "Pending", price: 2200, rating: 4.5, img: "https://images.unsplash.com/photo-1449156001437-3a144f00738c?auto=format&fit=crop&w=600" },
  ]);

  const [insights, setInsights] = useState([
    { id: 101, guide: "Guide Amit", location: "Manali", tip: "Check out the Old Manali cafes for live music!", likes: 12 },
    { id: 102, guide: "Guide Sara", location: "Goa", tip: "Rent a scooter to find the secret beaches in the North.", likes: 45 }
  ]);

  // --- HANDLERS ---
  const handleLogout = () => setUser(null);
  
  const addInsight = (newTip) => {
    const insightObj = { id: Date.now(), guide: user.name, location: "Local Area", tip: newTip, likes: 0 };
    setInsights([insightObj, ...insights]);
  };

  if (!user) return <Login onLogin={setUser} />;

  // Dynamic UI Color Theme based on role
  const themeColor = {
    admin: 'indigo',
    host: 'emerald',
    tourist: 'blue',
    guide: 'orange'
  }[user.role];

  return (
    <div className="flex min-h-screen bg-[#F8FAFC] font-sans">
      
      {/* --- SIDEBAR --- */}
      <aside className="w-72 bg-white border-r border-slate-200 hidden lg:flex flex-col fixed h-full shadow-sm">
        <div className="p-8 flex items-center gap-3">
          <div className={`bg-${themeColor}-600 p-2 rounded-xl shadow-lg shadow-${themeColor}-100 text-white`}>
            <MapPinned size={24} />
          </div>
          <span className="text-xl font-bold text-slate-800 tracking-tight">StayTour</span>
        </div>

        <nav className="flex-1 px-4 space-y-2">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-4 mb-2">Navigation</p>
          
          {user.role === 'admin' && (
            <>
              <SidebarLink icon={<ShieldCheck />} label="Approvals" active theme={themeColor} />
              <SidebarLink icon={<Users />} label="User Directory" theme={themeColor} />
            </>
          )}

          {user.role === 'host' && (
            <>
              <SidebarLink icon={<HomeIcon />} label="My Properties" active theme={themeColor} />
              <SidebarLink icon={<ClipboardList />} label="Bookings" theme={themeColor} />
            </>
          )}

          {user.role === 'tourist' && (
            <>
              <SidebarLink icon={<MapIcon />} label="Explore Stays" active theme={themeColor} />
              <SidebarLink icon={<MessageSquare />} label="Local Insights" theme={themeColor} />
            </>
          )}

          {user.role === 'guide' && (
            <>
              <SidebarLink icon={<Plus />} label="Post Tips" active theme={themeColor} />
              <SidebarLink icon={<Users />} label="Community" theme={themeColor} />
            </>
          )}
        </nav>
      </aside>

      {/* --- MAIN CONTENT --- */}
      <div className="flex-1 lg:ml-72 flex flex-col">
        <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-30 px-8 py-4 flex justify-between items-center">
          <div className="relative w-96 hidden md:block">
            <Search className="absolute left-3 top-2.5 text-slate-400" size={18} />
            <input className="w-full bg-slate-100 border-none rounded-xl py-2 pl-10 text-sm focus:ring-2 focus:ring-slate-300" placeholder="Search..." />
          </div>
          <div className="flex items-center gap-4">
            <div className="p-2 text-slate-400 hover:bg-slate-100 rounded-full cursor-pointer relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </div>
            <Navbar user={user} onLogout={handleLogout} />
          </div>
        </header>

        <main className="p-8 max-w-7xl mx-auto w-full">
          {/* WELCOME SECTION */}
          <div className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-black text-slate-900">Hello, {user.name}!</h1>
              <p className="text-slate-500 mt-1">Here's what's happening in your {user.role} dashboard.</p>
            </div>
            {user.role === 'host' && (
              <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 shadow-lg shadow-emerald-100 transition-all active:scale-95">
                <Plus size={20} /> List New Property
              </button>
            )}
          </div>

          {/* DASHBOARD MODULES */}
          {user.role === 'admin' && <AdminModule homestays={homestays} setHomestays={setHomestays} />}
          
          {user.role === 'tourist' && (
            <div className="space-y-12">
              <TouristGrid stays={homestays} />
              <InsightsFeed insights={insights} />
            </div>
          )}

          {user.role === 'guide' && (
            <div className="max-w-2xl mx-auto">
              <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100">
                <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-slate-800">
                  <Send className="text-orange-500" size={20} /> Share a Local Tip
                </h2>
                <GuideForm onPost={addInsight} />
              </div>
            </div>
          )}

          {user.role === 'host' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <StatCard label="Total Bookings" value="142" color="emerald" />
              <StatCard label="Monthly Revenue" value="₹84,000" color="indigo" />
              <StatCard label="Avg. Rating" value="4.9" color="amber" />
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

// --- REUSABLE UI COMPONENTS ---

const SidebarLink = ({ icon, label, active, theme }) => (
  <div className={`flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer font-semibold transition-all group ${active ? `bg-${theme}-50 text-${theme}-600` : 'text-slate-500 hover:bg-slate-50'}`}>
    {React.cloneElement(icon, { size: 20 })}
    <span className="text-sm">{label}</span>
  </div>
);

const TouristGrid = ({ stays }) => (
  <div>
    <h2 className="text-2xl font-bold text-slate-800 mb-6">Discover Verified Stays</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {stays.filter(s => s.status === 'Approved').map(stay => (
        <div key={stay.id} className="group bg-white rounded-[2.5rem] border border-slate-100 overflow-hidden hover:shadow-2xl hover:shadow-indigo-100/50 transition-all duration-500">
          <div className="relative h-60 overflow-hidden">
            <img src={stay.img} alt={stay.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
            <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold shadow-sm flex items-center gap-1 text-orange-600">
              <Star size={12} fill="currentColor" /> {stay.rating}
            </div>
          </div>
          <div className="p-6">
            <h3 className="text-xl font-bold text-slate-800 group-hover:text-indigo-600 transition-colors">{stay.name}</h3>
            <p className="text-slate-400 text-sm mt-1 flex items-center gap-1"><MapPinned size={14}/> {stay.location}</p>
            <div className="mt-6 flex items-center justify-between">
              <p className="text-2xl font-black text-slate-900">₹{stay.price}<span className="text-slate-400 text-xs font-medium"> / night</span></p>
              <button className="bg-slate-900 text-white px-6 py-2.5 rounded-xl font-bold hover:bg-indigo-600 transition-all active:scale-95 shadow-md shadow-slate-200">Book Now</button>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const InsightsFeed = ({ insights }) => (
  <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
    <h2 className="text-2xl font-bold text-slate-800 mb-6">Local Guide Insights</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {insights.map(item => (
        <div key={item.id} className="p-6 rounded-3xl bg-slate-50 border border-slate-100 relative group">
          <p className="text-slate-700 leading-relaxed italic pr-4">"{item.tip}"</p>
          <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center text-xs font-black uppercase">
                {item.guide[0]}
              </div>
              <span className="text-sm font-bold text-slate-600">{item.guide}</span>
            </div>
            <span className="text-[10px] font-black bg-white text-slate-400 px-2 py-1 rounded-lg uppercase tracking-widest border border-slate-200">
              {item.location}
            </span>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const GuideForm = ({ onPost }) => {
  const [val, setVal] = useState('');
  return (
    <div>
      <textarea 
        className="w-full p-5 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-orange-200 outline-none h-32 resize-none text-slate-700"
        placeholder="e.g., The best time to visit the temple is during the evening Aarti at 6 PM..."
        value={val}
        onChange={(e) => setVal(e.target.value)}
      />
      <button 
        onClick={() => { onPost(val); setVal(''); }}
        className="mt-4 w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 rounded-2xl transition shadow-lg shadow-orange-100 active:scale-[0.98]"
      >
        Post to Community
      </button>
    </div>
  );
};

const StatCard = ({ label, value, color }) => (
  <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm group hover:border-slate-300 transition-all">
    <p className="text-slate-400 font-bold text-xs uppercase tracking-widest">{label}</p>
    <p className={`text-4xl font-black text-slate-900 mt-2 group-hover:text-${color}-600 transition-colors`}>{value}</p>
  </div>
);

export default App;