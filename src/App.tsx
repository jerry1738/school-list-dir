import { useState, useMemo, useEffect } from 'react';
import { Search, MapPin, Mail, Phone, User, GraduationCap, X, Copy, Check, School as SchoolIcon, Globe, BookOpen, Send, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SCHOOLS } from './data';
import { School } from './types';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [curriculumFilter, setCurriculumFilter] = useState<'all' | 'foreign' | 'local'>('all');
  const [selectedSchool, setSelectedSchool] = useState<School | null>(null);
  const [copied, setCopied] = useState(false);
  const [contactedSchools, setContactedSchools] = useState<string[]>(() => {
    const saved = localStorage.getItem('contacted_schools');
    return saved ? JSON.parse(saved) : [];
  });
  
  const userPhone = '0942787568';

  useEffect(() => {
    if (selectedSchool) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedSchool]);

  useEffect(() => {
    localStorage.setItem('contacted_schools', JSON.stringify(contactedSchools));
  }, [contactedSchools]);

  const toggleContacted = (schoolName: string) => {
    setContactedSchools(prev => 
      prev.includes(schoolName) 
        ? prev.filter(name => name !== schoolName)
        : [...prev, schoolName]
    );
  };

  const filteredSchools = useMemo(() => {
    return SCHOOLS.filter((school) => {
      const matchesSearch = school.school_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        school.address.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesFilter = curriculumFilter === 'all' ||
        (curriculumFilter === 'foreign' && school.is_foreign_curriculum) ||
        (curriculumFilter === 'local' && !school.is_foreign_curriculum);
      
      return matchesSearch && matchesFilter;
    });
  }, [searchQuery, curriculumFilter]);

  const generateEmail = (school: School) => {
    const principal = school.contact_person || 'School Principal/Director';
    return {
      subject: `Transforming ${school.school_name} with a Next-Generation School Management System 🚀`,
      body: `Dear ${principal},

Running a leading educational institution requires a delicate balance between academic excellence and complex administrative tasks. At Dir Developers, we specialize in building digital solutions that take the weight of administration off your shoulders, allowing you to focus on what matters most: your students.

We would like to propose a custom-built School Management System designed specifically for the unique needs of ${school.school_name}. Our system doesn't just store data; it creates a connected ecosystem for your entire school community.

What our platform brings to ${school.school_name}:

For Administrators: A powerful command center to manage staff, student enrollments, and school-wide announcements with a single click.

For Teachers: Digital tools to manage lesson plans, track attendance, and log academic results without the paperwork.

For Students: A personalized dashboard to view their class schedules, upcoming assignments, and exam results anytime, anywhere.

For Parents: Total peace of mind with a dedicated portal to monitor their child's progress and stay updated on school events.

Why Choose Dir Developers?
We don’t believe in "one size fits all." We build our systems using modern, high-performance technology that is fast, secure, and—most importantly—easy for everyone to use. Our goal is to make ${school.school_name} a leader in the digital transformation of education.

We would love to visit your campus or hop on a brief Zoom call to show you a live demo of how this system can save your staff hours of manual work every week.

Best regards,

Yared Kahase
Founder | Dir Developers
${userPhone}`
    };
  };

  const copyToClipboard = () => {
    if (!selectedSchool) return;
    const email = generateEmail(selectedSchool);
    const fullText = `Subject: ${email.subject}\n\n${email.body}`;
    navigator.clipboard.writeText(fullText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] text-[#1a1a1a] font-sans">
      {/* Header */}
      <header className="bg-white border-b border-black/5 px-6 py-4 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-emerald-600 p-2 rounded-xl shadow-lg shadow-emerald-200">
              <SchoolIcon className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight">Dir Developers</h1>
              <p className="text-[10px] text-neutral-400 uppercase font-bold tracking-widest">School Outreach Tool</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex flex-col items-end">
              <span className="text-[10px] uppercase font-bold text-neutral-400">Support Phone</span>
              <span className="text-xs font-bold text-emerald-600">{userPhone}</span>
            </div>
            <div className="h-8 w-px bg-black/5 mx-2" />
            <div className="bg-emerald-50 text-emerald-700 px-3 py-1.5 rounded-full text-xs font-bold">
              {contactedSchools.length} / {SCHOOLS.length} Contacted
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          <div className="relative max-w-2xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
            <input
              type="text"
              placeholder="Search by name or location..."
              className="w-full pl-12 pr-4 py-3 bg-white border border-black/5 rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {(['all', 'foreign', 'local'] as const).map((f) => (
              <button
                key={f}
                onClick={() => setCurriculumFilter(f)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  curriculumFilter === f
                    ? 'bg-emerald-600 text-white shadow-md'
                    : 'bg-white text-neutral-600 border border-black/5 hover:bg-neutral-50'
                }`}
              >
                {f === 'all' ? 'All Schools' : f === 'foreign' ? 'International' : 'Local'}
              </button>
            ))}
          </div>
        </div>

        {/* Vertical List */}
        <div className="space-y-4 max-w-4xl mx-auto">
          <AnimatePresence mode="popLayout">
            {filteredSchools.map((school) => {
              const isContacted = contactedSchools.includes(school.school_name);
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  key={school.school_name}
                  onClick={() => setSelectedSchool(school)}
                  className={`bg-white p-5 rounded-2xl border transition-all cursor-pointer group relative overflow-hidden flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 ${
                    isContacted ? 'border-emerald-200 bg-emerald-50/30' : 'border-black/5 hover:shadow-md'
                  }`}
                >
                  {isContacted && (
                    <div className="absolute top-0 right-0 bg-emerald-500 text-white px-3 py-1 rounded-bl-xl flex items-center gap-1 shadow-sm z-10">
                      <CheckCircle2 className="w-3 h-3" />
                      <span className="text-[10px] font-bold uppercase tracking-wider">Contacted</span>
                    </div>
                  )}
                  
                  <div className={`p-3 rounded-xl shrink-0 self-start sm:self-center ${school.is_foreign_curriculum ? 'bg-blue-50 text-blue-600' : 'bg-orange-50 text-orange-600'}`}>
                    <GraduationCap className="w-7 h-7" />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h3 className="text-lg font-bold group-hover:text-emerald-600 transition-colors truncate">
                        {school.school_name}
                      </h3>
                      <span className={`text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded-full ${
                        school.is_foreign_curriculum ? 'bg-blue-100 text-blue-700' : 'bg-orange-100 text-orange-700'
                      }`}>
                        {school.is_foreign_curriculum ? 'International' : 'Local'}
                      </span>
                    </div>
                    
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 text-sm text-neutral-500">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 shrink-0" />
                        <span className="truncate">{school.address}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <User className="w-4 h-4 shrink-0" />
                        <span className="truncate">{school.contact_person}</span>
                      </div>
                    </div>
                  </div>

                  <div className="sm:pl-6 sm:border-l border-black/5 flex items-center justify-between sm:justify-center gap-4 shrink-0">
                    <span className="text-xs font-semibold text-emerald-600 uppercase tracking-wider sm:hidden">Draft Email</span>
                    <div className="bg-neutral-50 p-2 rounded-full group-hover:bg-emerald-50 transition-colors">
                      <Send className="w-5 h-5 text-neutral-300 group-hover:text-emerald-600 transition-colors" />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Empty State */}
        {filteredSchools.length === 0 && (
          <div className="text-center py-20">
            <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm border border-black/5">
              <Search className="w-8 h-8 text-neutral-300" />
            </div>
            <h3 className="text-lg font-bold">No schools found</h3>
            <p className="text-neutral-500">Try adjusting your search or filters</p>
          </div>
        )}
      </main>

      {/* Email Modal */}
      <AnimatePresence>
        {selectedSchool && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedSchool(null)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
              onClick={(e) => e.target === e.currentTarget && setSelectedSchool(null)}
            >
              <div className="bg-white w-full max-w-3xl max-h-full rounded-3xl shadow-2xl overflow-hidden flex flex-col relative">
                <div className="p-6 border-b border-black/5 flex items-center justify-between bg-emerald-600 text-white shrink-0">
                  <div className="flex items-center gap-3">
                    <Send className="w-6 h-6" />
                    <div>
                      <h2 className="text-lg font-bold">Outreach Proposal</h2>
                      <p className="text-[10px] opacity-80 uppercase font-bold tracking-widest">{selectedSchool.school_name}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedSchool(null)}
                    className="p-2 hover:bg-white/10 rounded-full transition-colors"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto p-6 md:p-10 space-y-8">
                  {/* Email Content */}
                  <div className="bg-neutral-50 rounded-2xl border border-black/5 overflow-hidden">
                    <div className="px-6 py-4 border-b border-black/5 bg-white">
                      <div className="flex items-center gap-4 mb-2">
                        <span className="text-xs font-bold text-neutral-400 w-16">Subject:</span>
                        <span className="text-sm font-bold text-neutral-800">{generateEmail(selectedSchool).subject}</span>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="text-xs font-bold text-neutral-400 w-16">To:</span>
                        <span className="text-sm text-neutral-600">{selectedSchool.contact_email}</span>
                      </div>
                    </div>
                    <div className="p-6 md:p-8 prose prose-sm max-w-none text-neutral-700 leading-relaxed whitespace-pre-wrap font-sans bg-white">
                      {generateEmail(selectedSchool).body}
                    </div>
                  </div>
                </div>

                <div className="p-6 border-t border-black/5 bg-neutral-50 flex flex-col sm:flex-row items-center justify-between gap-4 shrink-0">
                  <button
                    onClick={() => toggleContacted(selectedSchool.school_name)}
                    className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold transition-all ${
                      contactedSchools.includes(selectedSchool.school_name)
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-white text-neutral-600 border border-black/5 hover:bg-neutral-100'
                    }`}
                  >
                    <CheckCircle2 className={`w-5 h-5 ${contactedSchools.includes(selectedSchool.school_name) ? 'text-emerald-600' : 'text-neutral-300'}`} />
                    {contactedSchools.includes(selectedSchool.school_name) ? 'Contacted' : 'Mark as Contacted'}
                  </button>

                  <div className="flex items-center gap-3 w-full sm:w-auto">
                    <button
                      onClick={copyToClipboard}
                      className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-8 py-2.5 rounded-xl font-bold transition-all ${
                        copied 
                          ? 'bg-emerald-100 text-emerald-700' 
                          : 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-lg shadow-emerald-200'
                      }`}
                    >
                      {copied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
                      {copied ? 'Copied!' : 'Copy Email'}
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="bg-white border-t border-black/5 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <SchoolIcon className="w-5 h-5 text-emerald-600" />
            <span className="font-bold">Dir Developers Outreach Engine</span>
          </div>
          <p className="text-neutral-400 text-sm">
            Empowering educational institutions through digital transformation.
          </p>
          <div className="mt-8 pt-8 border-t border-black/5 text-[10px] uppercase font-bold tracking-widest text-neutral-300">
            &copy; {new Date().getFullYear()} Dir Developers. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
