import { useState } from 'react';
import { FileText, Clock, CheckCircle, XCircle, Users } from 'lucide-react';
import { mockDonationRequests, mockAllocations, mockDisbursements } from '../lib/beneficiaryMockData';
import { ReviewRequestModalCombined } from './ReviewRequestModalCombined';
import { AllocateFundsModal } from './AllocateFundsModal';
import type { DonationRequest } from '../lib/beneficiaryMockData';

type Tab = 'pending' | 'approved' | 'all' | 'disbursements';

export function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<Tab>('pending');
  const [selectedRequest, setSelectedRequest] = useState<DonationRequest | null>(null);
  const [allocatingRequest, setAllocatingRequest] = useState<DonationRequest | null>(null);

  const pendingRequests = mockDonationRequests.filter(r => r.status === 'pending');
  const approvedRequests = mockDonationRequests.filter(r => r.status === 'approved');
  const allAllocations = mockAllocations.length;
  const totalDisbursed = mockDisbursements.reduce((sum, d) => sum + d.amount_disbursed, 0);

  const getFilteredRequests = () => {
    switch (activeTab) {
      case 'pending':
        return mockDonationRequests.filter(r => r.status === 'pending');
      case 'approved':
        return mockDonationRequests.filter(r => r.status === 'approved');
      default:
        return mockDonationRequests;
    }
  };

  const filteredRequests = getFilteredRequests();

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      pending: 'bg-yellow-100 text-yellow-700',
      approved: 'bg-[#35C38D]/10 text-[#35C38D]',
      rejected: 'bg-red-100 text-red-700',
      needs_more_info: 'bg-blue-100 text-blue-700',
    };
    return colors[status] || 'bg-gray-100 text-gray-700';
  };

  const getUrgencyColor = (urgency: string) => {
    const colors: Record<string, string> = {
      low: 'bg-gray-100 text-gray-700',
      medium: 'bg-blue-100 text-blue-700',
      high: 'bg-orange-100 text-orange-700',
      critical: 'bg-red-100 text-red-700',
    };
    return colors[urgency] || 'bg-gray-100 text-gray-700';
  };

  return (
    <>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h2 className="text-gray-900">Admin Dashboard</h2>
          <p className="text-gray-600 mt-1">Review and manage beneficiary requests</p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-600">Pending Requests</p>
                <p className="text-gray-900 mt-2">{pendingRequests.length}</p>
                <p className="text-xs text-yellow-600 mt-1">Needs review</p>
              </div>
              <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                <Clock className="w-5 h-5 text-yellow-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-600">Approved</p>
                <p className="text-gray-900 mt-2">{approvedRequests.length}</p>
                <p className="text-xs text-[#35C38D] mt-1">Ready to allocate</p>
              </div>
              <div className="w-10 h-10 bg-[#35C38D]/10 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-[#35C38D]" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Allocations</p>
                <p className="text-gray-900 mt-2">{allAllocations}</p>
                <p className="text-xs text-gray-500 mt-1">All time</p>
              </div>
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <FileText className="w-5 h-5 text-purple-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Disbursed</p>
                <p className="text-gray-900 mt-2">₱{totalDisbursed.toLocaleString()}</p>
                <p className="text-xs text-gray-500 mt-1">{mockDisbursements.length} disbursements</p>
              </div>
              <div className="w-10 h-10 bg-[#377DFF]/10 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-[#377DFF]" />
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl text-gray-700 shadow-sm border border-gray-100">
          <div className="border-b border-gray-200">
            <div className="flex gap-4 px-6">
              <button
                onClick={() => setActiveTab('pending')}
                className={`py-4 px-2 border-b-2 transition-colors text-sm ${
                  activeTab === 'pending'
                    ? 'border-[#377DFF] text-[#377DFF]'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                Pending ({pendingRequests.length})
              </button>
              <button
                onClick={() => setActiveTab('approved')}
                className={`py-4 px-2 border-b-2 transition-colors text-sm ${
                  activeTab === 'approved'
                    ? 'border-[#377DFF] text-[#377DFF]'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                Approved ({approvedRequests.length})
              </button>
              <button
                onClick={() => setActiveTab('all')}
                className={`py-4 px-2 border-b-2 transition-colors text-sm ${
                  activeTab === 'all'
                    ? 'border-[#377DFF] text-[#377DFF]'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                All Requests
              </button>
            </div>
          </div>

          {/* Requests List */}
          <div className="divide-y divide-gray-100">
            {filteredRequests.length === 0 ? (
              <div className="p-12 text-center">
                <FileText className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500">No requests to show</p>
              </div>
            ) : (
              filteredRequests.map((request) => (
                <div key={request.request_id} className="p-6 hover:bg-gray-50 transition-colors">
                  <div className="flex items-start justify-between gap-6">
                    {/* Request Info */}
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h4 className="text-gray-900">{request.beneficiary_name}</h4>
                        <span className={`px-2.5 py-0.5 rounded-full text-xs ${getStatusColor(request.status)}`}>
                          {request.status.replace('_', ' ')}
                        </span>
                        <span className={`px-2.5 py-0.5 rounded-full text-xs ${getUrgencyColor(request.urgency_level)}`}>
                          {request.urgency_level}
                        </span>
                      </div>

                      <p className="text-gray-700 mb-2">{request.purpose}</p>
                      
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <span>{request.pool_name}</span>
                        <span>•</span>
                        <span>{new Date(request.request_date).toLocaleDateString()}</span>
                        <span>•</span>
                        <span className="font-mono text-xs">{request.request_id}</span>
                      </div>
                    </div>

                    {/* Amount & Actions */}
                    <div className="text-right space-y-3">
                      <p className="text-2xl text-gray-900">₱{request.amount_requested.toLocaleString()}</p>
                      
                      <div className="flex gap-2">
                        {request.status === 'pending' && (
                          <button
                            onClick={() => setSelectedRequest(request)}
                            className="px-4 py-2 bg-[#377DFF] text-white rounded-lg hover:bg-[#2868dd] transition-colors text-sm"
                          >
                            Review
                          </button>
                        )}
                        {request.status === 'approved' && (
                          <button
                            onClick={() => setAllocatingRequest(request)}
                            className="px-4 py-2 bg-[#35C38D] text-white rounded-lg hover:bg-[#2da876] transition-colors text-sm"
                          >
                            Allocate Funds
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  {request.admin_notes && (
                    <div className="mt-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                      <p className="text-sm text-blue-900">
                        <strong>Admin Note:</strong> {request.admin_notes}
                      </p>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Modals */}
      {selectedRequest && (
        <ReviewRequestModalCombined
          request={selectedRequest}
          isOpen={!!selectedRequest}
          onClose={() => setSelectedRequest(null)}
        />
      )}

      {allocatingRequest && (
        <AllocateFundsModal
          request={allocatingRequest}
          isOpen={!!allocatingRequest}
          onClose={() => setAllocatingRequest(null)}
        />
      )}
    </>
  );
}