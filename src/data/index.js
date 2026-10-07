import warRemnantsData from './museums/war_remnants.json';
import fineArtsData from './museums/fine_arts.json';
import historyHcmData from './museums/history_hcm.json';
import cityHcmData from './museums/city_hcm.json';

// Quản lý từng bảo tàng độc lập theo file riêng biệt
export const museumDatasets = {
  'chung-tich-chien-tranh': warRemnantsData,
  'my-thuat-viet-nam': fineArtsData,
  'lich-su-thanh-pho-ho-chi-minh': historyHcmData,
  'thanh-pho-ho-chi-minh': cityHcmData,
};

// Danh sách các dataset
const datasetsList = [
  warRemnantsData,
  fineArtsData,
  historyHcmData,
  cityHcmData,
];

// Lấy danh sách tất cả bảo tàng (4 bảo tàng độc lập)
export const getAllMuseums = () => {
  return datasetsList.map(ds => ds.museums[0]).filter(Boolean);
};

// Lấy bảo tàng theo ID hoặc Slug
export const getMuseumByIdOrSlug = (identifier) => {
  if (!identifier) return datasetsList[0].museums[0];
  
  // Kiểm tra direct key
  if (museumDatasets[identifier]) {
    return museumDatasets[identifier].museums[0];
  }
  
  // Tìm qua list
  for (const ds of datasetsList) {
    const m = ds.museums?.find(item => item.id === identifier || item.slug === identifier);
    if (m) return m;
  }
  
  return datasetsList[0].museums[0];
};

// Lấy chuyên đề theo bảo tàng
export const getExhibitionsByMuseum = (museumId) => {
  if (museumDatasets[museumId]) {
    return museumDatasets[museumId].exhibitions || [];
  }
  for (const ds of datasetsList) {
    if (ds.museums?.[0]?.id === museumId || ds.museums?.[0]?.slug === museumId) {
      return ds.exhibitions || [];
    }
  }
  return [];
};

// Lấy hiện vật theo bảo tàng
export const getArtifactsByMuseum = (museumId) => {
  if (museumDatasets[museumId]) {
    return museumDatasets[museumId].artifacts || [];
  }
  for (const ds of datasetsList) {
    if (ds.museums?.[0]?.id === museumId || ds.museums?.[0]?.slug === museumId) {
      return ds.artifacts || [];
    }
  }
  return [];
};

// Lấy vé theo bảo tàng
export const getTicketsByMuseum = (museumId) => {
  if (museumDatasets[museumId]) {
    return museumDatasets[museumId].tickets || [];
  }
  for (const ds of datasetsList) {
    if (ds.museums?.[0]?.id === museumId || ds.museums?.[0]?.slug === museumId) {
      return ds.tickets || [];
    }
  }
  return [];
};

// Lấy tours theo bảo tàng
export const getToursByMuseum = (museumId) => {
  if (museumDatasets[museumId]) {
    return museumDatasets[museumId].tours || [];
  }
  for (const ds of datasetsList) {
    if (ds.museums?.[0]?.id === museumId || ds.museums?.[0]?.slug === museumId) {
      return ds.tours || [];
    }
  }
  return [];
};

// Lấy sự kiện theo bảo tàng
export const getEventsByMuseum = (museumId) => {
  if (museumDatasets[museumId]) {
    return museumDatasets[museumId].events || [];
  }
  for (const ds of datasetsList) {
    if (ds.museums?.[0]?.id === museumId || ds.museums?.[0]?.slug === museumId) {
      return ds.events || [];
    }
  }
  return [];
};

// Lấy tin tức theo bảo tàng
export const getNewsByMuseum = (museumId) => {
  if (museumDatasets[museumId]) {
    return museumDatasets[museumId].news || [];
  }
  for (const ds of datasetsList) {
    if (ds.museums?.[0]?.id === museumId || ds.museums?.[0]?.slug === museumId) {
      return ds.news || [];
    }
  }
  return [];
};

// Lấy đánh giá theo bảo tàng
export const getReviewsByMuseum = (museumId) => {
  if (museumDatasets[museumId]) {
    return museumDatasets[museumId].reviews || [];
  }
  for (const ds of datasetsList) {
    if (ds.museums?.[0]?.id === museumId || ds.museums?.[0]?.slug === museumId) {
      return ds.reviews || [];
    }
  }
  return [];
};

// Lấy toàn bộ hiện vật từ 4 bảo tàng
export const getAllArtifacts = () => {
  return datasetsList.flatMap(ds => ds.artifacts || []);
};

// Lấy toàn bộ sự kiện từ 4 bảo tàng
export const getAllEvents = () => {
  return datasetsList.flatMap(ds => ds.events || []);
};

// Lấy toàn bộ tin tức từ 4 bảo tàng
export const getAllNews = () => {
  return datasetsList.flatMap(ds => ds.news || []);
};

// Lấy toàn bộ tours từ 4 bảo tàng
export const getAllTours = () => {
  return datasetsList.flatMap(ds => ds.tours || []);
};

// Lấy toàn bộ vé từ 4 bảo tàng
export const getAllTickets = () => {
  return datasetsList.flatMap(ds => ds.tickets || []);
};

// Lấy toàn bộ chuyên đề từ 4 bảo tàng
export const getAllExhibitions = () => {
  return datasetsList.flatMap(ds => ds.exhibitions || []);
};

// Fallback tổng hợp tương thích ngược nếu component cần toàn bộ data object
export const aggregatedData = {
  museums: getAllMuseums(),
  tickets: getAllTickets(),
  exhibitions: getAllExhibitions(),
  artifacts: getAllArtifacts(),
  tours: getAllTours(),
  events: getAllEvents(),
  news: getAllNews(),
  reviews: datasetsList.flatMap(ds => ds.reviews || []),
};

export default aggregatedData;
