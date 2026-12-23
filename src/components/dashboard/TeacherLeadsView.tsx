import React, { useState, useMemo } from 'react';
import {
  Users,
  Phone,
  Download,
  Search,
  MessageSquare,
  Filter,
  CheckCircle2,
  Clock,
  Sparkles,
  ArrowUpRight,
  RefreshCw,
  FileSpreadsheet
} from 'lucide-react';
import { leadService, LeadRecord } from '../../services/leadService';
import { Language } from '../../data/translations';

interface TeacherLeadsViewProps {
  language: Language;
}

export const TeacherLeadsView: React.FC<TeacherLeadsViewProps> = ({ language }) => {
  const [leads, setLeads] = useState<LeadRecord[]>(() => leadService.getAllLeads());
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'new' | 'contacted' | 'converted'>('all');

  const refreshLeads = () => {
    setLeads(leadService.getAllLeads());
  };

  const handleUpdateStatus = (leadId: string, newStatus: 'new' | 'contacted' | 'converted') => {
    const updated = leadService.updateLeadStatus(leadId, newStatus);
    setLeads(updated);
  };

  const filteredLeads = useMemo(() => {
    return leads.filter((l) => {
      if (statusFilter !== 'all' && l.status !== statusFilter) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          l.name.toLowerCase().includes(q) ||
          l.phone.includes(q) ||
          l.resourceTitle.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [leads, statusFilter, searchQuery]);

  const stats = useMemo(() => {
    const total = leads.length;
    const newCount = leads.filter((l) => l.status === 'new').length;
    const contactedCount = leads.filter((l) => l.status === 'contacted').length;
    const convertedCount = leads.filter((l) => l.status === 'converted').length;
    return { total, newCount, contactedCount, convertedCount };
  }, [leads]);

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6">
      {/* Header & CSV Export */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/70 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-xs font-bold mb-2">
            <Users className="w-3.5 h-3.5" />
            <span>{language === 'np' ? 'शिक्षक ग्राहक तथा लिड पाइपलाइन' : 'Educator Leads & Pipeline'}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
            {language === 'np' ? 'कागजात डाउनलोड गरेका शिक्षकहरूको सूची' : 'Captured Teacher Leads Directory'}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            {language === 'np'
              ? 'फाराम, पाठ योजना वा सामग्री डाउनलोड गर्न नाम र फोन नम्बर प्रविष्ट गरेका शिक्षकहरूको प्रत्यक्ष विवरण'
              : 'Direct contact details of educators who unlocked or downloaded materials on SikshakHub.'}
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={refreshLeads}
            className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-emerald-600 transition-colors cursor-pointer"
            title="Refresh Leads"
          >
            <RefreshCw className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => leadService.exportLeadsToCsv()}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs shadow-md shadow-emerald-600/20 transition-all cursor-pointer hover:scale-102"
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>{language === 'np' ? 'CSV मा डाउनलोड गर्नुहोस्' : 'Export to CSV'}</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-1">
          <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400">कुल संकलित लिड</span>
          <div className="text-2xl font-black text-slate-900 dark:text-white font-mono tabular-nums">
            {stats.total}
          </div>
          <p className="text-[10px] text-emerald-600 font-bold">१००% फोन नम्बर सहित</p>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-1">
          <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400">नयाँ सम्पर्क गर्न बाँकी</span>
          <div className="text-2xl font-black text-amber-600 dark:text-amber-400 font-mono tabular-nums">
            {stats.newCount}
          </div>
          <p className="text-[10px] text-slate-500">तत्काल फलोअप आवश्यक</p>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-1">
          <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400">सम्पर्क गरिएको</span>
          <div className="text-2xl font-black text-blue-600 dark:text-blue-400 font-mono tabular-nums">
            {stats.contactedCount}
          </div>
          <p className="text-[10px] text-slate-500">ह्वाट्सएप / फोन परामर्श</p>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-1">
          <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400">प्रिमियम / कन्भर्टेड</span>
          <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400 font-mono tabular-nums">
            {stats.convertedCount}
          </div>
          <p className="text-[10px] text-emerald-600 font-bold">सशुल्क ग्राहक</p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-3 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={language === 'np' ? 'शिक्षकको नाम, फोन नम्बर वा सामग्री खोज्नुहोस्...' : 'Search teacher name, phone or resource...'}
            className="w-full pl-9 pr-4 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          {(['all', 'new', 'contacted', 'converted'] as const).map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold capitalize transition-all cursor-pointer whitespace-nowrap ${
                statusFilter === st
                  ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-xs'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
              }`}
            >
              {st === 'all' && (language === 'np' ? 'सबै' : 'All')}
              {st === 'new' && (language === 'np' ? 'नयाँ' : 'New')}
              {st === 'contacted' && (language === 'np' ? 'सम्पर्क गरिएको' : 'Contacted')}
              {st === 'converted' && (language === 'np' ? 'सम्पन्न' : 'Converted')}
            </button>
          ))}
        </div>
      </div>

      {/* Leads Table */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider text-[11px]">
              <tr>
                <th className="py-3.5 px-4 sm:px-6">शिक्षकको नाम</th>
                <th className="py-3.5 px-4">फोन / WhatsApp</th>
                <th className="py-3.5 px-4">माग गरिएको फाराम / सामग्री</th>
                <th className="py-3.5 px-4">मिति</th>
                <th className="py-3.5 px-4">स्थिति</th>
                <th className="py-3.5 px-4 text-right">कार्य (WhatsApp)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-200">
              {filteredLeads.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-slate-400 dark:text-slate-500">
                    कुनै लिड भेटिएन।
                  </td>
                </tr>
              ) : (
                filteredLeads.map((lead) => {
                  const greetingMessage = encodeURIComponent(
                    `नमस्ते ${lead.name} सर/म्याम, म SikshakHub बाट सम्पर्क गर्दैछु। तपाईंले हाम्रो पोर्टलबाट "${lead.resourceTitle}" सम्बन्धी फाराम/सामग्री हेर्नुभएको थियो। यस प्रक्रियामा तपाईंलाई कुनै थप सहयोग वा प्रिमियम फाइल आवश्यक छ कि?`
                  );

                  return (
                    <tr
                      key={lead.id}
                      className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors"
                    >
                      <td className="py-3.5 px-4 sm:px-6">
                        <div className="font-extrabold text-slate-900 dark:text-white">
                          {lead.name}
                        </div>
                      </td>

                      <td className="py-3.5 px-4 font-mono font-bold text-slate-900 dark:text-slate-100 tabular-nums">
                        <a
                          href={`tel:${lead.phone}`}
                          className="hover:text-emerald-600 hover:underline"
                        >
                          {lead.phone}
                        </a>
                      </td>

                      <td className="py-3.5 px-4 max-w-xs">
                        <span className="line-clamp-1 text-slate-700 dark:text-slate-300 font-medium" title={lead.resourceTitle}>
                          {lead.resourceTitle}
                        </span>
                      </td>

                      <td className="py-3.5 px-4 text-slate-500 font-mono text-[11px] whitespace-nowrap">
                        {new Date(lead.timestamp).toLocaleDateString('ne-NP', {
                          month: 'short',
                          day: 'numeric',
                        })}
                      </td>

                      <td className="py-3.5 px-4">
                        <select
                          value={lead.status}
                          onChange={(e) =>
                            handleUpdateStatus(lead.id, e.target.value as any)
                          }
                          className={`text-[11px] font-bold px-2 py-1 rounded-lg border focus:outline-none cursor-pointer ${
                            lead.status === 'new'
                              ? 'bg-amber-50 dark:bg-amber-950/60 border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300'
                              : lead.status === 'contacted'
                              ? 'bg-blue-50 dark:bg-blue-950/60 border-blue-300 dark:border-blue-800 text-blue-800 dark:text-blue-300'
                              : 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-300 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300'
                          }`}
                        >
                          <option value="new">नयाँ (New)</option>
                          <option value="contacted">सम्पर्क भयो (Contacted)</option>
                          <option value="converted">सम्पन्न (Converted)</option>
                        </select>
                      </td>

                      <td className="py-3.5 px-4 text-right">
                        <a
                          href={`https://wa.me/977${lead.phone}?text=${greetingMessage}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[11px] shadow-xs transition-all cursor-pointer hover:scale-105"
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                          <span>WhatsApp च्याट</span>
                        </a>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
