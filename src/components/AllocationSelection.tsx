import { useState, useEffect } from 'react';

// Define TypeScript interfaces
interface Request {
  amount_requested: number;
  pool_id?: string;
}

interface Donation {
  donation_id: string;
  donor_id?: string;
  donor_email: string;
  amount: number;
  pool_id: string;
  status: string;
  available_amount?: number;
}

interface Donor {
  donor_id: string;
  full_name: string;
  email: string;
}

interface BatchTransaction {
  batch_id: string;
  batch_reference: string;
  available_amount: number;
  pool_id: string;
  status: string;
  total_donations_count: number;
}

interface DonationPool {
  pool_id: string;
  pool_name: string;
  available_amount: number;
  status: string;
}

interface AllocationSectionProps {
  request: Request;
  decision: string;
}

export const AllocationSection: React.FC<AllocationSectionProps> = ({ request, decision }) => {
  const [allocationType, setAllocationType] = useState<string>('');
  const [selectedPool, setSelectedPool] = useState<string>('');
  const [selectedGuestBatches, setSelectedGuestBatches] = useState<BatchTransaction[]>([]);
  const [selectedRegisteredDonors, setSelectedRegisteredDonors] = useState<any[]>([]);
  const [availableGuestBatches, setAvailableGuestBatches] = useState<BatchTransaction[]>([]);
  const [availableRegisteredDonors, setAvailableRegisteredDonors] = useState<any[]>([]);

  // Calculate totals
  const totalGuestAllocated = selectedGuestBatches.reduce((sum, batch) => 
    sum + (batch.allocated || 0), 0);
  const totalRegisteredAllocated = selectedRegisteredDonors.reduce((sum, donor) => 
    sum + (donor.allocated || 0), 0);
  const totalAllocated = totalGuestAllocated + totalRegisteredAllocated;
  const remainingAmount = request.amount_requested - totalAllocated;
  const isFullyAllocated = totalAllocated >= request.amount_requested;

  // Load available data when pool or type changes - fixed useEffect
  useEffect(() => {
    if (!selectedPool || !allocationType) {
      setAvailableGuestBatches([]);
      setAvailableRegisteredDonors([]);
      return;
    }

    if (allocationType === 'guest') {
      // Filter batches for selected pool that have available funds
      const batches = mockBatchTransactions.filter(batch => 
        batch.pool_id === selectedPool && batch.available_amount > 0
      );
      setAvailableGuestBatches(batches);
    } else {
      // Filter registered donors who have available funds in selected pool
      const donorMap = new Map();
      
      mockDonations
        .filter((donation: Donation) => 
          donation.donor_id && // Only registered donors
          donation.pool_id === selectedPool &&
          donation.status === 'blockchain_confirmed' &&
          (donation.available_amount || donation.amount) > 0
        )
        .forEach((donation: Donation) => {
          const donor = mockDonors.find((d: Donor) => d.donor_id === donation.donor_id);
          if (donor) {
            const availableAmount = donation.available_amount || donation.amount;
            
            if (donorMap.has(donor.donor_id)) {
              const existing = donorMap.get(donor.donor_id);
              existing.available_amount += availableAmount;
              existing.donations.push(donation);
            } else {
              donorMap.set(donor.donor_id, {
                donor_id: donor.donor_id,
                donor_name: donor.full_name,
                donor_email: donor.email,
                available_amount: availableAmount,
                donations: [donation]
              });
            }
          }
        });
      
      setAvailableRegisteredDonors(Array.from(donorMap.values()));
    }
  }, [selectedPool, allocationType]);

  // Reset selections when type or pool changes - separate useEffect
  useEffect(() => {
    setSelectedGuestBatches([]);
    setSelectedRegisteredDonors([]);
  }, [allocationType, selectedPool]);

  // Handle guest batch selection
  const handleToggleGuestBatch = (batch: BatchTransaction) => {
    const isSelected = selectedGuestBatches.find(b => b.batch_id === batch.batch_id);
    
    if (isSelected) {
      setSelectedGuestBatches(selectedGuestBatches.filter(b => b.batch_id !== batch.batch_id));
    } else {
      setSelectedGuestBatches([
        ...selectedGuestBatches,
        {
          ...batch,
          allocated: Math.min(batch.available_amount, remainingAmount),
          allocation_type: 'guest'
        }
      ]);
    }
  };

  // Handle registered donor selection
  const handleToggleRegisteredDonor = (donor: any) => {
    const isSelected = selectedRegisteredDonors.find(d => d.donor_id === donor.donor_id);
    
    if (isSelected) {
      setSelectedRegisteredDonors(selectedRegisteredDonors.filter(d => d.donor_id !== donor.donor_id));
    } else {
      setSelectedRegisteredDonors([
        ...selectedRegisteredDonors,
        {
          ...donor,
          allocated: Math.min(donor.available_amount, remainingAmount),
          allocation_type: 'registered'
        }
      ]);
    }
  };

  // Update allocation amount
  const handleUpdateAllocation = (id: string, amount: number, type: 'guest' | 'registered') => {
    const safeAmount = Math.min(Math.max(0, amount), Number.MAX_SAFE_INTEGER);
    
    if (type === 'guest') {
      setSelectedGuestBatches(selectedGuestBatches.map(batch => 
        batch.batch_id === id 
          ? { ...batch, allocated: Math.min(safeAmount, batch.available_amount) }
          : batch
      ));
    } else {
      setSelectedRegisteredDonors(selectedRegisteredDonors.map(donor => 
        donor.donor_id === id 
          ? { ...donor, allocated: Math.min(safeAmount, donor.available_amount) }
          : donor
      ));
    }
  };

  // Remove allocation
  const handleRemoveAllocation = (id: string, type: 'guest' | 'registered') => {
    if (type === 'guest') {
      setSelectedGuestBatches(selectedGuestBatches.filter(b => b.batch_id !== id));
    } else {
      setSelectedRegisteredDonors(selectedRegisteredDonors.filter(d => d.donor_id !== id));
    }
  };

  // Get pool name by ID
  const getPoolName = (poolId: string): string => {
    const pool = donationPools.find((p: DonationPool) => p.pool_id === poolId);
    return pool ? pool.pool_name : poolId;
  };

  if (decision !== 'approve') {
    return null;
  }

  return (
    <div className="space-y-6 p-6 rounded-xl bg-green-50 border-2 border-[#35C38D]/30">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">Allocate Funds</h3>
        <div className="text-right">
          <p className="text-sm text-gray-600">Allocated / Requested</p>
          <p className={`text-xl font-semibold ${isFullyAllocated ? 'text-[#35C38D]' : 'text-orange-600'}`}>
            ₱{totalAllocated.toLocaleString()} / ₱{request.amount_requested.toLocaleString()}
          </p>
          {remainingAmount > 0 && (
            <p className="text-sm text-gray-500 mt-1">₱{remainingAmount.toLocaleString()} remaining</p>
          )}
        </div>
      </div>

      {/* Step 1: Select Allocation Type */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Step 1: Select Source Type *
        </label>
        <div className="flex gap-4">
          <button
            type="button"
            onClick={() => setAllocationType('guest')}
            className={`flex-1 px-6 py-4 rounded-lg border-2 transition-all ${
              allocationType === 'guest'
                ? 'border-[#377DFF] bg-[#377DFF]/10 text-[#377DFF]'
                : 'border-gray-300 bg-white text-gray-700 hover:border-gray-400'
            }`}
          >
            <div className="text-center">
              <div className="font-semibold">Guest Donor Batches</div>
              <div className="text-sm mt-1">Allocate from batched guest donations</div>
            </div>
          </button>
          <button
            type="button"
            onClick={() => setAllocationType('registered')}
            className={`flex-1 px-6 py-4 rounded-lg border-2 transition-all ${
              allocationType === 'registered'
                ? 'border-[#377DFF] bg-[#377DFF]/10 text-[#377DFF]'
                : 'border-gray-300 bg-white text-gray-700 hover:border-gray-400'
            }`}
          >
            <div className="text-center">
              <div className="font-semibold">Registered Donors</div>
              <div className="text-sm mt-1">Allocate from individual donor accounts</div>
            </div>
          </button>
        </div>
      </div>

      {/* Step 2: Select Pool */}
      {allocationType && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Step 2: Select Program/Pool *
          </label>
          <select
            value={selectedPool}
            onChange={(e) => setSelectedPool(e.target.value)}
            className="w-full p-3 rounded-lg border-2 border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#377DFF] focus:border-transparent"
          >
            <option value="">Choose a program/pool</option>
            {donationPools
              .filter((pool: DonationPool) => pool.status === 'active' && pool.available_amount > 0)
              .map((pool: DonationPool) => (
                <option key={pool.pool_id} value={pool.pool_id}>
                  {pool.pool_name} (₱{pool.available_amount.toLocaleString()} available)
                </option>
              ))}
          </select>
        </div>
      )}

      {/* Step 3: Show Available Funds Based on Selection */}
      {selectedPool && allocationType && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Step 3: Select {allocationType === 'guest' ? 'Guest Batches' : 'Registered Donors'} to Allocate *
          </label>
          
          <div className="space-y-3 max-h-80 overflow-y-auto p-4 rounded-lg border-2 border-gray-300 bg-white">
            {allocationType === 'guest' ? (
              // Guest Batch Selection
              availableGuestBatches.length === 0 ? (
                <div className="text-center text-gray-500 py-8">
                  <p>No available guest batches for {getPoolName(selectedPool)}</p>
                  <p className="text-sm mt-1">All batches for this pool have been fully allocated.</p>
                </div>
              ) : (
                availableGuestBatches.map((batch: BatchTransaction) => {
                  const selected = selectedGuestBatches.find(b => b.batch_id === batch.batch_id);
                  const maxAllocation = Math.min(batch.available_amount, remainingAmount + (selected?.allocated || 0));
                  
                  return (
                    <div
                      key={batch.batch_id}
                      className={`p-4 rounded-lg border-2 transition-all cursor-pointer ${
                        selected
                          ? 'border-[#377DFF] bg-[#377DFF]/5'
                          : 'border-gray-200 bg-white hover:border-gray-300'
                      }`}
                      onClick={() => handleToggleGuestBatch(batch)}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="font-semibold text-gray-900">{batch.batch_reference}</span>
                            <span className="px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full">
                              {batch.total_donations_count} donations
                            </span>
                          </div>
                          <div className="text-sm text-gray-600">
                            <p>Pool: {getPoolName(batch.pool_id)}</p>
                            <p>Status: {batch.status}</p>
                          </div>
                        </div>
                        <div className="text-right ml-4">
                          <p className="text-lg font-semibold text-gray-900">
                            ₱{batch.available_amount.toLocaleString()}
                          </p>
                          <p className="text-xs text-gray-500">Available</p>
                        </div>
                      </div>

                      {selected && (
                        <div className="mt-4 pt-4 border-t border-gray-200">
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Amount to allocate from this batch:
                          </label>
                          <div className="flex items-center gap-3">
                            <div className="relative flex-1">
                              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">₱</span>
                              <input
                                type="number"
                                value={selected.allocated || 0}
                                onChange={(e) => handleUpdateAllocation(batch.batch_id, parseFloat(e.target.value) || 0, 'guest')}
                                onClick={(e) => e.stopPropagation()}
                                max={maxAllocation}
                                min="0"
                                step="100"
                                className="w-full pl-8 pr-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#377DFF] focus:border-transparent"
                              />
                            </div>
                            <div className="text-sm text-gray-500 whitespace-nowrap">
                              Max: ₱{maxAllocation.toLocaleString()}
                            </div>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleRemoveAllocation(batch.batch_id, 'guest');
                              }}
                              className="px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })
              )
            ) : (
              // Registered Donor Selection
              availableRegisteredDonors.length === 0 ? (
                <div className="text-center text-gray-500 py-8">
                  <p>No available registered donors for {getPoolName(selectedPool)}</p>
                  <p className="text-sm mt-1">All donors for this pool have been fully allocated.</p>
                </div>
              ) : (
                availableRegisteredDonors.map((donor: any) => {
                  const selected = selectedRegisteredDonors.find(d => d.donor_id === donor.donor_id);
                  const maxAllocation = Math.min(donor.available_amount, remainingAmount + (selected?.allocated || 0));
                  
                  return (
                    <div
                      key={donor.donor_id}
                      className={`p-4 rounded-lg border-2 transition-all cursor-pointer ${
                        selected
                          ? 'border-[#377DFF] bg-[#377DFF]/5'
                          : 'border-gray-200 bg-white hover:border-gray-300'
                      }`}
                      onClick={() => handleToggleRegisteredDonor(donor)}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="font-semibold text-gray-900">{donor.donor_name}</span>
                          </div>
                          <div className="text-sm text-gray-600">
                            <p>{donor.donor_email}</p>
                            <p>{donor.donations?.length || 0} donation(s) in this pool</p>
                          </div>
                        </div>
                        <div className="text-right ml-4">
                          <p className="text-lg font-semibold text-gray-900">
                            ₱{donor.available_amount.toLocaleString()}
                          </p>
                          <p className="text-xs text-gray-500">Available</p>
                        </div>
                      </div>

                      {selected && (
                        <div className="mt-4 pt-4 border-t border-gray-200">
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Amount to allocate from this donor:
                          </label>
                          <div className="flex items-center gap-3">
                            <div className="relative flex-1">
                              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">₱</span>
                              <input
                                type="number"
                                value={selected.allocated || 0}
                                onChange={(e) => handleUpdateAllocation(donor.donor_id, parseFloat(e.target.value) || 0, 'registered')}
                                onClick={(e) => e.stopPropagation()}
                                max={maxAllocation}
                                min="0"
                                step="100"
                                className="w-full pl-8 pr-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#377DFF] focus:border-transparent"
                              />
                            </div>
                            <div className="text-sm text-gray-500 whitespace-nowrap">
                              Max: ₱{maxAllocation.toLocaleString()}
                            </div>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleRemoveAllocation(donor.donor_id, 'registered');
                              }}
                              className="px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })
              )
            )}
          </div>
        </div>
      )}

      {/* Allocation Summary */}
      {(selectedGuestBatches.length > 0 || selectedRegisteredDonors.length > 0) && (
        <div className="p-4 rounded-lg bg-white border border-[#35C38D]/30">
          <h5 className="text-lg font-semibold text-gray-900 mb-3">Allocation Summary</h5>
          <div className="space-y-3">
            {selectedGuestBatches.map((batch) => (
              <div key={batch.batch_id} className="flex justify-between items-center py-2 border-b border-gray-200">
                <div>
                  <span className="text-gray-700 font-medium">{batch.batch_reference}</span>
                  <span className="text-sm text-gray-500 ml-2">(Guest Batch)</span>
                </div>
                <span className="text-gray-900 font-mono font-semibold">₱{(batch.allocated || 0).toLocaleString()}</span>
              </div>
            ))}
            {selectedRegisteredDonors.map((donor) => (
              <div key={donor.donor_id} className="flex justify-between items-center py-2 border-b border-gray-200">
                <div>
                  <span className="text-gray-700 font-medium">{donor.donor_name}</span>
                  <span className="text-sm text-gray-500 ml-2">(Registered Donor)</span>
                </div>
                <span className="text-gray-900 font-mono font-semibold">₱{(donor.allocated || 0).toLocaleString()}</span>
              </div>
            ))}
            <div className="pt-2 border-t border-gray-300 flex justify-between items-center">
              <span className="text-gray-900 font-semibold">Total Allocated</span>
              <span className="text-gray-900 font-mono font-semibold text-lg">₱{totalAllocated.toLocaleString()}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};