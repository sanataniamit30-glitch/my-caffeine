export interface Member {
  id: string;
  nameHindi: string;
  nameEnglish: string;
  role: string;
  roleHindi: string;
  isAdmin: boolean;
}

export interface MemberInfo {
  id: string;
  nameHindi: string;
  nameEnglish: string;
  role: string;
  roleHindi: string;
  totalCount: number;
  rank: number;
  isAdmin: boolean;
}

export interface AppSettings {
  hapticEnabled: boolean;
  autoSpeed: number; // japa per second: 0.5 to 5
  activeMemberId: string;
  soundEnabled: boolean;
}

export interface LeaderboardEntry extends MemberInfo {
  rankChange?: number; // positive = up, negative = down
}

// The 5 fixed team members
export const TEAM_MEMBERS: Member[] = [
  {
    id: "amit",
    nameHindi: "अमित",
    nameEnglish: "Amit",
    role: "Admin/Editor",
    roleHindi: "संपादक (एडमिन)",
    isAdmin: true,
  },
  {
    id: "kanu",
    nameHindi: "कानू",
    nameEnglish: "Kanu",
    role: "Cashier",
    roleHindi: "कैशियर",
    isAdmin: false,
  },
  {
    id: "rajveer",
    nameHindi: "राजवीर",
    nameEnglish: "Rajveer",
    role: "Manager",
    roleHindi: "मैनेजर",
    isAdmin: false,
  },
  {
    id: "shankar",
    nameHindi: "शंकर",
    nameEnglish: "Shankar",
    role: "Driver",
    roleHindi: "ड्राइवर",
    isAdmin: false,
  },
  {
    id: "lucky",
    nameHindi: "लकी",
    nameEnglish: "Lucky",
    role: "Student",
    roleHindi: "विद्यार्थी",
    isAdmin: false,
  },
];

// Convert number to Devanagari numeral string — DISABLED, kept for reference only
// export function toDevanagariNumber(n: number): string { ... }

// Format large numbers with commas (Indian style)
export function formatIndianNumber(n: number): string {
  if (n >= 10000000) return `${(n / 10000000).toFixed(1)} करोड़`;
  if (n >= 100000) return `${(n / 100000).toFixed(1)} लाख`;
  if (n >= 1000) return `${(n / 1000).toFixed(1)}K`;
  return n.toLocaleString("en-IN");
}
