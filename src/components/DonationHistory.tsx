import { useState } from 'react';
import { Search, Filter, Download, Eye, EyeOff, ExternalLink } from 'lucide-react';
import { BlockchainStatusIndicator } from './BlockchainStatusIndicator';
import { DonationDetailsModal } from './DonationDetailsModal';
import { mockDonations } from '../lib/mockData';
import type { Donation } from '../lib/mockData';

export function DonationHistory() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'unrestricted' | 'restricted'>('all');
  const [filterStatus, setFilterStatus] = useState<'all' | 'blockchain_confirmed' | 'confirmed'>('all');
  const [filterVisibility, setFilterVisibility] = useState<'all' | 'public' | 'anonymous'>('all');
  const [selectedDonation, setSelectedDonation] = useState<Donation | null>(null);

  const filteredDonations = mockDonations.filter((donation) => {
    const matchesSearch = 
      donation.reference_code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      donation.pool_name.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesType = filterType === 'all' || donation.donation_type === filterType;
    const matchesStatus = filterStatus === 'all' || donation.status === filterStatus;
    const matchesVisibility = 
      filterVisibility === 'all' ||
      (filterVisibility === 'anonymous' && donation.is_anonymous) ||
      (filterVisibility === 'public' && !donation.is_anonymous);
    
    // Only show blockchain_confirmed for registered donors (no queued_for_batch)
    const isDonorRegistered = donation.donor_id !== undefined;
    const validForRegisteredDonor = !isDonorRegistered || donation.status !== 'queued_for_batch';

    return matchesSearch && matchesType && matchesStatus && matchesVisibility && validForRegisteredDonor;
  });

  const getPaymentMethodLabel = (method: string) => {
    const labels: Record<string, string> = {
      gcash: 'GCash',
      maya: 'Maya',
      paypal: 'PayPal',
    };
    return labels[method] || method;
  };

  return (
    <div className="space-y-6 text-gray-700">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-gray-900">Donation History</h2>
          <p className="text-gray-600 mt-1">View and manage all your contributions</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm">
          <Download className="w-4 h-4" />
          Export
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center gap-4 flex-wrap">
          {/* Search */}
          <div className="flex-1 min-w-[280px]">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by reference code or program..."
                className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#377DFF] focus:border-transparent text-sm"
              />
            </div>
          </div>

          {/* Type Filter */}
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value as any)}
            className="px-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#377DFF] focus:border-transparent text-sm bg-white"
          >
            <option value="all">All Types</option>
            <option value="unrestricted">Unrestricted</option>
            <option value="restricted">Restricted</option>
          </select>

          {/* Status Filter */}
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value as any)}
            className="px-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#377DFF] focus:border-transparent text-sm bg-white"
          >
            <option value="all">All Status</option>
            <option value="blockchain_confirmed">Blockchain Confirmed</option>
            <option value="confirmed">Processing</option>
          </select>

          {/* Visibility Filter */}
          <select
            value={filterVisibility}
            onChange={(e) => setFilterVisibility(e.target.value as any)}
            className="px-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#377DFF] focus:border-transparent text-sm bg-white"
          >
            <option value="all">All Visibility</option>
            <option value="public">Public</option>
            <option value="anonymous">Anonymous</option>
          </select>
        </div>

        <div className="mt-3 flex items-center gap-2 text-sm text-gray-600">
          <Filter className="w-4 h-4" />
          Showing {filteredDonations.length} of {mockDonations.length} donations
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">
                  Visibility
                </th>
                <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">
                  Amount
                </th>
                <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">
                  Type
                </th>
                <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">
                  Program / Pool
                </th>
                <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">
                  Method
                </th>
                <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">
                  Reference
                </th>
                <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredDonations.map((donation) => (
                <tr key={donation.donation_id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    {donation.is_anonymous ? (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs bg-gray-100 text-gray-700">
                        <EyeOff className="w-3.5 h-3.5" />
                        Anonymous
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs bg-blue-100 text-blue-700">
                        <Eye className="w-3.5 h-3.5" />
                        Public
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-gray-900">₱{donation.amount.toLocaleString()}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`px-2.5 py-1 rounded-full text-xs ${
                        donation.donation_type === 'unrestricted'
                          ? 'bg-blue-100 text-blue-700'
                          : 'bg-purple-100 text-purple-700'
                      }`}
                    >
                      {donation.donation_type === 'unrestricted' ? 'Unrestricted' : 'Restricted'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-gray-900">{donation.pool_name}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm text-gray-600">
                      {getPaymentMethodLabel(donation.payment_method)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm text-gray-600">
                      {new Date(donation.donation_date).toLocaleDateString()}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <BlockchainStatusIndicator status={donation.status} />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm text-gray-600 font-mono">{donation.reference_code}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setSelectedDonation(donation)}
                        className="text-sm text-[#377DFF] hover:text-[#2868dd] transition-colors"
                      >
                        Details
                      </button>
                      {donation.blockchain_tx_link && (
                        <a
                          href={donation.blockchain_tx_link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-400 hover:text-[#377DFF] transition-colors"
                          title="View on Blockchain"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredDonations.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">No donations found matching your filters</p>
          </div>
        )}
      </div>

      {selectedDonation && (
        <DonationDetailsModal
          donation={selectedDonation}
          isOpen={!!selectedDonation}
          onClose={() => setSelectedDonation(null)}
        />
      )}
    </div>
  );
}
