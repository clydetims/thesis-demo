import { useState } from 'react';
import { ChevronLeft, ChevronRight, Check, CreditCard } from 'lucide-react';
import { donationPools } from '../lib/mockData';
import { Switch } from './ui/switch';
import { Label } from './ui/label';

interface MakeDonationProps {
  onComplete: (status: 'success' | 'failed') => void;
  onCancel: () => void;
}

type DonationType = 'unrestricted' | 'restricted' | null;
type PaymentMethod = 'gcash' | 'credit-card' | 'bank-transfer' | null;

export function MakeDonation({ onComplete, onCancel }: MakeDonationProps) {
  const [step, setStep] = useState(1);
  const [donationType, setDonationType] = useState<DonationType>(null);
  const [selectedPool, setSelectedPool] = useState<string>('');
  const [amount, setAmount] = useState<string>('');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(null);
  const [amountError, setAmountError] = useState('');

  const steps = [
    { number: 1, title: 'Donation Type' },
    { number: 2, title: 'Amount' },
    { number: 3, title: 'Visibility' },
    { number: 4, title: 'Payment' },
    { number: 5, title: 'Review' },
  ];

  const handleAmountChange = (value: string) => {
    setAmount(value);
    const numValue = parseFloat(value);
    if (numValue && numValue < 2000) {
      setAmountError('Minimum donation amount is ₱2,000');
    } else {
      setAmountError('');
    }
  };

  const canProceed = () => {
    if (step === 1) return donationType !== null;
    if (step === 2) return amount && parseFloat(amount) >= 2000;
    if (step === 3) return true; // Visibility is optional
    if (step === 4) return paymentMethod !== null;
    return true;
  };

  const handleNext = () => {
    if (canProceed() && step < 5) {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleSubmit = () => {
    // Simulate payment processing
    const success = Math.random() > 0.1; // 90% success rate
    setTimeout(() => {
      onComplete(success ? 'success' : 'failed');
    }, 1500);
  };

  const restrictedPools = donationPools.filter(p => p.pool_id !== 'unrestricted');

  return (
    <div className="max-w-4xl mx-auto text-gray-700">
      <div className="mb-8">
        <button
          onClick={onCancel}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors mb-4"
        >
          <ChevronLeft className="w-4 h-4" />
          Back to Dashboard
        </button>
        <h2 className="text-gray-900">Make a Donation</h2>
        <p className="text-gray-600 mt-1">Complete the steps below to make your contribution</p>
      </div>

      {/* Progress Steps */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-6">
        <div className="flex items-center justify-between">
          {steps.map((s, idx) => (
            <div key={s.number} className="flex items-center flex-1">
              <div className="flex items-center gap-3 flex-1">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                    step > s.number
                      ? 'bg-[#35C38D] text-white'
                      : step === s.number
                      ? 'bg-[#377DFF] text-white'
                      : 'bg-gray-100 text-gray-400'
                  }`}
                >
                  {step > s.number ? <Check className="w-5 h-5" /> : s.number}
                </div>
                <div>
                  <p className={`text-sm ${step >= s.number ? 'text-gray-900' : 'text-gray-400'}`}>
                    {s.title}
                  </p>
                </div>
              </div>
              {idx < steps.length - 1 && (
                <div
                  className={`h-0.5 flex-1 mx-4 transition-all ${
                    step > s.number ? 'bg-[#35C38D]' : 'bg-gray-200'
                  }`}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Step Content */}
      <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100 min-h-[400px]">
        {/* Step 1: Donation Type */}
        {step === 1 && (
          <div className="space-y-6">
            <div>
              <h3 className="text-gray-900 mb-2">Select Donation Type</h3>
              <p className="text-gray-600">Choose how you'd like your donation to be allocated</p>
            </div>

            <div className="space-y-4">
              <button
                onClick={() => {
                  setDonationType('unrestricted');
                  setSelectedPool('unrestricted');
                }}
                className={`w-full p-6 rounded-xl border-2 text-left transition-all ${
                  donationType === 'unrestricted'
                    ? 'border-[#377DFF] bg-[#377DFF]/5'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mt-0.5 ${
                      donationType === 'unrestricted' ? 'border-[#377DFF]' : 'border-gray-300'
                    }`}
                  >
                    {donationType === 'unrestricted' && (
                      <div className="w-3 h-3 rounded-full bg-[#377DFF]" />
                    )}
                  </div>
                  <div>
                    <h4 className="text-gray-900 mb-1">Unrestricted Donation</h4>
                    <p className="text-sm text-gray-600">
                      Allow us to allocate your donation where it's needed most. Provides maximum flexibility
                      to address urgent needs.
                    </p>
                  </div>
                </div>
              </button>

              <button
                onClick={() => setDonationType('restricted')}
                className={`w-full p-6 rounded-xl border-2 text-left transition-all ${
                  donationType === 'restricted'
                    ? 'border-[#377DFF] bg-[#377DFF]/5'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mt-0.5 ${
                      donationType === 'restricted' ? 'border-[#377DFF]' : 'border-gray-300'
                    }`}
                  >
                    {donationType === 'restricted' && (
                      <div className="w-3 h-3 rounded-full bg-[#377DFF]" />
                    )}
                  </div>
                  <div className="flex-1">
                    <h4 className="text-gray-900 mb-1">Restricted Donation</h4>
                    <p className="text-sm text-gray-600 mb-4">
                      Direct your donation to a specific program or cause.
                    </p>

                    {donationType === 'restricted' && (
                      <select
                        value={selectedPool}
                        onChange={(e) => setSelectedPool(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#377DFF] focus:border-transparent"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <option value="">Select a program...</option>
                        {restrictedPools.map((pool) => (
                          <option key={pool.pool_id} value={pool.pool_id}>
                            {pool.pool_name}
                          </option>
                        ))}
                      </select>
                    )}
                  </div>
                </div>
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Amount */}
        {step === 2 && (
          <div className="space-y-6">
            <div>
              <h3 className="text-gray-900 mb-2">Enter Donation Amount</h3>
              <p className="text-gray-600">Minimum donation amount is ₱2,000</p>
            </div>

            <div className="max-w-md">
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">₱</span>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => handleAmountChange(e.target.value)}
                  placeholder="0.00"
                  className={`w-full pl-8 pr-4 py-4 rounded-xl border-2 text-xl focus:outline-none focus:ring-2 focus:ring-[#377DFF] focus:border-transparent ${
                    amountError ? 'border-red-300' : 'border-gray-300'
                  }`}
                />
              </div>
              {amountError && (
                <p className="text-sm text-red-600 mt-2">{amountError}</p>
              )}

              <div className="grid grid-cols-4 gap-3 mt-6">
                {[2000, 5000, 10000, 25000].map((preset) => (
                  <button
                    key={preset}
                    onClick={() => handleAmountChange(preset.toString())}
                    className="py-3 px-4 rounded-lg border border-gray-300 hover:border-[#377DFF] hover:bg-[#377DFF]/5 transition-all text-sm"
                  >
                    ₱{preset.toLocaleString()}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Visibility */}
        {step === 3 && (
          <div className="space-y-6">
            <div>
              <h3 className="text-gray-900 mb-2">Donor Visibility</h3>
              <p className="text-gray-600">Choose whether to donate anonymously</p>
            </div>

            <div className="max-w-md space-y-6">
              <div className="p-6 rounded-xl border-2 border-gray-200 bg-gray-50">
                <div className="flex items-center justify-between mb-4">
                  <Label htmlFor="anonymous-mode" className="text-gray-900 cursor-pointer">
                    Donate Anonymously
                  </Label>
                  <Switch
                      className="
                       data-[state=unchecked]:bg-gray-400
                       data-[state=checked]:bg-blue-600
                       [&>span]:bg-white
                     "
                    id="anonymous-mode"
                    checked={isAnonymous}
                    onCheckedChange={setIsAnonymous}
                  />
                </div>
                {isAnonymous ? (
                  <div className="text-sm text-gray-600 bg-white p-4 rounded-lg">
                    <p className="mb-2">✓ Your name will not appear on public acknowledgements</p>
                    <p>✓ Your donation will still be recorded in your history</p>
                  </div>
                ) : (
                  <p className="text-sm text-gray-600">
                    Your name will be included in acknowledgements and recognition.
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Payment Method */}
        {step === 4 && (
          <div className="space-y-6">
            <div>
              <h3 className="text-gray-900 mb-2">Choose Payment Method</h3>
              <p className="text-gray-600">Select your preferred payment option</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <button
                onClick={() => setPaymentMethod('gcash')}
                className={`p-6 rounded-xl border-2 transition-all ${
                  paymentMethod === 'gcash'
                    ? 'border-[#377DFF] bg-[#377DFF]/5'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <span className="text-xl">💳</span>
                </div>
                <h4 className="text-gray-900 mb-1">GCash</h4>
                <p className="text-sm text-gray-600">Instant processing</p>
              </button>

              <button
                onClick={() => setPaymentMethod('credit-card')}
                className={`p-6 rounded-xl border-2 transition-all ${
                  paymentMethod === 'credit-card'
                    ? 'border-[#377DFF] bg-[#377DFF]/5'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <span className="text-xl">💳</span>
                </div>
                <h4 className="text-gray-900 mb-1">PayPal</h4>
                <p className="text-sm text-gray-600">Visa, Mastercard</p>
              </button>

              <button
                onClick={() => setPaymentMethod('bank-transfer')}
                className={`p-6 rounded-xl border-2 transition-all ${
                  paymentMethod === 'bank-transfer'
                    ? 'border-[#377DFF] bg-[#377DFF]/5'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <span className="text-xl"><CreditCard/></span>
                </div>
                <h4 className="text-gray-900 mb-1">Maya</h4>
                <p className="text-sm text-gray-600">Direct deposit</p>
              </button>
            </div>
          </div>
        )}

        {/* Step 5: Review */}
        {step === 5 && (
          <div className="space-y-6">
            <div>
              <h3 className="text-gray-900 mb-2">Review & Confirm</h3>
              <p className="text-gray-600">Please verify your donation details</p>
            </div>

            <div className="space-y-4">
              <div className="p-6 rounded-xl bg-gray-50 border border-gray-200">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Donation Type</p>
                    <p className="text-gray-900">
                      {donationType === 'unrestricted' ? 'Unrestricted' : 'Restricted'}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Program</p>
                    <p className="text-gray-900">
                      {donationPools.find(p => p.pool_id === selectedPool)?.pool_name || 'N/A'}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Amount</p>
                    <p className="text-xl text-gray-900">₱{parseFloat(amount).toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Visibility</p>
                    <p className="text-gray-900">{isAnonymous ? 'Anonymous' : 'Public'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Payment Method</p>
                    <p className="text-gray-900">
                      {paymentMethod === 'gcash'
                        ? 'GCash'
                        : paymentMethod === 'credit-card'
                        ? 'Credit Card'
                        : 'Bank Transfer'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-blue-50 border border-blue-200">
                <p className="text-sm text-blue-900">
                  ℹ️ As a registered donor, your donation will be recorded immediately via individual
                  blockchain transaction. You'll receive a confirmation with your blockchain link shortly.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Navigation Buttons */}
      <div className="flex items-center justify-between mt-6">
        <button
          onClick={handleBack}
          disabled={step === 1}
          className="px-6 py-3 text-gray-600 hover:text-gray-900 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          <ChevronLeft className="w-5 h-5 inline mr-2" />
          Back
        </button>

        {step < 5 ? (
          <button
            onClick={handleNext}
            disabled={!canProceed()}
            className="px-6 py-3 bg-[#377DFF] text-white rounded-lg hover:bg-[#2868dd] disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-sm"
          >
            Continue
            <ChevronRight className="w-5 h-5 inline ml-2" />
          </button>
        ) : (
          <button
            onClick={handleSubmit}
            className="px-8 py-3 bg-[#35C38D] text-white rounded-lg hover:bg-[#2da876] transition-colors shadow-sm"
          >
            Complete Donation
          </button>
        )}
      </div>
    </div>
  );
}
