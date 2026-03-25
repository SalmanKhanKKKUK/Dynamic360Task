import React, { useState } from 'react';
import { Search, MapPin, Clock, Calendar, Ticket } from 'lucide-react';
// Agar file Content folder ke andar hi hai:
import eventsData from './eventsData.json'; 

const Content = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredEvents = eventsData.filter(event =>
    event.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-slate-50">
      
      {/* **********************************HeroSection*************************** */}
      {/* Background color aur text contrast ko improve kiya gaya hai */}
      <section className="relative bg-[#0f172a] py-24 px-4 sm:px-6 lg:px-8 text-center overflow-hidden">
        {/* Subtle decorative glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient\(circle_at_top\,_var\(--tw-gradient-stops))] from-blue-600/20 via-transparent to-transparent"></div>
        
        <div className="relative max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-6 text-white leading-tight">
            Discover Events <span className="text-blue-500">Near You</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            Your gateway to the most exciting tech summits, local festivals, and professional workshops in Islamabad.
          </p>
          
          {/* Glassmorphism Search Bar - Hero section ke saath perfect matching */}
          <div className="max-w-xl mx-auto relative group">
            <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-slate-500 group-focus-within:text-blue-500 transition-colors" />
            </div>
            <input
              type="text"
              placeholder="Search by event name..."
              className="w-full pl-14 pr-6 py-4 rounded-2xl bg-white/10 border border-white/20 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white/15 transition-all shadow-2xl backdrop-blur-md"
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </section>
      {/* **********************************HeroSection*************************** */}

      {/* Featured Events Section */}
      <section className="max-w-7xl mx-auto py-20 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-6 mb-12">
          <h2 className="text-3xl font-bold text-slate-900">Featured Events</h2>
          <div className="h-px grow bg-slate-200 hidden sm:block"></div>
        </div>

        {filteredEvents.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredEvents.map((event) => (
              <div 
                key={event.id} 
                className="group bg-white rounded-3xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-slate-100 overflow-hidden"
              >
                <div className="p-8">
                  <div className="flex items-center gap-2 mb-6">
                    <Calendar className="h-4 w-4 text-blue-600" />
                    <span className="text-blue-600 text-xs font-bold uppercase tracking-widest">{event.date}</span>
                  </div>
                  
                  <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-blue-600 transition-colors">
                    {event.name}
                  </h3>
                  
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center text-slate-500 text-sm">
                      <Clock className="h-4 w-4 mr-2 text-slate-400" /> {event.time}
                    </div>
                    <div className="flex items-center text-slate-500 text-sm">
                      <MapPin className="h-4 w-4 mr-2 text-slate-400" /> {event.location}
                    </div>
                  </div>

                  <p className="text-slate-600 text-sm leading-relaxed mb-8 line-clamp-3">
                    {event.description}
                  </p>

                  <button className="w-full flex items-center justify-center gap-2 bg-slate-900 group-hover:bg-blue-600 text-white font-bold py-4 rounded-2xl transition-all duration-300 transform active:scale-95">
                    <Ticket className="h-5 w-5" /> Register Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200">
            <p className="text-xl text-slate-400">No events found for "{searchTerm}"</p>
          </div>
        )}
      </section>
    </main>
  );
};

export default Content;