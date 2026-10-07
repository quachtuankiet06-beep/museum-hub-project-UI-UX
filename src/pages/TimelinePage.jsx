import React, { useState } from 'react';
import { Clock, Calendar, Sparkles, ChevronRight, Compass } from 'lucide-react';
import { useMuseum } from '../context/MuseumContext';
import ArtifactCard from '../components/ArtifactCard';

export default function TimelinePage({ navigate }) {
  const { historicalPeriods, artifacts, setSelectedArtifact } = useMuseum();
  const [activePeriodId, setActivePeriodId] = useState('dongson');

  const activePeriod = historicalPeriods.find(p => p.id === activePeriodId) || historicalPeriods[0];
  const eraArtifacts = artifacts.filter(a => a.period === activePeriodId);

  return (
    <div className="pt-24 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

      {/* Page Header */}
      <div className="text-center max-w-2xl mx-auto">
        <span className="text-xs font-bold text-[#034A7F] uppercase tracking-widest block mb-2">Trục Thời Gian Lịch Sử</span>
        <h1 className="font-serif font-bold text-3xl sm:text-5xl text-[#034A7F]">Dòng Chảy Di Sản Ngàn Năm</h1>
        <p className="text-sm sm:text-base text-[#555555] mt-3">
          Tương tác qua 9 mốc thời kỳ lịch sử lớn của dân tộc Việt Nam, khám phá dấu ấn văn hóa và các hiện vật đặc trưng của từng thời đại.
        </p>
      </div>

      {/* Horizontal Scrubber / Rail */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white border border-[#E2DED5] shadow-sm space-y-6">

        <div className="overflow-x-auto pb-4">
          <div className="flex items-center min-w-[900px] relative py-4">

            {/* Horizontal Line */}
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-[#AED2E8] via-[#034A7F] to-[#022B4A] -translate-y-1/2 z-0" />

            {/* Nodes */}
            {historicalPeriods.map(p => {
              const isActive = p.id === activePeriodId;
              return (
                <div
                  key={p.id}
                  onClick={() => setActivePeriodId(p.id)}
                  className="flex-1 flex flex-col items-center cursor-pointer relative z-10 group"
                >
                  <div
                    className={`w-7 h-7 rounded-full border-2 transition-all duration-300 flex items-center justify-center ${
                      isActive
                        ? 'scale-125 bg-white shadow-md ring-2 ring-[#034A7F]'
                        : 'bg-white hover:scale-110'
                    }`}
                    style={{ borderColor: p.color || '#034A7F' }}
                  >
                    <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: p.color || '#034A7F' }} />
                  </div>

                  <span className={`text-xs font-bold text-center mt-3 line-clamp-1 transition-colors ${
                    isActive ? 'text-[#034A7F]' : 'text-[#666666] group-hover:text-[#242424]'
                  }`}>
                    {p.name}
                  </span>

                  <span className="text-[10px] text-[#888888] mt-0.5">
                    {p.startYear < 0 ? `${Math.abs(p.startYear)} TCN` : p.startYear} - {p.endYear < 0 ? `${Math.abs(p.endYear)} TCN` : p.endYear}
                  </span>
                </div>
              );
            })}

          </div>
        </div>

        {/* Selected Period Spotlight Card */}
        <div className="p-6 sm:p-8 rounded-3xl bg-[#FAF8F5] border border-[#E2DED5] space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="px-3.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-white text-[#034A7F] border border-[#E2DED5] shadow-sm">
                Thời kỳ {activePeriod.order} / 9
              </span>
              <h2 className="font-serif font-bold text-2xl sm:text-3xl text-[#034A7F] mt-2">
                {activePeriod.name}
              </h2>
              <div className="text-sm italic text-[#42729A] font-serif">
                {activePeriod.nameEn}
              </div>
            </div>

            <div className="px-4 py-2 rounded-full bg-white border border-[#E2DED5] text-xs sm:text-sm font-bold text-[#034A7F] shadow-sm self-start sm:self-auto">
              Niên đại: {activePeriod.startYear < 0 ? `${Math.abs(activePeriod.startYear)} TCN` : activePeriod.startYear} — {activePeriod.endYear < 0 ? `${Math.abs(activePeriod.endYear)} TCN` : activePeriod.endYear}
            </div>
          </div>

          <p className="text-sm leading-relaxed text-[#444444]">
            {activePeriod.description}
          </p>
        </div>

      </div>

      {/* Artifacts in This Era */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="font-serif font-bold text-xl sm:text-2xl text-[#034A7F] flex items-center gap-2">
            <span>Bảo Vật Tiêu Biểu Thời Kỳ Này</span>
            <span className="text-xs font-sans font-bold px-3 py-1 rounded-full bg-white border border-[#E2DED5] text-[#034A7F] shadow-sm">
              {eraArtifacts.length} hiện vật
            </span>
          </h3>
          <span className="text-xs text-[#666666]">Nhấp vào hiện vật để xem chi tiết & nghe thuyết minh</span>
        </div>

        {eraArtifacts.length === 0 ? (
          <div className="text-center py-16 p-6 rounded-3xl bg-white border border-[#E2DED5] text-[#666666]">
            Hiện chưa có hiện vật nào thuộc thời kỳ này được số hóa trong cơ sở dữ liệu.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {eraArtifacts.map(artifact => (
              <ArtifactCard
                key={artifact.id}
                artifact={artifact}
                onClick={(art) => setSelectedArtifact(art)}
              />
            ))}
          </div>
        )}
      </div>

    </div>
  );
}
