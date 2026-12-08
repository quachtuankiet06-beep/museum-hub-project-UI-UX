import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import {
  museumDatasets,
  getAllMuseums,
  getMuseumByIdOrSlug,
  getExhibitionsByMuseum as getExhibitionsFromDs,
  getArtifactsByMuseum as getArtifactsFromDs,
  getTicketsByMuseum as getTicketsFromDs,
  getToursByMuseum as getToursFromDs,
  getEventsByMuseum as getEventsFromDs,
  getNewsByMuseum as getNewsFromDs,
  getReviewsByMuseum as getReviewsFromDs,
  getAllArtifacts,
  getAllEvents,
  getAllNews,
  getAllTours,
  getAllTickets,
  getAllExhibitions,
  aggregatedData,
} from '../data/index.js';

const MuseumContext = createContext(null);

export function MuseumProvider({ children }) {
  const STORAGE_KEY = 'museum_favorites_v3';

  // Favorites persisted in localStorage (mặc định luôn là rỗng [])
  const [favorites, setFavorites] = useState(() => {
    try {
      localStorage.removeItem('museum_favs');
      localStorage.removeItem('museum_favorites');
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return Array.isArray(parsed) ? parsed : [];
      }
      return [];
    } catch {
      return [];
    }
  });

  // Active Artifact Detail Modal
  const [selectedArtifact, setSelectedArtifact] = useState(null);

  // Audio Guide Player
  const [audioState, setAudioState] = useState({
    isPlaying: false,
    artifact: null,
    progress: 35,
  });

  // Toast Notification
  const [toast, setToast] = useState(null);

  // Dọn dẹp cưỡng chế dữ liệu demo cũ ngay khi trình duyệt reload hoặc HMR cập nhật
  useEffect(() => {
    try {
      localStorage.removeItem('museum_favs');
      localStorage.removeItem('museum_favorites');
      
      setFavorites(prev => {
        const demoDefaults = ['art-wrm-001', 'art-wrm-016', 'art-hist-001', 'art-hcmc-001'];
        const isDemo = Array.isArray(prev) && (
          prev.length === 4 || 
          prev.some(id => demoDefaults.includes(id))
        );
        if (isDemo) {
          localStorage.setItem(STORAGE_KEY, JSON.stringify([]));
          return [];
        }
        return prev;
      });
    } catch (e) {
      console.error(e);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
    } catch (e) {
      console.error(e);
    }
  }, [favorites]);

  const toggleFavorite = (id) => {
    setFavorites(prev => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter(item => item !== id) : [...prev, id];
      showToast(exists ? 'Đã xóa khỏi danh sách yêu thích' : 'Đã thêm vào bảo vật yêu thích! ❤️');
      return next;
    });
  };

  const showToast = (message, type = 'info') => {
    setToast({ message, type, id: Date.now() });
    setTimeout(() => {
      setToast(null);
    }, 3500);
  };

  const playAudio = (artifact) => {
    setAudioState({
      isPlaying: true,
      artifact: artifact || selectedArtifact,
      progress: 45,
    });
  };

  const toggleAudio = () => {
    setAudioState(prev => ({
      ...prev,
      isPlaying: !prev.isPlaying,
    }));
  };

  const closeAudio = () => {
    setAudioState({
      isPlaying: false,
      artifact: null,
      progress: 0,
    });
  };

  // Helper selectors - Truy xuất trực tiếp từ các file json độc lập của từng bảo tàng
  const getMuseumBySlug = (slug) => {
    return getMuseumByIdOrSlug(slug);
  };

  const getExhibitionsByMuseum = (museumId) => {
    return getExhibitionsFromDs(museumId);
  };

  const getArtifactsByExhibition = (exhibitionId) => {
    const allArts = getAllArtifacts();
    return allArts.filter(a => a.exhibitionId === exhibitionId);
  };

  const getArtifactsByMuseum = (museumId) => {
    return getArtifactsFromDs(museumId);
  };

  const getToursByMuseum = (museumId) => {
    return getToursFromDs(museumId);
  };

  const getTicketsByMuseum = (museumId) => {
    return getTicketsFromDs(museumId);
  };

  const getEventsByMuseum = (museumId) => {
    return getEventsFromDs(museumId);
  };

  const getNewsByMuseum = (museumId) => {
    return getNewsFromDs(museumId);
  };

  const getReviewsByMuseum = (museumId) => {
    return getReviewsFromDs(museumId);
  };

  const museums = useMemo(() => getAllMuseums(), []);
  const artifacts = useMemo(() => getAllArtifacts(), []);
  const exhibitions = useMemo(() => getAllExhibitions(), []);
  const tickets = useMemo(() => getAllTickets(), []);
  const tours = useMemo(() => getAllTours(), []);
  const events = useMemo(() => getAllEvents(), []);
  const news = useMemo(() => getAllNews(), []);
  const reviews = useMemo(() => aggregatedData.reviews || [], []);
  const lessons = useMemo(() => aggregatedData.lessons || [], []);
  const quizzes = useMemo(() => aggregatedData.quizzes || [], []);
  const historicalPeriods = useMemo(() => aggregatedData.historical_periods || [], []);
  const teamMembers = useMemo(() => aggregatedData.team_members || [], []);
  const faqs = useMemo(() => aggregatedData.faq || [], []);

  return (
    <MuseumContext.Provider value={{
      data: aggregatedData,
      museumDatasets, // Cho phép truy cập trực tiếp file dataset từng bảo tàng khi cần
      museums,
      tickets,
      exhibitions,
      artifacts,
      tours,
      events,
      reviews,
      lessons,
      quizzes,
      news,
      historicalPeriods,
      teamMembers,
      faqs,
      favorites,
      toggleFavorite,
      selectedArtifact,
      setSelectedArtifact,
      audioState,
      playAudio,
      toggleAudio,
      closeAudio,
      toast,
      showToast,
      // Selectors trực tiếp
      getMuseumBySlug,
      getExhibitionsByMuseum,
      getArtifactsByExhibition,
      getArtifactsByMuseum,
      getToursByMuseum,
      getTicketsByMuseum,
      getEventsByMuseum,
      getNewsByMuseum,
      getReviewsByMuseum,
    }}>
      {children}
    </MuseumContext.Provider>
  );
}

export function useMuseum() {
  const ctx = useContext(MuseumContext);
  if (!ctx) throw new Error('useMuseum must be used within MuseumProvider');
  return ctx;
}
