import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

interface Room {
  id: string;
  roomName: string;
  pricePerNight: number;
  featuredImage: string;
  description?: string;
  status?: string;
}

interface Reservation {
  id: string;
  guestName: string;
  checkIn: string;
  checkOut: string;
  status: string;
}

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [rooms, setRooms] = useState<Room[]>([]);
  const [loadingRooms, setLoadingRooms] = useState(true);
  
  // Modal State
  const [showAddModal, setShowAddModal] = useState(false);
  const [newRoom, setNewRoom] = useState({ roomName: '', pricePerNight: '', description: '', featuredImage: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Mock reservations for UI
  const reservations: Reservation[] = [
    { id: 'RES-001', guestName: 'Eleanor Sterling', checkIn: '2026-05-15', checkOut: '2026-05-18', status: 'Confirmed' },
    { id: 'RES-002', guestName: 'Marcus Thorne', checkIn: '2026-05-20', checkOut: '2026-05-22', status: 'Pending' },
  ];

  const fetchRooms = () => {
    setLoadingRooms(true);
    fetch('http://localhost:5000/api/rooms')
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setRooms(data.data || []);
        }
      })
      .catch((err) => console.error('Failed to fetch rooms:', err))
      .finally(() => setLoadingRooms(false));
  };

  useEffect(() => {
    fetchRooms();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    navigate('/admin-login');
  };

  const handleAddRoom = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    const token = localStorage.getItem('adminToken');
    try {
      const res = await fetch('http://localhost:5000/api/rooms', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          roomName: newRoom.roomName,
          pricePerNight: Number(newRoom.pricePerNight),
          description: newRoom.description.length >= 20 ? newRoom.description : "A wonderful and tranquil suite for your perfect stay. Experience luxury at its finest.",
          roomType: "SUITE",
          maxGuests: 2,
          amenities: ["WiFi", "AC", "TV", "Mini Bar"],
          featuredImage: newRoom.featuredImage || "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800",
          gallery: []
        })
      });
      if (res.ok) {
        setShowAddModal(false);
        setNewRoom({ roomName: '', pricePerNight: '', description: '', featuredImage: '' });
        fetchRooms(); // Refresh list
      } else {
        const errorData = await res.json();
        console.error("Failed to add room:", errorData);
        alert(`Failed to add room: ${errorData.message || 'Unknown error'}`);
      }
    } catch (error) {
      console.error("Failed to add room:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteRoom = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this room?")) return;
    const token = localStorage.getItem('adminToken');
    try {
      const res = await fetch(`http://localhost:5000/api/rooms/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (res.ok) {
        fetchRooms();
      } else {
        const errorData = await res.json();
        console.error("Failed to delete room:", errorData);
        alert(`Failed to delete room: ${errorData.message || 'Unknown error'}`);
      }
    } catch (error) {
      console.error("Failed to delete room:", error);
    }
  };

  return (
    <div className="bg-surface-container-low min-h-screen text-on-surface font-body-md flex relative">
      {/* Sidebar */}
      <aside className="w-64 bg-surface shadow-lg flex flex-col z-10">
        <div className="p-8 border-b border-outline-variant">
          <h1 className="font-display-lg text-headline-sm text-primary tracking-tight">CCK Admin</h1>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg bg-primary-container text-on-primary-container font-label-md">
            <span className="material-symbols-outlined">dashboard</span>
            Dashboard
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-on-surface-variant hover:bg-surface-variant font-label-md transition-colors">
            <span className="material-symbols-outlined">king_bed</span>
            Room Management
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-on-surface-variant hover:bg-surface-variant font-label-md transition-colors">
            <span className="material-symbols-outlined">calendar_month</span>
            Reservations
          </button>
        </nav>
        <div className="p-4 border-t border-outline-variant">
          <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-error hover:bg-error-container hover:text-on-error-container font-label-md transition-colors">
            <span className="material-symbols-outlined">logout</span>
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 md:p-12 overflow-y-auto">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h2 className="font-display-lg text-headline-md text-primary">Overview</h2>
            <p className="text-on-surface-variant mt-1">Manage your boutique guesthouse operations.</p>
          </div>
          <div className="flex gap-4">
            <button onClick={() => setShowAddModal(true)} className="bg-secondary text-on-secondary px-6 py-2 rounded-full font-label-md flex items-center gap-2 hover:bg-secondary-container hover:text-on-secondary-container transition-all shadow-md">
              <span className="material-symbols-outlined text-[18px]">add</span>
              Add New Room
            </button>
          </div>
        </header>

        {/* Metrics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-surface rounded-2xl p-6 shadow-sm border border-outline-variant flex items-center gap-6">
            <div className="w-14 h-14 rounded-full bg-primary-container flex items-center justify-center text-on-primary-container">
              <span className="material-symbols-outlined text-3xl">key</span>
            </div>
            <div>
              <p className="text-on-surface-variant font-label-md">Total Rooms</p>
              <p className="font-display-lg text-headline-md text-primary">{loadingRooms ? '-' : rooms.length}</p>
            </div>
          </div>
          <div className="bg-surface rounded-2xl p-6 shadow-sm border border-outline-variant flex items-center gap-6">
            <div className="w-14 h-14 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container">
              <span className="material-symbols-outlined text-3xl">hotel</span>
            </div>
            <div>
              <p className="text-on-surface-variant font-label-md">Current Occupancy</p>
              <p className="font-display-lg text-headline-md text-primary">78%</p>
            </div>
          </div>
          <div className="bg-surface rounded-2xl p-6 shadow-sm border border-outline-variant flex items-center gap-6">
            <div className="w-14 h-14 rounded-full bg-error-container flex items-center justify-center text-on-error-container">
              <span className="material-symbols-outlined text-3xl">pending_actions</span>
            </div>
            <div>
              <p className="text-on-surface-variant font-label-md">Pending Requests</p>
              <p className="font-display-lg text-headline-md text-primary">3</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Room Management Section */}
          <section className="lg:col-span-2 bg-surface rounded-3xl shadow-sm border border-outline-variant overflow-hidden">
            <div className="p-6 border-b border-outline-variant flex justify-between items-center bg-surface-bright">
              <h3 className="font-headline-sm text-primary">Managed Suites</h3>
              <button className="text-secondary font-label-md hover:underline">View All</button>
            </div>
            <div className="divide-y divide-outline-variant max-h-[600px] overflow-y-auto">
              {loadingRooms ? (
                <div className="p-8 text-center text-on-surface-variant">Loading rooms...</div>
              ) : rooms.length === 0 ? (
                <div className="p-8 text-center text-on-surface-variant">No rooms found. Add one!</div>
              ) : (
                rooms.map(room => (
                  <div key={room.id} className="p-6 flex items-center gap-6 hover:bg-surface-container-lowest transition-colors">
                    <img 
                      src={room.featuredImage || 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=150'} 
                      alt={room.roomName} 
                      className="w-24 h-24 rounded-xl object-cover shadow-sm"
                    />
                    <div className="flex-1">
                      <h4 className="font-headline-sm text-primary">{room.roomName}</h4>
                      <p className="text-on-surface-variant font-body-md mt-1">NAD {room.pricePerNight} / night</p>
                    </div>
                    <div className="flex gap-2">
                      <button className="p-2 rounded-lg bg-surface-container hover:bg-surface-container-high text-primary transition-colors tooltip" title="Change Picture">
                        <span className="material-symbols-outlined">add_a_photo</span>
                      </button>
                      <button onClick={() => handleDeleteRoom(room.id)} className="p-2 rounded-lg bg-error-container hover:bg-error text-on-error-container hover:text-on-error transition-colors tooltip" title="Delete">
                        <span className="material-symbols-outlined">delete</span>
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>

          {/* Recent Reservations */}
          <section className="bg-surface rounded-3xl shadow-sm border border-outline-variant overflow-hidden flex flex-col">
            <div className="p-6 border-b border-outline-variant bg-surface-bright">
              <h3 className="font-headline-sm text-primary">Recent Reservations</h3>
            </div>
            <div className="flex-1 p-6 space-y-4 max-h-[600px] overflow-y-auto">
              {reservations.map(res => (
                <div key={res.id} className="p-4 rounded-xl border border-outline-variant bg-surface-container-lowest">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-label-md text-on-surface">{res.guestName}</h4>
                    <span className={\`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-full \${res.status === 'Confirmed' ? 'bg-[#d1f4e0] text-[#0a5228]' : 'bg-secondary-fixed text-on-secondary-fixed'}\`}>
                      {res.status}
                    </span>
                  </div>
                  <p className="text-caption text-on-surface-variant flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px]">calendar_today</span>
                    {res.checkIn} to {res.checkOut}
                  </p>
                  <div className="mt-4 flex gap-2">
                    <button className="flex-1 py-2 rounded border border-outline-variant text-caption font-semibold hover:bg-surface-container transition-colors">Review</button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>

      {/* Add Room Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div className="bg-surface rounded-3xl p-8 max-w-lg w-full shadow-2xl">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-display-lg text-headline-sm text-primary">Add New Room</h3>
              <button onClick={() => setShowAddModal(false)} className="text-on-surface-variant hover:text-primary transition-colors">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <form onSubmit={handleAddRoom} className="space-y-4">
              <div>
                <label className="block font-label-md text-primary mb-2">Room Name</label>
                <input required type="text" className="w-full p-3 rounded-lg bg-surface-container-low border-none" value={newRoom.roomName} onChange={(e) => setNewRoom({...newRoom, roomName: e.target.value})} />
              </div>
              <div>
                <label className="block font-label-md text-primary mb-2">Price Per Night (NAD)</label>
                <input required type="number" className="w-full p-3 rounded-lg bg-surface-container-low border-none" value={newRoom.pricePerNight} onChange={(e) => setNewRoom({...newRoom, pricePerNight: e.target.value})} />
              </div>
              <div>
                <label className="block font-label-md text-primary mb-2">Description</label>
                <textarea className="w-full p-3 rounded-lg bg-surface-container-low border-none" rows={3} value={newRoom.description} onChange={(e) => setNewRoom({...newRoom, description: e.target.value})}></textarea>
              </div>
              <div>
                <label className="block font-label-md text-primary mb-2">Image URL</label>
                <input type="text" className="w-full p-3 rounded-lg bg-surface-container-low border-none placeholder:text-outline" placeholder="https://images.unsplash.com/..." value={newRoom.featuredImage} onChange={(e) => setNewRoom({...newRoom, featuredImage: e.target.value})} />
              </div>
              <button disabled={isSubmitting} className="w-full mt-4 bg-primary text-on-primary py-3 rounded-xl font-label-md hover:opacity-90 transition-opacity">
                {isSubmitting ? 'Saving...' : 'Save Room'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
