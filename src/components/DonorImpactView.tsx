import { Heart, Calendar, FileText, Eye } from 'lucide-react';
import { mockDonations } from '../lib/mockData';
import { mockAllocations, mockDonationRequests } from '../lib/beneficiaryMockData';
import { useState } from 'react';
import { ViewReceiptModal } from './ViewReceiptModal';

interface DonorImpactCardProps {
  donationId: string;
  allocated_amount: number;
  beneficiaryName: string;
  purpose: string;
  thankYouMessage?: string;
  receiptUrl?: string;
  allocationDate: string;
}

function DonorImpactCard({
  donationId,
  allocated_amount,
  beneficiaryName,
  purpose,
  thankYouMessage,
  receiptUrl,
  allocationDate,
}: DonorImpactCardProps) {
  const [showReceipt, setShowReceipt] = useState(false);

  return (
    <>
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-linear-to-br from-purple-100 to-pink-100 rounded-full flex items-center justify-center">
              <Heart className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <h4 className="text-gray-900">{beneficiaryName}</h4>
              <p className="text-sm text-gray-600 flex items-center gap-1 mt-0.5">
                <Calendar className="w-3.5 h-3.5" />
                {new Date(allocationDate).toLocaleDateString()}
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-600">Your Impact</p>
            <p className="text-xl text-[#35C38D]">₱{allocated_amount.toLocaleString()}</p>
          </div>
        </div>

        {/* Purpose */}
        <div className="mb-4 p-4 rounded-lg bg-gray-50 border border-gray-200">
          <p className="text-sm text-gray-600 mb-1">Purpose</p>
          <p className="text-gray-900">{purpose}</p>
        </div>

        {/* Thank You Message */}
        {thankYouMessage && (
          <div className="mb-4 p-4 rounded-lg bg-linear-to-br from-purple-50 to-blue-50 border border-purple-200">
            <p className="text-sm text-purple-900 mb-2">
              <strong>Message from {beneficiaryName}:</strong>
            </p>
            <p className="text-sm text-gray-800 italic">"{thankYouMessage}"</p>
          </div>
        )}

        {/* Receipt */}
        {receiptUrl && (
          <div className="flex items-center justify-between pt-4 border-t border-gray-200">
            <div className="flex items-center gap-2 text-sm text-[#35C38D]">
              <FileText className="w-4 h-4" />
              <span>Receipt Available</span>
            </div>
            <button
              onClick={() => setShowReceipt(true)}
              className="flex items-center gap-2 px-3 py-1.5 bg-[#377DFF] text-white rounded-lg hover:bg-[#2868dd] transition-colors text-sm"
            >
              <Eye className="w-4 h-4" />
              View Receipt
            </button>
          </div>
        )}

        {/* Donation Reference */}
        <div className="mt-4 pt-4 border-t border-gray-200">
          <p className="text-xs text-gray-500">
            From your donation: <span className="font-mono">{donationId}</span>
          </p>
        </div>
      </div>

      {/* Receipt Modal */}
      <ViewReceiptModal
        isOpen={showReceipt}
        onClose={() => setShowReceipt(false)}
        beneficiaryName={beneficiaryName}
        purpose={purpose}
        amount={allocated_amount}
        receiptUrl={receiptUrl}
        thankYouMessage={thankYouMessage}
        uploadDate={new Date(allocationDate).toLocaleDateString()}
      />
    </>
  );
}

export function DonorImpactView() {
  const donorId = 'donor_001';
  const donations = mockDonations.filter(d => d.donor_id === donorId);

  // Get all allocations for this donor's donations
  const donorAllocations = mockAllocations.filter(alloc =>
    donations.some(d => d.donation_id === alloc.donation_id)
  );

  // Map allocations to requests to get details
  const impactData = donorAllocations.map(alloc => {
    const request = mockDonationRequests.find(r => r.request_id === alloc.request_id);
    const donation = donations.find(d => d.donation_id === alloc.donation_id);
    
    return {
      ...alloc,
      beneficiaryName: request?.beneficiary_name || 'Unknown',
      purpose: request?.purpose || 'No purpose provided',
      thankYouMessage: request?.thank_you_message,
      receiptUrl: request?.receipt_url,
      donationReference: donation?.reference_code || alloc.donation_id,
    };
  });

  // Add example impact cards
  const exampleImpactCards = [
    {
      allocation_id: 'alloc_ex_001',
      donation_id: 'don_002',
      allocated_amount: 3000,
      request_id: 'req_ex_001',
      allocated_date: '2025-10-20',
      beneficiaryName: 'Maria Santos',
      purpose: 'Tutorial Program for Underprivileged Children',
      thankYouMessage: 'Your generosity has made such a difference! With your ₱3,000 donation, we were able to provide tutorial sessions for 12 children this month. These kids are now improving their grades and their confidence is growing. Thank you so much for believing in our mission!',
      receiptUrl: 'example_receipt_2',
      donationReference: 'DON-20251020-EX01',
    },
  ];

  const allImpactData = [...impactData, ...exampleImpactCards];
  const totalImpact = allImpactData.reduce((sum, alloc) => sum + alloc.allocated_amount, 0);
  const beneficiariesHelped = new Set(allImpactData.map(i => i.beneficiaryName)).size;

  if (allImpactData.length === 0) {
    return (
      <div className="bg-white rounded-xl p-12 shadow-sm border border-gray-100 text-center">
        <Heart className="w-12 h-12 text-gray-300 mx-auto mb-3" />
        <p className="text-gray-500 mb-2">No allocations yet</p>
        <p className="text-sm text-gray-400">
          Your donations haven't been allocated to beneficiaries yet. Check back soon!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Summary Header */}
      <div className="bg-linear-to-br from-[#35C38D]/10 to-[#377DFF]/10 rounded-xl p-6 border border-[#35C38D]/20">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-[#35C38D] rounded-xl flex items-center justify-center">
            <Heart className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-gray-900">Your Impact</h3>
            <p className="text-sm text-gray-600">See how your donations are making a difference</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6">
          <div>
            <p className="text-sm text-gray-600 mb-1">Total Allocated</p>
            <p className="text-2xl text-gray-900">₱{totalImpact.toLocaleString()}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-1">Beneficiaries Helped</p>
            <p className="text-2xl text-gray-900">{beneficiariesHelped}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-1">Allocations</p>
            <p className="text-2xl text-gray-900">{allImpactData.length}</p>
          </div>
        </div>
      </div>

      {/* Impact Cards */}
      <div className="space-y-4">
        {allImpactData.map((impact, index) => (
          <DonorImpactCard
            key={`${impact.allocation_id}-${index}`}
            donationId={impact.donationReference}
            allocated_amount={impact.allocated_amount}
            beneficiaryName={impact.beneficiaryName}
            purpose={impact.purpose}
            thankYouMessage={impact.thankYouMessage}
            receiptUrl={impact.receiptUrl}
            allocationDate={impact.allocated_date}
          />
        ))}
      </div>
    </div>
  );
}
