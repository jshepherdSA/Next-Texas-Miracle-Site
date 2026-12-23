/**
 * Homepage content.
 *
 * Visible copy comes from "NextTexasMiracle Campaign Website Guide.pdf".
 * Dropdown copy ("The Impact on Texas", "Why Texans should care",
 * "Benefits to Texans") comes from "26-12-21_THBI_Website Content & Guide.docx",
 * which the PDF's dropdowns point to. Do not edit wording here without the
 * client's sign-off.
 */

export type Stat = {
  /** Text before the number, e.g. "$". */
  prefix?: string;
  /** The number that counts up. */
  value: number;
  /** Decimal places to show. */
  decimals?: number;
  /** Whether to group thousands with commas. */
  group?: boolean;
  /** Text glued to the number, e.g. "+". */
  suffix?: string;
  /** Unit word set smaller beside the number, e.g. "billion". */
  unit?: string;
  label: string;
};

/** The green animations. */
export type Graphic = 'climb' | 'path' | 'access';

/** Section colours, in the order they alternate down the page. */
export type Ground = 'grey' | 'navy' | 'white';

/** A bold opening phrase, as the Word doc sets it, and the rest of the line. */
export type Benefit = { lead?: string; text: string };

export type Issue = {
  id: string;
  /** Nav label for this section, used as the eyebrow. */
  tag: string;
  title: string;
  body: string;
  stats: [Stat, Stat, Stat];
  impact: string;
  why: string;
  /** Longer answers for particular audiences, shown under `why`. */
  whyFor?: { title: string; paragraphs: string[] }[];
  ask: {
    text: string;
    /** Supporting paragraph shown under the ask. */
    detail?: string;
    benefits?: { intro?: string; items: Benefit[] };
  };
  ground: Ground;
  /** Key into the photo list in `components/issue-section.tsx`. */
  photo?: 'student' | 'lab' | 'team';
  graphic?: Graphic;
};

export const site = {
  name: 'The Next Texas Miracle',
  parent: 'Texas Healthcare & Bioscience Institute',
  parentUrl: 'https://www.thbi.com/',
  description:
    'Supporting the next generation of Texas innovation and opportunity through life sciences, groundbreaking research and better healthcare.',
  // TODO(client): confirm campaign social accounts. These are THBI's own.
  social: [
    { name: 'X', href: 'https://twitter.com/txhbi' },
    { name: 'LinkedIn', href: 'https://www.linkedin.com/company/thbi' },
  ],
} as const;

export const nav = [
  { label: 'About', href: '#about' },
  { label: 'Healthcare Affordability', href: '#healthcare-affordability' },
  { label: 'Middle-Class Jobs', href: '#middle-class-jobs' },
  { label: 'Supporting Small Business', href: '#supporting-small-business' },
  { label: 'Fighting Cancer', href: '#fighting-cancer' },
  { label: 'Keeping Innovation in Texas', href: '#supporting-small-business' },
] as const;

export const hero = {
  title: 'The Next Texas Miracle',
  next: 'Continue',
  lead: 'Supporting the next generation of Texas innovation and opportunity through life sciences, groundbreaking research and better healthcare',
} as const;

export const intro = {
  title: 'Building a Healthier, More Prosperous Texas',
  subtitle:
    'Making Healthcare More Affordable. Creating Good-paying, Middle-Class Jobs',
  body: 'Texas’ healthcare and bioscience industry is developing life-saving treatments, creating high-paying jobs and driving economic growth. By making healthcare more affordable, investing in workforce training and supporting medical innovation, we can help more Texas families build healthier, more prosperous futures.',
} as const;

export const dropdownLabels = {
  impact: 'The Impact on Texas',
  why: 'Why Texans should care',
  benefits: 'Benefits to Texans',
} as const;

export const askLabel = 'Our Ask:';

export const issues: Issue[] = [
  {
    id: 'middle-class-jobs',
    tag: 'Middle-Class Jobs',
    title: 'Creating New Pathways to the Middle Class',
    body: 'Texas’ healthcare and bioscience industry is creating high-paying jobs, attracting billions in investment, and driving breakthroughs in medicine, cancer research, biotechnology, and agriculture.',
    stats: [
      { value: 135000, group: true, label: 'Texas Life Science Employees' },
      {
        prefix: '$',
        value: 127000,
        group: true,
        label: 'Average Wage - 61% above private sector average',
      },
      { value: 9486, group: true, label: 'Life Sciences Businesses' },
    ],
    impact:
      'More than 9,400 life sciences businesses employ 135,000 Texans, with average annual wages exceeding $127,000—61% above the state’s private-sector average.',
    why: 'Beyond scientific discoveries, the industry strengthens Texas’ public universities, healthcare and research institutions, and workforce training programs—creating new career pathways, supporting local economies, and helping build the next generation of the Texas middle class.',
    whyFor: [
      {
        title: 'Why rural Texans should care',
        paragraphs: [
          'Rural communities need more career opportunities that don’t require young people to leave their hometowns. Biomanufacturing training can create pathways into high-paying technical careers without requiring a traditional four-year university degree.',
          'Community colleges serving rural and smaller communities could help residents develop skills needed by employers across Texas. Expanding the workforce also creates opportunities for smaller communities to compete for future manufacturing and supplier investments.',
        ],
      },
      {
        title: 'Why suburban Texans should care',
        paragraphs: [
          'Suburban families increasingly depend on community colleges and technical training to provide affordable pathways to stable careers.',
          'Expanding biomanufacturing education creates new opportunities for high school graduates, career changers, and parents returning to the workforce. It also strengthens the regional economies supporting suburban communities.',
        ],
      },
      {
        title: 'Why urban-core Texans should care',
        paragraphs: [
          'Major manufacturing investments are already concentrated around metropolitan areas, including Houston, Austin, and North Texas.',
          'These projects create opportunities for residents of urban neighborhoods to access specialized training and compete for high-paying jobs. They also strengthen the economic benefits that manufacturing investment can bring to local businesses and communities.',
        ],
      },
    ],
    ask: {
      text: 'Continue to provide $8 million in the 2028-2029 biennium budget to support the Texas biomanufacturing workforce training initiative (TRIBEC).',
      benefits: {
        intro: 'This training would:',
        items: [
          {
            lead: 'Train more than 1,000 Texans',
            text: ' for careers in pharmaceutical and biomanufacturing.',
          },
          {
            lead: 'Partner with 20+ educational institutions',
            text: ', primarily community colleges, to deliver specialized training.',
          },
          {
            lead: 'Create a shared training curriculum',
            text: ' that prepares workers for the skills employers need.',
          },
          {
            lead: 'Support Texas manufacturing growth',
            text: ' by building a workforce capable of producing medicines, vaccines and other biotechnology products.',
          },
        ],
      },
    },
    ground: 'grey',
    photo: 'student',
    graphic: 'climb',
  },
  {
    id: 'fighting-cancer',
    tag: 'Fighting Cancer',
    title: 'Detecting Diseases Earlier. Helping Texans Live Healthier.',
    body: 'From newborn screenings and childhood immunizations to cancer prevention and care for chronic diseases, early detection and access to essential healthcare services can make a lasting difference for families across our state.',
    stats: [
      {
        value: 254,
        label: 'Counties reached by CPRIT cancer prevention grants',
      },
      {
        prefix: '$',
        value: 3.7,
        decimals: 1,
        unit: 'Billion+',
        label: 'CPRIT research and cancer prevention grants awarded',
      },
      {
        value: 1800,
        group: true,
        suffix: '+',
        label:
          'Projects supported through CPRIT research and prevention funding',
      },
    ],
    impact:
      'Texas’ healthcare and bioscience institutions support research, disease prevention, and programs that help identify health problems earlier and connect patients with care—including families in rural and underserved communities.',
    why: 'When health problems are detected earlier and families can access appropriate care, Texans have a better chance of avoiding serious complications. Effective prevention, screening, and healthcare programs can help protect children, support working families, and strengthen communities throughout Texas.',
    ask: {
      text: 'Continue to invest $300 million in annual funding for cancer research, prevention and treatment through the Cancer Prevention and Research Institute of Texas (CPRIT).',
      benefits: {
        items: [
          { text: 'Supports Texas universities and research institutions' },
          {
            text: 'Keep leading cancer researchers, investment and medical discoveries in Texas',
          },
          { text: 'Create middle-class research and biotechnology jobs' },
          { text: 'Improve cancer prevention and early prevention' },
        ],
      },
    },
    ground: 'navy',
    photo: 'lab',
  },
  {
    id: 'supporting-small-business',
    tag: 'Supporting Small Business',
    title: 'Supporting Texas Entrepreneurs. Creating Jobs. Better Healthcare.',
    body: 'Texas universities and medical researchers are making discoveries that could lead to new cancer treatments, life-saving medicines, and breakthrough technologies. But turning those discoveries into products that help people requires continued research, investment, and innovation.',
    stats: [
      {
        prefix: '$',
        value: 5.56,
        decimals: 2,
        unit: 'billion',
        label: 'in annual bioscience R&D',
      },
      {
        prefix: '$',
        value: 1.89,
        decimals: 2,
        unit: 'billion',
        label: 'in Federal NIH research funding awarded',
      },
      {
        value: 7062,
        group: true,
        label: 'bioscience patents awarded from 2021-2025',
      },
    ],
    impact:
      'Research funding supports our public universities, attracts leading scientists, creates opportunities for students, and helps Texas businesses bring new technologies to market.',
    why: 'When discoveries made at Texas universities become successful businesses and medical treatments, Texans benefit from new jobs, stronger local economies, and better healthcare. Supporting research, protecting intellectual property, and helping innovations reach the marketplace can keep more of those opportunities here in Texas.',
    ask: {
      text: 'Pass the Texas Technology Innovation Program (TTIP) that creates a state matching grant program for Federal Small Business Innovation Research (SBIR) and Small Business Technology Transfer (STTR).',
      benefits: {
        items: [
          {
            text: '34 other states already offer some form of federal matching grant programs',
          },
          {
            text: 'Texas lacks a comparable program, potentially putting Texas startups at a competitive disadvantage',
          },
          { text: 'Keeps Texas innovation and the jobs it creates in Texas' },
        ],
      },
    },
    ground: 'grey',
    photo: 'team',
    graphic: 'path',
  },
  {
    id: 'healthcare-affordability',
    tag: 'Healthcare Affordability',
    title:
      'Making Life-Saving Treatments More Affordable and Accessible to Texans',
    body: 'Texas’ healthcare and bioscience industry is advancing new medicines, diagnostics, and personalized treatments. Improving affordability, increasing transparency, and removing unnecessary barriers can help ensure more Texans benefit from these breakthroughs.',
    stats: [
      {
        value: 6072,
        group: true,
        label: 'clinical trials in Texas since 2019',
      },
      {
        value: 2.7,
        decimals: 1,
        unit: 'million',
        label: 'clinical trial participants',
      },
      { value: 300, label: 'new cancer researchers recruited to Texas' },
    ],
    impact:
      'Lower prescription drug costs, earlier disease detection, fewer insurance-related delays and greater access to life-saving treatments. For Texas families, that means less financial strain, more treatment options and a better chance at healthier, longer lives.',
    why: 'Medical breakthroughs only matter if Texans can afford them and access them when they need them. Connecting patients with the right treatments can improve quality of life, support healthier families, and help Texans get the care they need, when they need it.',
    ask: {
      text: 'Make Prescription Drugs More Affordable and Remove Barriers to Care.',
      detail:
        'Support legislation that ensures Texans receive the prescription drug discounts and benefits they are entitled to, increases transparency and accountability for pharmacy benefit managers (PBMs), and removes unnecessary insurance barriers that delay access to prescribed treatments and diagnostic tests.',
    },
    ground: 'white',
    graphic: 'access',
  },
];

export const takeAction = {
  title: 'Take Action',
  submitLabel: 'Sign Up for Updates',
  // TODO(client/counsel): confirm this privacy sentence. The design system
  // requires one beside every form; the content guide does not supply it.
  privacy:
    'We use your details only to send you updates about this initiative.',
} as const;
