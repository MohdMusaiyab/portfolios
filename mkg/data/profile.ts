export type InitiativeCategory =
  | "All"
  | "Trader Welfare"
  | "Ease of Business"
  | "Civic Outreach"
  | "Youth & MSME";

export interface Initiative {
  id: string;
  title: string;
  category: Exclude<InitiativeCategory, "All">;
  status: "Completed" | "Ongoing";
  location: string;
  impact: string;
  description: string;
}

export interface Milestone {
  year: string;
  title: string;
  role: string;
  description: string;
}

export interface PressItem {
  id: string;
  date: string;
  source: string;
  title: string;
  summary: string;
  tag: string;
}

export interface FacebookPost {
  id: string;
  date: string;
  content: string;
  category: string;
  likes: string;
  comments: string;
  url: string;
}

export const politicianProfile = {
  name: "Maneesh Kumar Gupta",
  shortName: "Maneesh Kr. Gupta",
  hindiName: "मनीष कुमार गुप्ता (एडवोकेट)",
  fatherName: "Late Madan Lal Gupta",
  education: "M.A., LL.B., LL.M., P.G.D.H.",
  publicLifeYears: "50+",
  profession: "Advocate",
  designation: "Vice-Chairman, Uttar Pradesh Traders Welfare Board",
  hindiDesignation:
    "उपाध्यक्ष, उत्तर प्रदेश व्यापारी कल्याण बोर्ड, उत्तर प्रदेश सरकार (दर्जा प्राप्त मंत्री • 2019 से)",
  party: "Bharatiya Janata Party (BJP)",
  constituency: "Bharatiya Janata Party (BJP) • Lucknow, Uttar Pradesh",
  tagline: "Vyapar Suraksha. Transparent Governance. People First.",
  heroSummary:
    "Advocate and Vice-Chairman of the Uttar Pradesh Traders Welfare Board (Minister of State rank, since 2019). Dedicated to strengthening Uttar Pradesh's trading community, simplifying business regulations for MSMEs, and delivering responsive civic support across Lucknow.",
  followers: "22K+",
  officeAddress:
    "Camp Office: G.F.-6, Jahangirabad Mansion, Ashok Marg, Hazratganj, Lucknow - 226001",
  helpline: "9565811111 / 9415016353",
  primaryPhone: "9565811111",
  email: "adv.maneesh19@gmail.com",
  twitterHandle: "@maneeshkumaar2",
  twitterUrl: "https://twitter.com/maneeshkumaar2",
  facebookUrl: "https://www.facebook.com/",
  instagramUrl: "https://www.instagram.com/",
  officeHours: "Mon – Sat, 10:00 AM – 5:30 PM",
  quote:
    "When our local traders, small entrepreneurs, and families feel secure and heard, the entire state moves forward with confidence.",
};

export const impactStats = [
  {
    value: "22K+",
    label: "Community Followers",
    detail: "Active civic & trader network",
  },
  {
    value: "75",
    label: "Districts Covered",
    detail: "UP Vyapari Kalyan Board outreach",
  },
  {
    value: "1,200+",
    label: "Vyapari Samvad Meets",
    detail: "Direct redressal with market associations",
  },
  {
    value: "24x7",
    label: "Citizen & Trader Desk",
    detail: "Accessible via helpline & Lucknow office",
  },
];

export const milestones: Milestone[] = [
  {
    year: "2019 – Present",
    title: "Vice-Chairman, Uttar Pradesh Traders Welfare Board",
    role: "Minister of State Rank • Government of Uttar Pradesh",
    description:
      "Leading statewide trader welfare policies, coordinating with market associations across all 75 districts, and resolving GST, licensing, and mandi-related grievances.",
  },
  {
    year: "2017 – 2021",
    title: "State Co-Convener, BJP Vyapar Prakosth",
    role: "Bharatiya Janata Party, Uttar Pradesh",
    description:
      "Strengthened organizational outreach with commercial bodies and retail associations across Uttar Pradesh; previously served as National Co-Convener, BJP Vyapar Prakosth (2004–2006).",
  },
  {
    year: "2014 – Present",
    title: "State Convener, Adhivakta Ekta Evam Vichar Parishad, UP",
    role: "Legal & Social Leadership",
    description:
      "Advocating for legal fraternity welfare and civic awareness alongside active public service.",
  },
  {
    year: "2003 – 2014",
    title: "Member, BJP UP State Executive & Antyodaya Prakosth",
    role: "State Executive Member (2003–2014) • National & State Co-Convener, Antyodaya Prakosth (2009–2014)",
    description:
      "Contributed to state-level policy coordination and grassroots Antyodaya welfare outreach.",
  },
  {
    year: "1998 – 2002",
    title: "National Executive & Youth Leadership (BJYM / BJP)",
    role: "Special Invitee, BJP National Executive (2001–2002) • National Secretary, BJYM (1999–2000)",
    description:
      "Served as BJYM National Executive Member (1998–2001), State In-charge for Chandigarh, Haryana & Delhi (1999–2000), and Yatra & Campaign In-charge for West Bengal, Assam, Odisha & Uttarakhand (1998–2000).",
  },
  {
    year: "1987 – 1998",
    title: "Student Union & Lucknow Mahanagar Grassroots Leadership",
    role: "President, J.N.P.G. College (KKC) Students' Union (1996–1998) • Mandal & Ward Roles (1987–1991)",
    description:
      "Began public life as Ward General Secretary, Maulviganj (1987), Mandal Executive Member & Secretary, Madhya-2 Lucknow (1989–1991), Vice-President, K.K.V. Degree College (1992–1994), and President, Sanyukt Mahavidyalaya Chhatra Mahasangh, UP (1997–2026).",
  },
];

export const initiatives: Initiative[] = [
  {
    id: "init-1",
    title: "Vyapari Suraksha & Samvad",
    category: "Trader Welfare",
    status: "Ongoing",
    location: "Lucknow & UP Districts",
    impact: "Direct grievance redressal with district officials",
    description:
      "Structured dialogue forums connecting local market associations with administration to resolve licensing, security, and civic bottlenecks.",
  },
  {
    id: "init-2",
    title: "MSME & GST Sahayata Camps",
    category: "Ease of Business",
    status: "Ongoing",
    location: "Major Commercial Mandis",
    impact: "Simplified compliance & registration support",
    description:
      "On-ground facilitation camps helping small shopkeepers and emerging entrepreneurs navigate digital registration and state welfare schemes.",
  },
  {
    id: "init-3",
    title: "Lucknow Market Infrastructure Drive",
    category: "Civic Outreach",
    status: "Completed",
    location: "Lucknow Commercial Wards",
    impact: "Improved lighting, parking & sanitation",
    description:
      "Coordinated civic upgrades across busy market corridors to ensure safer, cleaner spaces for both traders and visiting families.",
  },
  {
    id: "init-4",
    title: "Yuva Udyami Mentorship",
    category: "Youth & MSME",
    status: "Ongoing",
    location: "Lucknow, Uttar Pradesh",
    impact: "Guiding first-generation entrepreneurs",
    description:
      "Connecting young founders with state credit-guarantee programs, ODOP (One District One Product) opportunities, and local trade networks.",
  },
];

export const pressHighlights: PressItem[] = [
  {
    id: "press-1",
    date: "November 2026",
    source: "Vyapari Kalyan Board",
    title: "Strengthening Trader Welfare & Market Security Across Uttar Pradesh",
    summary:
      "Reviewed district-level trader grievance mechanisms and emphasized faster resolution for MSMEs and retail associations.",
    tag: "Trader Welfare",
  },
  {
    id: "press-2",
    date: "October 2026",
    source: "Lucknow Civic Desk",
    title: "Jan Sunwai & Market Association Dialogue in Lucknow",
    summary:
      "Met with local business delegations to address traffic flow, street lighting, and municipal licensing concerns.",
    tag: "Civic Outreach",
  },
  {
    id: "press-3",
    date: "September 2026",
    source: "State Commerce Forum",
    title: "Promoting Digital Adoption & ODOP Growth for Small Businesses",
    summary:
      "Encouraged local enterprises to leverage state-backed digital commerce and credit facilitation programs.",
    tag: "Ease of Business",
  },
];

export const facebookPosts: FacebookPost[] = [
  {
    id: "fb-1",
    date: "15 Nov 2026",
    category: "Vyapari Samvad",
    content:
      "लखनऊ में स्थानीय व्यापार मंडल के प्रतिनिधियों के साथ सार्थक संवाद। छोटे व्यापारियों की सुरक्षा, सरल लाइसेंस प्रक्रिया एवं बाजारों में बुनियादी सुविधाओं के सुदृढ़ीकरण पर विस्तृत चर्चा हुई।",
    likes: "420+",
    comments: "38",
    url: "https://www.facebook.com/",
  },
  {
    id: "fb-2",
    date: "10 Nov 2026",
    category: "Jan Sunwai",
    content:
      "जन सेवा केंद्र, लखनऊ में आज आयोजित जनसुनवाई के दौरान नागरिकों एवं व्यापारियों की समस्याएं सुनीं तथा संबंधित अधिकारियों को त्वरित निस्तारण के निर्देश दिए।",
    likes: "365+",
    comments: "29",
    url: "https://www.facebook.com/",
  },
  {
    id: "fb-3",
    date: "04 Nov 2026",
    category: "UP Vyapari Kalyan Board",
    content:
      "उत्तर प्रदेश व्यापारी कल्याण बोर्ड की समीक्षा बैठक में प्रदेश के सभी 75 जनपदों में MSME एवं खुदरा व्यापारियों के लिए डिजिटल पंजीकरण व सहायता शिविरों के विस्तार का निर्णय लिया गया।",
    likes: "510+",
    comments: "54",
    url: "https://www.facebook.com/",
  },
];

export const governmentCommittees: string[] = [
  "Vice-Chairman (Minister of State Rank), Uttar Pradesh Traders Welfare Board, Govt. of UP (Since 2019)",
  "Chairman, Uttar Pradesh Vyapari Suraksha Prakosth / Vyapari Kalyan Samiti, Govt. of UP",
  "Advisory Member, Comptroller & Auditor General of India (C&AG), Govt. of India",
  "Advisory Member, Hindi Research & Advisory Committee — Ministry of Finance, Revenue & DIPAM, Govt. of India",
  "Member, Telecom Advisory Committee, Lucknow",
];

export const socialOrganizations: { role: string; period: string }[] = [
  {
    role: "National Vice-President, Akhil Bharatiya Udyog Vyapar Samanvay Mandal",
    period: "2006 – 2025",
  },
  {
    role: "National General Secretary, Akhil Bharatiya Vaish Mahasabha",
    period: "2007 – 2028",
  },
  {
    role: "State President, Sarva Vaish Samaj, Uttar Pradesh",
    period: "2009 – 2028",
  },
  {
    role: "State President, Khel Sangh, Uttar Pradesh",
    period: "2011 – 2028",
  },
  {
    role: "National General Secretary, Shikshak Chhatra Abhibhavak Sangh",
    period: "1998 – 2028",
  },
  {
    role: "Patron, Bharatiya Vyapar Sangh Nyas",
    period: "All-India Organization",
  },
];
