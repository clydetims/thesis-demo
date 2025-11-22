export interface DonationPool {
  pool_id: string;
  pool_name: string;
  description: string;
  status: 'active' | 'inactive';
  total_amount?: number;
  allocated_amount?: number;
  available_amount?: number;
  created_at?: string;
}

export interface Donor {
  donor_id: string;
  user_id?: string;
  email: string;
  full_name: string;
  created_at: string;
  last_donation_date: string;
  donation_count: number;
  total_donated: number;
}

export interface GuestDonor {
  guest_id: string;
  email: string;
  full_name: string;
  first_donation_date: string;
  last_donation_date: string;
  donation_count: number;
  total_donated: number;
}

export interface Donation {
  donation_id: string;
  donor_id?: string;
  guest_donor_id?: string;
  donor_email: string;
  amount: number;
  donation_type: 'unrestricted' | 'restricted';
  status: 'initiated' | 'confirmed' | 'failed' | 'blockchain_confirmed' | 'queued_for_batch';
  donation_date: string;
  is_batched: boolean;
  batch_id?: string;
  quarter_batch?: string;
  blockchain_tx_link?: string;
  pool_id: string;
  pool_name: string;
  reference_code: string;
  payment_method: string;
  is_anonymous?: boolean;
  allocated_amount?: number;
  available_amount?: number;
}

export interface BatchTransaction {
  batch_id: string;
  batch_reference: string;
  batch_threshold_amount: number;
  current_batch_amount: number;
  allocated_amount: number;
  available_amount: number;
  total_donations_count: number;
  total_amount: number;
  status: 'accumulating' | 'ready_for_processing' | 'processed';
  pool_id: string;
  created_at: string;
  payload: {
    donations: {
      donation_id: string;
      donor_email: string;
      amount: number;
      pool_id: string;
    }[];
  };
}

export const donationPools: DonationPool[] = [
  { 
    pool_id: 'unrestricted', 
    pool_name: 'Unrestricted Fund', 
    description: 'General use', 
    status: 'active',
    total_amount: 25000,
    allocated_amount: 0,
    available_amount: 25000
  },
  { 
    pool_id: 'staff_welfare', 
    pool_name: 'Staff Welfare', 
    description: 'Employee support', 
    status: 'active',
    total_amount: 0,
    allocated_amount: 0,
    available_amount: 0
  },
  { 
    pool_id: 'sopna', 
    pool_name: 'SoPNA', 
    description: 'Sisters of Perpetual Nurture', 
    status: 'active',
    total_amount: 23000,
    allocated_amount: 0,
    available_amount: 23000
  },
  { 
    pool_id: 'building', 
    pool_name: 'Building Renovation', 
    description: 'Infrastructure', 
    status: 'active',
    total_amount: 0,
    allocated_amount: 0,
    available_amount: 0
  },
  { 
    pool_id: 'misyonero', 
    pool_name: 'Misyonero', 
    description: 'Mission work', 
    status: 'active',
    total_amount: 0,
    allocated_amount: 0,
    available_amount: 0
  },
  { 
    pool_id: 'scholarship', 
    pool_name: 'Scholarship Program', 
    description: 'Educational aid', 
    status: 'active',
    total_amount: 10000,
    allocated_amount: 5000,
    available_amount: 5000
  },
  { 
    pool_id: 'youth', 
    pool_name: 'Youth Development', 
    description: 'Youth programs', 
    status: 'active',
    total_amount: 2500,
    allocated_amount: 0,
    available_amount: 2500
  },
  { 
    pool_id: 'calamity', 
    pool_name: 'Calamity Fund', 
    description: 'Emergency relief', 
    status: 'active',
    total_amount: 50000,
    allocated_amount: 20000,
    available_amount: 30000
  },
  { 
    pool_id: 'tutorial', 
    pool_name: 'Tutorial Program', 
    description: 'Academic support', 
    status: 'active',
    total_amount: 0,
    allocated_amount: 0,
    available_amount: 0
  },
  { 
    pool_id: 'education', 
    pool_name: 'Education', 
    description: 'Educational initiatives', 
    status: 'active',
    total_amount: 20000,
    allocated_amount: 12000,
    available_amount: 8000
  },
  { 
    pool_id: 'kids_activity', 
    pool_name: 'Kids Activity', 
    description: 'Children programs', 
    status: 'active',
    total_amount: 10000,
    allocated_amount: 10000,
    available_amount: 0
  },
  { 
    pool_id: 'als', 
    pool_name: 'ALS Program', 
    description: 'Alternative learning', 
    status: 'active',
    total_amount: 0,
    allocated_amount: 0,
    available_amount: 0
  },
  { 
    pool_id: 'office_needs', 
    pool_name: 'Office Needs', 
    description: 'Operational supplies', 
    status: 'active',
    total_amount: 0,
    allocated_amount: 0,
    available_amount: 0
  },
  { 
    pool_id: 'mass_servants', 
    pool_name: 'Mass Servants', 
    description: 'Liturgical support', 
    status: 'active',
    total_amount: 0,
    allocated_amount: 0,
    available_amount: 0
  },
  { 
    pool_id: 'priest_stipend', 
    pool_name: 'Priest Stipend', 
    description: 'Clergy support', 
    status: 'active',
    total_amount: 0,
    allocated_amount: 0,
    available_amount: 0
  },
  { 
    pool_id: 'staff_health', 
    pool_name: 'Staff Health', 
    description: 'Healthcare support', 
    status: 'active',
    total_amount: 0,
    allocated_amount: 0,
    available_amount: 0
  },
  { 
    pool_id: 'staff_dev', 
    pool_name: 'Staff Development', 
    description: 'Training programs', 
    status: 'active',
    total_amount: 0,
    allocated_amount: 0,
    available_amount: 0
  },
  { 
    pool_id: 'sfc_fund', 
    pool_name: 'SFC Fund', 
    description: 'Singles for Christ', 
    status: 'active',
    total_amount: 0,
    allocated_amount: 0,
    available_amount: 0
  },
  { 
    pool_id: 'utilities', 
    pool_name: 'Utilities', 
    description: 'Operational costs', 
    status: 'active',
    total_amount: 0,
    allocated_amount: 0,
    available_amount: 0
  },
  { 
    pool_id: 'van_maintenance', 
    pool_name: 'Van Maintenance', 
    description: 'Vehicle upkeep', 
    status: 'active',
    total_amount: 0,
    allocated_amount: 0,
    available_amount: 0
  },
  { 
    pool_id: 'pna_maintenance', 
    pool_name: 'PNA Maintenance', 
    description: 'Property upkeep', 
    status: 'active',
    total_amount: 0,
    allocated_amount: 0,
    available_amount: 0
  },
  { 
    pool_id: 'ogm', 
    pool_name: 'OGM', 
    description: 'Outreach Gospel Ministry', 
    status: 'active',
    total_amount: 0,
    allocated_amount: 0,
    available_amount: 0
  },
  { 
    pool_id: 'goh', 
    pool_name: 'GOH', 
    description: 'Gift of Hope', 
    status: 'active',
    total_amount: 0,
    allocated_amount: 0,
    available_amount: 0
  },
  { 
    pool_id: 'dental', 
    pool_name: 'Dental Assistance', 
    description: 'Dental care', 
    status: 'active',
    total_amount: 0,
    allocated_amount: 0,
    available_amount: 0
  },
  { 
    pool_id: 'women_group', 
    pool_name: 'Women Group', 
    description: 'Women empowerment', 
    status: 'active',
    total_amount: 0,
    allocated_amount: 0,
    available_amount: 0
  },
];

export const mockDonors: Donor[] = [
  {
    donor_id: 'donor_001',
    user_id: 'user_001',
    email: 'john.doe@example.com',
    full_name: 'John Doe',
    created_at: '2024-01-15T08:00:00Z',
    last_donation_date: '2025-11-16T09:15:00Z',
    donation_count: 3,
    total_donated: 30000 // 5000 + 10000 + 15000
  },
  {
    donor_id: 'donor_002',
    user_id: 'user_002', 
    email: 'maria.santos@example.com',
    full_name: 'Maria Santos',
    created_at: '2024-02-20T09:15:00Z',
    last_donation_date: '2025-11-18T08:15:00Z',
    donation_count: 1,
    total_donated: 3000
  },
  {
    donor_id: 'donor_003',
    user_id: 'user_003',
    email: 'corporatedonation@abccorp.com',
    full_name: 'ABC Corporation',
    created_at: '2024-03-01T10:00:00Z',
    last_donation_date: '2025-11-05T16:45:00Z',
    donation_count: 1,
    total_donated: 50000
  },
  {
    donor_id: 'donor_004',
    user_id: 'user_004',
    email: 'robert.lim@example.com',
    full_name: 'Robert Lim',
    created_at: '2024-04-10T14:20:00Z',
    last_donation_date: '2025-10-28T10:00:00Z',
    donation_count: 1,
    total_donated: 20000
  },
  {
    donor_id: 'donor_005',
    user_id: 'user_005',
    email: 'sarah.j@example.com',
    full_name: 'Sarah Johnson',
    created_at: '2024-05-15T11:30:00Z',
    last_donation_date: '2025-11-18T08:15:00Z',
    donation_count: 1,
    total_donated: 3000
  },
  {
    donor_id: 'donor_006',
    user_id: 'user_006',
    email: 'michael.tan@example.com',
    full_name: 'Michael Tan',
    created_at: '2024-06-20T16:45:00Z',
    last_donation_date: '2025-10-20T15:30:00Z',
    donation_count: 1,
    total_donated: 10000
  },
  {
    donor_id: 'donor_007',
    user_id: 'user_007',
    email: 'lisa.garcia@example.com',
    full_name: 'Lisa Garcia',
    created_at: '2024-07-25T13:15:00Z',
    last_donation_date: '2025-11-19T09:45:00Z',
    donation_count: 1,
    total_donated: 8000
  }
];

export const mockGuestDonors: GuestDonor[] = [
  {
    guest_id: 'guest_001',
    email: 'guest1@example.com',
    full_name: 'Anonymous',
    first_donation_date: '2025-11-12T11:30:00Z',
    last_donation_date: '2025-11-12T11:30:00Z',
    donation_count: 1,
    total_donated: 2000
  },
  {
    guest_id: 'guest_002',
    email: 'guest2@example.com',
    full_name: 'Robert Lim',
    first_donation_date: '2025-11-08T13:20:00Z',
    last_donation_date: '2025-11-08T13:20:00Z',
    donation_count: 1,
    total_donated: 3000
  },
  {
    guest_id: 'guest_003',
    email: 'anonymous@example.com',
    full_name: 'Anonymous',
    first_donation_date: '2025-11-10T15:45:00Z',
    last_donation_date: '2025-11-10T15:45:00Z',
    donation_count: 1,
    total_donated: 1500
  },
  {
    guest_id: 'guest_004',
    email: 'guest4@example.com',
    full_name: 'Anonymous',
    first_donation_date: '2025-11-05T14:20:00Z',
    last_donation_date: '2025-11-05T14:20:00Z',
    donation_count: 1,
    total_donated: 2500
  },
  {
    guest_id: 'guest_005',
    email: 'guest5@example.com',
    full_name: 'Juan Dela Cruz',
    first_donation_date: '2025-11-14T16:30:00Z',
    last_donation_date: '2025-11-14T16:30:00Z',
    donation_count: 1,
    total_donated: 4000
  },
  {
    guest_id: 'guest_006',
    email: 'guest6@example.com',
    full_name: 'Maria Santos',
    first_donation_date: '2025-11-17T12:00:00Z',
    last_donation_date: '2025-11-17T12:00:00Z',
    donation_count: 1,
    total_donated: 3500
  },
  {
    guest_id: 'guest_007',
    email: 'anonymous@example.com',
    full_name: 'Anonymous',
    first_donation_date: '2025-11-16T17:20:00Z',
    last_donation_date: '2025-11-16T17:20:00Z',
    donation_count: 1,
    total_donated: 10000
  }
];

export const mockDonations: Donation[] = [
  // Registered Donor - Multiple Donations (John Doe)
  {
    donation_id: 'don_001',
    donor_id: 'donor_001',
    donor_email: 'john.doe@example.com',
    amount: 5000,
    donation_type: 'unrestricted',
    status: 'blockchain_confirmed',
    donation_date: '2025-11-15T10:30:00Z',
    is_batched: false,
    blockchain_tx_link: 'https://etherscan.io/tx/0x123abc...',
    pool_id: 'unrestricted',
    pool_name: 'Unrestricted Fund',
    reference_code: 'DON-20251115-001',
    payment_method: 'gcash',
    is_anonymous: false,
    allocated_amount: 0,
    available_amount: 5000
  },
  {
    donation_id: 'don_002',
    donor_id: 'donor_001',
    donor_email: 'john.doe@example.com',
    amount: 10000,
    donation_type: 'restricted',
    status: 'blockchain_confirmed',
    donation_date: '2025-11-10T14:20:00Z',
    is_batched: false,
    blockchain_tx_link: 'https://etherscan.io/tx/0x456def...',
    pool_id: 'scholarship',
    pool_name: 'Scholarship Program',
    reference_code: 'DON-20251110-002',
    payment_method: 'paypal',
    is_anonymous: true,
    allocated_amount: 5000,
    available_amount: 5000
  },
  {
    donation_id: 'don_003',
    donor_id: 'donor_001',
    donor_email: 'john.doe@example.com',
    amount: 15000,
    donation_type: 'restricted',
    status: 'blockchain_confirmed',
    donation_date: '2025-11-16T09:15:00Z',
    is_batched: false,
    blockchain_tx_link: 'https://etherscan.io/tx/0x789ghi...',
    pool_id: 'sopna',
    pool_name: 'SoPNA Fund',
    reference_code: 'DON-20251116-003',
    payment_method: 'maya',
    is_anonymous: false,
    allocated_amount: 0,
    available_amount: 15000
  },

  // Registered Donor - Corporate (ABC Corporation)
  {
    donation_id: 'don_004',
    donor_id: 'donor_003',
    donor_email: 'corporatedonation@abccorp.com',
    amount: 50000,
    donation_type: 'restricted',
    status: 'blockchain_confirmed',
    donation_date: '2025-11-05T16:45:00Z',
    is_batched: false,
    blockchain_tx_link: 'https://etherscan.io/tx/0x789xyz...',
    pool_id: 'calamity',
    pool_name: 'Calamity Fund',
    reference_code: 'DON-20251105-004',
    payment_method: 'maya',
    is_anonymous: false,
    allocated_amount: 20000,
    available_amount: 30000
  },

  // Guest Donors - Queued for Batching
  {
    donation_id: 'don_005',
    guest_donor_id: 'guest_001',
    donor_email: 'guest1@example.com',
    amount: 2000,
    donation_type: 'unrestricted',
    status: 'queued_for_batch',
    donation_date: '2025-11-12T11:30:00Z',
    is_batched: true,
    batch_id: 'batch_001',
    pool_id: 'unrestricted',
    pool_name: 'Unrestricted Fund',
    reference_code: 'DON-20251112-005',
    payment_method: 'gcash',
    is_anonymous: false,
    allocated_amount: 0,
    available_amount: 2000
  },
  {
    donation_id: 'don_006',
    guest_donor_id: 'guest_002',
    donor_email: 'guest2@example.com',
    amount: 3000,
    donation_type: 'restricted',
    status: 'queued_for_batch',
    donation_date: '2025-11-08T13:20:00Z',
    is_batched: true,
    batch_id: 'batch_001',
    pool_id: 'sopna',
    pool_name: 'SoPNA Fund',
    reference_code: 'DON-20251108-006',
    payment_method: 'paypal',
    is_anonymous: false,
    allocated_amount: 0,
    available_amount: 3000
  },
  {
    donation_id: 'don_007',
    guest_donor_id: 'guest_003',
    donor_email: 'anonymous@example.com',
    amount: 1500,
    donation_type: 'restricted',
    status: 'queued_for_batch',
    donation_date: '2025-11-10T15:45:00Z',
    is_batched: true,
    batch_id: 'batch_001',
    pool_id: 'sopna',
    pool_name: 'SoPNA Fund',
    reference_code: 'DON-20251110-007',
    payment_method: 'paypal',
    is_anonymous: true,
    allocated_amount: 0,
    available_amount: 1500
  },

  // Registered Donor - Partially Allocated (Robert Lim)
  {
    donation_id: 'don_008',
    donor_id: 'donor_004',
    donor_email: 'robert.lim@example.com',
    amount: 20000,
    donation_type: 'restricted',
    status: 'blockchain_confirmed',
    donation_date: '2025-10-28T10:00:00Z',
    is_batched: false,
    blockchain_tx_link: 'https://etherscan.io/tx/0xabcdef...',
    pool_id: 'education',
    pool_name: 'Education Fund',
    reference_code: 'DON-20251028-008',
    payment_method: 'maya',
    is_anonymous: false,
    allocated_amount: 12000,
    available_amount: 8000
  },

  // Guest Donor - Already Batched & Confirmed
  {
    donation_id: 'don_009',
    guest_donor_id: 'guest_004',
    donor_email: 'guest4@example.com',
    amount: 2500,
    donation_type: 'restricted',
    status: 'blockchain_confirmed',
    donation_date: '2025-11-05T14:20:00Z',
    is_batched: true,
    batch_id: 'batch_003',
    blockchain_tx_link: 'https://etherscan.io/tx/0xbatched1...',
    pool_id: 'youth',
    pool_name: 'Youth Development',
    reference_code: 'DON-20251105-009',
    payment_method: 'gcash',
    is_anonymous: true,
    allocated_amount: 0,
    available_amount: 2500
  },

  // Registered Donor - Small Donation (Sarah Johnson)
  {
    donation_id: 'don_010',
    donor_id: 'donor_005',
    donor_email: 'sarah.j@example.com',
    amount: 3000,
    donation_type: 'unrestricted',
    status: 'blockchain_confirmed',
    donation_date: '2025-11-18T08:15:00Z',
    is_batched: false,
    blockchain_tx_link: 'https://etherscan.io/tx/0x333444...',
    pool_id: 'unrestricted',
    pool_name: 'Unrestricted Fund',
    reference_code: 'DON-20251118-010',
    payment_method: 'paypal',
    is_anonymous: false,
    allocated_amount: 0,
    available_amount: 3000
  },

  // Guest Donor - Different Batch
  {
    donation_id: 'don_011',
    guest_donor_id: 'guest_005',
    donor_email: 'guest5@example.com',
    amount: 4000,
    donation_type: 'restricted',
    status: 'queued_for_batch',
    donation_date: '2025-11-14T16:30:00Z',
    is_batched: true,
    batch_id: 'batch_002',
    pool_id: 'healthcare',
    pool_name: 'Healthcare Fund',
    reference_code: 'DON-20251114-011',
    payment_method: 'paypal',
    is_anonymous: false,
    allocated_amount: 0,
    available_amount: 4000
  },

  // Registered Donor - Fully Allocated (Michael Tan)
  {
    donation_id: 'don_012',
    donor_id: 'donor_006',
    donor_email: 'michael.tan@example.com',
    amount: 10000,
    donation_type: 'restricted',
    status: 'blockchain_confirmed',
    donation_date: '2025-10-20T15:30:00Z',
    is_batched: false,
    blockchain_tx_link: 'https://etherscan.io/tx/0x111222...',
    pool_id: 'kids_activity',
    pool_name: 'Kids Activity Fund',
    reference_code: 'DON-20251020-012',
    payment_method: 'gcash',
    is_anonymous: true,
    allocated_amount: 10000,
    available_amount: 0
  },

  // Guest Donor - Mixed Pool Batch
  {
    donation_id: 'don_013',
    guest_donor_id: 'guest_006',
    donor_email: 'guest6@example.com',
    amount: 3500,
    donation_type: 'restricted',
    status: 'queued_for_batch',
    donation_date: '2025-11-17T12:00:00Z',
    is_batched: true,
    batch_id: 'batch_001',
    pool_id: 'elderly',
    pool_name: 'Elderly Care',
    reference_code: 'DON-20251117-013',
    payment_method: 'paypal',
    is_anonymous: false,
    allocated_amount: 0,
    available_amount: 3500
  },

  // Registered Donor - Recent Donation (Lisa Garcia)
  {
    donation_id: 'don_014',
    donor_id: 'donor_007',
    donor_email: 'lisa.garcia@example.com',
    amount: 8000,
    donation_type: 'restricted',
    status: 'confirmed',
    donation_date: '2025-11-19T09:45:00Z',
    is_batched: false,
    pool_id: 'sopna',
    pool_name: 'SoPNA Fund',
    reference_code: 'DON-20251119-014',
    payment_method: 'maya',
    is_anonymous: false,
    allocated_amount: 0,
    available_amount: 8000
  },

  // Guest Donor - Anonymous Large Donation
  {
    donation_id: 'don_015',
    guest_donor_id: 'guest_007',
    donor_email: 'anonymous@example.com',
    amount: 10000,
    donation_type: 'unrestricted',
    status: 'queued_for_batch',
    donation_date: '2025-11-16T17:20:00Z',
    is_batched: true,
    batch_id: 'batch_002',
    pool_id: 'unrestricted',
    pool_name: 'Unrestricted Fund',
    reference_code: 'DON-20251116-015',
    payment_method: 'maya',
    is_anonymous: true,
    allocated_amount: 0,
    available_amount: 10000
  }
];

export const mockBatchTransactions: BatchTransaction[] = [
  {
    batch_id: 'batch_001',
    batch_reference: 'B20251119-1',
    batch_threshold_amount: 5000,
    current_batch_amount: 10000, // 2000 + 3000 + 1500 + 3500
    allocated_amount: 0,
    available_amount: 10000,
    total_donations_count: 4,
    total_amount: 10000,
    status: 'accumulating',
    pool_id: 'mixed',
    created_at: '2025-11-08T13:20:00Z',
    payload: {
      donations: [
        { donation_id: 'don_005', donor_email: 'guest1@example.com', amount: 2000, pool_id: 'unrestricted' },
        { donation_id: 'don_006', donor_email: 'guest2@example.com', amount: 3000, pool_id: 'sopna' },
        { donation_id: 'don_007', donor_email: 'anonymous@example.com', amount: 1500, pool_id: 'sopna' },
        { donation_id: 'don_013', donor_email: 'guest6@example.com', amount: 3500, pool_id: 'elderly' }
      ]
    }
  },
  {
    batch_id: 'batch_002',
    batch_reference: 'B20251119-2',
    batch_threshold_amount: 5000,
    current_batch_amount: 14000, // 4000 + 10000
    allocated_amount: 0,
    available_amount: 14000,
    total_donations_count: 2,
    total_amount: 14000,
    status: 'accumulating',
    pool_id: 'mixed',
    created_at: '2025-11-14T16:30:00Z',
    payload: {
      donations: [
        { donation_id: 'don_011', donor_email: 'guest5@example.com', amount: 4000, pool_id: 'healthcare' },
        { donation_id: 'don_015', donor_email: 'anonymous@example.com', amount: 10000, pool_id: 'unrestricted' }
      ]
    }
  },
  {
    batch_id: 'batch_003',
    batch_reference: 'AB-20251105-1',
    batch_threshold_amount: 5000,
    current_batch_amount: 2500,
    allocated_amount: 0,
    available_amount: 2500,
    total_donations_count: 1,
    total_amount: 2500,
    status: 'accumulating',
    pool_id: 'youth',
    created_at: '2025-11-05T14:20:00Z',
    payload: {
      donations: [
        { donation_id: 'don_009', donor_email: 'guest4@example.com', amount: 2500, pool_id: 'youth' }
      ]
    }
  }
];

// Export all data
export default {
  donationPools,
  mockDonors,
  mockGuestDonors,
  mockDonations,
  mockBatchTransactions
};