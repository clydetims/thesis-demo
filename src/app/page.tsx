'use client'

import { useState } from 'react';
import { RegisteredDonorDashboard } from '../components/RegisteredDonorDashboard';
import { MakeDonation } from '../components/MakeDonation';
import { DonationHistory } from '../components/DonationHistory';
import { GuestDonation } from '../components/GuestDonation';
import { PaymentResult } from '../components/PaymentResult';
import { BeneficiaryDashboard } from '../components/BeneficiaryDashboard';
import { AdminDashboard } from '../components/AdminDashboard';
import { UserCircle, LogOut } from 'lucide-react';
import donaidLogo  from '../public/donaidLogo.png'
import Image from 'next/image';

type View = 'dashboard' | 'make-donation' | 'history' | 'guest' | 'payment-result' | 'beneficiary' | 'admin';
type UserType = 'registered' | 'guest' | 'beneficiary' | 'admin' | null;

export default function App() {
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [userType, setUserType] = useState<UserType>('registered');
  const [paymentStatus, setPaymentStatus] = useState<'success' | 'failed' | null>(null);

  const handleDonationComplete = (status: 'success' | 'failed') => {
    setPaymentStatus(status);
    setCurrentView('payment-result');
  };

  const handleBackToDashboard = () => {
    if (userType === 'registered') setCurrentView('dashboard');
    else if (userType === 'beneficiary') setCurrentView('beneficiary');
    else if (userType === 'admin') setCurrentView('admin');
    else setCurrentView('guest');
  };

  const switchToGuest = () => {
    setUserType('guest');
    setCurrentView('guest');
  };

  const switchToRegistered = () => {
    setUserType('registered');
    setCurrentView('dashboard');
  };

  const switchToBeneficiary = () => {
    setUserType('beneficiary');
    setCurrentView('beneficiary');
  };

  const switchToAdmin = () => {
    setUserType('admin');
    setCurrentView('admin');
  };

  return (
    <div className="min-h-screen bg-[#F4F7F9]">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-[70px] h-[70px] overflow-hidden">
                <Image
                  src={donaidLogo}
                  alt="Donaid Logo"
                  className="object-cover w-full h-full scale-150"
                />
              </div>

              <div>
                <h1 className="font-bold text-gray-900">DONAID</h1>
               
              </div>
            </div>

            <div className="flex items-center gap-6">
              {/* User Type Switcher (Demo purposes) */}
              {userType && (
                <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-100 rounded-lg text-xs">
                  <span className="text-gray-600">Demo Mode:</span>
                  <select
                    value={userType}
                    onChange={(e) => {
                      const type = e.target.value as UserType;
                      if (type === 'registered') switchToRegistered();
                      else if (type === 'beneficiary') switchToBeneficiary();
                      else if (type === 'admin') switchToAdmin();
                      else switchToGuest();
                    }}
                    className="bg-transparent text-gray-900 font-medium focus:outline-none cursor-pointer"
                  >
                    <option value="registered">Donor</option>
                    <option value="beneficiary">Beneficiary</option>
                    <option value="admin">Admin</option>
                    <option value="guest">Guest</option>
                  </select>
                </div>
              )}

              {userType === 'registered' ? (
                <>
                  <nav className="flex gap-6">
                    <button
                      onClick={() => setCurrentView('dashboard')}
                      className={`text-sm transition-colors ${
                        currentView === 'dashboard'
                          ? 'text-[#377DFF] font-medium'
                          : 'text-gray-600 hover:text-gray-900'
                      }`}
                    >
                      Dashboard
                    </button>
                    <button
                      onClick={() => setCurrentView('make-donation')}
                      className={`text-sm transition-colors ${
                        currentView === 'make-donation'
                          ? 'text-[#377DFF] font-medium'
                          : 'text-gray-600 hover:text-gray-900'
                      }`}
                    >
                      Make Donation
                    </button>
                    <button
                      onClick={() => setCurrentView('history')}
                      className={`text-sm transition-colors ${
                        currentView === 'history'
                          ? 'text-[#377DFF] font-medium'
                          : 'text-gray-600 hover:text-gray-900'
                      }`}
                    >
                      History
                    </button>
                  </nav>

                  <div className="flex items-center gap-3 pl-6 border-l border-gray-200">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-[#377DFF]/10 rounded-full flex items-center justify-center">
                        <UserCircle className="w-4 h-4 text-[#377DFF]" />
                      </div>
                      <span className="text-sm text-gray-700">John Doe</span>
                    </div>
                    <button
                      onClick={switchToGuest}
                      className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                      title="Logout"
                    >
                      <LogOut className="w-4 h-4 text-gray-500" />
                    </button>
                  </div>
                </>
              ) : userType === 'beneficiary' ? (
                <>
                  <div className="flex items-center gap-3 pl-6 border-l border-gray-200">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                        <UserCircle className="w-4 h-4 text-purple-600" />
                      </div>
                      <span className="text-sm text-gray-700">Maria Santos</span>
                    </div>
                  </div>
                </>
              ) : userType === 'admin' ? (
                <>
                  <div className="flex items-center gap-3 pl-6 border-l border-gray-200">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                        <UserCircle className="w-4 h-4 text-orange-600" />
                      </div>
                      <span className="text-sm text-gray-700">Admin User</span>
                    </div>
                  </div>
                </>
              ) : (
                <button
                  onClick={switchToRegistered}
                  className="px-4 py-2 bg-[#377DFF] text-white rounded-lg hover:bg-[#2868dd] transition-colors text-sm"
                >
                  Login
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {currentView === 'dashboard' && userType === 'registered' && (
          <RegisteredDonorDashboard onMakeDonation={() => setCurrentView('make-donation')} />
        )}
        
        {currentView === 'make-donation' && userType === 'registered' && (
          <MakeDonation onComplete={handleDonationComplete} onCancel={() => setCurrentView('dashboard')} />
        )}
        
        {currentView === 'history' && (
          <DonationHistory />
        )}
        
        {currentView === 'guest' && (
          <GuestDonation onComplete={handleDonationComplete} />
        )}
        
        {currentView === 'beneficiary' && (
          <BeneficiaryDashboard />
        )}
        
        {currentView === 'admin' && (
          <AdminDashboard />
        )}
        
        {currentView === 'payment-result' && paymentStatus && (
          <PaymentResult 
            status={paymentStatus} 
            userType={userType || 'guest'}
            onBackToDashboard={handleBackToDashboard}
          />
        )}
      </main>
    </div>
  );
}