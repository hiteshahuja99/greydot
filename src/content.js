// All website copy lives here, taken from the GreyDot brochure.
// When a backend arrives, replace these exports with API responses.

export const contact = {
  company: 'GreyDot Consulting',
  address: 'Plot No. 62, Sector 31, Gurgaon',
  phone: '+91 8800 100 272',
  phoneHref: 'tel:+918800100272',
  email: 'anjali@greydot.in',
  whatsappHref: `https://wa.me/918800100272?text=${encodeURIComponent('Hello GreyDot, I would like to discuss a role.')}`,
}

export const nav = [
  ['Services', 'services'],
  ['Approach', 'approach'],
  ['Sectors', 'sectors'],
  ['Clients', 'clients'],
  ['Team', 'team'],
]

export const closures = [
  'VP, Quality & Regulatory Affairs',
  'Head, Quality Assurance',
  'Plant Manager',
  'Unit Head',
  'GM, Procurement',
  'Safety Head',
  'Engineering Manager',
  'IT Sales',
  'Telecom Sales',
  'Project Managers',
  'Program Manager',
]

export const services = [
  {
    name: 'Executive Search',
    summary: 'Specialised acquisition of high-level talent, for the roles that shape a business.',
    points: ['Locating business leaders', 'Assessing business leaders', 'Hiring business leaders'],
    tone: 'ink',
  },
  {
    name: 'Recruitment Solutions',
    summary: 'Contingency hiring backed by deep industry knowledge of the IT and Telecom domain.',
    points: ['Contingency hiring', 'IT domain expertise', 'Telecom domain expertise'],
    tone: 'blue',
  },
]

export const values = [
  {
    icon: 'bulb',
    title: 'We understand your business',
    body: 'We learn your organisation, its culture and its operations before we look for people.',
  },
  {
    icon: 'heart',
    title: 'We match for the right fit',
    body: 'We match candidates’ aspirations to the job, so the fit works for both sides.',
  },
  {
    icon: 'runner',
    title: 'We keep candidates close',
    body: 'We keep candidates well informed and build strong relationships with them.',
  },
]

export const sources = [
  { name: 'Job boards', detail: 'Active candidates who are applying and open to a move now.' },
  { name: 'Networking sites', detail: 'Professionals we find and reach through networking platforms.' },
  { name: 'Passive candidates', detail: 'People who are not actively looking but could be right for the role.' },
  { name: 'Industry references', detail: 'Recommendations from people working within the industry.' },
]

export const sectors = [
  'IT & Telecom', 'Technology', 'Electronics manufacturing', 'Chemicals',
  'Electric vehicles', 'Recycling', 'Energy',
]

export const clients = [
  'Epsilon Carbon', 'Lico Materials', 'Aura Energy', 'Matter Motor Works',
  'HUSE (sustainable services division of Sujan Industries)', 'Meridian Enterprises',
  'Welspun', 'UPL', 'Giesecke & Devrient', 'Landis Gyr', 'Wadhwani Foundation',
  'ESDS Software Solutions', 'LA Technologies', 'Nirvana Solutions', 'Mobileum',
]

export const team = [
  {
    name: 'Anjali Rathi',
    role: 'Managing Partner',
    bio: 'Anjali brings vast experience in talent acquisition for the technology, electronics manufacturing and chemical industries. She is an alumna of the Delhi School of Economics.',
    focus: ['Technology', 'Electronics manufacturing', 'Chemicals'],
    tone: 'coral',
  },
  {
    name: 'Mona Kinra',
    role: 'Managing Partner',
    bio: 'Mona brings more than 15 years of recruitment experience across domains, with vast experience in hiring for the chemical, EV, recycling and energy sectors.',
    focus: ['Chemicals', 'EV', 'Recycling', 'Energy'],
    tone: 'blue',
  },
]
