// Who our VAs support across the real estate vertical (TJ 2026-12-10).
// Example tasks are typical for each segment. TJ to confirm.
export const verticals = [
  {
    icon: 'home',
    title: 'Agents and teams',
    lede: 'Home sales and listings.',
    tasks: ['Listing input and marketing', 'Lead follow up and appointment setting', 'Contract to close coordination', 'CRM and database upkeep'],
  },
  {
    icon: 'db',
    title: 'Mortgage',
    lede: 'Loan officers and lending teams.',
    tasks: ['Borrower document collection', 'Loan file setup and condition tracking', 'Status updates to borrowers and agents', 'Pipeline and CRM updates'],
  },
  {
    icon: 'doc',
    title: 'Escrow',
    lede: 'Escrow officers and assistants.',
    tasks: ['Opening packages and file setup', 'Document and signature follow up', 'Deadline tracking', 'Updates to every party on the file'],
  },
  {
    icon: 'layers',
    title: 'Title',
    lede: 'Title officers and closing teams.',
    tasks: ['Order entry and file setup', 'Search and curative follow up', 'Closing package prep', 'Recording and policy follow up'],
  },
] as const;

export const verticalNames = 'agents, teams, lenders, escrow, and title';
