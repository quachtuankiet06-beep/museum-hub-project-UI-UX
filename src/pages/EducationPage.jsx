import React, { useState } from 'react';
import { BookOpen, Award, CheckCircle2, Clock, PlayCircle, HelpCircle, ArrowRight, X } from 'lucide-react';
import { useMuseum } from '../context/MuseumContext';

export default function EducationPage({ navigate }) {
  const { lessons, quizzes } = useMuseum();
  const [selectedLesson, setSelectedLesson] = useState(null);

  return (
    <div className="pt-24 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

      {/* Header */}
      <div className="text-center max-w-2xl mx-auto">
        <span className="text-xs font-bold text-theme-accent uppercase tracking-widest block mb-2">Học Tập & Nghiên Cứu</span>
        <h1 className="font-serif font-bold text-3xl sm:text-5xl text-theme-ink-strong">Trung Tâm Học Tập Di Sản</h1>
        <p className="text-sm sm:text-base text-theme-muted mt-3">
          Tài liệu giáo dục lịch sử, các bài giảng trực tuyến và bộ câu hỏi trắc nghiệm tương tác dành cho học sinh, sinh viên và người yêu văn hóa.
        </p>
      </div>

      {/* Featured Quizzes Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-theme-card border border-theme-border shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-left">
          <span className="px-3.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-theme-accent-soft text-theme-accent border border-theme-border inline-block shadow-sm">
            🎮 Trắc Nghiệm Tương Tác
          </span>
          <h2 className="font-serif font-bold text-2xl sm:text-3xl text-theme-ink-strong">
            Thử Thách Kiến Thức Lịch Sử & Nghệ Thuật
          </h2>
          <p className="text-xs sm:text-sm text-theme-muted max-w-xl">
            Vừa học vừa chơi cùng bộ câu hỏi đố vui có chấm điểm tự động, giải thích chi tiết và nhận huy hiệu danh dự.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 flex-shrink-0">
          {quizzes.slice(0, 2).map(q => (
            <button
              key={q.id}
              onClick={() => navigate(`quiz?id=${q.id}`)}
              className="px-5 py-3 rounded-2xl bg-theme-page hover:bg-theme-surface border border-theme-border text-left space-y-1 transition-all hover:scale-105 shadow-sm"
            >
              <div className="text-xs font-bold text-theme-ink-strong truncate max-w-[200px]">{q.title}</div>
              <div className="text-[10px] text-theme-muted">{q.totalQuestions} câu hỏi • {q.timeLimit / 60} phút</div>
            </button>
          ))}
        </div>
      </div>

      {/* Lessons Grid */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="font-serif font-bold text-2xl text-theme-ink-strong">Các Bài Giảng Chuyên Đề</h2>
          <span className="text-xs text-theme-muted">{lessons.length} bài học tiêu biểu</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {lessons.map(lesson => (
            <div
              key={lesson.id}
              className="rounded-3xl bg-theme-card border border-theme-border hover:border-theme-accent/50 overflow-hidden flex flex-col transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative h-48 overflow-hidden bg-theme-surface">
                <img src={lesson.coverImage} alt={lesson.title} className="w-full h-full object-cover" />
                <div className="absolute top-3 left-3 flex gap-2">
                  <span className="px-3 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-white/90 backdrop-blur-md text-theme-ink-strong border border-theme-border shadow-sm">
                    {lesson.levelLabel}
                  </span>
                </div>
              </div>

              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-2 text-[11px] text-theme-muted mb-2">
                  <Clock className="w-3.5 h-3.5 text-theme-ink-strong" />
                  <span>{lesson.duration}</span>
                  <span>•</span>
                  <span>{lesson.viewCount} lượt xem</span>
                </div>

                <h3 className="font-serif font-bold text-lg text-theme-ink-strong mb-2 line-clamp-2">
                  {lesson.title}
                </h3>

                <p className="text-xs text-theme-muted leading-relaxed line-clamp-2 mb-4">
                  {lesson.description}
                </p>

                <div className="mt-auto pt-3 border-t border-theme-border flex items-center justify-between">
                  <button
                    onClick={() => setSelectedLesson(lesson)}
                    className="text-xs font-bold text-theme-ink-strong hover:underline flex items-center gap-1"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Đọc bài giảng</span>
                  </button>

                  {lesson.quizId && (
                    <button
                      onClick={() => navigate(`quiz?id=${lesson.quizId}`)}
                      className="px-4 py-1.5 rounded-full bg-theme-page border border-theme-accent text-theme-ink-strong hover:bg-theme-accent hover:text-white text-xs font-semibold transition-all"
                    >
                      Làm Quiz &rarr;
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lesson Reading Modal */}
      {selectedLesson && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 animate-fade-in">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setSelectedLesson(null)} />

          <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-theme-card border border-theme-border rounded-3xl shadow-2xl z-10 p-6 sm:p-10 space-y-6 text-theme-ink-strong">
            <button
              onClick={() => setSelectedLesson(null)}
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-theme-page border border-theme-border text-theme-ink hover:bg-theme-surface flex items-center justify-center shadow-sm"
            >
              <X className="w-5 h-5" />
            </button>

            <div>
              <span className="text-xs font-bold text-theme-ink-strong uppercase tracking-wider block mb-1">
                {selectedLesson.categoryLabel} • {selectedLesson.levelLabel}
              </span>
              <h2 className="font-serif font-bold text-2xl sm:text-3xl text-theme-ink-strong">
                {selectedLesson.title}
              </h2>
            </div>

            <div className="h-64 sm:h-80 rounded-2xl overflow-hidden bg-theme-surface">
              <img src={selectedLesson.coverImage} alt={selectedLesson.title} className="w-full h-full object-cover" />
            </div>

            <div
              className="prose max-w-none text-sm sm:text-base text-theme-ink leading-relaxed space-y-4"
              dangerouslySetInnerHTML={{ __html: selectedLesson.content }}
            />

            <div className="pt-4 border-t border-theme-border flex items-center justify-between">
              <span className="text-xs text-theme-muted">Thời lượng: {selectedLesson.duration}</span>
              {selectedLesson.quizId && (
                <button
                  onClick={() => {
                    const qId = selectedLesson.quizId;
                    setSelectedLesson(null);
                    navigate(`quiz?id=${qId}`);
                  }}
                  className="px-6 py-2.5 rounded-full btn-war-gradient text-white font-semibold text-xs shadow-sm hover:brightness-105"
                >
                  Tham gia Quiz trắc nghiệm bài này
                </button>
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
