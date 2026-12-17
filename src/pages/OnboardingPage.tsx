import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Compass,
  Plus,
  Rocket,
  Store,
  Users,
} from 'lucide-react';
import { BrandAvatar, TryGCLogo } from '../components/PlatformGlyph';
import { BRAND } from '../data/trygcData';
import { useApp } from '../context/AppContext';

export const OnboardingPage: React.FC = () => {
  const { branches, team, openModal, setOnboarded, navigate, startWizard } = useApp();
  const [step, setStep] = useState(1);
  const [brandName, setBrandName] = useState(BRAND.name);
  const [handle, setHandle] = useState(BRAND.handle);
  const [city, setCity] = useState(BRAND.city);

  const steps = ['Confirm brand', 'Branches', 'Invite team', 'Launchpad'];

  return (
    <div className="min-h-screen bg-[#FAF9FC] flex flex-col">
      <header className="bg-white border-b border-[#E6E1F0] h-16 px-6 flex items-center justify-between">
        <TryGCLogo onClick={() => navigate('/account')} />
        <button
          type="button"
          onClick={() => {
            setOnboarded(true);
            navigate('/account');
          }}
          className="text-xs font-bold text-[#655E7A] hover:text-[#1D1630] cursor-pointer"
        >
          Skip to workspace
        </button>
      </header>

      <main className="flex-1 max-w-2xl w-full mx-auto px-4 py-8">
        {/* Stepper */}
        <div className="grid grid-cols-4 gap-2 mb-6">
          {steps.map((lbl, idx) => {
            const num = idx + 1;
            const active = num === step;
            const done = num < step;
            return (
              <button
                key={lbl}
                type="button"
                onClick={() => setStep(num)}
                className={`flex items-center gap-2 p-2.5 rounded-xl border text-left transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#52358C] border-[#52358C] text-white'
                    : done
                      ? 'bg-[#F3EEFB] border-[#DCD2F2] text-[#52358C]'
                      : 'bg-white border-[#E6E1F0] text-[#655E7A]'
                }`}
              >
                <span
                  className={`w-5 h-5 rounded-full text-[11px] font-extrabold grid place-items-center shrink-0 ${
                    active
                      ? 'bg-white text-[#52358C]'
                      : done
                        ? 'bg-[#52358C] text-white'
                        : 'bg-[#F5F3FA]'
                  }`}
                >
                  {done ? <Check className="w-3 h-3" /> : num}
                </span>
                <span className="text-xs font-bold truncate hidden sm:inline">{lbl}</span>
              </button>
            );
          })}
        </div>

        <div className="bg-white border border-[#E6E1F0] rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
          {step === 1 && (
            <div className="space-y-5">
              <div className="flex items-center gap-4">
                <BrandAvatar size={56} />
                <div>
                  <h1 className="text-xl font-extrabold text-[#1D1630]">Confirm your brand profile</h1>
                  <p className="text-xs text-[#655E7A] mt-0.5">
                    This appears on creator invitations and bilingual campaign reports.
                  </p>
                </div>
              </div>
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-bold text-[#1D1630] mb-1">Brand name</label>
                  <input
                    type="text"
                    value={brandName}
                    onChange={(e) => setBrandName(e.target.value)}
                    className="w-full h-10 px-3.5 rounded-xl border border-[#E6E1F0] text-sm focus:outline-none focus:border-[#52358C]"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-[#1D1630] mb-1">Instagram handle</label>
                    <input
                      type="text"
                      value={handle}
                      onChange={(e) => setHandle(e.target.value)}
                      className="w-full h-10 px-3.5 rounded-xl border border-[#E6E1F0] text-sm focus:outline-none focus:border-[#52358C]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#1D1630] mb-1">Primary city</label>
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full h-10 px-3.5 rounded-xl border border-[#E6E1F0] text-sm focus:outline-none focus:border-[#52358C]"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h1 className="text-xl font-extrabold text-[#1D1630]">Your Riyadh branches</h1>
                  <p className="text-xs text-[#655E7A] mt-0.5">
                    Add locations where creators can check in using the QR scanner.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => openModal({ type: 'addBranch' })}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#52358C] text-white text-xs font-bold cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add branch
                </button>
              </div>
              <div className="space-y-2.5">
                {branches.map((b) => (
                  <div
                    key={b.id}
                    className="p-4 rounded-xl border border-[#E6E1F0] bg-[#FAF9FC] flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-9 h-9 rounded-xl bg-[#52358C] text-white grid place-items-center">
                        <Store className="w-4 h-4" />
                      </span>
                      <div>
                        <div className="text-sm font-extrabold text-[#1D1630]">{b.name}</div>
                        <div className="text-xs text-[#655E7A]">
                          {b.area} · {b.hours}
                        </div>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-[#158057] bg-[#E7F7F0] px-2.5 py-1 rounded-lg">
                      {b.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h1 className="text-xl font-extrabold text-[#1D1630]">Invite your team</h1>
                  <p className="text-xs text-[#655E7A] mt-0.5">
                    Give branch managers scanner access or invite marketing editors.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => openModal({ type: 'invite' })}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#52358C] text-white text-xs font-bold cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Invite member
                </button>
              </div>
              <div className="divide-y divide-[#EFEBF7] border border-[#E6E1F0] rounded-xl overflow-hidden">
                {team.map((m, idx) => (
                  <div key={idx} className="p-3.5 flex items-center justify-between bg-white">
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-full bg-[#F3EEFB] text-[#52358C] grid place-items-center">
                        <Users className="w-4 h-4" />
                      </span>
                      <div>
                        <div className="text-xs font-extrabold text-[#1D1630]">{m.n}</div>
                        <div className="text-[11px] text-[#655E7A]">{m.e}</div>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-[#52358C] bg-[#F3EEFB] px-2.5 py-0.5 rounded-md">
                      {m.r}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="text-center py-4 space-y-5">
              <div className="w-14 h-14 rounded-2xl bg-[#F3EEFB] text-[#52358C] grid place-items-center mx-auto">
                <Rocket className="w-7 h-7" />
              </div>
              <div>
                <h1 className="text-2xl font-extrabold text-[#1D1630]">
                  {brandName} is ready on TryGC
                </h1>
                <p className="text-xs text-[#655E7A] mt-1 max-w-md mx-auto">
                  Jump straight into your dashboard, discover Riyadh creators, or start your next
                  visit campaign.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setOnboarded(true);
                    navigate('/account');
                  }}
                  className="p-4 rounded-xl border border-[#E6E1F0] hover:border-[#52358C] bg-[#FAF9FC] text-left cursor-pointer"
                >
                  <div className="text-sm font-extrabold text-[#1D1630]">Executive home</div>
                  <div className="text-xs text-[#655E7A] mt-1">Review Campaign #6707</div>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setOnboarded(true);
                    navigate('/influencers');
                  }}
                  className="p-4 rounded-xl border border-[#E6E1F0] hover:border-[#52358C] bg-[#FAF9FC] text-left cursor-pointer"
                >
                  <div className="text-sm font-extrabold text-[#1D1630] flex items-center gap-1.5">
                    <Compass className="w-4 h-4 text-[#52358C]" />
                    Discover
                  </div>
                  <div className="text-xs text-[#655E7A] mt-1">Browse 138 GCC creators</div>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setOnboarded(true);
                    startWizard();
                    navigate('/create/1');
                  }}
                  className="p-4 rounded-xl bg-[#E8630C] hover:bg-[#C2410C] text-white text-left cursor-pointer"
                >
                  <div className="text-sm font-extrabold">Create campaign</div>
                  <div className="text-xs text-white/85 mt-1">Launch 8-step wizard</div>
                </button>
              </div>
            </div>
          )}

          <div className="pt-5 border-t border-[#EFEBF7] flex items-center justify-between">
            <button
              type="button"
              disabled={step === 1}
              onClick={() => setStep((s) => s - 1)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#E6E1F0] text-xs font-bold text-[#1D1630] disabled:opacity-40 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back
            </button>
            {step < 4 ? (
              <button
                type="button"
                onClick={() => setStep((s) => s + 1)}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#52358C] hover:bg-[#381F68] text-white text-xs font-bold cursor-pointer"
              >
                Continue
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setOnboarded(true);
                  navigate('/account');
                }}
                className="px-5 py-2.5 rounded-xl bg-[#52358C] hover:bg-[#381F68] text-white text-xs font-bold cursor-pointer"
              >
                Go to dashboard
              </button>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};
