export interface LeadRecord {
  id: string;
  name: string;
  phone: string;
  resourceSlug: string;
  resourceTitle: string;
  timestamp: string;
  status: 'new' | 'contacted' | 'converted';
}

export interface LeadProfile {
  name: string;
  phone: string;
  verifiedAt: string;
}

export interface PremiumPurchase {
  id: string;
  resourceSlug: string;
  resourceTitle: string;
  amountNpr: number;
  paymentMethod: 'esewa' | 'khalti' | 'whatsapp';
  transactionId?: string;
  timestamp: string;
}

const STORAGE_KEY_LEAD_PROFILE = 'sikshakhub_lead_profile';
const STORAGE_KEY_LEADS = 'sikshakhub_captured_leads';
const STORAGE_KEY_UNLOCKED = 'sikshakhub_unlocked_resources';

// Realistic initial leads so the admin immediately sees the workflow in action
const INITIAL_DEMO_LEADS: LeadRecord[] = [
  {
    id: 'lead-1',
    name: 'रमेश पौडेल',
    phone: '9841234567',
    resourceSlug: 'license-correction-application',
    resourceTitle: 'शिक्षक लाइसेन्स विवरण सच्याउने निवेदन फाराम',
    timestamp: new Date(Date.now() - 3600000 * 3).toISOString(),
    status: 'new',
  },
  {
    id: 'lead-2',
    name: 'अनिता श्रेष्ठ',
    phone: '9851098765',
    resourceSlug: 'shikshak-karya-sampadan-mulyankan-form',
    resourceTitle: 'शिक्षक कार्यसम्पादन मूल्याङ्कन (कासमू) फाराम',
    timestamp: new Date(Date.now() - 3600000 * 8).toISOString(),
    status: 'contacted',
  },
  {
    id: 'lead-3',
    name: 'हरि प्रसाद दाहाल',
    phone: '9865432109',
    resourceSlug: 'shikshak-sampati-bibaran',
    resourceTitle: 'शिक्षक सम्पत्ति विवरण फाराम (२०८१)',
    timestamp: new Date(Date.now() - 3600000 * 24).toISOString(),
    status: 'converted',
  },
];

export const leadService = {
  // Retrieve saved profile if user previously submitted name & phone
  getVerifiedLeadProfile(): LeadProfile | null {
    try {
      const data = localStorage.getItem(STORAGE_KEY_LEAD_PROFILE);
      if (data) {
        return JSON.parse(data);
      }
    } catch (e) {
      console.error('Failed to read lead profile', e);
    }
    return null;
  },

  // Save current verified profile
  setVerifiedLeadProfile(name: string, phone: string): LeadProfile {
    const profile: LeadProfile = {
      name: name.trim(),
      phone: phone.trim(),
      verifiedAt: new Date().toISOString(),
    };
    try {
      localStorage.setItem(STORAGE_KEY_LEAD_PROFILE, JSON.stringify(profile));
    } catch (e) {
      console.error('Failed to save lead profile', e);
    }
    return profile;
  },

  // Log a new lead event
  captureLead(name: string, phone: string, resourceSlug: string, resourceTitle: string): LeadRecord {
    this.setVerifiedLeadProfile(name, phone);

    const newLead: LeadRecord = {
      id: `lead-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      name: name.trim(),
      phone: phone.trim(),
      resourceSlug,
      resourceTitle,
      timestamp: new Date().toISOString(),
      status: 'new',
    };

    try {
      const all = this.getAllLeads();
      const updated = [newLead, ...all];
      localStorage.setItem(STORAGE_KEY_LEADS, JSON.stringify(updated));
    } catch (e) {
      console.error('Failed to save lead', e);
    }

    return newLead;
  },

  // Get all captured leads (or seed defaults)
  getAllLeads(): LeadRecord[] {
    try {
      const data = localStorage.getItem(STORAGE_KEY_LEADS);
      if (data) {
        return JSON.parse(data);
      }
      // Initialize with demo leads
      localStorage.setItem(STORAGE_KEY_LEADS, JSON.stringify(INITIAL_DEMO_LEADS));
      return INITIAL_DEMO_LEADS;
    } catch (e) {
      console.error('Failed to load leads', e);
      return INITIAL_DEMO_LEADS;
    }
  },

  // Update lead status (e.g. marked as contacted or converted)
  updateLeadStatus(leadId: string, status: 'new' | 'contacted' | 'converted') {
    try {
      const leads = this.getAllLeads();
      const updated = leads.map((l) => (l.id === leadId ? { ...l, status } : l));
      localStorage.setItem(STORAGE_KEY_LEADS, JSON.stringify(updated));
      return updated;
    } catch (e) {
      console.error('Failed to update lead status', e);
      return [];
    }
  },

  // Check if a premium resource is unlocked
  isResourceUnlocked(resourceSlug: string): boolean {
    try {
      const data = localStorage.getItem(STORAGE_KEY_UNLOCKED);
      if (!data) return false;
      const list: string[] = JSON.parse(data);
      return list.includes(resourceSlug);
    } catch {
      return false;
    }
  },

  // Mark premium resource as unlocked
  unlockResource(purchase: Omit<PremiumPurchase, 'id' | 'timestamp'>) {
    try {
      const currentList: string[] = JSON.parse(localStorage.getItem(STORAGE_KEY_UNLOCKED) || '[]');
      if (!currentList.includes(purchase.resourceSlug)) {
        currentList.push(purchase.resourceSlug);
        localStorage.setItem(STORAGE_KEY_UNLOCKED, JSON.stringify(currentList));
      }

      // Also record the lead if we have user profile
      const profile = this.getVerifiedLeadProfile();
      if (profile) {
        this.captureLead(
          profile.name,
          profile.phone,
          purchase.resourceSlug,
          `${purchase.resourceTitle} (प्रिमियम खरिद - ${purchase.paymentMethod})`
        );
      }
    } catch (e) {
      console.error('Failed to unlock resource', e);
    }
  },

  // Export leads to standard CSV file for CRM or Excel
  exportLeadsToCsv() {
    const leads = this.getAllLeads();
    if (leads.length === 0) return;

    const headers = ['ID', 'Full Name', 'Phone Number', 'Resource Slug', 'Resource Title', 'Timestamp', 'Status'];
    const rows = leads.map((l) => [
      l.id,
      `"${l.name.replace(/"/g, '""')}"`,
      `"${l.phone}"`,
      `"${l.resourceSlug}"`,
      `"${l.resourceTitle.replace(/"/g, '""')}"`,
      `"${new Date(l.timestamp).toLocaleString('ne-NP')}"`,
      l.status,
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,\uFEFF' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `sikshakhub_teacher_leads_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  },
};
