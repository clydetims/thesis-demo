export interface Beneficiary {
  beneficiary_id: string;
  user_id: string;
  full_name: string;
  beneficiary_type: 'scholar' | 'community' | 'staff';
  description: string;
  status: 'pending' | 'active' | 'suspended' | 'graduated';
  created_date: string;
  created_by: string;
}

export interface DonationRequest {
  request_id: string;
  beneficiary_id: string;
  beneficiary_name: string;
  pool_id: string;
  pool_name: string;
  amount_requested: number;
  purpose: string;
  urgency_level: 'low' | 'medium' | 'high' | 'critical';
  status: 'pending' | 'approved' | 'rejected' | 'needs_more_info';
  request_date: string;
  review_by?: string;
  review_date?: string;
  file_attachment?: string;
  admin_notes?: string;
  resubmission_count?: number;
  receipt_status?: 'not_submitted' | 'submitted' | 'missing';
  receipt_url?: string;
  thank_you_message?: string;
}

export interface Allocation {
  allocation_id: string;
  donation_id: string;
  donor_name: string;
  donor_email: string;
  request_id: string;
  allocated_amount: number;
  allocation_status: 'allocated' | 'disbursed' | 'cancelled';
  allocated_date: string;
  allocated_by: string;
}

export interface Disbursement {
  disbursement_id: string;
  allocation_id: string;
  request_id: string;
  beneficiary_id: string;
  beneficiary_name: string;
  amount_disbursed: number;
  disbursement_method: 'bank_transfer' | 'mobile_money' | 'check' | 'cash';
  disbursement_status: 'pending' | 'completed' | 'failed' | 'reversed';
  disbursement_date: string;
  transaction_ref: string;
  received_by?: string;
  received_date?: string;
  proof_submitted: boolean;
  proof_url?: string;
  academic_period?: string;
}

export interface ImpactStatement {
  statement_id: string;
  beneficiary_id: string;
  beneficiary_name: string;
  disbursement_id: string;
  statement: string;
  created_at: string;
  reviewed_by?: string;
  is_published: boolean;
  proof_url?: string;
}

export const mockBeneficiaries: Beneficiary[] = [
  {
    beneficiary_id: 'BEN-2024-001',
    user_id: 'user_ben_001',
    full_name: 'Maria Santos',
    beneficiary_type: 'scholar',
    description: 'Computer Science student, 3rd year',
    status: 'active',
    created_date: '2024-01-15T00:00:00Z',
    created_by: 'ADMIN-001',
  },
  {
    beneficiary_id: 'BEN-2024-002',
    user_id: 'user_ben_002',
    full_name: 'Juan Dela Cruz',
    beneficiary_type: 'scholar',
    description: 'Engineering student, 2nd year',
    status: 'active',
    created_date: '2024-02-20T00:00:00Z',
    created_by: 'ADMIN-001',
  },
  {
    beneficiary_id: 'BEN-2024-003',
    user_id: 'user_ben_003',
    full_name: 'Ana Reyes',
    beneficiary_type: 'community',
    description: 'Community outreach program participant',
    status: 'active',
    created_date: '2024-03-10T00:00:00Z',
    created_by: 'ADMIN-001',
  },
];

export const mockDonationRequests: DonationRequest[] = [
  {
    request_id: 'REQ-2024-015',
    beneficiary_id: 'BEN-2024-001',
    beneficiary_name: 'Maria Santos',
    pool_id: 'education',
    pool_name: 'Education',
    amount_requested: 8000,
    purpose: 'Tuition fee for 2nd semester 2024',
    urgency_level: 'high',
    status: 'approved',
    request_date: '2024-06-15T10:00:00Z',
    review_by: 'ADMIN-001',
    review_date: '2024-06-16T14:30:00Z',
    admin_notes: 'Approved for full amount. Tuition deadline is approaching.',
    receipt_status: 'submitted',
    receipt_url: '/uploads/tuition_receipt_maria_june2024.pdf',
    thank_you_message: 'Thank you so much for supporting my education! This means everything to me and my family. I promise to work hard and make the most of this opportunity.',
  },
  {
    request_id: 'REQ-2024-018',
    beneficiary_id: 'BEN-2024-001',
    beneficiary_name: 'Maria Santos',
    pool_id: 'scholarship',
    pool_name: 'Scholarship Program',
    amount_requested: 5000,
    purpose: 'Internet connectivity and laptop accessories for online classes',
    urgency_level: 'medium',
    status: 'approved',
    request_date: '2024-11-10T08:00:00Z',
    review_by: 'ADMIN-001',
    review_date: '2024-11-11T10:00:00Z',
    admin_notes: 'Approved. Essential for remote learning.',
    receipt_status: 'not_submitted',
  },
  {
    request_id: 'REQ-2024-016',
    beneficiary_id: 'BEN-2024-002',
    beneficiary_name: 'Juan Dela Cruz',
    pool_id: 'scholarship',
    pool_name: 'Scholarship Program',
    amount_requested: 12000,
    purpose: 'Books and laboratory materials for Engineering courses',
    urgency_level: 'medium',
    status: 'pending',
    request_date: '2024-11-14T09:15:00Z',
  },
  {
    request_id: 'REQ-2024-017',
    beneficiary_id: 'BEN-2024-003',
    beneficiary_name: 'Ana Reyes',
    pool_id: 'calamity',
    pool_name: 'Calamity Fund',
    amount_requested: 5000,
    purpose: 'Emergency assistance for typhoon damage repairs',
    urgency_level: 'critical',
    status: 'pending',
    request_date: '2024-11-16T15:45:00Z',
    file_attachment: '/uploads/damage_photos.pdf',
  },
  {
    request_id: 'REQ-2024-014',
    beneficiary_id: 'BEN-2024-001',
    beneficiary_name: 'Maria Santos',
    pool_id: 'education',
    pool_name: 'Education',
    amount_requested: 3000,
    purpose: 'Laptop repair for online classes',
    urgency_level: 'medium',
    status: 'rejected',
    request_date: '2024-05-20T11:20:00Z',
    review_by: 'ADMIN-001',
    review_date: '2024-05-21T10:00:00Z',
    admin_notes: 'Funds currently allocated to higher priority tuition requests. Please resubmit next quarter.',
  },
];

export const mockAllocations: Allocation[] = [
  {
    allocation_id: 'ALLOC-2024-031',
    donation_id: 'don_001',
    donor_name: 'John Doe',
    donor_email: 'john.doe@example.com',
    request_id: 'REQ-2024-015',
    allocated_amount: 5000,
    allocation_status: 'disbursed',
    allocated_date: '2024-06-16T16:00:00Z',
    allocated_by: 'ADMIN-001',
  },
  {
    allocation_id: 'ALLOC-2024-032',
    donation_id: 'don_002',
    donor_name: 'John Doe',
    donor_email: 'john.doe@example.com',
    request_id: 'REQ-2024-015',
    allocated_amount: 3000,
    allocation_status: 'disbursed',
    allocated_date: '2024-06-16T16:00:00Z',
    allocated_by: 'ADMIN-001',
  },
];

export const mockDisbursements: Disbursement[] = [
  {
    disbursement_id: 'DISB-2024-025',
    allocation_id: 'ALLOC-2024-031',
    request_id: 'REQ-2024-015',
    beneficiary_id: 'BEN-2024-001',
    beneficiary_name: 'Maria Santos',
    amount_disbursed: 8000,
    disbursement_method: 'bank_transfer',
    disbursement_status: 'completed',
    disbursement_date: '2024-06-17T10:00:00Z',
    transaction_ref: 'BDO-TXN-88452',
    received_by: 'Maria Santos',
    received_date: '2024-06-17T14:30:00Z',
    proof_submitted: true,
    proof_url: '/uploads/tuition_receipt_maria_june2024.pdf',
    academic_period: 'Semester 2',
  },
];

export const mockImpactStatements: ImpactStatement[] = [
  {
    statement_id: 'IMP-2024-008',
    beneficiary_id: 'BEN-2024-001',
    beneficiary_name: 'Maria Santos',
    disbursement_id: 'DISB-2024-025',
    statement: 'Thank you for supporting my education! This tuition assistance allows me to continue my Computer Science degree. I\'ve attached the official receipt from the university. Your generosity means the world to me and my family.',
    created_at: '2024-06-18T09:00:00Z',
    reviewed_by: 'ADMIN-001',
    is_published: true,
    proof_url: '/uploads/tuition_receipt_maria_june2024.pdf',
  },
];