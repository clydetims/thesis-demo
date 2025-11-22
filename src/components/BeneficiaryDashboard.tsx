import { useState } from 'react';
import { Plus, FileText, Clock, CheckCircle, XCircle, Upload, Edit } from 'lucide-react';
import { mockDonationRequests, mockDisbursements, mockImpactStatements } from '../lib/beneficiaryMockData';
import { SubmitRequestModal } from './SubmitRequestModal';
import { RequestDetailsModal } from './RequestDetailsModal';
import { SubmitImpactModal } from './SubmitImpactModal';
import { UploadReceiptModal } from './UploadReceiptModal';
import { ModifyRequestModal } from './ModifyRequestModal';
import type { DonationRequest, Disbursement } from '../lib/beneficiaryMockData';

export function BeneficiaryDashboard() {
  const [showSubmitRequest, setShowSubmitRequest] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState<DonationRequest | null>(null);
  const [selectedDisbursement, setSelectedDisbursement] = useState<Disbursement | null>(null);
  const [uploadingReceipt, setUploadingReceipt] = useState<DonationRequest | null>(null);
  const [modifyingRequest, setModifyingRequest] = useState<DonationRequest | null>(null);

  const beneficiaryId = 'BEN-2024-001';
  const requests = mockDonationRequests.filter(r => r.beneficiary_id === beneficiaryId);
  const disbursements = mockDisbursements.filter(d => d.beneficiary_id === beneficiaryId);
  const impactStatements = mockImpactStatements.filter(i => i.beneficiary_id === beneficiaryId);

  const pendingRequests = requests.filter(r => r.status === 'pending');
  const approvedRequests = requests.filter(r => r.status === 'approved');
  const totalReceived = disbursements.reduce((sum, d) => sum + d.amount_disbursed, 0);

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

  const getReceiptStatusColor = (status?: string) => {
    const colors: Record<string, string> = {
      not_submitted: 'bg-orange-100 text-orange-700',
      submitted: 'bg-[#35C38D]/10 text-[#35C38D]',
      missing: 'bg-red-100 text-red-700',
    };
    return colors[status || 'not_submitted'] || 'bg-gray-100 text-gray-700';
  };

  return (
    <>
      <div className="space-y-6">
        {/* Welcome Section */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-gray-900">Welcome, Maria</h2>
            <p className="text-gray-600 mt-1">Manage your donation requests and disbursements</p>
          </div>
          <button
            onClick={() => setShowSubmitRequest(true)}
            className="flex items-center gap-2 px-6 py-3 bg-[#377DFF] text-white rounded-lg hover:bg-[#2868dd] transition-colors shadow-sm"
          >
            <Plus className="w-5 h-5" />
            Submit Request
          </button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Requests</p>
                <p className="text-gray-900 mt-2">{requests.length}</p>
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
                <p className="text-sm text-gray-600">Pending</p>
                <p className="text-gray-900 mt-2">{pendingRequests.length}</p>
                <p className="text-xs text-yellow-600 mt-1">Awaiting review</p>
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
                <p className="text-xs text-[#35C38D] mt-1">Ready for disbursement</p>
              </div>
              <div className="w-10 h-10 bg-[#35C38D]/10 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-[#35C38D]" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Received</p>
                <p className="text-gray-900 mt-2">₱{totalReceived.toLocaleString()}</p>
                <p className="text-xs text-gray-500 mt-1">{disbursements.length} disbursements</p>
              </div>
              <div className="w-10 h-10 bg-[#377DFF]/10 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-[#377DFF]" />
              </div>
            </div>
          </div>
        </div>

        {/* Recent Requests */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <h3 className="text-gray-900">My Requests</h3>
            <p className="text-sm text-gray-600 mt-1">Track your donation requests</p>
          </div>

          <div className="divide-y divide-gray-100">
            {requests.length === 0 ? (
              <div className="p-12 text-center">
                <FileText className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500 mb-4">No requests yet</p>
                <button
                  onClick={() => setShowSubmitRequest(true)}
                  className="px-4 py-2 bg-[#377DFF] text-white rounded-lg hover:bg-[#2868dd] transition-colors text-sm"
                >
                  Submit Your First Request
                </button>
              </div>
            ) : (
              requests.map((request) => (
                <div
                  key={request.request_id}
                  className="p-6 hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h4 className="text-gray-900">{request.purpose}</h4>
                        <span className={`px-2.5 py-0.5 rounded-full text-xs ${getStatusColor(request.status)}`}>
                          {request.status.replace('_', ' ')}
                        </span>
                        <span className={`px-2.5 py-0.5 rounded-full text-xs ${getUrgencyColor(request.urgency_level)}`}>
                          {request.urgency_level}
                        </span>
                        {request.status === 'approved' && request.receipt_status && (
                          <span className={`px-2.5 py-0.5 rounded-full text-xs ${getReceiptStatusColor(request.receipt_status)}`}>
                            {request.receipt_status.replace('_', ' ')}
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{request.pool_name}</p>
                      <div className="flex items-center gap-4 text-xs text-gray-500">
                        <span>{new Date(request.request_date).toLocaleDateString()}</span>
                        <span>•</span>
                        <span className="font-mono">{request.request_id}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xl text-gray-900">₱{request.amount_requested.toLocaleString()}</p>
                    </div>
                  </div>

                  {request.status === 'approved' && (
                    <div className="mt-3 p-3 bg-green-50 rounded-lg border border-green-200">
                      <div className="flex items-center justify-between">
                        <p className="text-sm text-green-900">
                          ✓ Approved! {request.receipt_status === 'not_submitted' ? 'Please upload receipt.' : 'Receipt submitted.'}
                        </p>
                        {request.receipt_status === 'not_submitted' && (
                          <button
                            onClick={() => setUploadingReceipt(request)}
                            className="flex items-center gap-2 px-3 py-1.5 bg-[#35C38D] text-white rounded-lg hover:bg-[#2da876] transition-colors text-xs"
                          >
                            <Upload className="w-3 h-3" />
                            Upload Receipt
                          </button>
                        )}
                      </div>
                    </div>
                  )}

                  {request.status === 'rejected' && request.admin_notes && (
                    <div className="mt-3 space-y-2">
                      <div className="p-3 bg-red-50 rounded-lg border border-red-200">
                        <p className="text-sm text-red-900 mb-2">
                          <strong>Rejection Reason:</strong>
                        </p>
                        <p className="text-sm text-red-800">{request.admin_notes}</p>
                      </div>
                      {(request.resubmission_count || 0) < 2 && (
                        <button
                          onClick={() => setModifyingRequest(request)}
                          className="flex items-center gap-2 px-4 py-2 bg-[#377DFF] text-white rounded-lg hover:bg-[#2868dd] transition-colors text-sm"
                        >
                          <Edit className="w-4 h-4" />
                          Modify & Resubmit ({2 - (request.resubmission_count || 0)} attempts left)
                        </button>
                      )}
                    </div>
                  )}

                  <button
                    onClick={() => setSelectedRequest(request)}
                    className="mt-3 text-sm text-[#377DFF] hover:text-[#2868dd] transition-colors"
                  >
                    View Details →
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Disbursements */}
        {disbursements.length > 0 && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="p-6 border-b border-gray-100">
              <h3 className="text-gray-900">Disbursements</h3>
              <p className="text-sm text-gray-600 mt-1">Track funds received and submit impact statements</p>
            </div>

            <div className="divide-y divide-gray-100">
              {disbursements.map((disbursement) => (
                <div key={disbursement.disbursement_id} className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h4 className="text-gray-900">₱{disbursement.amount_disbursed.toLocaleString()}</h4>
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-xs ${
                            disbursement.disbursement_status === 'completed'
                              ? 'bg-[#35C38D]/10 text-[#35C38D]'
                              : 'bg-yellow-100 text-yellow-700'
                          }`}
                        >
                          {disbursement.disbursement_status}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">
                        {disbursement.disbursement_method.replace('_', ' ')} • {disbursement.transaction_ref}
                      </p>
                      <div className="flex items-center gap-4 text-xs text-gray-500">
                        <span>{new Date(disbursement.disbursement_date).toLocaleDateString()}</span>
                        {disbursement.academic_period && (
                          <>
                            <span>•</span>
                            <span>{disbursement.academic_period}</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 mt-4">
                    {disbursement.proof_submitted ? (
                      <div className="flex items-center gap-2 text-sm text-[#35C38D]">
                        <CheckCircle className="w-4 h-4" />
                        Proof submitted
                      </div>
                    ) : (
                      <button
                        onClick={() => setSelectedDisbursement(disbursement)}
                        className="flex items-center gap-2 px-4 py-2 bg-[#377DFF] text-white rounded-lg hover:bg-[#2868dd] transition-colors text-sm"
                      >
                        <Upload className="w-4 h-4" />
                        Submit Proof & Impact Statement
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Modals */}
      <SubmitRequestModal
        isOpen={showSubmitRequest}
        onClose={() => setShowSubmitRequest(false)}
        beneficiaryId={beneficiaryId}
      />

      {selectedRequest && (
        <RequestDetailsModal
          request={selectedRequest}
          isOpen={!!selectedRequest}
          onClose={() => setSelectedRequest(null)}
        />
      )}

      {selectedDisbursement && (
        <SubmitImpactModal
          disbursement={selectedDisbursement}
          isOpen={!!selectedDisbursement}
          onClose={() => setSelectedDisbursement(null)}
        />
      )}

      {uploadingReceipt && (
        <UploadReceiptModal
          request={uploadingReceipt}
          isOpen={!!uploadingReceipt}
          onClose={() => setUploadingReceipt(null)}
        />
      )}

      {modifyingRequest && (
        <ModifyRequestModal
          request={modifyingRequest}
          isOpen={!!modifyingRequest}
          onClose={() => setModifyingRequest(null)}
        />
      )}
    </>
  );
}