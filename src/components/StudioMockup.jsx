import { TrendingUp, Sparkles, CheckCircle2, ArrowUpRight, BarChart3, Layers } from 'lucide-react';
import magicCactusImg from '../assets/images/brand-magic-cactus.jpg';
import heroPoster from '../assets/images/hero-poster.jpg';
import souleImg from '../assets/images/case-soule-1.jpg';

/**
 * Studio-lit floating UI & branding mockup visual compositions for Services 02-06.
 * Crafted to match photographic mockup realism with clean shadows, depth, and palette harmony.
 */
export default function StudioMockup({ type }) {
  if (type === 'mobile-design') {
    return (
      <div className="relative flex items-center justify-center p-4 select-none">
        <div className="relative w-[225px] sm:w-[245px] rounded-[36px] border-[7px] border-[#262626] bg-white p-3.5 shadow-[0_30px_65px_rgba(38,38,38,0.18)]">
          {/* Dynamic island */}
          <div className="mx-auto mb-3 h-4 w-20 rounded-full bg-[#1C1C1C]" />
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-[10px] uppercase tracking-wider text-[#363636]/50">Discover</p>
              <p className="text-[15px] font-semibold tracking-tight text-[#363636]">Atelier App</p>
            </div>
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#DDE8FF] text-[#3735F5] text-[11px] font-semibold">
              M
            </span>
          </div>
          <div className="overflow-hidden rounded-[20px] mb-3 h-[126px] relative">
            <img src={heroPoster} alt="Mobile design showcase" className="h-full w-full object-cover" />
            <div className="absolute bottom-2 left-2 rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-medium text-[#363636]">
              New Drop
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2 mb-3">
            <div className="rounded-[14px] bg-[#E8FF99] p-2.5">
              <p className="text-[9px] text-[#363636]/70">Flow Rate</p>
              <p className="text-[14px] font-semibold text-[#363636]">98.4%</p>
            </div>
            <div className="rounded-[14px] bg-[#DDE8FF] p-2.5">
              <p className="text-[9px] text-[#363636]/60">Sessions</p>
              <p className="text-[14px] font-semibold text-[#3735F5]">4.9 ★</p>
            </div>
          </div>
          <div className="flex items-center justify-between rounded-full bg-[#3735F5] px-3.5 py-2 text-white">
            <span className="text-[11px] font-medium">Explore Prototype</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </div>
        </div>
        {/* Floating secondary card */}
        <div className="hidden sm:flex flex-col gap-1.5 absolute -right-4 bottom-8 rounded-2xl bg-white/95 backdrop-blur p-3 shadow-[0_16px_38px_rgba(0,0,0,0.12)] border border-[#363636]/5 w-[132px]">
          <span className="text-[9px] font-medium text-[#3735F5] uppercase tracking-wider">UI System</span>
          <div className="flex gap-1.5">
            <span className="h-4 w-4 rounded-full bg-[#3735F5]" />
            <span className="h-4 w-4 rounded-full bg-[#CCFF00]" />
            <span className="h-4 w-4 rounded-full bg-[#DDE8FF]" />
            <span className="h-4 w-4 rounded-full bg-[#FA354B]" />
          </div>
          <span className="text-[10px] text-[#363636]/70">iOS + Android Kit</span>
        </div>
      </div>
    );
  }

  if (type === 'marketing') {
    return (
      <div className="relative flex items-center justify-center p-3 select-none">
        <div className="relative w-[295px] sm:w-[330px] rounded-[28px] bg-white p-4 shadow-[0_28px_60px_rgba(0,0,0,0.2)]">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FA354B] text-white">
                <TrendingUp className="h-3.5 w-3.5" />
              </span>
              <div>
                <p className="text-[12px] font-semibold text-[#363636]">Campaign Pulse</p>
                <p className="text-[10px] text-[#363636]/55">Q4 Brand Launch</p>
              </div>
            </div>
            <span className="rounded-full bg-[#E8FF99] px-2.5 py-1 text-[10px] font-semibold text-[#363636]">
              +312% Reach
            </span>
          </div>

          <div className="grid grid-cols-12 gap-2.5 items-stretch">
            <div className="col-span-7 overflow-hidden rounded-[16px] h-[148px] relative">
              <img src={magicCactusImg} alt="Social marketing creative" className="h-full w-full object-cover" />
              <div className="absolute inset-x-2 bottom-2 rounded-xl bg-white/90 px-2.5 py-1.5">
                <p className="text-[10px] font-semibold text-[#363636]">Paid Social Reel</p>
                <p className="text-[9px] text-[#363636]/60">1.8M organic views</p>
              </div>
            </div>
            <div className="col-span-5 flex flex-col justify-between gap-2">
              <div className="rounded-[16px] bg-[#DDE8FF] p-2.5">
                <p className="text-[9px] text-[#363636]/65">ROAS</p>
                <p className="text-[20px] font-semibold tracking-tight text-[#3735F5]">5.4x</p>
              </div>
              <div className="rounded-[16px] bg-[#CCFF00] p-2.5">
                <p className="text-[9px] text-[#363636]/75">CTR Lift</p>
                <p className="text-[18px] font-semibold tracking-tight text-[#363636]">+64%</p>
              </div>
              <div className="rounded-[12px] bg-[#363636] px-2.5 py-1.5 text-center text-[10px] font-medium text-white">
                Live Ads • 14
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'branding') {
    return (
      <div className="relative flex items-center justify-center p-3 select-none">
        <div className="relative w-[300px] sm:w-[340px] h-[245px]">
          {/* Brand guideline sheet */}
          <div className="absolute left-0 top-2 w-[215px] rounded-[22px] bg-white p-4 shadow-[0_24px_50px_rgba(54,54,54,0.12)] border border-[#363636]/5 -rotate-3">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] uppercase tracking-[0.16em] text-[#363636]/50">Brand Book</span>
              <Sparkles className="h-3.5 w-3.5 text-[#FA354B]" />
            </div>
            <p className="font-display text-[26px] font-medium tracking-[-0.04em] text-[#363636] leading-none mb-2">
              Aa Bb Cc
            </p>
            <p className="text-[10px] text-[#363636]/60 mb-3">Manrope Display • Geometric</p>
            <div className="flex gap-1.5">
              <div className="h-8 flex-1 rounded-lg bg-[#3735F5]" />
              <div className="h-8 flex-1 rounded-lg bg-[#FA354B]" />
              <div className="h-8 flex-1 rounded-lg bg-[#CCFF00]" />
              <div className="h-8 flex-1 rounded-lg bg-[#DDE8FF]" />
            </div>
          </div>

          {/* Embossed business card */}
          <div className="absolute right-0 bottom-2 w-[178px] rounded-[20px] bg-[#363636] p-4 text-white shadow-[0_26px_54px_rgba(0,0,0,0.22)] rotate-6">
            <div className="flex items-center justify-between mb-6">
              <span className="h-5 w-5 rounded-full bg-[#CCFF00]" />
              <span className="text-[9px] tracking-[0.2em] uppercase text-white/55">Identity</span>
            </div>
            <p className="font-display text-[17px] font-medium tracking-[-0.02em]">SOULÉ STUDIO</p>
            <p className="text-[10px] text-white/60 mt-0.5">Visual Guidelines v2.4</p>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'mobile-dev') {
    return (
      <div className="relative flex items-center justify-center p-3 select-none">
        <div className="relative w-[235px] sm:w-[255px] rounded-[36px] border-[7px] border-[#1F1F1F] bg-[#FAFAFA] p-3.5 shadow-[0_28px_60px_rgba(31,31,31,0.18)]">
          <div className="mx-auto mb-3 h-4 w-20 rounded-full bg-[#1F1F1F]" />
          <div className="rounded-[20px] bg-[#3735F5] p-3.5 text-white mb-3">
            <div className="flex items-center justify-between text-[10px] text-white/75 mb-1">
              <span>Live Telemetry</span>
              <span>99.98% Uptime</span>
            </div>
            <p className="font-display text-[22px] font-medium tracking-tight">$84,920</p>
            <div className="mt-2.5 flex items-end gap-1.5 h-10">
              {[38, 62, 48, 82, 68, 94, 86].map((h, i) => (
                <div
                  key={i}
                  style={{ height: `${h}%` }}
                  className="flex-1 rounded-t-sm bg-white/85"
                />
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between rounded-2xl bg-white p-2.5 shadow-sm">
              <div className="flex items-center gap-2">
                <img src={souleImg} alt="App preview" className="h-8 w-8 rounded-xl object-cover" />
                <div>
                  <p className="text-[11px] font-semibold text-[#363636]">Native Swift / RN</p>
                  <p className="text-[9px] text-[#363636]/55">60fps gesture engine</p>
                </div>
              </div>
              <CheckCircle2 className="h-4 w-4 text-[#3735F5]" />
            </div>
            <div className="flex items-center justify-between rounded-2xl bg-[#DDE8FF]/65 p-2.5">
              <span className="text-[10px] font-medium text-[#363636]">API Sync Latency</span>
              <span className="text-[11px] font-semibold text-[#3735F5]">18ms</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // app-dev (desktop dashboard mockup)
  return (
    <div className="relative flex items-center justify-center p-2 select-none">
      <div className="w-[310px] sm:w-[355px] rounded-[24px] border border-[#363636]/10 bg-white p-4 shadow-[0_28px_64px_rgba(38,38,38,0.12)]">
        <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#363636]/8">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#FA354B]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#CCFF00]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#DDE8FF]" />
          </div>
          <span className="text-[10px] font-medium text-[#363636]/55">Lokara Cloud Console</span>
          <Layers className="h-3.5 w-3.5 text-[#3735F5]" />
        </div>

        <div className="grid grid-cols-3 gap-2 mb-3">
          <div className="rounded-xl bg-[#DDE8FF]/70 p-2.5">
            <p className="text-[9px] text-[#363636]/60">Active Users</p>
            <p className="text-[15px] font-semibold text-[#363636]">48.2k</p>
          </div>
          <div className="rounded-xl bg-[#EAFF9E] p-2.5">
            <p className="text-[9px] text-[#363636]/70">Throughput</p>
            <p className="text-[15px] font-semibold text-[#363636]">1.4M</p>
          </div>
          <div className="rounded-xl bg-[#3735F5] p-2.5 text-white">
            <p className="text-[9px] text-white/75">Efficiency</p>
            <p className="text-[15px] font-semibold">+42%</p>
          </div>
        </div>

        <div className="rounded-2xl bg-[#F7F8FC] p-3">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-semibold text-[#363636]">Workflow Velocity</span>
            <BarChart3 className="h-3.5 w-3.5 text-[#3735F5]" />
          </div>
          <div className="flex items-end gap-2 h-14">
            {[45, 70, 55, 88, 64, 96, 80, 100].map((val, idx) => (
              <div
                key={idx}
                style={{ height: `${val}%` }}
                className={`flex-1 rounded-t-md ${
                  idx === 7 ? 'bg-[#3735F5]' : idx === 5 ? 'bg-[#FA354B]' : 'bg-[#DDE8FF]'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
