/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Bell, 
  Calendar, 
  CheckCircle, 
  MessageSquare, 
  Search, 
  Settings, 
  Menu, 
  X,
  ChevronRight,
  Clock,
  Mail,
  Zap,
  Globe,
  Smartphone,
  ShieldCheck
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('Master View');
  const [syncedCalendars, setSyncedCalendars] = useState(['Google Calendar']);
  
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Finalize Q3 Budget', due: 'Today, 5:00 PM', priority: 'High', color: 'bg-brand-red', completed: false, date: 'today' },
    { id: 2, title: 'Sarah - Slack Reply', due: 'ASAP', priority: 'High', color: 'bg-brand-red', completed: false, date: 'today' },
    { id: 3, title: 'Doctor Appointment', due: 'Tomorrow, 10:00 AM', priority: 'Medium', color: 'bg-brand-yellow', completed: true, date: 'week' },
    { id: 4, title: 'Buy Groceries', due: 'Saturday', priority: 'Low', color: 'bg-brand-green', completed: false, date: 'week' },
    { id: 5, title: 'Weekly Review', due: 'Friday', priority: 'Medium', color: 'bg-brand-purple', completed: true, date: 'week' },
    { id: 6, title: 'Project Kickoff', due: 'Yesterday', priority: 'High', color: 'bg-brand-red', completed: true, date: 'week' },
  ]);

  const toggleTask = (id: number) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const toggleCalendar = (cal: string) => {
    setSyncedCalendars(prev => 
      prev.includes(cal) ? prev.filter(c => c !== cal) : [...prev, cal]
    );
  };

  // Calculations
  const todayTasks = tasks.filter(t => t.date === 'today');
  const weekTasks = tasks; // All tasks in our current mockup

  const todayCompleted = todayTasks.filter(t => t.completed).length;
  const todayPercentage = todayTasks.length > 0 ? Math.round((todayCompleted / todayTasks.length) * 100) : 0;

  const weekCompleted = weekTasks.filter(t => t.completed).length;
  const weekPercentage = Math.round((weekCompleted / weekTasks.length) * 100);

  const colors = {
    primaryRed: "var(--color-brand-red)",
    primaryYellow: "var(--color-brand-yellow)",
    primaryGreen: "var(--color-brand-green)",
    primaryBlue: "var(--color-brand-blue)",
    primaryPurple: "var(--color-brand-purple)",
  };

  const menuItems = [
    { icon: <Calendar size={20} />, label: 'Master View' },
    { icon: <MessageSquare size={20} />, label: 'Communications' },
    { icon: <CheckCircle size={20} />, label: 'Tasks' },
    { icon: <Zap size={20} />, label: 'Insights' },
    { icon: <Globe size={20} />, label: 'Integrations' },
  ];

  return (
    <div className="min-h-screen bg-brand-light text-brand-dark flex">
      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 md:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside className={`
        fixed left-0 top-0 h-full w-64 bg-white border-r border-gray-100 z-50 
        transition-transform duration-300 transform 
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        <div className="p-8">
          <div className="flex items-center justify-between mb-12">
            <h1 className="text-3xl font-serif tracking-tight">OmniSync</h1>
            <button onClick={() => setIsSidebarOpen(false)} className="md:hidden">
              <X size={20} />
            </button>
          </div>

          <nav className="space-y-1">
            {menuItems.map((item, i) => (
              <button 
                key={i} 
                onClick={() => {
                  setActiveTab(item.label);
                  if (window.innerWidth < 768) setIsSidebarOpen(false);
                }}
                className={`flex items-center space-x-3 w-full p-3 rounded-xl transition-all duration-200 ${
                  activeTab === item.label 
                    ? 'bg-brand-blue/10 text-brand-blue font-medium' 
                    : 'text-gray-400 hover:bg-gray-50 hover:text-brand-dark'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            ))}
          </nav>
        </div>

        <div className="absolute bottom-0 left-0 w-full p-8 border-t border-gray-50">
          <button 
            onClick={() => {
              setActiveTab('Settings');
              if (window.innerWidth < 768) setIsSidebarOpen(false);
            }}
            className={`flex items-center space-x-3 w-full p-2 rounded-lg transition-colors ${
              activeTab === 'Settings' ? 'text-brand-blue bg-brand-blue/5' : 'text-gray-400 hover:text-brand-dark'
            }`}
          >
            <Settings size={20} />
            <span>Settings</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 min-h-screen overflow-x-hidden">
        {/* Header */}
        <header className="sticky top-0 bg-brand-light/80 backdrop-blur-md z-30 px-8 py-6 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="p-2 bg-white rounded-lg border border-gray-100 md:hidden"
            >
              <Menu size={20} />
            </button>
            <div className="relative group hidden sm:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-brand-blue transition-colors" size={18} />
              <input 
                type="text" 
                placeholder="Search everything..." 
                className="pl-10 pr-4 py-2 bg-white border border-gray-100 rounded-full w-64 focus:outline-none focus:ring-2 focus:ring-brand-blue/20 transition-all font-sans text-sm"
              />
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <button className="p-2.5 bg-white border border-gray-100 rounded-full text-gray-500 hover:text-brand-dark transition-colors relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-brand-red rounded-full ring-2 ring-white"></span>
            </button>
            <div className="w-10 h-10 rounded-full bg-brand-purple overflow-hidden border-2 border-white shadow-sm ring-1 ring-gray-100">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User" />
            </div>
          </div>
        </header>

        <section className="px-8 pb-12 max-w-7xl mx-auto">
          <AnimatePresence mode="wait">
            {activeTab === 'Master View' && (
              <motion.div
                key="master"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <div className="mb-12">
                  <h2 className="text-5xl font-serif mb-4 leading-tight">Good morning, <span className="text-brand-blue">Felix</span>.</h2>
                  <p className="text-gray-500 text-lg max-w-2xl">The AI engine found <span className="font-semibold text-brand-dark">3 flagged items</span> from Slack and Outlook that might need your attention.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  {/* Unified Schedule (Master View Version) */}
                  <div className="lg:col-span-8 bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm">
                    <div className="flex items-center justify-between mb-8">
                      <h3 className="text-2xl font-serif flex items-center">
                        <Calendar className="mr-3 text-brand-blue" /> Unified Schedule
                      </h3>
                      <button className="text-sm font-medium text-brand-blue hover:underline">View Calendar</button>
                    </div>

                    <div className="space-y-6">
                      {[
                        { time: '10:00 AM', task: 'Team Sync (MS Teams)', cat: 'Work', color: colors.primaryBlue, icon: <Zap size={16} /> },
                        { time: '1:30 PM', task: 'Project Alpha Review', cat: 'Urgent', color: colors.primaryRed, icon: <Clock size={16} /> },
                        { time: '4:00 PM', task: 'Pick up dry cleaning', cat: 'Personal', color: colors.primaryPurple, icon: <CheckCircle size={16} /> },
                      ].map((item, i) => (
                        <div key={i} className="flex items-center p-5 border border-gray-50 rounded-2xl bg-gray-50/50">
                          <div className="w-20 font-sans font-semibold text-gray-400">{item.time}</div>
                          <div className="mx-4 w-10 h-10 rounded-full flex items-center justify-center bg-white border border-gray-100 shadow-sm" style={{ color: item.color }}>
                            {item.icon}
                          </div>
                          <div className="flex-1">
                            <p className="font-semibold text-brand-dark">{item.task}</p>
                            <p className="text-xs text-gray-400 font-sans tracking-wide">{item.cat}</p>
                          </div>
                          <ChevronRight className="text-gray-200" size={20} />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* AI Smart Flags (Sidebar style) */}
                  <div className="lg:col-span-4 space-y-6">
                    <div className="bg-brand-dark text-white p-8 rounded-[2rem] shadow-xl">
                      <h3 className="text-2xl font-serif mb-6 flex items-center text-brand-yellow">
                        <Bell className="mr-3" /> Smart Flags
                      </h3>
                      <div className="space-y-4">
                        <div className="p-5 bg-white/5 rounded-2xl border border-white/10">
                          <p className="text-sm font-medium mb-1">Text from <span className="text-brand-blue">Sarah (CEO)</span></p>
                          <p className="text-xs text-gray-400 leading-relaxed mb-4">"Hey, were you able to finalize the budget sheet for Q3?"</p>
                          <button className="w-full py-2.5 bg-brand-blue text-white rounded-xl text-xs font-bold">Draft Reply</button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'Communications' && (
              <motion.div
                key="comm"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <h2 className="text-4xl font-serif mb-8">Communications Central</h2>
                <div className="bg-white rounded-[2rem] border border-gray-100 divide-y divide-gray-50">
                  {[
                    { from: 'Sarah (CEO)', channel: 'Slack', msg: 'Need update on Q3 budget', time: '2m ago', urgent: true },
                    { from: 'Product Team', channel: 'Teams', msg: 'Design review starting in 15', time: '1h ago', urgent: false },
                    { from: 'Hiring Bot', channel: 'Email', msg: 'New application for Senior dev', time: '3h ago', urgent: false },
                  ].map((comm, i) => (
                    <div key={i} className="p-6 flex items-center justify-between hover:bg-gray-50 transition-colors">
                      <div className="flex items-center space-x-4">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center ${comm.urgent ? 'bg-brand-red/10 text-brand-red' : 'bg-brand-blue/10 text-brand-blue'}`}>
                          <MessageSquare size={20} />
                        </div>
                        <div>
                          <p className="font-bold text-brand-dark">{comm.from}</p>
                          <p className="text-sm text-gray-500">{comm.msg}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xs font-bold text-gray-300 uppercase tracking-widest">{comm.channel}</p>
                        <p className="text-sm text-gray-400">{comm.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'Tasks' && (
              <motion.div
                key="tasks"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-4xl font-serif">Action Items</h2>
                  <div className="px-4 py-2 bg-brand-blue/10 text-brand-blue rounded-full text-xs font-bold uppercase tracking-widest">
                    {weekCompleted} / {tasks.length} Completed
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {tasks.map((task) => (
                    <div 
                      key={task.id} 
                      onClick={() => toggleTask(task.id)}
                      className={`group cursor-pointer transition-all duration-300 bg-white p-6 rounded-3xl border shadow-sm flex items-start space-x-4 ${
                        task.completed ? 'opacity-60 border-transparent grayscale' : 'border-gray-100 hover:border-brand-blue/30'
                      }`}
                    >
                      <div className={`mt-1.5 w-4 h-4 rounded-full transition-transform group-hover:scale-125 ${task.color}`} />
                      <div className="flex-1">
                        <h4 className={`text-lg font-bold text-brand-dark mb-1 transition-all ${task.completed ? 'line-through text-gray-400' : ''}`}>
                          {task.title}
                        </h4>
                        <p className="text-sm text-gray-500 flex items-center">
                          <Clock size={14} className="mr-1" /> {task.due}
                        </p>
                      </div>
                      <div className={`transition-colors ${task.completed ? 'text-brand-green' : 'text-gray-200 group-hover:text-gray-300'}`}>
                        <CheckCircle size={24} strokeWidth={task.completed ? 2.5 : 2} />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'Insights' && (
              <motion.div
                key="insights"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <h2 className="text-4xl font-serif mb-8">AI Productivity Insights</h2>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Daily Momentum */}
                  <div className="bg-brand-dark text-white p-8 rounded-[2rem] shadow-xl">
                    <div className="flex items-center justify-between mb-8">
                      <div>
                        <h3 className="text-xl font-serif text-brand-green">Daily Momentum</h3>
                        <p className="text-xs text-gray-400 mt-1 uppercase tracking-widest font-bold">Focus: Today</p>
                      </div>
                      <span className="text-4xl font-serif text-brand-blue">{todayPercentage}%</span>
                    </div>
                    
                    <div className="relative h-4 bg-white/10 rounded-full overflow-hidden mb-8">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${todayPercentage}%` }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="absolute h-full bg-brand-green shadow-[0_0_20px_rgba(107,255,179,0.3)]"
                      />
                    </div>

                    <p className="text-sm text-gray-400 leading-relaxed">
                      You've finished <span className="text-brand-green font-bold">{todayCompleted} of your {todayTasks.length} daily goals</span>. 
                      Completing the next task will boost your momentum score by 50 points.
                    </p>
                  </div>

                  {/* Weekly Momentum */}
                  <div className="bg-brand-blue text-white p-8 rounded-[2rem] shadow-lg">
                    <div className="flex items-center justify-between mb-8">
                      <div>
                        <h3 className="text-xl font-serif text-brand-dark">Weekly Momentum</h3>
                        <p className="text-xs text-white/60 mt-1 uppercase tracking-widest font-bold">Progress: Last 7 Days</p>
                      </div>
                      <span className="text-4xl font-serif text-brand-dark">{weekPercentage}%</span>
                    </div>
                    
                    <div className="relative h-4 bg-black/10 rounded-full overflow-hidden mb-8">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${weekPercentage}%` }}
                        transition={{ duration: 1.2, ease: "easeOut" }}
                        className="absolute h-full bg-brand-dark"
                      />
                    </div>

                    <p className="text-sm text-white/80 leading-relaxed">
                      Consistency is key, Felix. You've completed <span className="text-brand-dark font-bold">{weekCompleted} total tasks</span> this week. 
                      You are in the <span className="text-brand-dark font-bold font-serif underline underline-offset-4">Top 5%</span> of productive users this window.
                    </p>
                  </div>
                  
                  {/* Focus Rhythm Chart */}
                  <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm lg:col-span-2">
                    <h3 className="text-xl font-serif mb-6 text-brand-dark">Focus Rhythm Efficiency</h3>
                    <div className="flex items-end space-x-2 h-32 mb-6">
                      {[40, 25, 90, 60, 45, 75, 55, 65, 80, 40, 95, 30].map((h, i) => (
                        <div key={i} className="flex-1 bg-brand-blue/5 rounded-t-lg relative group overflow-hidden">
                          <motion.div 
                            initial={{ height: 0 }}
                            animate={{ height: `${h}%` }}
                            className="absolute bottom-0 w-full bg-brand-blue/20 group-hover:bg-brand-blue transition-colors"
                          />
                        </div>
                      ))}
                    </div>
                    <p className="text-sm text-gray-500">Your energy levels peak between 9:00 AM and 11:00 AM. Try scheduling "Critical" tasks in this daily power window.</p>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'Integrations' && (
              <motion.div
                key="sync"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <div className="mb-10">
                  <h2 className="text-4xl font-serif mb-2">Integrations</h2>
                  <p className="text-gray-500">Sync your external data sources to build your Master View.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[
                    { name: 'Google Calendar', icon: <Calendar className="text-brand-blue" />, color: 'bg-blue-50' },
                    { name: 'Apple iCloud', icon: <Smartphone className="text-brand-purple" />, color: 'bg-purple-50' },
                    { name: 'Microsoft Outlook', icon: <Mail className="text-blue-600" />, color: 'bg-blue-100' },
                    { name: 'Slack workspace', icon: <MessageSquare className="text-brand-red" />, color: 'bg-red-50' },
                  ].map((service, i) => (
                    <div key={i} className="bg-white p-6 rounded-3xl border border-gray-100 flex items-center justify-between group hover:shadow-md transition-all">
                      <div className="flex items-center space-x-4">
                        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${service.color}`}>
                          {service.icon}
                        </div>
                        <div>
                          <p className="font-bold text-brand-dark">{service.name}</p>
                          <p className={`text-xs font-bold ${syncedCalendars.includes(service.name) ? 'text-brand-green' : 'text-gray-400'}`}>
                            {syncedCalendars.includes(service.name) ? 'CONNECTED' : 'DISCONNECTED'}
                          </p>
                        </div>
                      </div>
                      <button 
                        onClick={() => toggleCalendar(service.name)}
                        className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                          syncedCalendars.includes(service.name) 
                            ? 'bg-gray-100 text-gray-500 hover:bg-gray-200' 
                            : 'bg-brand-blue text-white hover:bg-brand-blue/90'
                        }`}
                      >
                        {syncedCalendars.includes(service.name) ? 'Remove' : 'Connect'}
                      </button>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'Settings' && (
              <motion.div
                key="settings"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <h2 className="text-4xl font-serif mb-8">Settings</h2>
                <div className="bg-white rounded-[2rem] border border-gray-100 overflow-hidden">
                  {[
                    { label: 'Profile Information', icon: <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" className="w-6 h-6 rounded-full" /> },
                    { label: 'Privacy & Security', icon: <ShieldCheck size={20} className="text-brand-green" /> },
                    { label: 'Notifications', icon: <Bell size={20} className="text-brand-yellow" /> },
                    { label: 'Theme Preference', icon: <Zap size={20} className="text-brand-purple" /> },
                  ].map((setting, i) => (
                    <div key={i} className="p-6 flex items-center justify-between hover:bg-gray-50 cursor-pointer transition-colors border-b border-gray-50 last:border-0">
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center">
                          {setting.icon}
                        </div>
                        <span className="font-semibold text-brand-dark">{setting.label}</span>
                      </div>
                      <ChevronRight size={18} className="text-gray-300" />
                    </div>
                  ))}
                </div>
                <div className="mt-8 p-6 bg-brand-red/5 rounded-3xl border border-brand-red/10 flex items-center justify-between">
                  <div>
                    <p className="font-bold text-brand-red">Danger Zone</p>
                    <p className="text-sm text-brand-red/60">Permanently delete your account and all synced data.</p>
                  </div>
                  <button className="px-6 py-2 bg-brand-red text-white rounded-xl font-bold text-xs">Delete Account</button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>
      </main>
    </div>
  );
}
