import React, { useState, useEffect } from 'react';
import { Timer, CheckCircle, XCircle, Award, ArrowRight, RotateCcw, ArrowLeft, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useMuseum } from '../context/MuseumContext';

export default function QuizPage({ quizId = 'quiz-01', navigate }) {
  const { quizzes } = useMuseum();
  const quiz = quizzes.find(q => q.id === quizId) || quizzes[0];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(quiz.timeLimit);
  const [isFinished, setIsFinished] = useState(false);

  // Timer countdown
  useEffect(() => {
    if (isFinished) return;
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          setIsFinished(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isFinished]);

  const currentQ = quiz.questions[currentIndex];

  const handleSelectOption = (optionId) => {
    if (isAnswered) return;
    setSelectedOptionId(optionId);
    setIsAnswered(true);

    const isCorrect = optionId === currentQ.correctOptionId;
    if (isCorrect) {
      setScore(prev => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentIndex < quiz.questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedOptionId(null);
      setIsAnswered(false);
    } else {
      setIsFinished(true);
      try {
        confetti({
          particleCount: 100,
          spread: 80,
          origin: { y: 0.6 },
          colors: ['#1C2024', '#D8D5CD', '#10b981'],
        });
      } catch (e) { }
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOptionId(null);
    setIsAnswered(false);
    setScore(0);
    setTimeLeft(quiz.timeLimit);
    setIsFinished(false);
  };

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const scorePercent = Math.round((score / quiz.questions.length) * 100);

  return (
    <div className="pt-24 pb-20 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">

      {/* Top Bar with Back Button & Title */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate('education')}
          className="text-xs font-semibold text-theme-muted hover:text-theme-ink-strong flex items-center gap-1.5 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Quay lại Trung tâm học tập</span>
        </button>

        {!isFinished && (
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-theme-card border border-theme-border text-theme-ink-strong text-xs font-mono font-bold shadow-sm">
            <Timer className="w-4 h-4 text-theme-ink-strong" />
            <span>{minutes.toString().padStart(2, '0')}:{seconds.toString().padStart(2, '0')}</span>
          </div>
        )}
      </div>

      {!isFinished ? (
        <div className="p-6 sm:p-10 rounded-3xl bg-theme-card border border-theme-border shadow-sm space-y-6 animate-fade-in">

          {/* Header & Progress */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs text-theme-muted font-bold uppercase tracking-wider">
              <span className="text-theme-accent">{quiz.title}</span>
              <span>Câu {currentIndex + 1} / {quiz.questions.length}</span>
            </div>
            {/* Progress bar */}
            <div className="w-full h-2 rounded-full bg-theme-surface overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-amber-400 to-theme-accent transition-all duration-300"
                style={{ width: `${((currentIndex + 1) / quiz.questions.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Question Text */}
          <h2 className="font-serif font-bold text-xl sm:text-2xl text-theme-ink-strong leading-snug">
            {currentQ.question}
          </h2>

          {/* Optional Question Image */}
          {currentQ.image && (
            <div className="h-48 sm:h-64 rounded-2xl overflow-hidden bg-theme-surface border border-theme-border">
              <img src={currentQ.image} alt="Question" className="w-full h-full object-cover" />
            </div>
          )}

          {/* Options List */}
          <div className="space-y-3 pt-2">
            {currentQ.options.map(opt => {
              const isSelected = selectedOptionId === opt.id;
              const isCorrect = opt.id === currentQ.correctOptionId;

              let btnStyle = 'bg-theme-page border-theme-border text-theme-ink hover:border-theme-accent/50';
              if (isAnswered) {
                if (isCorrect) {
                  btnStyle = 'bg-emerald-50 border-emerald-500 text-emerald-800 font-bold';
                } else if (isSelected && !isCorrect) {
                  btnStyle = 'bg-rose-50 border-rose-400 text-rose-700 line-through';
                }
              }

              return (
                <button
                  key={opt.id}
                  onClick={() => handleSelectOption(opt.id)}
                  disabled={isAnswered}
                  className={`w-full p-4 rounded-2xl border text-left text-sm flex items-center justify-between transition-all ${btnStyle}`}
                >
                  <span>{opt.text}</span>
                  {isAnswered && isCorrect && <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0" />}
                  {isAnswered && isSelected && !isCorrect && <XCircle className="w-5 h-5 text-rose-500 flex-shrink-0" />}
                </button>
              );
            })}
          </div>

          {/* Explanation Box */}
          {isAnswered && (
            <div className="p-4 rounded-2xl bg-theme-page border border-theme-accent/20 text-xs sm:text-sm text-theme-ink leading-relaxed animate-fade-in space-y-1">
              <strong className="text-theme-ink-strong block">💡 Giải thích lịch sử:</strong>
              <p>{currentQ.explanation}</p>
            </div>
          )}

          {/* Next Button */}
          {isAnswered && (
            <div className="pt-2 flex justify-end">
              <button
                onClick={handleNextQuestion}
                className="px-8 py-3 rounded-full btn-war-gradient text-white font-semibold text-xs uppercase tracking-wider flex items-center gap-2 shadow-sm hover:brightness-105 transition-all"
              >
                <span>{currentIndex < quiz.questions.length - 1 ? 'Câu Tiếp Theo' : 'Xem Kết Quả'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

        </div>
      ) : (
        /* Results Screen */
        <div className="p-8 sm:p-12 rounded-3xl bg-theme-card border border-theme-border shadow-sm text-center space-y-6 animate-fade-in">
          <div className="w-20 h-20 mx-auto rounded-full bg-theme-accent flex items-center justify-center text-white shadow-md">
            <Award className="w-10 h-10" />
          </div>

          <div className="space-y-2">
            <span className="text-xs font-bold text-theme-ink-strong uppercase tracking-widest">
              Hoàn Thành Thử Thách
            </span>
            <h2 className="font-serif font-bold text-3xl text-theme-ink-strong">
              {scorePercent >= 80 ? '🎉 Xuất Sắc!' : scorePercent >= 50 ? '👏 Rất Tốt!' : '💪 Hãy Cố Gắng Thêm!'}
            </h2>
          </div>

          <div className="p-6 rounded-2xl bg-theme-page border border-theme-border max-w-sm mx-auto space-y-2">
            <div className="text-xs text-theme-muted">Điểm số của bạn:</div>
            <div className="font-serif font-bold text-5xl text-theme-ink-strong">
              {score} / {quiz.questions.length}
            </div>
            <div className="text-xs text-theme-muted">Đạt tỷ lệ chính xác {scorePercent}%</div>
          </div>

          <p className="text-sm text-theme-muted max-w-md mx-auto">
            {scorePercent >= 80
              ? 'Bạn có vốn hiểu biết sâu sắc về lịch sử và di sản dân tộc. Hãy tiếp tục khám phá thêm các bộ câu hỏi khác nhé!'
              : 'Hãy xem lại các bài giảng chuyên đề trên Trung tâm học tập để củng cố thêm kiến thức lịch sử thú vị.'}
          </p>

          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <button
              onClick={handleRestart}
              className="px-6 py-2.5 rounded-full bg-theme-page hover:bg-theme-surface text-theme-ink border border-theme-border font-semibold text-xs flex items-center gap-2 transition-all shadow-sm"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Làm Lại Quiz Này</span>
            </button>

            <button
              onClick={() => navigate('education')}
              className="px-8 py-2.5 rounded-full btn-war-gradient text-white font-semibold text-xs uppercase tracking-wider shadow-sm hover:brightness-105 transition-all"
            >
              Khám Phá Các Chủ Đề Khác
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
