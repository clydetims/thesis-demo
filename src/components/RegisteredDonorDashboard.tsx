import { TrendingUp, Eye, CheckCircle, Bell, Heart } from 'lucide-react';
import { DonationCard } from './DonationCard';
import { mockDonations } from '../lib/mockData';
import { mockAllocations, mockImpactStatements } from '../lib/beneficiaryMockData';
import { useState } from 'react';
import { ImpactStatementModal } from './ImpactStatementModal';
import { DonorImpactView } from './DonorImpactView';

interface RegisteredDonorDashboardProps {
  onMakeDonation: () => void;
}

export function RegisteredDonorDashboard({ onMakeDonation }: RegisteredDonorDashboardProps) {
  const [selectedImpact, setSelectedImpact] = useState(null);
  const [showImpactView, setShowImpactView] = useState(false);
  
  const donations = mockDonations.filter(d => d.donor_id === 'donor_001');
  
  const totalDonated = donations.reduce((sum, d) => sum + d.amount, 0);
  const allocatedDonations = donations.reduce((sum, d) => sum + (d.allocated_amount || 0), 0);
  const anonymousDonations = donations.filter(d => d.is_anonymous);
  const blockchainConfirmed = donations.filter(d => d.status === 'blockchain_confirmed');

  // Get allocations for this donor
  const donorAllocations = mockAllocations.filter(a => 
    donations.some(d => d.donation_id === a.donation_id)
  );

  // Get impact statements for allocated donations
  const donorImpactStatements = mockImpactStatements.filter(stmt =>
    donorAllocations.some(alloc => alloc.request_id === stmt.disbursement_id.replace('DISB', 'REQ'))
  );

  if (showImpactView) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-gray-900">Your Impact</h2>
            <p className="text-gray-600 mt-1">See how your donations are making a difference</p>
          </div>
          <button
            onClick={() => setShowImpactView(false)}
            className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
          >
            Back to Dashboard
          </button>
        </div>
        <DonorImpactView />
      </div>
    );
  }

  return (
    <>
      <div className="space-y-6">
        {/* Welcome Section */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-gray-900">Welcome back, John</h2>
            <p className="text-gray-600 mt-1">Track your giving impact and make a difference</p>
          </div>
          <button
            onClick={onMakeDonation}
            className="px-6 py-3 bg-[#377DFF] text-white rounded-lg hover:bg-[#2868dd] transition-colors shadow-sm"
          >
            Make a Donation
          </button>
        </div>

        {/* Notifications */}
        {donorAllocations.length > 0 && (
          <div className="bg-gradient-to-br from-[#35C38D]/10 to-[#377DFF]/10 border border-[#35C38D]/20 rounded-xl p-6">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-[#35C38D] rounded-lg flex items-center justify-center flex-shrink-0">
                <Bell className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-gray-900 mb-2">Your Donations Are Making an Impact! 🎉</h3>
                <p className="text-gray-700 mb-3">
                  {donorAllocations.length} of your donations have been allocated to beneficiaries.
                  {donorImpactStatements.length > 0 && ` ${donorImpactStatements.length} impact statement${donorImpactStatements.length > 1 ? 's' : ''} available.`}
                </p>
                <div className="flex gap-3">
                  <button
                    onClick={() => setShowImpactView(true)}
                    className="flex items-center gap-2 px-4 py-2 bg-[#35C38D] text-white rounded-lg hover:bg-[#2da876] transition-colors text-sm"
                  >
                    <Heart className="w-4 h-4" />
                    View Your Impact
                  </button>
                  {donorImpactStatements.length > 0 && (
                    <button
                      onClick={() => setSelectedImpact(donorImpactStatements[0])}
                      className="text-sm text-[#377DFF] hover:text-[#2868dd] transition-colors px-4 py-2"
                    >
                      Read Impact Statement →
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Donations</p>
                <p className="text-gray-900 mt-2">₱{totalDonated.toLocaleString()}</p>
                <p className="text-xs text-[#35C38D] mt-1 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" />
                  {donations.length} contributions
                </p>
              </div>
              <div className="w-10 h-10 bg-[#377DFF]/10 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-[#377DFF]" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-600">Allocated Donations</p>
                <p className="text-gray-900 mt-2">₱{allocatedDonations.toLocaleString()}</p>
                <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" />
                  {donations.filter(d => d.allocated_amount && d.allocated_amount > 0).length} allocations
                </p>
              </div>
              <div className="w-10 h-10 bg-[#35C38D]/10 rounded-lg flex items-center justify-center">
                <Heart className="w-5 h-5 text-[#35C38D]" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-600">Blockchain Confirmed</p>
                <p className="text-gray-900 mt-2">{blockchainConfirmed.length}</p>
                <p className="text-xs text-[#35C38D] mt-1">
                  {donations.length > 0 ? Math.round((blockchainConfirmed.length / donations.length) * 100) : 0}% of donations
                </p>
              </div>
              <div className="w-10 h-10 bg-[#35C38D]/10 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-[#35C38D]" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-600">Anonymous Donations</p>
                <p className="text-gray-900 mt-2">{anonymousDonations.length}</p>
                <p className="text-xs text-gray-500 mt-1">
                  ₱{anonymousDonations.reduce((sum, d) => sum + d.amount, 0).toLocaleString()} total
                </p>
              </div>
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <Eye className="w-5 h-5 text-purple-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Donation Tracking Feed */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <h3 className="text-gray-900">Recent Donations</h3>
            <p className="text-sm text-gray-600 mt-1">Your latest contributions with blockchain tracking</p>
          </div>
          
          <div className="p-6">
            <div className="space-y-4">
              {donations.slice(0, 5).map((donation) => (
                <DonationCard key={donation.donation_id} donation={donation} />
              ))}
            </div>

            {donations.length > 5 && (
              <button className="w-full mt-6 py-3 text-sm text-[#377DFF] hover:bg-[#377DFF]/5 rounded-lg transition-colors">
                View All Donations
              </button>
            )}
          </div>
        </div>
      </div>

      {selectedImpact && (
        <ImpactStatementModal
          statement={selectedImpact}
          isOpen={!!selectedImpact}
          onClose={() => setSelectedImpact(null)}
        />
      )}
    </>
  );
}