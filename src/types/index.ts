export type PublicationStatus = 'Draft' | 'Pending Review' | 'Approved' | 'Published' | 'Archived';
export type ProjectStatus = 'Planned' | 'Active' | 'Completed' | 'Suspended' | 'Archived';
export type CountryOperationStatus = 'Active Operations' | 'Partner-Led Operations' | 'Under Establishment' | 'Planned Expansion' | 'Inactive';
export type AdminRole = 'Super Administrator' | 'Global Administrator' | 'Country Administrator' | 'Content Editor' | 'Read-Only Viewer';

export interface Country {
  id: string;
  name: string;
  isoCode: string;
  slug: string;
  flag: string;
  region: string;
  operationalStatus: CountryOperationStatus;
  overview: string;
  countryDirector: {
    name: string;
    title: string;
    email: string;
    photo: string;
  };
  officeAddress: string;
  telephone: string;
  email: string;
  socialMedia: {
    facebook?: string;
    twitter?: string;
    linkedin?: string;
  };
  featuredImage: string;
  activeProjectsCount: number;
  peopleReachedCount: number;
  status: PublicationStatus;
}

export interface Programme {
  id: string;
  title: string;
  slug: string;
  category: string;
  shortDescription: string;
  detailedOverview: string;
  objectives: string[];
  targetGroups: string[];
  featuredImage: string;
  countries: string[];
  sdgs: number[];
  impactMetrics: { label: string; value: string }[];
  status: PublicationStatus;
}

export interface Project {
  id: string;
  title: string;
  reference: string;
  slug: string;
  programmeId: string;
  countryId: string;
  geographicalCoverage: string;
  overview: string;
  objectives: string[];
  targetBeneficiaries: string;
  startDate: string;
  endDate: string;
  status: ProjectStatus;
  implementingPartners: string[];
  fundingInfo: string;
  featuredImage: string;
  sdgs: number[];
  publicationStatus: PublicationStatus;
}

export interface NewsArticle {
  id: string;
  title: string;
  slug: string;
  summary: string;
  content: string;
  category: string;
  countryId?: string;
  author: string;
  publishedAt: string;
  featuredImage: string;
  status: PublicationStatus;
}

export interface StoryOfChange {
  id: string;
  title: string;
  slug: string;
  beneficiaryName: string;
  community: string;
  countryId: string;
  summary: string;
  fullStory: string;
  quote: string;
  image: string;
  publicationStatus: PublicationStatus;
}

export interface Partner {
  id: string;
  name: string;
  category: 'Development Partner' | 'Donor' | 'Government' | 'Civil Society' | 'Academic' | 'Private Sector';
  logoUrl: string;
  websiteUrl?: string;
  countryScope: string;
}

export interface Opportunity {
  id: string;
  title: string;
  type: 'Career' | 'Internship' | 'Volunteering' | 'Grant Call' | 'Procurement';
  countryId: string;
  deadline: string;
  description: string;
  status: 'Open' | 'Closed';
}

export interface Enquiry {
  id: string;
  type: 'Contact' | 'Partnership' | 'Volunteer' | 'Membership' | 'Donation';
  name: string;
  email: string;
  organization?: string;
  country?: string;
  message: string;
  createdAt: string;
  status: 'New' | 'Reviewed' | 'Responded';
}
