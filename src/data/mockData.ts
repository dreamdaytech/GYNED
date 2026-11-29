import { Country, Programme, Project, NewsArticle, StoryOfChange, Partner, Opportunity } from '../types';

const DEMO_COUNTRIES: Country[] = [
  {
    id: 'c-sl',
    name: 'Sierra Leone',
    isoCode: 'SL',
    slug: 'sierra-leone',
    flag: '🇸🇱',
    region: 'West Africa',
    operationalStatus: 'Active Operations',
    overview: 'Sierra Leone is the birthplace and international headquarters of GYNED. Operating nationwide across all 16 districts, our programmes focus on youth economic empowerment, agricultural transformation, technical & vocational education, and digital innovation for sustainable development.',
    countryDirector: {
      name: 'Dr. Alpha Bah',
      title: 'Country Director, Sierra Leone',
      email: 'sierraleone@gyned.org',
      photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80'
    },
    officeAddress: '44 Wilkinson Road, Freetown, Sierra Leone',
    telephone: '+232 76 000 000',
    email: 'info.sl@gyned.org',
    socialMedia: {
      facebook: 'https://www.facebook.com/GYNEDSL',
      twitter: 'https://twitter.com/GYNED_Global',
      linkedin: 'https://linkedin.com/company/gyned'
    },
    featuredImage: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=1200&q=80',
    activeProjectsCount: 14,
    peopleReachedCount: 125400,
    status: 'Published'
  },
  {
    id: 'c-lib',
    name: 'Liberia',
    isoCode: 'LR',
    slug: 'liberia',
    flag: '🇱🇷',
    region: 'West Africa',
    operationalStatus: 'Active Operations',
    overview: 'GYNED Liberia partners with local youth networks and government agencies in Montserrado, Nimba, and Margibi counties to deliver grassroots entrepreneurship incubation and leadership training.',
    countryDirector: {
      name: 'Yetty S. Mensah',
      title: 'Country Representative, Liberia',
      email: 'liberia@gyned.org',
      photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80'
    },
    officeAddress: 'Tubman Boulevard, Sinkor, Monrovia, Liberia',
    telephone: '+231 88 111 2223',
    email: 'info.lr@gyned.org',
    socialMedia: {
      facebook: 'https://www.facebook.com/GYNEDLiberia',
      twitter: 'https://twitter.com/GYNED_LR'
    },
    featuredImage: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1200&q=80',
    activeProjectsCount: 5,
    peopleReachedCount: 42000,
    status: 'Published'
  },
  {
    id: 'c-gh',
    name: 'Ghana',
    isoCode: 'GH',
    slug: 'ghana',
    flag: '🇬🇭',
    region: 'West Africa',
    operationalStatus: 'Active Operations',
    overview: 'GYNED Ghana focuses on digital transformation, youth tech hubs, and green entrepreneurship fellowship programmes supporting young innovators across Accra and Kumasi.',
    countryDirector: {
      name: 'Kofi Owusu-Ansah',
      title: 'Regional Operations Lead, Ghana',
      email: 'ghana@gyned.org',
      photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80'
    },
    officeAddress: 'Independence Avenue, Ridge, Accra, Ghana',
    telephone: '+233 30 222 4444',
    email: 'info.gh@gyned.org',
    socialMedia: {
      facebook: 'https://www.facebook.com/GYNEDGhana'
    },
    featuredImage: 'https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?auto=format&fit=crop&w=1200&q=80',
    activeProjectsCount: 8,
    peopleReachedCount: 68000,
    status: 'Published'
  },
  {
    id: 'c-ng',
    name: 'Nigeria',
    isoCode: 'NG',
    slug: 'nigeria',
    flag: '🇳🇬',
    region: 'West Africa',
    operationalStatus: 'Partner-Led Operations',
    overview: 'Collaborating with allied civil society organizations in Lagos and Abuja on large-scale youth employment advocacy and civic participation campaigns.',
    countryDirector: {
      name: 'Amina Bello',
      title: 'Partnership Coordinator, Nigeria',
      email: 'nigeria@gyned.org',
      photo: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&w=600&q=80'
    },
    officeAddress: 'Adetokunbo Ademola Crescent, Wuse II, Abuja, Nigeria',
    telephone: '+234 9 290 5555',
    email: 'info.ng@gyned.org',
    socialMedia: {
      facebook: 'https://www.facebook.com/GYNEDNigeria'
    },
    featuredImage: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=80',
    activeProjectsCount: 6,
    peopleReachedCount: 95000,
    status: 'Published'
  },
  {
    id: 'c-ken',
    name: 'Kenya',
    isoCode: 'KE',
    slug: 'kenya',
    flag: '🇰🇪',
    region: 'East Africa',
    operationalStatus: 'Under Establishment',
    overview: 'Establishing East African regional hub in Nairobi focusing on youth climate action, green jobs, and social entrepreneurship incubation.',
    countryDirector: {
      name: 'Maina Kamau',
      title: 'Expansion Lead, East Africa',
      email: 'kenya@gyned.org',
      photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80'
    },
    officeAddress: 'Ngong Road, Nairobi, Kenya',
    telephone: '+254 20 234 5678',
    email: 'info.ke@gyned.org',
    socialMedia: {},
    featuredImage: 'https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?auto=format&fit=crop&w=1200&q=80',
    activeProjectsCount: 2,
    peopleReachedCount: 15000,
    status: 'Published'
  }
];

const DEMO_PROGRAMMES: Programme[] = [
  {
    id: 'prog-1',
    title: 'Youth Entrepreneurship and Economic Empowerment',
    slug: 'youth-entrepreneurship-and-economic-empowerment',
    category: 'Economic Development',
    shortDescription: 'Unlocking economic potential through business incubation, seed capital grants, financial literacy, and market access for young entrepreneurs.',
    detailedOverview: 'Economic empowerment is central to GYNED’s mission. Through our catalytic incubation hubs and revolving youth enterprise funds, we train thousands of young women and men in business management, digital marketing, and financial compliance, helping them scale sustainable enterprises across West and East Africa.',
    objectives: [
      'Incubate over 1,500 youth-led micro and small enterprises annually.',
      'Provide accessible seed grants and micro-credit linkages.',
      'Enhance digital commerce skills for rural and urban youth.'
    ],
    targetGroups: ['Unemployed Youth', 'Young Female Entrepreneurs', 'Rural Artisans', 'Tech Startups'],
    featuredImage: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1000&q=80',
    countries: ['c-sl', 'c-lib', 'c-gh', 'c-ng'],
    sdgs: [1, 8, 9],
    impactMetrics: [
      { label: 'Enterprises Incubated', value: '1,250+' },
      { label: 'Jobs Created', value: '4,800+' },
      { label: 'Micro-grants Disbursed', value: '$850K' }
    ],
    status: 'Published'
  },
  {
    id: 'prog-2',
    title: 'Advocacy, Campaigns and Community Engagement',
    slug: 'advocacy-campaigns-and-community-engagement',
    category: 'Civic Action',
    shortDescription: 'Amplifying youth voices in public policy, anti-corruption, peacebuilding, and inclusive community governance.',
    detailedOverview: 'GYNED bridges the gap between grassroots communities and policymakers. We empower youth advocates to participate in legislative consultations, monitor public service delivery, and lead community dialogues on peace, justice, and human rights.',
    objectives: [
      'Facilitate youth-led policy memorandums to national parliaments.',
      'Train community peace ambassadors across border regions.',
      'Combat misinformation and promote civic education.'
    ],
    targetGroups: ['Student Leaders', 'Youth Councils', 'Civil Society Advocates', 'Traditional Leaders'],
    featuredImage: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=1000&q=80',
    countries: ['c-sl', 'c-lib', 'c-ng'],
    sdgs: [5, 16, 17],
    impactMetrics: [
      { label: 'Policy Roundtables', value: '45+' },
      { label: 'Youth Advocates Trained', value: '3,200+' },
      { label: 'Community Peace Pacts', value: '28' }
    ],
    status: 'Published'
  },
  {
    id: 'prog-3',
    title: 'Education and Capacity Development',
    slug: 'education-and-capacity-development',
    category: 'Education',
    shortDescription: 'Improving educational access, remedial learning, teacher mentorship, and school-to-work transition support.',
    detailedOverview: 'Quality education is the bedrock of transformation. GYNED supports out-of-school youth with second-chance literacy programmes, school lab refurbishments, and scholarships for marginalized girls in remote districts.',
    objectives: [
      'Provide secondary school retention grants for vulnerable girls.',
      'Establish community digital libraries and reading hubs.',
      'Offer leadership bootcamps for high school and university graduates.'
    ],
    targetGroups: ['Adolescent Girls', 'Out-of-School Youth', 'Teacher Associations', 'Student Unions'],
    featuredImage: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=1000&q=80',
    countries: ['c-sl', 'c-lib', 'c-gh'],
    sdgs: [4, 5, 10],
    impactMetrics: [
      { label: 'Scholarships Awarded', value: '1,500+' },
      { label: 'Libraries Established', value: '12' },
      { label: 'Literacy Rate Improvement', value: '34%' }
    ],
    status: 'Published'
  },
  {
    id: 'prog-4',
    title: 'Skills Development and TVET',
    slug: 'skills-development-and-tvet',
    category: 'Skills Training',
    shortDescription: 'Modernizing technical and vocational education and training (TVET) with market-aligned certificates in green trades and technology.',
    detailedOverview: 'Bridging the skills mismatch in African labor markets. GYNED equips youth with practical competencies in solar installation, agro-processing, modern carpentry, automotive electronics, and construction trades.',
    objectives: [
      'Upgrade equipment in 8 partner vocational training institutes.',
      'Certify 2,500 youth in high-demand technical trades.',
      'Establish guaranteed apprenticeship and job placement partnerships.'
    ],
    targetGroups: ['Vocational Trainees', 'Technical Instructors', 'Local Artisans', 'Unemployed Graduates'],
    featuredImage: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1000&q=80',
    countries: ['c-sl', 'c-gh', 'c-ken'],
    sdgs: [8, 9, 12],
    impactMetrics: [
      { label: 'TVET Graduates Certified', value: '3,100+' },
      { label: 'Partner Training Centers', value: '14' },
      { label: 'Employment Rate Post-Training', value: '78%' }
    ],
    status: 'Published'
  },
  {
    id: 'prog-5',
    title: 'Sexual and Reproductive Health and Rights',
    slug: 'sexual-and-reproductive-health-and-rights',
    category: 'Health & Wellbeing',
    shortDescription: 'Promoting youth-friendly health education, adolescent wellbeing, mentorship, and gender equality.',
    detailedOverview: 'Empowering young people with accurate health information, peer counselling, and rights awareness. We work closely with community health workers to eradicate harmful practices and support maternal health education.',
    objectives: [
      'Train 500 peer health educators in secondary schools and universities.',
      'Distribute adolescent health advisory kits and sanitary support.',
      'Engage community elders on gender equality and youth rights.'
    ],
    targetGroups: ['Adolescents', 'Young Mothers', 'Community Health Workers', 'Parent-Teacher Associations'],
    featuredImage: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1000&q=80',
    countries: ['c-sl', 'c-lib'],
    sdgs: [3, 5],
    impactMetrics: [
      { label: 'Peer Educators Trained', value: '650+' },
      { label: 'Health Outreach Sessions', value: '120+' },
      { label: 'Youth Reached Directly', value: '45,000+' }
    ],
    status: 'Published'
  },
  {
    id: 'prog-6',
    title: 'Digital Transformation and Youth Innovation',
    slug: 'digital-transformation-and-youth-innovation',
    category: 'Technology',
    shortDescription: 'Building coding academies, tech hubs, and digital literacy bootcamps to prepare African youth for the global digital economy.',
    detailedOverview: 'Unlocking digital opportunities through coding bootcamps, freelance training, and innovation hackathons. We connect talented young developers and creators with remote international opportunities.',
    objectives: [
      'Train 2,000 youth in software engineering and web technologies.',
      'Establish 5 community digital maker spaces.',
      'Host annual West Africa Youth Tech Hackathons.'
    ],
    targetGroups: ['Tech Enthusiasts', 'University Students', 'Freelancers', 'Digital Creators'],
    featuredImage: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=1000&q=80',
    countries: ['c-sl', 'c-gh', 'c-ng'],
    sdgs: [4, 8, 9],
    impactMetrics: [
      { label: 'Coders Trained', value: '1,850+' },
      { label: 'Maker Spaces Operational', value: '5' },
      { label: 'Hackathon Startups Funded', value: '18' }
    ],
    status: 'Published'
  },
  {
    id: 'prog-7',
    title: 'Youth Leadership and Civic Participation',
    slug: 'youth-leadership-and-civic-participation',
    category: 'Leadership',
    shortDescription: 'Cultivating ethical, visionary young leaders equipped for governance, community development, and institutional stewardship.',
    detailedOverview: 'Developing the next generation of African leaders through intensive fellowship programmes, mentorship circles, and practical community service projects.',
    objectives: [
      'Run the annual GYNED Pan-African Youth Leadership Fellowship.',
      'Create mentorship networks pairing emerging youth with seasoned public leaders.',
      'Support community volunteer corps across all operational districts.'
    ],
    targetGroups: ['Emerging Leaders', 'Student Union Presidents', 'Young Professionals', 'Activists'],
    featuredImage: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1000&q=80',
    countries: ['c-sl', 'c-lib', 'c-gh', 'c-ng', 'c-ken'],
    sdgs: [16, 17],
    impactMetrics: [
      { label: 'Fellows Graduated', value: '420+' },
      { label: 'Community Service Hours', value: '50,000+' },
      { label: 'Alumni Leadership Roles', value: '85+' }
    ],
    status: 'Published'
  }
];

const DEMO_PROJECTS: Project[] = [
  {
    id: 'proj-1',
    title: 'Freetown Green Youth Agribusiness Initiative',
    reference: 'GYNED-SL-2026-01',
    slug: 'freetown-green-youth-agribusiness',
    programmeId: 'prog-1',
    countryId: 'c-sl',
    geographicalCoverage: 'Western Area Rural and Bombali Districts',
    overview: 'Empowering 500 young farmers and agri-entrepreneurs with modern greenhouse technology, organic farming training, and cooperative market linkages.',
    objectives: [
      'Increase youth agricultural productivity by 40%.',
      'Establish 20 community agricultural cooperatives.',
      'Provide cold-chain storage and logistics support.'
    ],
    targetBeneficiaries: 'Young farmers aged 18-35',
    startDate: '2025-03-01',
    endDate: '2027-12-31',
    status: 'Active',
    implementingPartners: ['Ministry of Youth Affairs', 'FAO Sierra Leone', 'Local Farmers Union'],
    fundingInfo: '$450,000 supported by International Development Grant',
    featuredImage: 'https://images.unsplash.com/photo-1595974482597-4f8be64e107e?auto=format&fit=crop&w=1000&q=80',
    sdgs: [1, 2, 8, 12],
    publicationStatus: 'Published'
  },
  {
    id: 'proj-2',
    title: 'Mano River Union Youth Digital Skills & Freelancing Hub',
    reference: 'GYNED-MRU-2025-04',
    slug: 'mano-river-digital-skills-hub',
    programmeId: 'prog-6',
    countryId: 'c-sl',
    geographicalCoverage: 'Sierra Leone and Liberia Border Communities',
    overview: 'Equipping border youth with high-demand digital skills, remote freelancing capabilities, and reliable solar-powered co-working hubs.',
    objectives: [
      'Train 1,000 youth in web development and data annotation.',
      'Facilitate access to international remote work platforms.',
      'Deploy 5 solar-powered internet connectivity stations.'
    ],
    targetBeneficiaries: 'Unemployed graduates and school leavers',
    startDate: '2025-01-15',
    endDate: '2026-12-31',
    status: 'Active',
    implementingPartners: ['ECOWAS Youth Directorate', 'Google for Nonprofits', 'TechLab SL'],
    fundingInfo: '$600,000 Regional Innovation Fund',
    featuredImage: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=80',
    sdgs: [4, 8, 9],
    publicationStatus: 'Published'
  },
  {
    id: 'proj-3',
    title: 'Girls Education & STEM Leadership Fellowship',
    reference: 'GYNED-GH-2025-02',
    slug: 'girls-education-stem-fellowship',
    programmeId: 'prog-3',
    countryId: 'c-gh',
    geographicalCoverage: 'Greater Accra and Ashanti Regions',
    overview: 'Providing comprehensive STEM mentoring, scholarships, and coding bootcamps specifically targeted at adolescent girls in underserved secondary schools.',
    objectives: [
      'Award 300 full STEM scholarships.',
      'Organize monthly coding mentorship circles with women tech leaders.',
      'Equip 10 school science and computer laboratories.'
    ],
    targetBeneficiaries: 'Girls in senior secondary schools',
    startDate: '2025-06-01',
    endDate: '2028-05-31',
    status: 'Active',
    implementingPartners: ['Ghana Education Service', 'Women in Tech Africa'],
    fundingInfo: '$350,000 Education Excellence Partnership',
    featuredImage: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1000&q=80',
    sdgs: [4, 5, 10],
    publicationStatus: 'Published'
  }
];

const DEMO_NEWS: NewsArticle[] = [
  {
    id: 'news-1',
    title: 'GYNED Launches Pan-African Youth Development Agenda 2030 in Freetown',
    slug: 'gyned-launches-pan-african-youth-agenda-2030',
    summary: 'Over 500 delegates, government ministers, and youth leaders converged in Freetown for the official unveiling of GYNED’s 5-year strategic blueprint.',
    content: 'FREETOWN, Sierra Leone — The Global Youth Network for Empowerment and Development (GYNED) officially launched its ambitious Pan-African Youth Development Agenda 2030 today at a high-level summit held at the Bintumani Conference Centre.\n\nThe event drew distinguished representatives from ECOWAS, the African Union Youth Division, international donor agencies, and grassroots youth organizations across West and East Africa.\n\nSpeaking at the keynote address, GYNED Executive Leadership emphasized the critical need for localized economic empowerment, transparent governance, and targeted digital skills investment to harness Africa’s massive demographic dividend.',
    category: 'Institutional News',
    countryId: 'c-sl',
    author: 'GYNED Communications Directorate',
    publishedAt: '2026-11-15',
    featuredImage: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1000&q=80',
    status: 'Published'
  },
  {
    id: 'news-2',
    title: 'Over 1,200 Young Entrepreneurs Graduate from GYNED Business Incubation Hubs',
    slug: '1200-young-entrepreneurs-graduate-gyned-incubation',
    summary: 'Graduating fellows showcase innovative agro-tech, recycling, and digital service enterprises supported by seed grants and mentorship.',
    content: 'ACCRA & FREETOWN — In a joint graduation ceremony streamed live across GYNED’s regional offices, 1,250 young entrepreneurs celebrated the successful completion of the 6-month intensive GYNED Business Incubation Fellowship.\n\nThe graduates successfully pitched their business plans to a panel of angel investors, venture funds, and institutional partners, securing over $400,000 in combined seed capital and equipment grants.',
    category: 'Programme Update',
    countryId: 'c-gh',
    author: 'Economic Empowerment Desk',
    publishedAt: '2026-10-28',
    featuredImage: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1000&q=80',
    status: 'Published'
  },
  {
    id: 'news-3',
    title: 'GYNED Expands East African Operations with New Nairobi Regional Hub',
    slug: 'gyned-expands-east-african-operations-nairobi',
    summary: 'New strategic hub in Kenya will coordinate green jobs and climate action fellowships across East African partner nations.',
    content: 'NAIROBI, Kenya — As part of its continuous international expansion, GYNED has officially opened its East African Regional Coordination Office in Nairobi, Kenya.\n\nThe new office will spearhead youth-led climate resilience initiatives, sustainable agriculture training, and digital innovation exchanges between West and East African youth networks.',
    category: 'Expansion',
    countryId: 'c-ken',
    author: 'International Relations Office',
    publishedAt: '2026-09-14',
    featuredImage: 'https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?auto=format&fit=crop&w=1000&q=80',
    status: 'Published'
  }
];

const DEMO_STORIES: StoryOfChange[] = [
  {
    id: 'story-1',
    title: 'From Unemployment to Agribusiness Employer: The Journey of Mariatu Sesay',
    slug: 'mariatu-sesay-agribusiness-success',
    beneficiaryName: 'Mariatu Sesay',
    community: 'Makeni, Bombali District',
    countryId: 'c-sl',
    summary: 'How GYNED’s agricultural incubation fellowship enabled Mariatu to launch a thriving organic vegetable supply chain empowering 25 local women.',
    fullStory: 'Mariatu Sesay, 26, graduated from university in Makeni with a degree in education but faced years of job scarcity. Through GYNED’s Green Youth Agribusiness initiative, she received training in modern greenhouse farming and a seed grant of $2,500.\n\nToday, Mariatu runs “GreenValley Farms,” supplying fresh organic vegetables to regional supermarkets and local schools. She currently employs 25 young women from her community.',
    quote: 'GYNED didn’t just give me capital; they gave me the confidence and technical mentorship to become an employer and a community leader.',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
    publicationStatus: 'Published'
  },
  {
    id: 'story-2',
    title: 'Coding the Future: Ibrahim Kamara’s Transition to Remote Software Engineering',
    slug: 'ibrahim-kamara-coding-success',
    beneficiaryName: 'Ibrahim Kamara',
    community: 'Freetown, Sierra Leone',
    countryId: 'c-sl',
    summary: 'Equipped with web development skills at the GYNED Digital Maker Space, Ibrahim now builds software solutions for international clients.',
    fullStory: 'Growing up in Freetown without access to a personal computer, Ibrahim’s passion for technology seemed out of reach. When GYNED opened its solar-powered digital maker space in his neighborhood, Ibrahim enrolled in the full-stack coding bootcamp.\n\nWithin nine months, he mastered React and TypeScript. He now works as a remote frontend engineer for an international tech firm while mentoring junior trainees at the hub.',
    quote: 'The maker space changed my trajectory completely. Coding is no longer a dream; it is my everyday reality and livelihood.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80',
    publicationStatus: 'Published'
  }
];

const DEMO_PARTNERS: Partner[] = [
  { id: 'p-1', name: 'Government of Sierra Leone (Ministry of Youth Affairs)', category: 'Government', logoUrl: 'https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=300&q=80', countryScope: 'Sierra Leone' },
  { id: 'p-2', name: 'ECOWAS Youth Directorate', category: 'Development Partner', logoUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=300&q=80', countryScope: 'West Africa' },
  { id: 'p-3', name: 'Mastercard Foundation (Network Partner)', category: 'Donor', logoUrl: 'https://images.unsplash.com/photo-1554415707-6e8cfc93fe23?auto=format&fit=crop&w=300&q=80', countryScope: 'International' },
  { id: 'p-4', name: 'Google for Nonprofits', category: 'Private Sector', logoUrl: 'https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?auto=format&fit=crop&w=300&q=80', countryScope: 'Global' },
  { id: 'p-5', name: 'University of Sierra Leone', category: 'Academic', logoUrl: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=300&q=80', countryScope: 'Sierra Leone' }
];

const DEMO_OPPORTUNITIES: Opportunity[] = [
  {
    id: 'opp-1',
    title: 'Senior M&E Specialist - Pan-African Programmes',
    type: 'Career',
    countryId: 'c-sl',
    deadline: '2026-12-20',
    description: 'Lead monitoring, evaluation, and impact data collection across GYNED country offices in West and East Africa.',
    status: 'Open'
  },
  {
    id: 'opp-2',
    title: 'Youth Digital Innovation Fellowship 2027',
    type: 'Internship',
    countryId: 'c-gh',
    deadline: '2027-01-15',
    description: '6-month immersive tech fellowship for young software developers and digital creators in Accra and Freetown.',
    status: 'Open'
  }
];

export const IMPACT_STATS = {
  countriesOfOperation: 5,
  communitiesReached: 340,
  projectsImplemented: 27,
  youngPeopleEmpowered: 246000,
  developmentPartners: 42,
  yearsOfOperation: 10
};

// Design fixtures only; not approved GYNED records. Never render in production.
export const INITIAL_COUNTRIES: Country[] = import.meta.env.DEV ? DEMO_COUNTRIES : [];
export const INITIAL_PROGRAMMES: Programme[] = import.meta.env.DEV ? DEMO_PROGRAMMES : [];
export const INITIAL_PROJECTS: Project[] = import.meta.env.DEV ? DEMO_PROJECTS : [];
export const INITIAL_NEWS: NewsArticle[] = import.meta.env.DEV ? DEMO_NEWS : [];
export const INITIAL_STORIES: StoryOfChange[] = import.meta.env.DEV ? DEMO_STORIES : [];
export const INITIAL_PARTNERS: Partner[] = import.meta.env.DEV ? DEMO_PARTNERS : [];
export const INITIAL_OPPORTUNITIES: Opportunity[] = import.meta.env.DEV ? DEMO_OPPORTUNITIES : [];
