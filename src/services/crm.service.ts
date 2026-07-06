export interface Lead {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  status: "lead" | "contacted" | "qualified" | "proposal" | "negotiation" | "won" | "lost";
  value: number;
  source: "website" | "referral" | "linkedin" | "email" | "cold-call" | "advertisement";
  owner: string;
  date: string;
  lastActivity: string;
}

export interface CrmStats {
  totalLeads: number;
  leadsGrowth: number;
  conversionRate: number;
  conversionGrowth: number;
  pipelineValue: number;
  pipelineGrowth: number;
  winRate: number;
  winRateGrowth: number;
}

export interface LeadSourceData {
  name: string;
  value: number;
  color: string;
}

export interface PipelineStageData {
  name: string;
  count: number;
  value: number;
}

export interface CrmActivity {
  id: string;
  leadName: string;
  action: string;
  time: string;
  type: "create" | "status_change" | "deal_won" | "deal_lost" | "contact";
}

// In-memory state for CRM
const mockLeads: Lead[] = [
  {
    id: "lead-1",
    name: "Ahmed Al-Mansoori",
    company: "Aldar Properties",
    email: "ahmed.m@aldar.ae",
    phone: "+971 50 123 4567",
    status: "won",
    value: 85000,
    source: "website",
    owner: "Sarah Johnson",
    date: "2026-06-15",
    lastActivity: "Signed the service level agreement",
  },
  {
    id: "lead-2",
    name: "Nasser Al-Qasimi",
    company: "Emaar Development",
    email: "nasser.q@emaar.ae",
    phone: "+971 52 987 6543",
    status: "proposal",
    value: 120000,
    source: "referral",
    owner: "Ahmed Hassan",
    date: "2026-06-20",
    lastActivity: "Sent revised quote for review",
  },
  {
    id: "lead-3",
    name: "Lina Kabbani",
    company: "TechSolutions Middle East",
    email: "l.kabbani@techsolutions.com",
    phone: "+966 54 321 0987",
    status: "contacted",
    value: 45000,
    source: "linkedin",
    owner: "Omar Khalil",
    date: "2026-06-28",
    lastActivity: "Completed introduction call",
  },
  {
    id: "lead-4",
    name: "John Smith",
    company: "Global Logistics Group",
    email: "jsmith@globallogistics.com",
    phone: "+1 (555) 482-1982",
    status: "negotiation",
    value: 65000,
    source: "advertisement",
    owner: "Sarah Johnson",
    date: "2026-06-10",
    lastActivity: "Discussing payment milestones",
  },
  {
    id: "lead-5",
    name: "Mariam Saeed",
    company: "Creative Design Hub",
    email: "m.saeed@creativestudios.ae",
    phone: "+971 56 456 7890",
    status: "qualified",
    value: 28000,
    source: "email",
    owner: "Mohammed Ali",
    date: "2026-07-02",
    lastActivity: "Verified budget and timeline constraints",
  },
  {
    id: "lead-6",
    name: "Youssef Darwish",
    company: "Alpha Group Trading",
    email: "y.darwish@alphagroup.qa",
    phone: "+974 55 543 210",
    status: "won",
    value: 150000,
    source: "website",
    owner: "Ahmed Hassan",
    date: "2026-06-05",
    lastActivity: "Kickoff meeting scheduled",
  },
  {
    id: "lead-7",
    name: "Fatima Al-Jamil",
    company: "Apex Healthcare System",
    email: "f.jamil@apexhealth.sa",
    phone: "+966 50 876 5432",
    status: "proposal",
    value: 95000,
    source: "referral",
    owner: "Mohammed Ali",
    date: "2026-06-22",
    lastActivity: "Sent proposal via CRM portal",
  },
  {
    id: "lead-8",
    name: "David Miller",
    company: "EduTech Global",
    email: "dmiller@edutech.org",
    phone: "+44 20 7946 0958",
    status: "lead",
    value: 35000,
    source: "cold-call",
    owner: "Omar Khalil",
    date: "2026-07-04",
    lastActivity: "Assigned lead to representative",
  },
  {
    id: "lead-9",
    name: "Zainab Al-Harbi",
    company: "Sovereign Wealth Funds",
    email: "zainab.h@swf.gov.sa",
    phone: "+966 53 111 2222",
    status: "negotiation",
    value: 210000,
    source: "linkedin",
    owner: "Sarah Johnson",
    date: "2026-06-18",
    lastActivity: "Met in Riyadh for contract negotiations",
  },
  {
    id: "lead-10",
    name: "Robert Chen",
    company: "Asia Pacific Imports",
    email: "r.chen@apimports.cn",
    phone: "+86 21 6473 8291",
    status: "lost",
    value: 50000,
    source: "email",
    owner: "Omar Khalil",
    date: "2026-05-12",
    lastActivity: "Lost to a competitor offering lower rates",
  },
  {
    id: "lead-11",
    name: "Mona Al-Masri",
    company: "Star Hospitality",
    email: "m.masri@starhotels.eg",
    phone: "+20 10 9876 5432",
    status: "qualified",
    value: 75000,
    source: "website",
    owner: "Mohammed Ali",
    date: "2026-07-01",
    lastActivity: "Approved technical specifications",
  },
  {
    id: "lead-12",
    name: "Khalid Al-Dossari",
    company: "Riyadh Construction Co.",
    email: "khalid@riyadhconst.sa",
    phone: "+966 55 999 8888",
    status: "won",
    value: 180000,
    source: "referral",
    owner: "Ahmed Hassan",
    date: "2026-06-01",
    lastActivity: "First installment invoice paid",
  },
  {
    id: "lead-13",
    name: "Sarah Connor",
    company: "Cyberdyne Systems",
    email: "sconnor@cyberdyne.io",
    phone: "+1 (555) 902-1984",
    status: "lead",
    value: 300000,
    source: "advertisement",
    owner: "Sarah Johnson",
    date: "2026-07-05",
    lastActivity: "Created lead record from digital campaign",
  },
  {
    id: "lead-14",
    name: "Omar Al-Fayed",
    company: "Pyramids Tourism Group",
    email: "omar.fayed@pyramids.travel",
    phone: "+20 12 3456 7890",
    status: "contacted",
    value: 40000,
    source: "cold-call",
    owner: "Mohammed Ali",
    date: "2026-06-25",
    lastActivity: "Left voicemail for callback",
  },
  {
    id: "lead-15",
    name: "Elena Petrova",
    company: "Vanguard Investments",
    email: "epetrova@vanguard.ru",
    phone: "+7 495 123 4567",
    status: "proposal",
    value: 110000,
    source: "linkedin",
    owner: "Ahmed Hassan",
    date: "2026-06-12",
    lastActivity: "Discussing custom integration pricing",
  },
];

// Activity log helper
const mockActivities: CrmActivity[] = [
  { id: "act-1", leadName: "Sarah Connor", action: "created", time: "2 hours ago", type: "create" },
  { id: "act-2", leadName: "David Miller", action: "created", time: "5 hours ago", type: "create" },
  { id: "act-3", leadName: "Mariam Saeed", action: "status_change", time: "1 day ago", type: "contact" },
  { id: "act-4", leadName: "Khalid Al-Dossari", action: "deal_won", time: "3 days ago", type: "deal_won" },
  { id: "act-5", leadName: "Nasser Al-Qasimi", action: "contact", time: "4 days ago", type: "contact" },
  { id: "act-6", leadName: "Robert Chen", action: "deal_lost", time: "1 week ago", type: "deal_lost" },
];

export const crmService = {
  getStats: async (): Promise<CrmStats> => {
    await new Promise((resolve) => setTimeout(resolve, 500));

    const totalLeads = mockLeads.length;
    const wonLeadsCount = mockLeads.filter((l) => l.status === "won").length;
    const lostLeadsCount = mockLeads.filter((l) => l.status === "lost").length;

    // Conversion rate: won leads / total closed deals (won + lost)
    const conversionRate = totalLeads > 0 ? (wonLeadsCount / totalLeads) * 100 : 0;

    // Win rate: won / (won + lost)
    const totalClosed = wonLeadsCount + lostLeadsCount;
    const winRate = totalClosed > 0 ? (wonLeadsCount / totalClosed) * 100 : 0;

    // Pipeline value: sum of all deals not won/lost yet
    const pipelineValue = mockLeads
      .filter((l) => l.status !== "won" && l.status !== "lost")
      .reduce((acc, curr) => acc + curr.value, 0);

    return {
      totalLeads,
      leadsGrowth: 14.5,
      conversionRate: parseFloat(conversionRate.toFixed(1)),
      conversionGrowth: 4.8,
      pipelineValue,
      pipelineGrowth: 12.3,
      winRate: parseFloat(winRate.toFixed(1)),
      winRateGrowth: 2.1,
    };
  },

  getLeads: async (params?: { search?: string; status?: string; source?: string }): Promise<Lead[]> => {
    await new Promise((resolve) => setTimeout(resolve, 600));
    let filtered = [...mockLeads];

    if (params?.search) {
      const search = params.search.toLowerCase();
      filtered = filtered.filter(
        (l) =>
          l.name.toLowerCase().includes(search) ||
          l.company.toLowerCase().includes(search) ||
          l.email.toLowerCase().includes(search)
      );
    }

    if (params?.status && params.status !== "all") {
      filtered = filtered.filter((l) => l.status === params.status);
    }

    if (params?.source && params.source !== "all") {
      filtered = filtered.filter((l) => l.source === params.source);
    }

    // Sort by date descending
    return filtered.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  },

  getRecentActivities: async (): Promise<CrmActivity[]> => {
    await new Promise((resolve) => setTimeout(resolve, 400));
    return [...mockActivities];
  },

  getLeadSources: async (): Promise<LeadSourceData[]> => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const counts: Record<string, number> = {};

    mockLeads.forEach((l) => {
      counts[l.source] = (counts[l.source] || 0) + 1;
    });

    const colors: Record<string, string> = {
      website: "#6366f1", // indigo
      referral: "#10b981", // emerald
      linkedin: "#3b82f6", // blue
      email: "#f59e0b", // amber
      "cold-call": "#ec4899", // pink
      advertisement: "#8b5cf6", // purple
    };

    return Object.entries(counts).map(([source, val]) => ({
      name: source,
      value: val,
      color: colors[source] || "#64748b",
    }));
  },

  getPipelineStages: async (): Promise<PipelineStageData[]> => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const stages: Lead["status"][] = ["lead", "contacted", "qualified", "proposal", "negotiation", "won", "lost"];
    
    return stages.map((stage) => {
      const stageLeads = mockLeads.filter((l) => l.status === stage);
      return {
        name: stage,
        count: stageLeads.length,
        value: stageLeads.reduce((acc, curr) => acc + curr.value, 0),
      };
    });
  },

  createLead: async (data: Omit<Lead, "id" | "date" | "lastActivity">): Promise<Lead> => {
    await new Promise((resolve) => setTimeout(resolve, 800));
    const newLead: Lead = {
      ...data,
      id: `lead-${Date.now()}`,
      date: new Date().toISOString().split("T")[0],
      lastActivity: "Added to CRM system",
    };
    mockLeads.unshift(newLead);
    
    // Add to activity log
    mockActivities.unshift({
      id: `act-${Date.now()}`,
      leadName: newLead.name,
      action: "created",
      time: "Just now",
      type: "create",
    });

    return newLead;
  },

  updateLead: async (id: string, data: Partial<Lead>): Promise<Lead> => {
    await new Promise((resolve) => setTimeout(resolve, 800));
    const index = mockLeads.findIndex((l) => l.id === id);
    if (index === -1) throw new Error("Lead not found");

    const oldStatus = mockLeads[index].status;
    const oldLead = mockLeads[index];
    const updatedLead = { ...oldLead, ...data, lastActivity: data.lastActivity || `Updated lead details` };
    mockLeads[index] = updatedLead;

    // Log status change if applicable
    if (data.status && data.status !== oldStatus) {
      let actType: CrmActivity["type"] = "status_change";
      let actionText = `moved to stage: ${data.status}`;
      if (data.status === "won") {
        actType = "deal_won";
        actionText = "won the deal!";
      } else if (data.status === "lost") {
        actType = "deal_lost";
        actionText = "lost the deal";
      }

      mockActivities.unshift({
        id: `act-${Date.now()}`,
        leadName: updatedLead.name,
        action: actionText,
        time: "Just now",
        type: actType,
      });
    }

    return updatedLead;
  },

  deleteLead: async (id: string): Promise<void> => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const index = mockLeads.findIndex((l) => l.id === id);
    if (index !== -1) {
      mockLeads.splice(index, 1);
    }
  },
};
