import React, { useState, useRef } from 'react';
import { MessageSquare, UploadCloud, Ticket, HelpCircle, CheckCircle2, Clock, XCircle, Send } from 'lucide-react';

export const Support = () => {
  const [activeTab, setActiveTab] = useState('contact');
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState(null);
  const fileInputRef = useRef(null);

  const MOCK_TICKETS = [
    { id: '#TKT-8924', subject: 'Where is my order?', date: 'Oct 24, 2026', status: 'Resolved', type: 'Order Tracking' },
    { id: '#TKT-9012', subject: 'Refund request for MacBook', date: 'Oct 26, 2026', status: 'In Progress', type: 'Refund' },
    { id: '#TKT-9105', subject: 'Website glitch on checkout', date: 'Oct 28, 2026', status: 'Open', type: 'Technical Issue' },
  ];

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') setDragActive(true);
    else if (e.type === 'dragleave') setDragActive(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const StatusBadge = ({ status }) => {
    switch (status) {
      case 'Resolved': return <span className="flex items-center gap-1 text-xs font-bold px-2 py-1 bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 rounded-md"><CheckCircle2 className="w-3 h-3"/> Resolved</span>;
      case 'In Progress': return <span className="flex items-center gap-1 text-xs font-bold px-2 py-1 bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 rounded-md"><Clock className="w-3 h-3"/> In Progress</span>;
      case 'Open': return <span className="flex items-center gap-1 text-xs font-bold px-2 py-1 bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400 rounded-md"><HelpCircle className="w-3 h-3"/> Open</span>;
      default: return null;
    }
  };

  return (
    <div className="relative min-h-[600px]">
      <div className="p-6 border-b border-[var(--color-border)] bg-[var(--color-background)]">
        <h2 className="text-2xl font-bold text-[var(--color-text-primary)]">Help & Support</h2>
        <p className="text-[var(--color-text-secondary)] mt-1">Get assistance with your orders, products, or our platform.</p>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-[var(--color-border)] px-6 pt-4 bg-[var(--color-background)] gap-6">
        <button 
          onClick={() => setActiveTab('contact')}
          className={`pb-3 font-bold flex items-center gap-2 transition-all ${activeTab === 'contact' ? 'text-[var(--color-primary)] border-b-2 border-[var(--color-primary)]' : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'}`}
        >
          <MessageSquare className="w-4 h-4" /> Contact Support
        </button>
        <button 
          onClick={() => setActiveTab('tickets')}
          className={`pb-3 font-bold flex items-center gap-2 transition-all ${activeTab === 'tickets' ? 'text-[var(--color-primary)] border-b-2 border-[var(--color-primary)]' : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'}`}
        >
          <Ticket className="w-4 h-4" /> Previous Tickets
        </button>
      </div>

      <div className="p-6 md:p-8">
        {activeTab === 'contact' && (
          <form className="max-w-3xl space-y-6 animate-fade-in-up">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-[var(--color-text-primary)]">Issue Type</label>
                <select className="w-full px-4 py-3 rounded-xl bg-[var(--color-background)] border border-[var(--color-border)] text-[var(--color-text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] cursor-pointer appearance-none">
                  <option value="" disabled selected>Select an issue category...</option>
                  <option value="tracking">Order Tracking & Delivery</option>
                  <option value="refund">Returns & Refunds</option>
                  <option value="technical">Technical Website Issue</option>
                  <option value="other">Other Inquiry</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-[var(--color-text-primary)]">Subject</label>
                <input 
                  type="text" 
                  placeholder="Brief summary of your issue"
                  className="w-full px-4 py-3 rounded-xl bg-[var(--color-background)] border border-[var(--color-border)] text-[var(--color-text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-[var(--color-text-primary)]">Detailed Message</label>
              <textarea 
                rows="5"
                placeholder="Please describe your issue in detail. If applicable, include order numbers."
                className="w-full px-4 py-3 rounded-xl bg-[var(--color-background)] border border-[var(--color-border)] text-[var(--color-text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] resize-none"
                required
              ></textarea>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-[var(--color-text-primary)]">Attachments (Optional)</label>
              <div 
                className={`relative border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center transition-colors cursor-pointer ${dragActive ? 'border-[var(--color-primary)] bg-[var(--color-primary)]/5' : 'border-[var(--color-border)] hover:bg-[var(--color-background)]'}`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
              >
                <input ref={fileInputRef} type="file" className="hidden" onChange={handleChange} />
                
                {file ? (
                  <div className="text-center">
                    <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto mb-2" />
                    <p className="text-sm font-bold text-[var(--color-text-primary)]">{file.name}</p>
                    <button type="button" onClick={(e) => { e.stopPropagation(); setFile(null); }} className="text-xs text-red-500 mt-2 hover:underline">Remove file</button>
                  </div>
                ) : (
                  <div className="text-center pointer-events-none">
                    <UploadCloud className="w-10 h-10 text-[var(--color-text-secondary)] mx-auto mb-3" />
                    <p className="text-sm font-semibold text-[var(--color-text-primary)]">Click to upload or drag and drop</p>
                    <p className="text-xs text-[var(--color-text-secondary)] mt-1">SVG, PNG, JPG or PDF (max. 5MB)</p>
                  </div>
                )}
              </div>
            </div>

            <div className="flex justify-end pt-4">
              <button type="submit" className="flex items-center gap-2 px-8 py-3 bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-white font-bold rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all">
                <Send className="w-4 h-4" /> Submit Ticket
              </button>
            </div>
          </form>
        )}

        {activeTab === 'tickets' && (
          <div className="animate-fade-in-up">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[var(--color-border)] text-[var(--color-text-secondary)] text-sm">
                    <th className="pb-3 font-semibold px-4">Ticket ID</th>
                    <th className="pb-3 font-semibold px-4">Subject</th>
                    <th className="pb-3 font-semibold px-4 hidden sm:table-cell">Type</th>
                    <th className="pb-3 font-semibold px-4 hidden md:table-cell">Date</th>
                    <th className="pb-3 font-semibold px-4 text-right">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {MOCK_TICKETS.map((ticket, idx) => (
                    <tr key={idx} className="border-b border-[var(--color-border)] last:border-0 hover:bg-[var(--color-background)] transition-colors cursor-pointer group">
                      <td className="py-4 px-4 font-mono text-sm font-bold text-[var(--color-primary)]">{ticket.id}</td>
                      <td className="py-4 px-4 font-semibold text-[var(--color-text-primary)] group-hover:text-[var(--color-primary)] transition-colors">{ticket.subject}</td>
                      <td className="py-4 px-4 text-sm text-[var(--color-text-secondary)] hidden sm:table-cell">{ticket.type}</td>
                      <td className="py-4 px-4 text-sm text-[var(--color-text-secondary)] hidden md:table-cell">{ticket.date}</td>
                      <td className="py-4 px-4 text-right flex justify-end"><StatusBadge status={ticket.status} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {MOCK_TICKETS.length === 0 && (
              <div className="text-center py-12">
                <Ticket className="w-12 h-12 text-[var(--color-text-secondary)] mx-auto mb-3 opacity-50" />
                <h3 className="text-lg font-bold text-[var(--color-text-primary)]">No tickets found</h3>
                <p className="text-[var(--color-text-secondary)]">You haven't submitted any support tickets yet.</p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Floating Action Button - Live Chat Mockup */}
      <div className="absolute bottom-6 right-6 group z-50">
        <button className="w-14 h-14 bg-[var(--color-accent)] hover:bg-orange-600 text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-all duration-300">
          <MessageSquare className="w-6 h-6" />
        </button>
        <div className="absolute bottom-16 right-0 mb-2 w-max px-3 py-1.5 bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-xs font-bold rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          Live Chat Support
        </div>
      </div>

    </div>
  );
};
