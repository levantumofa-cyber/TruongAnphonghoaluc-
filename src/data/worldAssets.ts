import type { HeroineId } from './heroinesData';

export type TangSceneId =
  | 'magistrate_office'
  | 'west_market'
  | 'autumn_pavilion'
  | 'snow_lanterns';

export type TangRelicId = 'jade_pendant' | 'merchant_token' | 'imperial_scroll';

export type SceneAmbientType = 'lantern' | 'leaves' | 'snow';

export interface TangSceneAsset {
  id: TangSceneId;
  name: string;
  hanzi: string;
  subtitle: string;
  imageUrl: string;
  secondaryImageUrl: string;
  ambientType: SceneAmbientType;
  ambientLabel: string;
  atmosphere: string;
  storyRole: string;
  linkedEpisodes: number[];
}

export interface TangRelicAsset {
  id: TangRelicId;
  name: string;
  hanzi: string;
  subtitle: string;
  imageUrl: string;
  holders: string;
  holderIds: HeroineId[];
  lore: string;
  hskClue: string;
  linkedEpisodes: number[];
}

export const TANG_SCENES: TangSceneAsset[] = [
  {
    id: 'magistrate_office',
    name: 'Phủ Nha Trường An · Phòng Văn Thư',
    hanzi: '长安府衙 · 文书房',
    subtitle: 'Nơi Cửu phẩm Lục sự & Thất phẩm Phán quan tra cứu hồ sơ, mật chiếu',
    imageUrl: '/assets/changan/scene_magistrate_office.jpg',
    secondaryImageUrl: '/assets/changan/scene_office_night.jpg',
    ambientType: 'lantern',
    ambientLabel: 'Ánh nến & bóng cổ thư',
    atmosphere: 'Ánh nắng sớm xuyên qua song gỗ, ngập tràn thẻ tre, cuộn sổ và mùi mực tàu.',
    storyRole:
      'Khởi điểm ẩn danh của Lý Triêu Tu tại Thiên 1 (HSK 1) và trụ sở phá án ngân khố ở Thiên 2 (HSK 2).',
    linkedEpisodes: [2, 3, 6, 7, 13, 18],
  },
  {
    id: 'west_market',
    name: 'Tây Thị Trường An Hoàng Hôn',
    hanzi: '长安西市 · 暮色',
    subtitle: 'Phố thương mại phồn hoa bậc nhất Đại Đường — địa bàn Thương hội họ Tô',
    imageUrl: '/assets/changan/scene_west_market.jpg',
    secondaryImageUrl: '/assets/changan/scene_west_market_night.jpg',
    ambientType: 'lantern',
    ambientLabel: 'Đèn lồng Tây Thị',
    atmosphere: 'Đèn lồng hổ phách thắp sáng khắp mái hiên gốm sứ, gấm lụa và gia vị Tây Vực.',
    storyRole:
      'Nơi gặp gỡ Tô Minh Nguyệt, luyện mặc cả — tiền tệ (HSK 1) và đối chiếu sổ bạc đánh tráo (HSK 2).',
    linkedEpisodes: [1, 5, 14, 15],
  },
  {
    id: 'autumn_pavilion',
    name: 'Thủy Tạ Trà Đình Thu Vàng',
    hanzi: '曲江水榭 · 秋亭',
    subtitle: 'Trà đình bên hồ Khúc Giang — chốn đàm đạo cùng Bùi Chiêu Ly & Diệp Thanh Dao',
    imageUrl: '/assets/changan/scene_autumn_pavilion.jpg',
    secondaryImageUrl: '/assets/changan/scene_tea_pavilion_dusk.jpg',
    ambientType: 'leaves',
    ambientLabel: 'Lá thu khẽ rơi',
    atmosphere: 'Lá phong vàng rơi trên mặt hồ thu, ấm trà thanh ngọc tỏa hương dịu nhẹ.',
    storyRole:
      'Không gian yến tiệc vườn trà (HSK 1) và nơi Diệp Thanh Dao giám định kỳ độc cung đình (HSK 2).',
    linkedEpisodes: [8, 10, 16],
  },
  {
    id: 'snow_lanterns',
    name: 'Hành Lang Đèn Lồng Tuyết Đêm',
    hanzi: '雪夜花灯长廊',
    subtitle: 'Hành lang gỗ phủ tuyết rực sáng đèn lồng đỏ — nơi diễn ra mật hội & đêm truy hung',
    imageUrl: '/assets/changan/scene_snow_lanterns.jpg',
    secondaryImageUrl: '/assets/changan/scene_winter_corridor_snow.jpg',
    ambientType: 'snow',
    ambientLabel: 'Tuyết rơi & đèn đêm',
    atmosphere: 'Tuyết trắng nhẹ rơi bên mai hồng, dãy đèn lồng đỏ soi tỏ bước chân mật sứ.',
    storyRole:
      'Bối cảnh mật hội giao thừa thăng phẩm (HSK 1) và đêm truy dấu đường dây bạc lậu cùng Mộ Dung Sương (HSK 2).',
    linkedEpisodes: [4, 9, 11, 12, 17],
  },
];

export const TANG_RELICS: TangRelicAsset[] = [
  {
    id: 'jade_pendant',
    name: 'Ngọc Bội Mây Rồng Nửa Mảnh',
    hanzi: '半块龙云玉佩',
    subtitle: 'Tín vật huyết thống Tứ Hoàng tử Đại Đường — sợi dây kết nối HSK 1 → HSK 6',
    imageUrl: '/assets/changan/relic_jade_pendant.jpg',
    holders: 'Lý Triêu Tu · Bùi Chiêu Ly · Diệp Thanh Dao',
    holderIds: ['pei_zhaoli', 'ye_qingyao'],
    lore: 'Miếng ngọc bích chạm rồng ẩn mây gãy làm đôi kèm dây tua chu sa. Nửa thứ nhất theo Lý Triêu Tu xuyên không lưu lạc; vết chạm độc dược trên mép ngọc mở ra y án hoàng thất tại HSK 2.',
    hskClue: 'Xuất hiện ở Hồi 1, 3, 11, 12 (HSK 1) & Hồi 16, 18 (HSK 2).',
    linkedEpisodes: [1, 3, 11, 12, 16, 18],
  },
  {
    id: 'merchant_token',
    name: 'Đồng Bài Thương Hội Tây Thị',
    hanzi: '西市商会铜牌',
    subtitle: 'Tín bài thông hành mạng lưới thương lộ & luồng ngân lượng kinh thành',
    imageUrl: '/assets/changan/relic_merchant_token.jpg',
    holders: 'Tô Minh Nguyệt',
    holderIds: ['su_mingyue'],
    lore: 'Đồng bài chạm vân mây lỗ vuông đặt bên chén trà thanh hoa — chìa khóa mở toàn bộ sổ sách giao thương Tây Thị, giúp Lý Triêu Tu đối chiếu chênh lệch trọng lượng thỏi bạc bị rút ruột.',
    hskClue: 'Xuất hiện ở Hồi 5, 8 (HSK 1) & Hồi 14, 15 (HSK 2).',
    linkedEpisodes: [5, 8, 14, 15],
  },
  {
    id: 'imperial_scroll',
    name: 'Mật Chiếu Phủ Nha & Ấn Triện Chu Sa',
    hanzi: '府衙密诏与朱砂印',
    subtitle: 'Cuộn công văn buộc dây kim tuyến & hộp ấn triện sơn mài đỏ niêm phong kỳ án',
    imageUrl: '/assets/changan/relic_imperial_scroll.jpg',
    holders: 'Thẩm Thanh Loan · Mộ Dung Sương',
    holderIds: ['shen_qingluan', 'murong_shuang'],
    lore: 'Công văn mật ghi chép sổ trực ban kho văn thư và mật chiếu giao Lý Triêu Tu thụ lý Phủ Doãn Kỳ Án. Dấu triện chu sa bị làm giả ở kho bạc là bằng chứng lật mặt chủ mưu.',
    hskClue: 'Xuất hiện ở Hồi 2, 4, 6, 7, 9, 10 (HSK 1) & Hồi 13, 17 (HSK 2).',
    linkedEpisodes: [2, 4, 6, 7, 9, 10, 13, 17],
  },
];

export type TangComicPageId =
  | 'opening_changan'
  | 'archive_scrolls'
  | 'west_market_su'
  | 'tea_pavilion_pei'
  | 'herb_garden_ye'
  | 'snow_night_murong'
  | 'hsk2_court_case';

export interface TangComicPage {
  id: TangComicPageId;
  title: string;
  castLabel: string;
  imageUrl: string;
  openingSpeech: string;
  openingThought: string;
  linkedEpisodes: number[];
}

export const TANG_COMIC_PAGES: TangComicPage[] = [
  {
    id: 'opening_changan',
    title: 'Trang 1 · Xuyên Không Chu Tước Nhai',
    castLabel: 'Lý Triêu Tu · Thẩm Thanh Loan',
    imageUrl: '/assets/changan/comic_changan_cute_hd.jpg',
    openingSpeech: 'A... Ngươi từ đâu đến?',
    openingThought: 'Chuyện gì đang xảy ra thế này?!',
    linkedEpisodes: [1],
  },
  {
    id: 'archive_scrolls',
    title: 'Trang 2 · Kho Công Văn & Ấn Chu Sa',
    castLabel: 'Lý Triêu Tu · Thẩm Thanh Loan',
    imageUrl: '/assets/changan/comic_archive_scrolls_hd.jpg',
    openingSpeech: 'Dấu ấn chu sa trên sổ này lạ quá!',
    openingThought: 'Ai đã đóng trộm dấu phủ nha vậy?!',
    linkedEpisodes: [2, 4, 6],
  },
  {
    id: 'tea_pavilion_pei',
    title: 'Trang 3 · Trà Đình Thu & Nửa Ngọc Rồng',
    castLabel: 'Lý Triêu Tu · Bùi Chiêu Ly',
    imageUrl: '/assets/changan/comic_tea_pavilion_pei_hd.jpg',
    openingSpeech: 'Miếng ngọc bội này... công tử có từ đâu?',
    openingThought: 'Chẳng lẽ nàng biết lai lịch nửa ngọc này?!',
    linkedEpisodes: [3, 8],
  },
  {
    id: 'west_market_su',
    title: 'Trang 4 · Tây Thị Hoàng Hôn & Bạc Giả',
    castLabel: 'Lý Triêu Tu · Tô Minh Nguyệt',
    imageUrl: '/assets/changan/comic_west_market_su_hd.jpg',
    openingSpeech: 'Công tử xem, thỏi bạc này nhẹ hơn bình thường!',
    openingThought: 'Tô cô nương đúng là tinh mắt bậc nhất Tây Thị!',
    linkedEpisodes: [5, 7, 14, 15],
  },
  {
    id: 'herb_garden_ye',
    title: 'Trang 5 · Dược Viên & Giám Định Kỳ Độc',
    castLabel: 'Lý Triêu Tu · Diệp Thanh Dao',
    imageUrl: '/assets/changan/comic_herb_garden_ye_hd.jpg',
    openingSpeech: 'Bột trắng này có độc, công tử uống trà giải trước nhé!',
    openingThought: 'Thanh Dao vừa dịu dàng lại tinh thông y thuật quá!',
    linkedEpisodes: [9, 10, 16],
  },
  {
    id: 'snow_night_murong',
    title: 'Trang 6 · Đêm Tuyết Đèn Lồng & Mật Chiếu',
    castLabel: 'Lý Triêu Tu · Mộ Dung Sương',
    imageUrl: '/assets/changan/comic_snow_night_murong_hd.jpg',
    openingSpeech: 'Đêm tuyết có thích khách, theo sát sau lưng ta!',
    openingThought: 'May mà Mộ Dung nữ tướng kịp tới hộ giá!',
    linkedEpisodes: [11, 12, 17],
  },
  {
    id: 'hsk2_court_case',
    title: 'Trang 7 · Phủ Doãn Kỳ Án & Thăng Phẩm',
    castLabel: 'Lý Triêu Tu · Bùi Chiêu Ly · Thẩm Thanh Loan',
    imageUrl: '/assets/changan/comic_hsk2_court_case_hd.jpg',
    openingSpeech: 'Tam đại vật tín đã đủ, Phủ Doãn Kỳ Án phá xong rồi!',
    openingThought: 'Khí phách Phán quan Đại Đường thật quá oai phong!',
    linkedEpisodes: [13, 18],
  },
];

export function getSceneById(id: TangSceneId): TangSceneAsset {
  return TANG_SCENES.find((s) => s.id === id) ?? TANG_SCENES[0];
}

export function getRelicById(id: TangRelicId): TangRelicAsset {
  return TANG_RELICS.find((r) => r.id === id) ?? TANG_RELICS[0];
}

export function getSceneForEpisode(episodeId: number): TangSceneAsset {
  return (
    TANG_SCENES.find((scene) => scene.linkedEpisodes.includes(episodeId)) ??
    TANG_SCENES[0]
  );
}

export function getRelicForEpisode(episodeId: number): TangRelicAsset {
  return (
    TANG_RELICS.find((relic) => relic.linkedEpisodes.includes(episodeId)) ??
    TANG_RELICS[0]
  );
}

export function getComicPageForEpisode(episodeId: number): TangComicPage {
  return (
    TANG_COMIC_PAGES.find((page) => page.linkedEpisodes.includes(episodeId)) ??
    TANG_COMIC_PAGES[0]
  );
}
