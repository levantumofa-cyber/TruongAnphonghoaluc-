import type { SceneAmbientType } from './worldAssets';

/** Backdrop of the Hội thoại 1:1 step drawn for one specific Hồi. */
export interface EpisodeBackdrop {
  name: string;
  imageUrl: string;
  ambientType: SceneAmbientType | 'none';
  ambientLabel: string;
}

type BackdropRow = [name: string, ambientType: EpisodeBackdrop['ambientType'], ambientLabel: string];

/**
 * One row per Hồi, in order. The picture of row n is /assets/backdrops/hsk{level}-hoi{n}.webp.
 * Levels without rows, and null rows, keep the four shared scenes in worldAssets.ts.
 */
const BACKDROP_ROWS: Partial<Record<number, (BackdropRow | null)[]>> = {
  3: [
    ['Cổng thành Tây Trường An', 'none', 'Sương sớm trước giờ lên đường'],
    ['Ải Hàm Cốc Quan', 'leaves', 'Lá thu trong hẻm núi'],
    ['Bãi ngựa Lũng Hữu', 'none', 'Gió thảo nguyên'],
    ['Chợ đêm Lương Châu', 'lantern', 'Đèn lồng ngũ sắc'],
    ['Hẻm đá đại mạc', 'none', 'Bão cát đang tới'],
    ['Tàng Kinh Động Đôn Hoàng', 'none', 'Nắng rọi động kinh'],
    ['Mặt thành Ngọc Môn Quan', 'none', 'Gió biên ải'],
    ['Cổng sắt Ngọc Môn Quan về đêm', 'lantern', 'Ánh đuốc đêm'],
    ['Địa đạo cổ thành', 'lantern', 'Ánh đuốc trong hầm'],
    ['Quảng trường Ngọc Môn Quan', 'none', 'Nắng trưa trên thao trường'],
    ['Quán trà trên đèo mưa thu', 'leaves', 'Lá phong trong mưa'],
    ['Vườn Thượng Uyển', 'lantern', 'Đèn lồng buổi chiều'],
  ],
  4: [
    ['Sảnh tiếp sứ Hồng Lô Tự', 'none', 'Nắng sớm trong sảnh'],
    ['Kho tơ lụa Hộ Bộ', 'none', 'Nắng xiên qua cửa sổ'],
    ['Dược khố Thái Y Viện', 'lantern', 'Ánh đèn dầu đêm khuya'],
    ['Tàng Thư Các', 'lantern', 'Ánh nến dưới trăng'],
    ['Đại điện Quốc yến', 'lantern', 'Đèn cung đình rực rỡ'],
    ['Đại điện nghị sự Đại Minh Cung', 'none', 'Khói trầm giữa trưa'],
    ['Điện thờ bỏ hoang ở Tây Uyển', 'none', 'Sương đêm trăng tròn'],
    ['Hành lang đèn lồng Tây Uyển', 'lantern', 'Đèn lồng đỏ đêm khuya'],
    ['Thủy các bên hồ', 'none', 'Hoàng hôn trên mặt nước'],
    ['Phủ Thượng thư đêm tập kết', 'lantern', 'Ánh đèn trước canh năm'],
    ['Điện Hàm Nguyên', 'none', 'Nắng ban mai rọi điện'],
    ['Hồ Thái Dịch đêm pháo hoa', 'lantern', 'Pháo hoa và đèn thuyền'],
  ],
  5: [
    ['Thềm đá Điện Hàm Nguyên', 'lantern', 'Đèn vàng đêm trăng'],
    ['Bậc thềm rồng', 'lantern', 'Ánh đuốc nửa đêm'],
    ['Cổng Huyền Vũ', 'none', 'Khói sớm trước bình minh'],
    ['Sân trúc ngoài tẩm điện', 'none', 'Nắng sớm qua rặng trúc'],
    ['Kho lương Thái Thương', 'none', 'Nắng trưa vàng thóc'],
    ['Điện Thái Cực', 'none', 'Khói trầm sáng đầu xuân'],
    ['Quảng trường Hàm Nguyên ngày đăng cơ', 'none', 'Mây ngũ sắc ngày đại lễ'],
    ['Điện Lân Đức mùa mẫu đơn', 'none', 'Cánh hoa trưa xuân'],
    ['Trướng hội đàm Nhạn Môn Quan', 'none', 'Chiều đỏ trên thảo nguyên'],
    ['Quốc Tử Giám mùa hoa mơ', 'none', 'Hoa mơ sáng xuân'],
    ['Công trường đê sông Vị Thủy', 'none', 'Mưa bụi ven sông'],
    ['Lầu thành nhìn về Con đường Tơ lụa', 'none', 'Bình minh trên thành Trường An'],
  ],
  6: [
    ['Đại lộ Chu Tước', 'none', 'Trời trong ngày đại hội'],
    ['Hội trường thương nghị Tây Thị', 'none', 'Nắng qua giếng trời'],
    ['Kênh dẫn nước Quan Trung', 'none', 'Nắng gắt đồng hạn'],
    ['Đài quan thiên Trường An', 'none', 'Dải ngân hà đêm hè'],
    ['Chính điện Đại Minh Cung', 'none', 'Nắng chiều trong điện'],
    // The first picture had a real-world sea map with dashed lines on the wall; waiting for a redraw.
    null,
    ['Thương cảng Quảng Châu', 'none', 'Gió biển nhiệt đới'],
    ['Hồ Nguyệt Nha Tuyền', 'none', 'Trăng trên cồn cát'],
    ['Vườn Hữu Nghị Vạn Quốc', 'none', 'Sáng trong bên hồ'],
    ['Sân Tàng Thư Các mùa phượng đỏ', 'none', 'Cánh phượng sáng hè'],
    ['Quán trà gỗ Cửa Tây', 'lantern', 'Đèn lồng chiều muộn'],
    ['Lầu Phượng Hoàng đêm hoa đăng', 'lantern', 'Hoa đăng đầy trời'],
  ],
};

const EPISODES_PER_LEVEL = 12;

/** Episode ids are 12 per level: HSK n owns ids (n-1)*12+1 … n*12. */
export function getEpisodeBackdrop(episodeId: number): EpisodeBackdrop | null {
  const level = Math.ceil(episodeId / EPISODES_PER_LEVEL);
  const hoi = episodeId - (level - 1) * EPISODES_PER_LEVEL;
  const row = BACKDROP_ROWS[level]?.[hoi - 1];
  if (!row) return null;
  const [name, ambientType, ambientLabel] = row;
  return { name, ambientType, ambientLabel, imageUrl: `/assets/backdrops/hsk${level}-hoi${hoi}.webp` };
}
