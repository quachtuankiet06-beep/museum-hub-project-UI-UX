/**
 * Explore Page (v2) Data Module
 * Clean, verified data structures adhering strictly to user guidelines
 */

// 1. DỮ LIỆU 4 BẢO TÀNG TRỌNG ĐIỂM (Khớp 100% cơ sở dữ liệu hệ thống)
export const EXPLORE_MUSEUMS = [
  {
    id: 'chung-tich-chien-tranh',
    slug: 'chung-tich-chien-tranh',
    name: 'Bảo tàng Chứng tích Chiến tranh',
    nameEn: 'War Remnants Museum',
    city: 'TP. Hồ Chí Minh',
    region: 'south', // 'north' | 'central' | 'south'
    regionLabel: 'Miền Nam',
    regionLabelEn: 'Southern Vietnam',
    address: 'Số 28 Võ Văn Tần, Phường Võ Thị Sáu, Quận 3, TP. Hồ Chí Minh',
    coverImage: 'https://baotangchungtichchientranh.vn/uploads/DSC_09608_f9ce62badf.jpg',
    totalArtifacts: 20000,
    coordinates: { lat: 10.77951, lng: 106.68952 },
    ongoingEvents: 2,
    hasArtifactsInDb: true,
    highlight: 'Khu vũ khí hạng nặng ngoài trời, Chuồng Cọp Côn Đảo, tư liệu phóng viên chiến trường quốc tế.',
    highlightEn: 'Outdoor heavy military equipment, Con Dao Tiger Cages, international war correspondents gallery.',
  },
  {
    id: 'my-thuat-viet-nam',
    slug: 'my-thuat-viet-nam',
    name: 'Bảo tàng Mỹ thuật Việt Nam',
    nameEn: 'Vietnam National Fine Arts Museum',
    city: 'Hà Nội',
    region: 'north',
    regionLabel: 'Miền Bắc',
    regionLabelEn: 'Northern Vietnam',
    address: 'Số 66 Nguyễn Thái Học, Phường Điện Biên, Quận Ba Đình, Hà Nội',
    coverImage: 'https://vnfam.vn/static/media/banner-web1-en.4e6e4ae9.jpg?auto=format&fit=crop&w=1920&q=80',
    totalArtifacts: 20000,
    coordinates: { lat: 21.0315, lng: 105.8361 },
    ongoingEvents: 2,
    hasArtifactsInDb: true,
    highlight: '9 Bảo vật Quốc gia vô giá, kiệt tác sơn mài, tranh Em Thúy và mỹ thuật Đông Dương.',
    highlightEn: '9 National Treasures, lacquer masterpieces, Little Thuy painting and Indochine fine arts.',
  },
  {
    id: 'lich-su-thanh-pho-ho-chi-minh',
    slug: 'lich-su-thanh-pho-ho-chi-minh',
    name: 'Bảo tàng Lịch sử Thành phố Hồ Chí Minh',
    nameEn: 'Ho Chi Minh City Museum of History',
    city: 'TP. Hồ Chí Minh',
    region: 'south',
    regionLabel: 'Miền Nam',
    regionLabelEn: 'Southern Vietnam',
    address: 'Số 2 Nguyễn Bỉnh Khiêm, Phường Bến Nghé, Quận 1, TP. Hồ Chí Minh',
    coverImage: 'https://static.vinwonders.com/production/lich-su-bao-tang-lich-su-tphcm.jpg',
    totalArtifacts: 40000,
    coordinates: { lat: 10.7878, lng: 106.705 },
    ongoingEvents: 1,
    hasArtifactsInDb: true,
    highlight: 'Kiến trúc Đông Dương tháp bát giác, 12 Bảo vật Quốc gia, văn hóa Đông Sơn, Óc Eo, Champa.',
    highlightEn: 'Indochinese octagonal tower, 12 National Treasures, Dong Son, Oc Eo, and Champa cultures.',
  },
  {
    id: 'thanh-pho-ho-chi-minh',
    slug: 'thanh-pho-ho-chi-minh',
    name: 'Bảo tàng Thành phố Hồ Chí Minh',
    nameEn: 'Ho Chi Minh City Museum',
    city: 'TP. Hồ Chí Minh',
    region: 'south',
    regionLabel: 'Miền Nam',
    regionLabelEn: 'Southern Vietnam',
    address: 'Số 65 Lý Tự Trọng, Phường Bến Nghé, Quận 1, TP. Hồ Chí Minh',
    coverImage: 'https://statics.vinpearl.com/bao-tang-thanh-pho-ho-chi-minh-2_1679668947.jpg',
    totalArtifacts: 25000,
    coordinates: { lat: 10.7769, lng: 106.7009 },
    ongoingEvents: 1,
    hasArtifactsInDb: true,
    highlight: 'Di tích kiến trúc nghệ thuật Dinh Thống đốc Nam Kỳ, ký ức Sài Gòn xưa và hầm bí mật Dinh Gia Long.',
    highlightEn: 'Former Governor Palace heritage architecture, Old Saigon memories and secret tunnels.',
  },
];

// 2. DỮ LIỆU 5 SLIDES HIỆN VẬT TIÊU BIỂU (1 Bảo vật Quốc gia + 4 Hiện vật đặc trưng của 4 bảo tàng)
export const EXPLORE_EVENTS = [
  {
    id: 'slat-masterpiece-01',
    type: 'masterpiece',
    tag: 'Bảo vật Quốc gia',
    tagEn: 'National Masterpiece',
    title: "Bảo Vật: Tranh 'Em Thúy'",
    titleEn: "Masterpiece: 'Little Thuy' Painting",
    subtitle: 'Bảo vật Quốc gia • Danh họa Trần Văn Cẩn (1943)',
    subtitleEn: 'National Treasure • Master Tran Van Can (1943)',
    quote: '“Đôi mắt mở to trong trẻo, ngơ ngác nhưng thăm thẳm nét u hoài của cả một thế hệ người Việt trước ngưỡng cửa lịch sử.”',
    quoteAuthor: 'Hội đồng Di sản Văn hóa Quốc gia',
    museumId: 'my-thuat-viet-nam',
    museumName: 'Bảo tàng Mỹ thuật Việt Nam',
    museumCode: 'VNFAM',
    location: '66 Nguyễn Thái Học, Ba Đình, Hà Nội',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRq7awuzKjGdWR-addZQfNHJjdPvWXzEGy6iFGqP8fCvQ&s=10?auto=format&fit=crop&w=1600&q=85',
    blurb: 'Đỉnh cao của nghệ thuật tranh chân dung hiện thực Việt Nam. Bức họa lột tả vẻ đẹp thuần khiết của người cháu gái 8 tuổi giữa những biến chuyển thời đại.',
    blurbEn: 'The pinnacle of Vietnamese realistic portraiture, capturing the pure innocence of an 8-year-old girl amidst epochal transformations.',
    actionType: 'open_artifact',
    actionPayload: 'art-vnfam-003',
    ctaText: 'Chiêm ngưỡng bảo vật',
    ctaTextEn: 'View Masterpiece',
    secondaryCtaText: 'Xem thêm từ bảo tàng này',
    secondaryCtaTextEn: 'More from this museum',
  },
  {
    id: 'slat-artifact-wrm-02',
    type: 'artifact',
    tag: 'Hiện vật Tiêu biểu',
    tagEn: 'Signature Artifact',
    title: 'Chiến Xa M48 Patton',
    titleEn: 'M48 Patton Medium Battle Tank',
    subtitle: 'Khí tài Chiến trường • Bảo tàng Chứng tích Chiến tranh',
    subtitleEn: 'Military Equipment • War Remnants Museum',
    quote: '“Biểu tượng thép của chiến trường xưa, nay đứng trang nghiêm như một lời nhắc nhở thế hệ hôm nay về giá trị vô giá của hòa bình.”',
    quoteAuthor: 'Tư liệu Lịch sử Quân sự',
    museumId: 'chung-tich-chien-tranh',
    museumName: 'Bảo tàng Chứng tích Chiến tranh',
    museumCode: 'WRM',
    location: '28 Võ Văn Tần, Quận 3, TP.HCM',
    image: 'https://baotangchungtichchientranh.vn/uploads/02a_Xe_tang_M48_b546f5e2ab.jpg',
    blurb: 'Chiến xa hạng trung trang bị pháo nòng 90mm thu giữ sau năm 1975, chứng tích hào hùng ghi dấu ngày đất nước toàn thắng và non sông liền một dải.',
    blurbEn: 'A 90mm main battle tank captured after 1975, standing as historic testimony to the final victory and national reunification.',
    actionType: 'open_artifact',
    actionPayload: 'art-wrm-001',
    ctaText: 'Xem hiện vật',
    ctaTextEn: 'View Artifact',
    secondaryCtaText: 'Xem thêm từ bảo tàng này',
    secondaryCtaTextEn: 'More from this museum',
  },
  {
    id: 'slat-artifact-hist-03',
    type: 'artifact',
    tag: 'Bảo vật Quốc gia',
    tagEn: 'National Treasure',
    title: 'Tượng Phật Đồng Dương',
    titleEn: 'Dong Duong Buddha Statue',
    subtitle: 'Văn hóa Champa (Thế kỷ VIII – IX) • Bảo tàng Lịch sử TP.HCM',
    subtitleEn: 'Champa Civilization • HCMC History Museum',
    quote: '“Nét chạm khắc từ bi mang đậm triết lý Phật giáo Nguyên thủy, biểu trưng cho thời kỳ rực rỡ của điêu khắc Champa cổ đại.”',
    quoteAuthor: 'Hội đồng Giám định Cổ vật',
    museumId: 'lich-su-thanh-pho-ho-chi-minh',
    museumName: 'Bảo tàng Lịch sử TP. Hồ Chí Minh',
    museumCode: 'HCMHIST',
    location: 'Số 2 Nguyễn Bỉnh Khiêm, Quận 1, TP.HCM',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9y-npPKf_tM_7BEr2zTnjkRpqYEF2Vnl9AC15r6NvhQ&s=10',
    blurb: 'Kiệt tác điêu khắc sa thạch nguyên khối thể hiện phong cách nghệ thuật Phật giáo Champa Đồng Dương đỉnh cao, được xếp hạng Bảo vật Quốc gia.',
    blurbEn: 'Masterpiece sandstone sculpture exemplifying the pinnacle of Buddhist Champa art, certified as a National Treasure of Vietnam.',
    actionType: 'open_artifact',
    actionPayload: 'art-hist-001',
    ctaText: 'Xem hiện vật',
    ctaTextEn: 'View Artifact',
    secondaryCtaText: 'Xem thêm từ bảo tàng này',
    secondaryCtaTextEn: 'More from this museum',
  },
  {
    id: 'slat-artifact-vnfam-04',
    type: 'artifact',
    tag: 'Bảo vật Quốc gia',
    tagEn: 'National Treasure',
    title: 'Tượng Phật Bà Quan Âm Nghìn Mắt Nghìn Tay',
    titleEn: 'Avalokiteshvara Bodhisattva Statue (1656)',
    subtitle: 'Nghệ thuật thế kỷ XVII • Bảo tàng Mỹ thuật Việt Nam',
    subtitleEn: '17th-century masterpiece • Vietnam Fine Arts Museum',
    quote: '“Tuyệt đỉnh điêu khắc gỗ cổ truyền Đại Việt, nơi lòng từ bi vô tận được hữu hình hóa qua từng cánh tay và mắt nhìn thấu nhân gian.”',
    quoteAuthor: 'Nhà nghiên cứu Di sản GS. Trần Lâm Biền',
    museumId: 'my-thuat-viet-nam',
    museumName: 'Bảo tàng Mỹ thuật Việt Nam',
    museumCode: 'VNFAM',
    location: '66 Nguyễn Thái Học, Ba Đình, Hà Nội',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxcYv_BlXF2JEYhtTKy3GTdpX_qRo72S8r9TWZEM8YLQ&s=10?auto=format&fit=crop&w=800&q=80',
    blurb: 'Pho tượng gỗ phủ sơn son thếp vàng thế kỷ XVII, đỉnh cao di sản tâm linh và bàn tay tài hoa của nghệ nhân thời Lê Trung Hưng.',
    blurbEn: 'A 1656 gilded lacquer wooden sculpture representing the utmost perfection of traditional Vietnamese Buddhist sculpture.',
    actionType: 'open_artifact',
    actionPayload: 'art-vnfam-001',
    ctaText: 'Xem hiện vật',
    ctaTextEn: 'View Artifact',
    secondaryCtaText: 'Xem thêm từ bảo tàng này',
    secondaryCtaTextEn: 'More from this museum',
  },
  {
    id: 'slat-artifact-city-05',
    type: 'artifact',
    tag: 'Hiện vật Tiêu biểu',
    tagEn: 'Signature Artifact',
    title: 'Ấn Tín Chúa Nguyễn Trên Đất Gia Định',
    titleEn: 'Seal of the Nguyen Lords in Gia Dinh',
    subtitle: 'Thế kỷ XVIII • Bảo tàng TP. Hồ Chí Minh',
    subtitleEn: '18th Century • Ho Chi Minh City Museum',
    quote: '“Dấu ấn cổ quý giá khắc họa những ngày đầu tiên mở cõi, xác lập vị thế đô thị sầm uất phương Nam bên dòng sông Sài Gòn.”',
    quoteAuthor: 'Viện Nghiên cứu Đô thị Nam Bộ',
    museumId: 'thanh-pho-ho-chi-minh',
    museumName: 'Bảo tàng Thành phố Hồ Chí Minh',
    museumCode: 'HCMC',
    location: 'Số 65 Lý Tự Trọng, Quận 1, TP.HCM',
    image: 'https://media-cdn-v2.laodong.vn/Storage/NewsPortal/2022/10/22/1108135/BV-1.jpg',
    blurb: 'Di vật bằng đồng thau thời các chúa Nguyễn, minh chứng sống động cho tiến trình khai hoang mở cõi và kiến tạo lịch sử hơn 300 năm Sài Gòn – TP.HCM.',
    blurbEn: 'Bronze seal of the Nguyen Lords, witnessing the 300-year reclamation and thriving urbanization of Saigon – Ho Chi Minh City.',
    actionType: 'open_artifact',
    actionPayload: 'art-hcmc-001',
    ctaText: 'Xem hiện vật',
    ctaTextEn: 'View Artifact',
    secondaryCtaText: 'Xem thêm từ bảo tàng này',
    secondaryCtaTextEn: 'More from this museum',
  },
];

// 3. CHUẨN HÓA 7 NHÓM CHẤT LIỆU (Material Groups with Round Color/Texture Swatches)
export const MATERIAL_GROUPS = [
  {
    id: 'metal',
    label: 'Kim loại & Hợp kim',
    labelEn: 'Metal & Alloys',
    swatchColor: 'from-amber-600 to-yellow-500',
    borderColor: '#D97706',
    pattern: 'radial-gradient(circle, #D97706 0%, #78350F 100%)',
    materialsIncluded: [
      'Hợp kim đồng thau', 'Đồng thau', 'Vàng', 'Bạc', 'Kim loại',
      'Kim loại mạ vàng', 'Kim loại tráng men', 'Kim loại sơn phủ màu',
      'Thép hợp kim bọc giáp đúc nguyên khối', 'Hợp kim nhôm hàng không và vật liệu chịu lực cao',
      'Hợp kim duralumin và composite chịu lực', 'Vỏ thép chứa hỗn hợp thuốc nổ GSX lỏng đặc biệt',
      'Thép và bình chứa khí hóa lỏng propane', 'Khung hợp kim thép sơn xanh xám, phím cơ học',
      'Thép mạ sơn vạch màu cam nhận diện', 'Hợp kim thép đúc siêu cứng', 'Hợp kim tráng men'
    ],
  },
  {
    id: 'wood',
    label: 'Gỗ & Sơn son',
    labelEn: 'Wood & Gilded Lacquer',
    swatchColor: 'from-amber-900 to-amber-700',
    borderColor: '#78350F',
    pattern: 'linear-gradient(135deg, #78350F 0%, #451a03 100%)',
    materialsIncluded: [
      'Gỗ phủ sơn son thếp vàng', 'Gỗ lim', 'Gỗ và composite',
      'Khung gỗ lim, lưỡi dao thép tôi sắc bén, ròng rọc kim loại, giỏ mây chứa thi thể',
      'Lá gồi, khung tre'
    ],
  },
  {
    id: 'lacquer_oil',
    label: 'Sơn mài & Sơn dầu',
    labelEn: 'Lacquer & Oil on Canvas',
    swatchColor: 'from-red-950 to-red-700',
    borderColor: '#991B1B',
    pattern: 'radial-gradient(circle, #991B1B 0%, #450a0a 100%)',
    materialsIncluded: [
      'Sơn mài truyền thống', 'Sơn dầu trên toan', 'Sơn dầu trên phiến vỏ cây tự nhiên'
    ],
  },
  {
    id: 'stone',
    label: 'Đá & Sa thạch',
    labelEn: 'Stone & Sandstone',
    swatchColor: 'from-stone-500 to-stone-400',
    borderColor: '#78716C',
    pattern: 'linear-gradient(135deg, #78716C 0%, #292524 100%)',
    materialsIncluded: [
      'Đá sa thạch', 'Đá', 'Bê tông cốt thép, thanh sắt đặc và dây thép gai'
    ],
  },
  {
    id: 'ceramic',
    label: 'Gốm & Sứ men',
    labelEn: 'Ceramic & Glazed Porcelain',
    swatchColor: 'from-teal-600 to-emerald-400',
    borderColor: '#0D9488',
    pattern: 'radial-gradient(circle, #0D9488 0%, #134e4a 100%)',
    materialsIncluded: [
      'Gốm men ngọc', 'Sứ men trắng hoa lam'
    ],
  },
  {
    id: 'textile',
    label: 'Vải, Lụa & Thổ cẩm',
    labelEn: 'Silk & Handwoven Textiles',
    swatchColor: 'from-amber-400 to-rose-400',
    borderColor: '#F59E0B',
    pattern: 'linear-gradient(135deg, #F59E0B 0%, #e11d48 100%)',
    materialsIncluded: [
      'Lụa truyền thống nhuộm màu nước', 'Vải dệt thủ công, thổ cẩm',
      'Vải cotton nhuộm', 'Vải cotton đen', 'Vải trắng', 'Lụa tơ tằm, thêu tay',
      'Vải dệt trắng đen, huy hiệu kim loại Hải quân Hoa Kỳ', 'Vải dù, chỉ thêu màu'
    ],
  },
  {
    id: 'paper_docs',
    label: 'Giấy, Ảnh & Tư liệu',
    labelEn: 'Paper & Archives',
    swatchColor: 'from-stone-300 to-amber-100',
    borderColor: '#A8A29E',
    pattern: 'linear-gradient(135deg, #e7e5e4 0%, #a8a29e 100%)',
    materialsIncluded: [
      'Giấy điệp, màu tự nhiên in ván gỗ', 'Giấy in', 'Giấy in màu',
      'Giấy pơ-luya mỏng, mực bút mực', 'Ảnh tư liệu phóng lớn từ phim đen trắng và màu',
      'Ảnh in tư liệu đen trắng phóng lớn', 'Acrylic và LED', 'Kim loại và nhựa'
    ],
  },
];

// Helper phân nhóm chất liệu cho hiện vật
export const getMaterialGroupOfArtifact = (artifact) => {
  if (!artifact?.material) return 'paper_docs';
  const mat = artifact.material.trim();
  for (const group of MATERIAL_GROUPS) {
    if (group.materialsIncluded.some(item => mat.toLowerCase().includes(item.toLowerCase()) || item.toLowerCase().includes(mat.toLowerCase()))) {
      return group.id;
    }
  }
  return 'paper_docs'; // Fallback an toàn
};

// 4. CHUẨN HÓA 5 KHOẢNG THỜI KỲ (Typographic Tiles - Phủ 100% hiện vật)
export const PERIOD_GROUPS = [
  {
    id: 'prehistoric_ancient',
    code: 'I',
    bigTypography: '~ 2500 BP – TK X',
    title: 'Tiền sử – Sơ sử & Vương triều cổ',
    titleEn: 'Prehistoric & Early Civilizations',
    subtitle: 'Đông Sơn, Sa Huỳnh, Óc Eo & Champa',
    subtitleEn: 'Dong Son, Sa Huynh, Oc Eo & Champa',
    matchFn: (periodStr) => {
      const p = (periodStr || '').toLowerCase();
      return p.includes('2500') || p.includes('iv – vi') || p.includes('viii – ix') || p.includes('ix – x');
    },
  },
  {
    id: 'dynastic_feudal',
    code: 'II',
    bigTypography: 'TK XI – XIX',
    title: 'Kỷ nguyên Đại Việt & Phong kiến',
    titleEn: 'Imperial Dai Viet Dynasties',
    subtitle: 'Lý, Trần, Lê, Mạc, Tây Sơn, Nguyễn',
    subtitleEn: 'Ly, Tran, Le, Mac, Tay Son, Nguyen',
    matchFn: (periodStr) => {
      const p = (periodStr || '').toLowerCase();
      return p.includes('xi – xiv') || p.includes('1656') || p.includes('thế kỷ 17') || p.includes('thế kỷ xviii') || p.includes('thế kỷ xix') || p.includes('cuối thế kỷ xix');
    },
  },
  {
    id: 'indochine_dawn',
    code: 'III',
    bigTypography: '1900 – 1945',
    title: 'Mỹ thuật Đông Dương & Đổi thay',
    titleEn: 'Indochine Art & Modern Dawn',
    subtitle: 'Giao thoa văn hóa Đông – Tây',
    subtitleEn: 'East-West Cultural Convergence',
    matchFn: (periodStr) => {
      const p = (periodStr || '').toLowerCase();
      return p.includes('đầu thế kỷ xx') || p.includes('thế kỷ 19 - 20') || p.includes('1943') || p.includes('1944') || p.includes('1940');
    },
  },
  {
    id: 'resistance_reunification',
    code: 'IV',
    bigTypography: '1945 – 1975',
    title: 'Kháng chiến & Thống nhất Non sông',
    titleEn: 'Resistance & Reunification Era',
    subtitle: 'Bản hùng ca độc lập & hòa bình',
    subtitleEn: 'Epic of Independence and Peace',
    matchFn: (periodStr) => {
      const p = (periodStr || '').toLowerCase();
      return (
        p.includes('1956') || p.includes('1959') || p.includes('196') || p.includes('1970') ||
        p.includes('1971') || p.includes('1972') || p.includes('1975') || p.includes('thế kỷ xx')
      );
    },
  },
  {
    id: 'contemporary_peace',
    code: 'V',
    bigTypography: '1975 – Nay',
    title: 'Kỷ nguyên Đổi mới & Đương đại',
    titleEn: 'Renewal & Contemporary Heritage',
    subtitle: 'Bảo tồn di sản trong nhịp sống mới',
    subtitleEn: 'Preserving Heritage in Modern Times',
    matchFn: (periodStr) => {
      const p = (periodStr || '').toLowerCase();
      return p.includes('1980') || p.includes('1990') || p.includes('2020') || p.includes('nay');
    },
  },
];

// Helper phân nhóm thời kỳ cho hiện vật
export const getPeriodGroupOfArtifact = (artifact) => {
  const p = artifact?.period || artifact?.periodYear || '';
  for (const group of PERIOD_GROUPS) {
    if (group.matchFn(p)) return group.id;
  }
  return 'resistance_reunification'; // Fallback an toàn
};

// 5. BỘ SƯU TẬP LIÊN MINH (Curated Alliances)
export const CURATED_ALLIANCES = [
  {
    id: 'col-kien-cuong',
    allianceCode: '01',
    title: 'Kiên Cường & Tái Sinh',
    titleEn: 'Unyielding & Rebirth',
    museum1: 'Bảo tàng Chứng tích Chiến tranh',
    museum2: 'Bảo tàng Lịch sử TP.HCM',
    museumPartnership: 'Bảo tàng Chứng tích Chiến tranh × Bảo tàng Lịch sử TP.HCM',
    subtitle: 'Tượng đài bất khuất của dân tộc qua các thời kỳ bão táp chiến tranh giành độc lập.',
    subtitleEn: 'The unyielding monument of the nation through wartime struggles for independence.',
    coverImage: 'https://baotangchungtichchientranh.vn/uploads/02a_Xe_tang_M48_b546f5e2ab.jpg',
    filterTarget: 'col-kien-cuong',
  },
  {
    id: 'col-my-thuat',
    allianceCode: '02',
    title: 'Dòng Chảy Mỹ Thuật',
    titleEn: 'Currents of Fine Arts',
    museum1: 'Bảo tàng Mỹ thuật Việt Nam',
    museum2: 'Bảo tàng Lịch sử TP.HCM',
    museumPartnership: 'Bảo tàng Mỹ thuật Việt Nam × Bảo tàng Lịch sử TP.HCM',
    subtitle: 'Hành trình ngàn năm từ chạm khắc Champa, gốm men Lý Trần đến danh họa Đông Dương.',
    subtitleEn: 'A thousand-year journey from Champa sculpture and Ly-Tran ceramics to Indochine masters.',
    coverImage: 'https://vnfam.vn/static/media/banner-web1-en.4e6e4ae9.jpg?auto=format&fit=crop&w=1200&q=80',
    filterTarget: 'col-my-thuat',
  },
  {
    id: 'col-sai-gon',
    allianceCode: '03',
    title: 'Hồn Phố Gia Định',
    titleEn: 'Soul of Gia Dinh Citadel',
    museum1: 'Bảo tàng TP. Hồ Chí Minh',
    museum2: 'Bảo tàng Lịch sử TP.HCM',
    museumPartnership: 'Bảo tàng TP. Hồ Chí Minh × Bảo tàng Lịch sử TP.HCM',
    subtitle: 'Tái hiện không gian văn hóa thương cảng Sài Gòn và hành trình 300 năm đô thị phương Nam.',
    subtitleEn: 'Reviving the trading port of Saigon and the 300-year urban journey of the South.',
    coverImage: 'https://statics.vinpearl.com/bao-tang-thanh-pho-ho-chi-minh-2_1679668947.jpg',
    filterTarget: 'col-sai-gon',
  },
];

// 6. 6 TAG "TÌM NHIỀU" (Mỗi tag trả về ≥ 1 hiện vật thật trong data)
export const TRENDING_SEARCH_TAGS = [
  { tag: 'Trống đồng', tagEn: 'Bronze Drum' },
  { tag: 'Phật bà', tagEn: 'Guan Yin' },
  { tag: 'Sơn mài', tagEn: 'Lacquer' },
  { tag: 'Chiến xa', tagEn: 'Patton Tank' },
  { tag: 'Vàng', tagEn: 'Gold' },
  { tag: 'Áo dài', tagEn: 'Ao Dai' },
];

// 7. BẢNG DỊCH I18N (VI / EN)
export const EXPLORE_I18N = {
  VI: {
    homeBtn: 'Trang chủ',
    exploreTitle: 'Khám phá theo',
    exploreMuseumsTitle: 'Khám phá bảo tàng',
    closeBtn: 'Đóng',
    menu: 'Danh mục',
    exploreMuseumsBtn: 'Khám phá bảo tàng',
    collectionsBtn: 'Bộ sưu tập',
    quickSearch: 'Tìm nhanh',
    savedArtifacts: 'Đã lưu',
    viewEvent: 'Xem sự kiện',
    ongoingStatus: 'Đang diễn ra',
    upcomingStatus: 'Sắp diễn ra',
    lensTheme: 'Chủ đề',
    lensPeriod: 'Thời kỳ',
    lensMaterial: 'Chất liệu',
    lensCurated: 'Tuyển chọn',
    lensKeyword: 'Từ khóa',
    nationalTreasureBadge: 'Bảo vật Quốc gia',
    savedOnly: 'Đã lưu',
    digitalizingBadge: 'Đang số hóa',
    viewMuseumArtifacts: 'Xem hiện vật của bảo tàng này →',
    viewMuseumDetail: 'Chi tiết bảo tàng',
    artifactsCount: 'hiện vật',
    clearFilter: 'Xóa lọc',
    clearAllFilters: 'Xóa tất cả bộ lọc',
    emptySelectPrompt: 'Chọn một bộ lọc hoặc tìm kiếm để xem hiện vật.',
    viewAllArtifactsBtn: 'Xem tất cả hiện vật',
    noMatchingArtifacts: 'Không tìm thấy hiện vật phù hợp',
    trendingSearchTitle: 'Tìm kiếm phổ biến:',
    searchPlaceholder: 'Tìm tên hiện vật, niên đại, bảo tàng, chất liệu...',
    howToExplore: 'Cách khám phá',
    stepStage: 'Sân khấu sự kiện: Chiêm ngưỡng các triển lãm đặc biệt trên toàn quốc.',
    stepDock: 'Thanh điều khiển: Mở nhanh bộ sưu tập và mạng lưới bảo tàng.',
    stepPanels: 'Không gian chuyên sâu: Khám phá theo chủ đề, chất liệu, thời kỳ và bản đồ tương tác.',
    privacyPolicy: 'Chính sách bảo mật',
    termsOfVisit: 'Điều khoản tham quan',
    sitemap: 'Sơ đồ trang',
    mapView: 'Bản đồ',
    listView: 'Danh sách',
  },
  EN: {
    homeBtn: 'Home',
    exploreTitle: 'Discover By',
    exploreMuseumsTitle: 'Explore Museums',
    closeBtn: 'Close',
    menu: 'Menu',
    exploreMuseumsBtn: 'Explore Museums',
    collectionsBtn: 'Collections',
    quickSearch: 'Quick Search',
    savedArtifacts: 'Saved',
    viewEvent: 'View Event',
    ongoingStatus: 'Ongoing',
    upcomingStatus: 'Upcoming',
    lensTheme: 'Theme',
    lensPeriod: 'Period',
    lensMaterial: 'Material',
    lensCurated: 'Curated',
    lensKeyword: 'Keyword',
    nationalTreasureBadge: 'National Treasure',
    savedOnly: 'Saved',
    digitalizingBadge: 'Digitizing',
    viewMuseumArtifacts: 'View artifacts from this museum →',
    viewMuseumDetail: 'Museum Details',
    artifactsCount: 'artifacts',
    clearFilter: 'Clear filter',
    clearAllFilters: 'Clear all filters',
    emptySelectPrompt: 'Select a filter lens or search to view artifacts.',
    viewAllArtifactsBtn: 'View All Artifacts',
    noMatchingArtifacts: 'No matching artifacts found',
    trendingSearchTitle: 'Trending Searches:',
    searchPlaceholder: 'Search artifact name, period, museum, material...',
    howToExplore: 'How to Explore',
    stepStage: 'Events Stage: Experience premier digital exhibitions nationwide.',
    stepDock: 'Control Dock: Quickly access collections and the museum network.',
    stepPanels: 'Deep Discovery: Explore by theme, material, timeline, and interactive map.',
    privacyPolicy: 'Privacy Policy',
    termsOfVisit: 'Terms of Visit',
    sitemap: 'Sitemap',
    mapView: 'Map',
    listView: 'List',
  },
};
