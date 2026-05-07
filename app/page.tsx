"use client";
import React, { useState } from "react";
import { 
  LayoutDashboard, BedDouble, Users, CalendarCheck, 
  Search, Bell, X, Trash2, Crown, Plus, ArrowUpRight, 
  Phone, ChevronDown, Brush, Settings, Receipt, ShieldCheck,
  AlertCircle, CheckCircle2, Clock, Printer, LogOut, Mail, Lock, User
} from "lucide-react";

type BookingStatus = "Checked In" | "Pending" | "Checked Out";

type Booking = {
  id: string;
  guest: string;
  room: string;
  type: string;
  status: BookingStatus;
  date: string;
  price: number;
  paid: boolean;
  contact?: string;
};

type StaffTask = {
  id: string;
  task: string;
  dept: "Housekeeping" | "Maintenance" | "Billing";
  priority: "High" | "Normal";
  status: "Pending" | "Completed";
};

export default function LuxuryHotelDashboard() {
  // Auth State
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "register">("login");
  
  // UI State
  const [activeTab, setActiveTab] = useState("Dashboard");
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [selectedReceipt, setSelectedReceipt] = useState<Booking | null>(null);
  const [error, setError] = useState("");
  
  const [bookings, setBookings] = useState<Booking[]>([
    { id: "101", guest: "Alexander Wentworth", room: "PH-01", type: "Royal Penthouse", status: "Checked In", date: "May 07, 2026", price: 75000, paid: true, contact: "+63 917 123 4567" },
    { id: "102", guest: "Seraphina Vance", room: "302", type: "Grand Suite", status: "Pending", date: "May 08, 2026", price: 22500, paid: false, contact: "+63 918 987 6543" },
    { id: "103", guest: "Julian Thorne", room: "505", type: "Deluxe Ocean", status: "Checked Out", date: "May 06, 2026", price: 18500, paid: true, contact: "+63 919 444 2211" },
    { id: "104", guest: "Isabella Rossi", room: "PH-02", type: "Royal Penthouse", status: "Checked In", date: "May 07, 2026", price: 75000, paid: true, contact: "+63 920 111 0000" },
  ]);

  const [tasks, setTasks] = useState<StaffTask[]>([
    { id: "t1", task: "Deep clean Suite 302", dept: "Housekeeping", priority: "High", status: "Pending" },
    { id: "t2", task: "AC Repair in Room 505", dept: "Maintenance", priority: "Normal", status: "Pending" },
    { id: "t3", task: "Audit PH-01 Billing", dept: "Billing", priority: "Normal", status: "Pending" },
  ]);

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you'd validate credentials here
    setIsLoggedIn(true);
  };

  const handleTaskAction = (task: StaffTask) => {
    if (task.task.includes("PH-01") && task.dept === "Billing") {
      const ph01Booking = bookings.find(b => b.room === "PH-01");
      if (ph01Booking) setSelectedReceipt(ph01Booking);
    } else {
      completeTask(task.id);
    }
  };

  const handleStatusChange = (id: string, newStatus: BookingStatus) => {
    setBookings(prev => prev.map(booking => 
      booking.id === id ? { ...booking, status: newStatus } : booking
    ));
  };

  const togglePayment = (id: string) => {
    setBookings(prev => prev.map(b => b.id === id ? { ...b, paid: !b.paid } : b));
  };

  const handleAddTask = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newTask: StaffTask = {
      id: Math.random().toString(36).substr(2, 9),
      task: formData.get("task") as string,
      dept: formData.get("dept") as any,
      priority: formData.get("priority") as any,
      status: "Pending"
    };
    setTasks([...tasks, newTask]);
    setIsTaskModalOpen(false);
  };

  const completeTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const filteredBookings = bookings.filter((b) =>
    b.guest.toLowerCase().includes(searchTerm.toLowerCase()) || b.room.includes(searchTerm)
  );

  const handleAddBooking = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const roomNumber = formData.get("room") as string;

    const isOccupied = bookings.some(b => b.room === roomNumber && b.status !== "Checked Out");
    if (isOccupied) {
      setError(`Suite ${roomNumber} is currently occupied or reserved.`);
      return;
    }

    const newBooking: Booking = {
      id: Math.random().toString(36).substr(2, 9),
      guest: formData.get("guest") as string,
      room: roomNumber,
      type: "Custom Suite",
      status: "Pending",
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
      price: Number(formData.get("price")) || 0,
      paid: false
    };
    setBookings([newBooking, ...bookings]);
    setIsModalOpen(false);
    setError("");
  };

  // --- AUTH VIEW ---
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-[#faf9f6] dark:bg-[#0a0a0a] flex items-center justify-center p-6">
        <div className="w-full max-w-md bg-white dark:bg-[#111111] border border-zinc-200 dark:border-zinc-800 p-10 rounded-sm shadow-2xl">
          <div className="flex flex-col items-center mb-10">
            <div className="bg-amber-600 p-3 rounded-full mb-4 shadow-lg shadow-amber-900/20">
              <Crown className="text-white" size={28} />
            </div>
            <h1 className="font-serif text-3xl tracking-[0.2em] uppercase text-amber-600">Maison</h1>
            <p className="text-[10px] tracking-[0.3em] uppercase text-zinc-400 mt-2">Staff Gateway</p>
          </div>

          <form onSubmit={handleAuth} className="space-y-6">
            {authMode === "register" && (
              <div className="relative border-b border-zinc-200 dark:border-zinc-800 pb-2 flex items-center gap-3">
                <User size={18} className="text-amber-600/50" />
                <input required type="text" placeholder="FULL NAME" className="bg-transparent outline-none text-xs tracking-widest w-full uppercase" />
              </div>
            )}
            <div className="relative border-b border-zinc-200 dark:border-zinc-800 pb-2 flex items-center gap-3">
              <Mail size={18} className="text-amber-600/50" />
              <input required type="email" placeholder="STAFF EMAIL" className="bg-transparent outline-none text-xs tracking-widest w-full uppercase" />
            </div>
            <div className="relative border-b border-zinc-200 dark:border-zinc-800 pb-2 flex items-center gap-3">
              <Lock size={18} className="text-amber-600/50" />
              <input required type="password" placeholder="PASSWORD" className="bg-transparent outline-none text-xs tracking-widest w-full uppercase" />
            </div>

            <button type="submit" className="w-full bg-zinc-900 dark:bg-amber-600 text-white py-4 text-[10px] font-bold tracking-[0.2em] uppercase hover:bg-black dark:hover:bg-amber-700 transition-all">
              {authMode === "login" ? "Enter Dashboard" : "Create Access"}
            </button>
          </form>

          <div className="mt-8 text-center">
            <button 
              onClick={() => setAuthMode(authMode === "login" ? "register" : "login")}
              className="text-[10px] tracking-widest uppercase text-amber-600 font-bold hover:underline"
            >
              {authMode === "login" ? "Request Access (Register)" : "Already have access? Login"}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // --- DASHBOARD VIEW ---
  return (
    <div className="flex min-h-screen bg-[#faf9f6] dark:bg-[#0a0a0a] font-sans text-zinc-900 dark:text-zinc-100">
      
      {/* Sidebar */}
      <aside className="hidden md:flex w-72 flex-col border-r border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111111] p-8">
        <div className="flex items-center gap-3 mb-12">
          <div className="bg-gradient-to-tr from-amber-600 to-amber-300 p-2.5 rounded-sm shadow-lg shadow-amber-900/20">
            <Crown className="text-white" size={24} />
          </div>
          <span className="font-serif text-2xl font-light tracking-[0.2em] uppercase text-amber-600 dark:text-amber-500">Maison</span>
        </div>
        
        <nav className="flex-1 flex flex-col gap-2">
          <p className="text-[9px] font-bold text-zinc-400 tracking-widest mb-2 uppercase">Main Management</p>
          <SidebarLink icon={<LayoutDashboard size={18}/>} label="Dashboard" active={activeTab === "Dashboard"} onClick={() => setActiveTab("Dashboard")} />
          <SidebarLink icon={<CalendarCheck size={18}/>} label="Reservations" active={activeTab === "Reservations"} onClick={() => setActiveTab("Reservations")} />
          <SidebarLink icon={<BedDouble size={18}/>} label="Rooms" active={activeTab === "Rooms"} onClick={() => setActiveTab("Rooms")} />
          
          <p className="text-[9px] font-bold text-zinc-400 tracking-widest mt-6 mb-2 uppercase">Staff Operations</p>
          <SidebarLink icon={<Brush size={18}/>} label="Housekeeping" active={activeTab === "Housekeeping"} onClick={() => setActiveTab("Housekeeping")} />
          <SidebarLink icon={<Settings size={18}/>} label="Maintenance" active={activeTab === "Maintenance"} onClick={() => setActiveTab("Maintenance")} />
          <SidebarLink icon={<Receipt size={18}/>} label="Billing" active={activeTab === "Billing"} onClick={() => setActiveTab("Billing")} />
          <SidebarLink icon={<ShieldCheck size={18}/>} label="Access Control" active={activeTab === "Access"} onClick={() => setActiveTab("Access")} />
        </nav>

        <button 
          onClick={() => setIsLoggedIn(false)}
          className="mt-auto flex items-center gap-4 px-4 py-3 text-black-500 hover:bg-black-500/5 rounded-lg transition-all w-full text-[11px] font-bold uppercase tracking-widest border border-zinc-200 dark:border-zinc-700"
        >
          <LogOut size={25} />
          <span className="text-[25px] font-bold uppercase tracking-widest">Sign Out</span>
        </button>
      </aside>

      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-20 border-b border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-[#111111]/80 backdrop-blur-md flex items-center justify-between px-10">
          <div className="relative w-96">
            <Search className="absolute left-0 top-1/2 -translate-y-1/2 text-amber-600/50" size={18} />
            <input 
              type="text" 
              placeholder="SEARCH REGISTRY..."
              className="w-full pl-8 pr-4 py-2 bg-transparent border-b border-transparent focus:border-amber-500 outline-none text-xs tracking-widest transition-all uppercase"
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex gap-4">
            <button 
              onClick={() => setIsTaskModalOpen(true)}
              className="flex items-center gap-2 border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-800 px-4 py-2.5 rounded-full text-[10px] tracking-widest uppercase font-bold transition-all"
            >
              Assign Task
            </button>
            <button 
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-2 bg-zinc-900 dark:bg-amber-600 hover:bg-black dark:hover:bg-amber-700 text-white px-6 py-2.5 rounded-full text-[10px] tracking-[0.15em] uppercase font-bold transition-all shadow-xl shadow-amber-900/10"
            >
              <Plus size={14} /> New Registry
            </button>
          </div>
        </header>

        <section className="p-10 overflow-y-auto">
          <div className="mb-12 flex justify-between items-end">
            <div>
              <h2 className="font-serif text-4xl font-light text-zinc-800 dark:text-zinc-100 mb-2">{activeTab}</h2>
              <div className="h-1 w-20 bg-amber-500"></div>
            </div>
          </div>

          {activeTab === "Dashboard" && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard label="Arrivals Today" value={bookings.filter(b => b.status === "Pending").length.toString()} change="Check-ins" />
                <StatCard label="Departures" value={bookings.filter(b => b.status === "Checked In").length.toString()} change="Outbound" />
                <StatCard label="Active Tasks" value={tasks.length.toString()} change="Staff Load" />
                <StatCard label="Total Revenue" value={`₱${bookings.reduce((a, b) => a + b.price, 0).toLocaleString()}`} change="Gross" />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1">
                  <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-amber-600 mb-4">Urgent Operations</h3>
                  <div className="space-y-3">
                    {tasks.map(t => (
                      <TaskCard key={t.id} task={t} onComplete={() => handleTaskAction(t)} />
                    ))}
                  </div>
                </div>
                <div className="lg:col-span-2">
                  <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-amber-600 mb-4">Guest Registry</h3>
                  <RegistryTable 
                    data={filteredBookings} 
                    onDelete={(id: string) => setBookings(bookings.filter(b => b.id !== id))} 
                    onStatusUpdate={handleStatusChange}
                    onPaymentUpdate={togglePayment}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Department Views */}
          {(activeTab === "Housekeeping" || activeTab === "Maintenance" || activeTab === "Billing") && (
            <div className="space-y-6">
              <div className="flex justify-between items-center bg-amber-500/5 p-6 border border-amber-500/10 rounded-2xl">
                <div className="flex gap-4 items-center">
                  <Clock className="text-amber-500" size={20} />
                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-widest">{activeTab} Work Queue</h4>
                    <p className="text-xs text-zinc-400">Manage daily operations and room service tickets</p>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {tasks.filter(t => t.dept === activeTab).map(t => (
                  <TaskCard key={t.id} task={t} onComplete={() => handleTaskAction(t)} />
                ))}
              </div>
            </div>
          )}

          {activeTab === "Access" && (
            <div className="bg-white dark:bg-[#111111] border border-zinc-200 dark:border-zinc-800 rounded-3xl p-12 max-w-2xl mx-auto">
              <div className="flex flex-col items-center text-center">
                <ShieldCheck className="text-amber-500 mb-6" size={48} />
                <h3 className="font-serif text-2xl mb-4">Staff Access Control</h3>
                <div className="w-full space-y-4">
                  <AccessItem name="Admin Reception" role="Superuser" status="Active" />
                  <AccessItem name="HK Manager" role="Housekeeping" status="Active" />
                  <AccessItem name="Finance Lead" role="Billing" status="Restricted" />
                </div>
              </div>
            </div>
          )}

          {activeTab === "Reservations" && (
            <RegistryTable 
              data={filteredBookings} 
              onDelete={(id: string) => setBookings(bookings.filter(b => b.id !== id))}
              onStatusUpdate={handleStatusChange}
              onPaymentUpdate={togglePayment}
            />
          )}

          {activeTab === "Rooms" && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {["PH-01", "PH-02", "302", "505", "101", "202"].map((room) => {
                const booking = bookings.find(b => b.room === room && b.status !== "Checked Out");
                return (
                  <div key={room} className="p-6 bg-white dark:bg-[#111111] border border-zinc-200 dark:border-zinc-800 rounded-xl">
                    <div className="flex justify-between items-start mb-4">
                      <span className="font-mono text-amber-600 font-bold">{room}</span>
                      <span className={`text-[10px] px-2 py-1 rounded-sm uppercase tracking-widest font-bold ${booking ? 'bg-red-500/10 text-red-500' : 'bg-emerald-500/10 text-emerald-600'}`}>
                        {booking ? 'Occupied' : 'Ready'}
                      </span>
                    </div>
                    <h4 className="font-serif text-xl mb-1">{booking ? booking.guest : 'Heritage Suite'}</h4>
                    <p className="text-zinc-400 text-[10px] uppercase tracking-widest">{booking ? `Since ${booking.date}` : 'Vacant'}</p>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </main>

      {/* MODALS (Receipt, Task, Booking) */}
      {selectedReceipt && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-md flex items-center justify-center z-[60] p-4">
          <div className="bg-white dark:bg-[#0f0f0f] w-full max-w-md overflow-hidden relative border border-amber-500/30">
            <div className="p-8 text-center border-b border-zinc-100 dark:border-zinc-800">
              <div className="flex justify-center mb-4 text-amber-600"><Crown size={32}/></div>
              <h2 className="font-serif text-2xl uppercase tracking-[0.3em]">Maison Receipt</h2>
              <p className="text-[10px] text-zinc-400 mt-2 tracking-widest">TRANSACTION AUDIT</p>
            </div>
            
            <div className="p-8 space-y-6 font-mono text-xs">
              <div className="flex justify-between">
                <span className="text-zinc-400 uppercase">Guest Name</span>
                <span className="font-bold">{selectedReceipt.guest}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400 uppercase">Contact</span>
                <span className="font-bold">{selectedReceipt.contact || "N/A"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400 uppercase">Suite Number</span>
                <span className="font-bold text-amber-600">{selectedReceipt.room}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400 uppercase">Check-in Date</span>
                <span className="font-bold">{selectedReceipt.date}</span>
              </div>
              
              <div className="border-t border-dashed border-zinc-200 dark:border-zinc-800 pt-6 mt-6">
                <div className="flex justify-between text-lg">
                  <span className="font-serif italic">Total Bill</span>
                  <span className="font-bold text-amber-600">₱{selectedReceipt.price.toLocaleString()}</span>
                </div>
              </div>
            </div>

            <div className="p-4 bg-zinc-50 dark:bg-zinc-900 flex gap-2">
              <button onClick={() => setSelectedReceipt(null)} className="flex-1 py-3 text-[10px] font-bold uppercase tracking-widest border border-zinc-200 dark:border-zinc-700">Close</button>
              <button onClick={() => window.print()} className="flex-1 py-3 bg-amber-600 text-white text-[10px] font-bold uppercase tracking-widest flex items-center justify-center gap-2"><Printer size={14}/> Print Audit</button>
            </div>
          </div>
        </div>
      )}

      {isTaskModalOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-[#111111] w-full max-w-md rounded-sm border border-amber-500/20">
            <div className="p-6 border-b border-zinc-100 dark:border-zinc-800 flex justify-between items-center">
              <h3 className="font-serif text-xl italic">Assign Operations Task</h3>
              <button onClick={() => setIsTaskModalOpen(false)}><X size={20}/></button>
            </div>
            <form onSubmit={handleAddTask} className="p-8 space-y-6">
              <FloatingInput name="task" label="Task Description" placeholder="e.g. Inspect Minibar PH-01" />
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-amber-600 uppercase">Department</label>
                  <select name="dept" className="w-full bg-zinc-50 dark:bg-zinc-900 border-none p-2 text-xs outline-none">
                    <option value="Housekeeping">Housekeeping</option>
                    <option value="Maintenance">Maintenance</option>
                    <option value="Billing">Billing</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-amber-600 uppercase">Priority</label>
                  <select name="priority" className="w-full bg-zinc-50 dark:bg-zinc-900 border-none p-2 text-xs outline-none">
                    <option value="Normal">Normal</option>
                    <option value="High">High</option>
                  </select>
                </div>
              </div>
              <button type="submit" className="w-full bg-amber-600 text-white font-bold py-4 uppercase text-[10px] tracking-widest">Deploy Staff</button>
            </form>
          </div>
        </div>
      )}

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-[#111111] w-full max-w-lg rounded-sm border border-amber-500/20">
            <div className="p-8 border-b border-zinc-100 dark:border-zinc-800 flex justify-between items-center bg-zinc-50 dark:bg-zinc-900/50">
              <h3 className="font-serif text-2xl italic">New Reservation</h3>
              <button onClick={() => setIsModalOpen(false)}><X size={24}/></button>
            </div>
            <form onSubmit={handleAddBooking} className="p-10 space-y-6">
              {error && (
                <div className="bg-red-500/10 text-red-500 p-4 flex items-center gap-3 rounded-lg border border-red-500/20">
                  <AlertCircle size={18} />
                  <p className="text-[10px] font-bold uppercase tracking-widest">{error}</p>
                </div>
              )}
              <FloatingInput name="guest" label="GUEST NAME" placeholder="e.g. Julian Thorne" />
              <div className="grid grid-cols-2 gap-6">
                <FloatingInput name="room" label="SUITE NUMBER" placeholder="PH-01" />
                <FloatingInput name="price" label="NIGHTLY RATE (₱)" type="number" placeholder="45000" />
              </div>
              <button type="submit" className="w-full bg-zinc-900 dark:bg-amber-600 text-white font-bold py-5 tracking-[0.2em] uppercase text-xs">Finalize Registry</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

// Sub-components
function TaskCard({ task, onComplete }: { task: StaffTask, onComplete: () => void }) {
  return (
    <div onClick={onComplete} className="bg-white dark:bg-[#111111] border border-zinc-200 dark:border-zinc-800 p-5 rounded-2xl hover:border-amber-500/30 transition-all group cursor-pointer">
      <div className="flex justify-between items-start mb-3">
        <span className={`text-[8px] px-2 py-0.5 rounded-full font-bold uppercase tracking-widest ${task.priority === 'High' ? 'bg-red-500/10 text-red-500' : 'bg-amber-500/10 text-amber-500'}`}>{task.priority} Priority</span>
        <div className="opacity-0 group-hover:opacity-100 transition-opacity">
          {task.dept === "Billing" ? <Receipt size={16} className="text-amber-500" /> : <CheckCircle2 size={16} className="text-emerald-500" />}
        </div>
      </div>
      <p className="text-sm font-medium mb-1">{task.task}</p>
      <p className="text-[9px] uppercase tracking-widest text-zinc-400 font-bold">{task.dept}</p>
    </div>
  );
}

function AccessItem({ name, role, status }: any) {
  return (
    <div className="flex justify-between items-center p-4 border-b border-zinc-100 dark:border-zinc-800 last:border-0 w-full text-left">
      <div>
        <p className="text-sm font-medium">{name}</p>
        <p className="text-[10px] text-zinc-400 uppercase tracking-widest">{role}</p>
      </div>
      <span className="text-[9px] font-bold text-emerald-500 uppercase tracking-widest bg-emerald-500/5 px-2 py-1 rounded">{status}</span>
    </div>
  );
}

function RegistryTable({ data, onDelete, onStatusUpdate, onPaymentUpdate }: any) {
  return (
    <div className="bg-white dark:bg-[#111111] rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden shadow-2xl shadow-black/5">
      <table className="w-full text-left text-sm">
        <thead className="bg-zinc-50/50 dark:bg-zinc-800/30 text-zinc-400 uppercase text-[9px] tracking-[0.2em] font-bold">
          <tr>
            <th className="px-6 py-5">Guest</th>
            <th className="px-6 py-5">Status</th>
            <th className="px-6 py-5">Payment</th>
            <th className="px-6 py-5 text-right">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
          {data.map((item: any) => (
            <tr key={item.id} className="hover:bg-amber-50/30 dark:hover:bg-amber-500/5 transition-colors">
              <td className="px-6 py-6">
                <p className="font-medium">{item.guest}</p>
                <p className="text-[10px] font-mono text-amber-600">{item.room}</p>
              </td>
              <td className="px-6 py-6">
                <div className="relative inline-block">
                  <select value={item.status} onChange={(e) => onStatusUpdate(item.id, e.target.value as BookingStatus)} className={`appearance-none bg-transparent pr-6 outline-none cursor-pointer text-[10px] tracking-widest uppercase font-bold ${item.status === 'Checked In' ? 'text-emerald-600' : item.status === 'Pending' ? 'text-amber-500' : 'text-zinc-400'}`}>
                    <option value="Pending">Arrival</option>
                    <option value="Checked In">Stay</option>
                    <option value="Checked Out">Departure</option>
                  </select>
                  <ChevronDown size={10} className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none opacity-50" />
                </div>
              </td>
              <td className="px-6 py-6">
                <button onClick={() => onPaymentUpdate(item.id)} className={`text-[9px] font-bold uppercase tracking-tighter px-3 py-1 rounded-full border ${item.paid ? 'bg-emerald-500/10 border-emerald-500 text-emerald-500' : 'bg-zinc-100 border-zinc-300 text-zinc-400'}`}>{item.paid ? 'Tracked' : 'Pending'}</button>
              </td>
              <td className="px-6 py-6 text-right">
                <button onClick={() => onDelete(item.id)} className="text-zinc-300 hover:text-red-400"><Trash2 size={16}/></button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function SidebarLink({ icon, label, active, onClick }: any) {
  return (
    <button onClick={onClick} className={`flex items-center gap-4 px-4 py-3 rounded-lg transition-all w-full ${active ? "bg-amber-500/10 text-amber-600 border-l-4 border-amber-500 shadow-inner" : "text-zinc-500 hover:text-amber-500"}`}>
      {icon}
      <span className="text-[11px] font-bold uppercase tracking-widest">{label}</span>
    </button>
  );
}

function StatCard({ label, value, change }: any) {
  return (
    <div className="p-6 bg-white dark:bg-[#111111] rounded-2xl border border-zinc-200 dark:border-zinc-800">
      <p className="text-amber-600 text-[10px] font-bold uppercase tracking-[0.2em] mb-4">{label}</p>
      <div className="flex items-end justify-between">
        <h4 className="font-serif text-2xl font-light">{value}</h4>
        <span className="text-[9px] font-bold text-zinc-400 uppercase italic">{change}</span>
      </div>
    </div>
  );
}

function FloatingInput({ name, label, placeholder, type = "text" }: any) {
  return (
    <div className="relative border-b border-zinc-200 dark:border-zinc-700 group focus-within:border-amber-500 transition-all">
      <label className="block text-[10px] font-bold text-amber-600 uppercase tracking-widest">{label}</label>
      <input name={name} type={type} required placeholder={placeholder} className="w-full bg-transparent py-2 outline-none text-zinc-800 dark:text-zinc-100 placeholder:text-zinc-700 text-lg font-light" />
    </div>
  );
}