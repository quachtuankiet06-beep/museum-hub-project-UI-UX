/**
 * Tiện ích xử lý dữ liệu và phân loại niên đại cho Module Trục Thời Gian (Master History Timeline)
 * Đặc tả kỹ thuật: docs/timeline_module_specification.md
 */

export const MASTER_ERAS = [
  {
    id: 'era-prehistoric',
    order: 1,
    name: 'Khởi Nguyên & Văn Minh Cổ',
    nameEn: 'Prehistoric Dawn & Ancient Civilizations',
    timeRange: '500.000 TCN – Thế kỷ X',
    startYearNumeric: -500000,
    endYearNumeric: 938,
    badgeColor: 'bg-amber-500/10 text-amber-700 border-amber-400',
    ringColor: '#d97706',
    summary: 'Dấu tích cư trú đầu tiên của người vượn cổ tại hang Thẩm Khuyên, Núi Đọ đến thời đại kim khí rực rỡ với văn hóa đúc đồng Đông Sơn ở phương Bắc, văn hóa mộ chum Sa Huỳnh miền Trung và vương quốc cổ Óc Eo - Phù Nam sông nước trù phú ở Nam Bộ.',
    quote: '"Từ thuở hồng hoang dựng nước, hồn thiêng sông núi đã kết tinh trong từng nhịp trống đồng."',
  },
  {
    id: 'era-feudal',
    order: 2,
    name: 'Nghìn Năm Phong Kiến Đại Việt',
    nameEn: 'The Millennium of Feudal Dynasties',
    timeRange: 'Thế kỷ XI – Thế kỷ XVIII',
    startYearNumeric: 1009,
    endYearNumeric: 1802,
    badgeColor: 'bg-emerald-500/10 text-emerald-700 border-emerald-400',
    ringColor: '#059669',
    summary: 'Kỷ nguyên thái bình thịnh trị qua các triều đại Lý, Trần, Hậu Lê, Mạc và Tây Sơn. Nền văn hóa Đại Việt nở rộ với hào khí Đông A ba lần thắng Nguyên - Mông, nghệ thuật điêu khắc Phật giáo kinh điển (Tượng Phật Quan Âm nghìn mắt nghìn tay), đỉnh cao gốm hoa nâu và kiến trúc đình chùa truyền thống.',
    quote: '"Nam quốc sơn hà Nam đế cư – Hào khí nghìn năm định đô Thăng Long."',
  },
  {
    id: 'era-colonial',
    order: 3,
    name: 'Đô Thị Sài Gòn & Giao Thoa Văn Hóa',
    nameEn: 'Saigon Urban Dawn & Cultural Confluence',
    timeRange: 'Đầu Thế kỷ XIX – 1945',
    startYearNumeric: 1802,
    endYearNumeric: 1945,
    badgeColor: 'bg-orange-500/10 text-orange-700 border-orange-400',
    ringColor: '#ea580c',
    summary: 'Quá trình xác lập chủ quyền triều Nguyễn, khai khẩn thương cảng Bến Nghé - Sài Gòn - Gia Định và diện mạo đô thị thời Pháp thuộc. Giai đoạn đánh dấu sự thăng hoa của nền Mỹ thuật Đông Dương hiện đại với những kiệt tác tranh sơn dầu, sơn mài và lụa vô giá của các danh họa tiên phong.',
    quote: '"Bến Nghé cá lội tung tăng – Cửa ngõ giao lưu văn hóa và mỹ thuật cận đại phương Nam."',
  },
  {
    id: 'era-resistance',
    order: 4,
    name: 'Bão Táp Kháng Chiến & Thống Nhất',
    nameEn: 'Storms of Resistance & National Reunification',
    timeRange: '1945 – 1975',
    startYearNumeric: 1945,
    endYearNumeric: 1975,
    badgeColor: 'bg-sky-500/10 text-[#1C2024] border-sky-400',
    ringColor: '#1C2024',
    summary: 'Trang sử bi tráng và kiên cường của hai cuộc kháng chiến chống thực dân Pháp và đế quốc Mỹ. Nơi lưu giữ những chứng tích khốc liệt của chiến tranh (chất độc da cam, nhà tù Côn Đảo, vũ khí tối tân M48, A-37) song hành cùng ý chí bất khuất của Đội quân tóc dài, phong trào phản chiến quốc tế và khúc khải hoàn Mùa Xuân 1975.',
    quote: '"Không có gì quý hơn độc lập tự do – Bài học vô giá về cái giá của chiến tranh và khát vọng hòa bình."',
  },
  {
    id: 'era-contemporary',
    order: 5,
    name: 'Tái Thiết Đất Nước & Hội Nhập',
    nameEn: 'Post-War Reconstruction & Global Integration',
    timeRange: '1975 – Nay',
    startYearNumeric: 1975,
    endYearNumeric: 2026,
    badgeColor: 'bg-indigo-500/10 text-indigo-700 border-indigo-400',
    ringColor: '#4f46e5',
    summary: 'Hành trình hàn gắn vết thương chiến tranh, công cuộc Đổi mới và vươn mình của Thành phố Hồ Chí Minh cùng cả nước. Sự phát triển đa dạng của mỹ thuật đương đại, tôn vinh phẩm chất người phụ nữ trong thời kỳ hội nhập và bảo tồn di sản văn hóa trường tồn.',
    quote: '"Khép lại quá khứ, hướng tới tương lai – Gìn giữ ký ức lịch sử để xây đắp hòa bình bền vững."',
  },
];

/**
 * Cấu hình thương hiệu nhận diện màu sắc cho 4 bảo tàng
 */
export const MUSEUM_CONFIGS = {
  'chung-tich-chien-tranh': {
    name: 'Bảo tàng Chứng tích Chiến tranh',
    shortName: 'Chứng tích Chiến tranh',
    slug: 'chung-tich-chien-tranh',
    badgeColor: 'bg-[#EFECE6] text-[#1C2024] border-[#1C2024]/30',
    tagColor: 'bg-[#1C2024] text-white',
    dotColor: '#1C2024',
    icon: '🛡️',
  },
  'my-thuat-viet-nam': {
    name: 'Bảo tàng Mỹ thuật Việt Nam',
    shortName: 'Mỹ thuật Việt Nam',
    slug: 'my-thuat-viet-nam',
    badgeColor: 'bg-amber-50 text-amber-800 border-amber-300',
    tagColor: 'bg-amber-600 text-white',
    dotColor: '#d97706',
    icon: '🎨',
  },
  'bao-tang-ho-chi-minh': {
    name: 'Bảo tàng Hồ Chí Minh & Lịch sử TP.HCM',
    shortName: 'Lịch sử & Hồ Chí Minh',
    slug: 'bao-tang-ho-chi-minh',
    badgeColor: 'bg-red-50 text-red-800 border-red-300',
    tagColor: 'bg-red-700 text-white',
    dotColor: '#b91c1c',
    icon: '🏛️',
  },
  'phu-nu-nam-bo': {
    name: 'Bảo tàng Phụ nữ Nam Bộ',
    shortName: 'Phụ nữ Nam Bộ',
    slug: 'phu-nu-nam-bo',
    badgeColor: 'bg-pink-50 text-[#A50064] border-pink-300',
    tagColor: 'bg-[#A50064] text-white',
    dotColor: '#A50064',
    icon: '🌸',
  },
};

/**
 * Hàm ước lượng năm số học từ chuỗi period văn bản để sắp xếp tăng dần
 */
export function parseApproxYear(periodStr, name = '') {
  if (!periodStr) return 1950;
  const p = (periodStr + ' ' + name).toLowerCase();

  // 1. Nhận diện các năm có 4 chữ số cụ thể
  const yearMatch = p.match(/\b(1[0-9]{3}|20[0-2][0-9])\b/);
  if (yearMatch) {
    return parseInt(yearMatch[1], 10);
  }

  // 2. Nhận diện thế kỷ số La Mã hoặc Ả Rập
  if (p.includes('thế kỷ xix') || p.includes('thế kỷ 19')) {
    return p.includes('cuối') ? 1885 : 1840;
  }
  if (p.includes('đầu thế kỷ xx')) return 1910;
  if (p.includes('thế kỷ xx') || p.includes('thế kỷ 20')) return 1950;
  if (p.includes('thế kỷ xviii') || p.includes('thế kỷ 18')) return 1750;
  if (p.includes('thế kỷ xvii') || p.includes('thế kỷ 17')) return 1650;
  if (p.includes('thế kỷ xi') || p.includes('thế kỷ 11')) return 1150;
  if (p.includes('thế kỷ ix') || p.includes('thế kỷ 9')) return 850;
  if (p.includes('thế kỷ viii') || p.includes('thế kỷ 8')) return 750;
  if (p.includes('thế kỷ iv') || p.includes('thế kỷ 4')) return 450;

  // 3. Tiền sử / Cách ngày nay
  if (p.includes('cách ngày nay')) {
    const numMatch = p.match(/(\d+)/);
    if (numMatch) {
      return 2000 - parseInt(numMatch[1], 10); // VD: 2000 - 2500 = -500 TCN
    }
    return -500;
  }

  if (p.includes('tcn')) return -300;
  if (p.includes('đông sơn')) return -200;

  return 1960;
}

/**
 * Thuật toán phân loại hiện vật vào 1 trong 5 kỷ nguyên chính
 */
export function classifyEra(artifact) {
  const period = (artifact.period || '').toLowerCase();
  const name = (artifact.name || '').toLowerCase();
  const desc = (artifact.description || '').toLowerCase();
  const combined = `${period} ${name} ${desc}`;

  // Kỷ nguyên 1: Tiền sử & Văn minh Đông Sơn - Óc Eo cổ
  if (
    combined.includes('đông sơn') ||
    combined.includes('tiền sử') ||
    combined.includes('cách ngày nay') ||
    combined.includes('tcn') ||
    combined.includes('kim khí') ||
    combined.includes('sa huỳnh') ||
    combined.includes('đồ đá') ||
    (combined.includes('óc eo') && !combined.includes('kháng chiến'))
  ) {
    return 'era-prehistoric';
  }

  // Kỷ nguyên 2: Phong kiến Đại Việt (TK XI - XVIII hoặc cổ vật Lý Trần Lê Mạc)
  if (
    combined.includes('thế kỷ iv') ||
    combined.includes('thế kỷ vi') ||
    combined.includes('thế kỷ viii') ||
    combined.includes('thế kỷ ix') ||
    combined.includes('thế kỷ xi') ||
    combined.includes('thế kỷ 17') ||
    combined.includes('thế kỷ xvii') ||
    combined.includes('thế kỷ xviii') ||
    combined.includes('1656') ||
    combined.includes('thời lý') ||
    combined.includes('thời trần') ||
    combined.includes('thời lê') ||
    combined.includes('thời mạc') ||
    combined.includes('bảo vật quốc gia thời')
  ) {
    return 'era-feudal';
  }

  // Kỷ nguyên 3: Cận đại & Đầu TK XX (Triều Nguyễn, Đô thị Sài Gòn, Mỹ thuật Đông Dương)
  if (
    combined.includes('thế kỷ xix') ||
    combined.includes('thế kỷ 19') ||
    combined.includes('đầu thế kỷ xx') ||
    combined.includes('cuối thế kỷ xix') ||
    combined.includes('1940') ||
    combined.includes('1943') ||
    combined.includes('1944') ||
    combined.includes('mỹ thuật đông dương') ||
    combined.includes('triều nguyễn') ||
    combined.includes('vua gia long') ||
    combined.includes('vua minh mạng')
  ) {
    return 'era-colonial';
  }

  // Kỷ nguyên 4: Bão táp Kháng chiến 1945 - 1975
  if (
    combined.includes('1945') ||
    combined.includes('1954') ||
    combined.includes('1956') ||
    combined.includes('1959') ||
    combined.includes('1960') ||
    combined.includes('1961') ||
    combined.includes('1965') ||
    combined.includes('1967') ||
    combined.includes('1968') ||
    combined.includes('1969') ||
    combined.includes('1970') ||
    combined.includes('1971') ||
    combined.includes('1972') ||
    combined.includes('1973') ||
    combined.includes('1975') ||
    combined.includes('kháng chiến') ||
    combined.includes('chiến tranh') ||
    combined.includes('chất độc da cam') ||
    combined.includes('chuồng cọp') ||
    combined.includes('đội quân tóc dài') ||
    combined.includes('m48') ||
    combined.includes('a-37') ||
    combined.includes('uh-1')
  ) {
    return 'era-resistance';
  }

  // Kỷ nguyên 5: Tái thiết & Đương đại sau 1975
  return 'era-contemporary';
}

/**
 * Đóng gói và làm giàu toàn bộ dữ liệu 50 hiện vật với thông tin bảo tàng và kỷ nguyên
 */
export function enrichTimelineArtifacts(artifacts = [], museums = [], exhibitions = []) {
  const museumMap = new Map((museums || []).map(m => [m.id, m]));
  const exhibitionMap = new Map((exhibitions || []).map(e => [e.id, e]));

  return (artifacts || []).map(artifact => {
    const eraId = classifyEra(artifact);
    const era = MASTER_ERAS.find(e => e.id === eraId) || MASTER_ERAS[0];
    const museum = museumMap.get(artifact.museumId);
    const exhibition = exhibitionMap.get(artifact.exhibitionId);
    const config = MUSEUM_CONFIGS[artifact.museumId] || {
      name: museum?.name || 'Bảo tàng Việt Nam',
      shortName: 'Bảo tàng',
      badgeColor: 'bg-slate-100 text-slate-800 border-slate-300',
      tagColor: 'bg-slate-700 text-white',
      dotColor: '#475569',
      icon: '🏛️',
    };

    const approxYear = parseApproxYear(artifact.period, artifact.name);

    return {
      ...artifact,
      eraId,
      eraName: era.name,
      eraTimeRange: era.timeRange,
      approxYear,
      museumName: config.name,
      museumShortName: config.shortName,
      museumSlug: museum?.slug || artifact.museumId,
      museumBadgeColor: config.badgeColor,
      museumTagColor: config.tagColor,
      museumDotColor: config.dotColor,
      museumIcon: config.icon,
      exhibitionName: exhibition?.name || 'Gian trưng bày tiêu biểu',
      exhibitionRoom: exhibition?.locationRoom || '',
    };
  });
}
