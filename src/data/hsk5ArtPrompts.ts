import { HSK5_SCRIPT_BIBLE } from './hsk5ScriptBible';

export interface Hsk5SceneArtPrompt {
  hoiNumber: number;
  sceneNumber: number;
  title: string;
  aspectRatio: '4:3';
  panelLayout: string;
  panelLayoutEn: string;
  speechBubbles: string[];
  characterStyling: string;
  fullPrompt: string;
}

export const HSK5_MASTER_ART_STYLE =
  'High-craft Tang Dynasty historical romance and court intrigue manhua matching the Chang\'an series style (HSK 1-4 visual continuity): clean 4:3 horizontal multi-panel comic page framed by a warm antique cream parchment outer border with subtle golden Tang corner cloud scrolls, crisp dark-ink panel borders and gutters, refined hand-drawn ink linework with expressive painterly cel-shading, warm amber, cinnabar vermilion, celadon jade, midnight indigo, and imperial gold tones, cinematic lighting. STRICTLY NO text, NO speech bubbles, NO Chinese/English/Vietnamese letters, NO captions, NO watermarks, NO modern eyeglasses; leave clean open breathing space near speakers for interactive app dialogue overlays.';

export const HSK5_NEGATIVE_CONSTRAINTS =
  'STRICTLY ZERO text, ZERO speech bubbles, ZERO written characters of any language, ZERO captions, ZERO watermarks, ZERO modern items or eyeglasses. Keep clear negative space near characters\' upper shoulders/heads so interactive speech bubbles can overlay cleanly without covering faces.';

/**
 * Canonical base visual locks for HSK 5 characters (synchronized with heroinesData.ts,
 * supportingCastData.ts, and drawn HSK 1-4 bespoke artwork).
 * Dynamic per-scene costume progression (Regent -> Emperor -> Incognito; Noblewoman -> Empress)
 * is resolved cleanly by resolveHsk5CharacterVisualLock() so no scene ever gets conflicting outfits.
 */
export const HSK5_CHARACTER_VISUAL_LOCKS: Record<string, string> = {
  'Lý Triêu Tu':
    'Handsome sharp-eyed young Tang nobleman (age 24), high neat topknot with jade crown pin or black Tang futou official cap; Hồi 1–6: crimson-purple First-Rank Regent court robe with gold cloud embroidery and emerald Dragon-Cloud jade pendant (Hồi 5 Cảnh 4 incognito: plain dark-cyan scholar robe); Hồi 7–12: majestic black-and-gold Dragon Emperor Robe (玄底金纹龙袍) with imperial jade belt (Hồi 10 Cảnh 6 & Hồi 11 Cảnh 1–3 incognito: simple sky-cyan scholar travel robe).',
  'Bùi Chiêu Ly':
    'Graceful aristocratic Tang noblewoman (age 23) with delicate crimson forehead huadian mark and refined poise; Hồi 1–7: crimson-and-gold Tang silk Qixiong Ruqun with translucent gauze shawl and gold peony hairpins; Hồi 8–12: regal vermilion-and-gold embroidered Phoenix Empress Gown (凤袍霞帔) with luminous silk drape and nine-tail golden phoenix crown.',
  'Mộ Dung Sương':
    'Fierce athletic female Tang general (age 24), high dark-brown ponytail with silver hair clasp, sculpted bronze-and-silver lamellar Tang battle armor fitted over crimson silk tunic, flowing scarlet cape, long silver spear or Tang curved saber, sharp resolute gaze.',
  'Tô Minh Nguyệt':
    'Elegant shrewd merchant guild leader (age 23), emerald-teal and spun-gold brocade Tang silk Ruqun gown with graceful drape, pearl tassel earrings, holding ornate silk fan, gilded trade charter, or wooden abacus.',
  'Diệp Thanh Dao':
    'Serene ethereal Tang imperial physician (age 22), layered mint-jade and ivory Tang silk Ruqun dress with delicate floral sash, jade hairpin, carrying silver acupuncture needle pouch or rosewood herb chest.',
  'Thẩm Thanh Loan':
    'Vivacious charming Tang palace scholar (age 21), warm tangerine-amber and cream Tang silk Ruqun with fluttering ribbons, twin jade hairpins, holding imperial seal chest or gold-bound scrolls.',
  'Ngụy Đồng Trọng':
    'Dignified middle-aged Tang Senior Minister (age 46) with neatly trimmed beard, black Tang official futou cap, dark violet-gold ministerial robe and jade court tablet.',
  'Tào Mạnh Linh':
    'Sharp-eyed Tang Treasury Accountant official (age 32), tall topknot pinned with horizontal wooden hairpin and two neat side locks, deep indigo cross-collar Tang clerk robe with geometric Tang trim, holding vermilion writing brush, bamboo tally slips, or ledger scrolls (strictly NO glasses).',
  'Lâm Văn Tuân':
    'Venerable white-bearded Tang Hanlin Grand Chancellor (age 70), solemn slate-blue silk scholarly robe and black scholar cap, serene wise demeanor.',
  'Trình Minh Hà':
    'Graceful silver-haired Tang noble matriarch (age 66) in dark burgundy embroidered silk Tang jacket and jade brooch, warm dignified bearing.',
  'Trương Phương Hà':
    'Tall, burly, stout-bellied jovial Tang teahouse proprietor (age 38) with broad shoulders and hearty warm smile, wearing rugged warm ochre linen tunic with rolled sleeves.',
  'Trình Vân Lăng':
    'Charismatic, sharp-eyed middle-aged Tang woman merchant guild matriarch (age 46, female) in deep teal brocade Tang coat with gold embroidery and neat pinned bun, bold chivalrous bearing.',
  'Trình Nhật Linh':
    'Calm, diligent Tang male archive keeper (age 41) in neat blue-teal Tang clerk robe and black cloth cap, holding bound ledger scroll or bronze archive keys, pure Tang historical look (strictly NO glasses).',
  'Ngụy Hồng Linh':
    'Calm, compassionate senior Tang male physician (age 40) in white Tang medical robe with sky-blue trim, neat dark topknot, holding herbal satchel, pure Tang historical look (strictly NO glasses).',
  'Lâm An Nhược':
    'Poised young Tang female academy scholar (age 16) in soft pastel apricot Tang Ruqun holding writing brush and bound poem scroll.',
  'Lâm Tuấn Minh':
    'Clever energetic young Tang boy inventor (age 10) in neat sky-cyan Tang student tunic with double hair bun holding wooden bamboo waterwheel model.',
  'Lâm Tú Anh':
    'Lively cheerful young Tang girl (age 12) in coral-pink festive Tang silk dress with twin looped braids carrying silk flag or glowing lotus lantern.',
  'Thái Thượng Hoàng':
    'Venerable silver-bearded Retired Tang Emperor (age 60s) with noble weathered features, wearing soft pale-gold silk imperial inner robe.',
  'Khả Hãn Phương Bắc':
    'Commanding weathered Northern Steppe Khan (age 40s) with braided dark hair and beard, dressed in fur-trimmed deep crimson leather and bronze-plated nomadic royal coat.',
};

/**
 * Returns the exact, contradiction-free visual lock for a character in a specific Hồi & Cảnh.
 */
export function resolveHsk5CharacterVisualLock(
  name: string,
  hoiNumber: number,
  sceneNumber: number
): string {
  if (name === 'Lý Triêu Tu') {
    if (hoiNumber === 7 && sceneNumber === 1) {
      return 'Handsome sharp-eyed young Tang nobleman (age 24), high topknot; LEFT past panel: humble 9th-rank slate-gray clerk robe holding half Dragon-Cloud jade pendant; RIGHT present panel: majestic black-and-gold Dragon Emperor Robe (玄底金纹龙袍) with imperial jade belt and gold Tang crown.';
    }
    if (hoiNumber === 5 && sceneNumber === 4) {
      return 'Handsome sharp-eyed young Tang nobleman (age 24) traveling incognito in a modest dark-cyan Tang scholar robe with simple wooden hairpin (no official crown or imperial robe), warm approachable expression.';
    }
    if (
      (hoiNumber === 10 && sceneNumber === 6) ||
      (hoiNumber === 11 && sceneNumber <= 3)
    ) {
      return 'Handsome sharp-eyed Tang Emperor (age 24) traveling incognito in a simple sky-cyan Tang scholar travel robe with wooden hairpin (NO Dragon Robe, NO imperial crown), calm commanding presence.';
    }
    if (hoiNumber <= 6) {
      return 'Handsome sharp-eyed young Tang First-Rank Regent (age 24), black Tang futou official cap or jade crown pin, dark crimson-purple First-Rank Tang court robe with gold cloud embroidery, jade official belt, and Dragon-Cloud jade pendant.';
    }
    return 'Charismatic commanding young Tang Emperor (age 24), high topknot with Tang imperial gold crown, majestic black-and-gold Dragon Emperor Robe (玄底金纹龙袍) with imperial jade belt.';
  }

  if (name === 'Bùi Chiêu Ly') {
    if (hoiNumber <= 7) {
      return 'Graceful aristocratic Tang noblewoman (age 23) with delicate crimson forehead huadian mark, refined updo with gold peony hairpins, wearing crimson-and-gold Tang silk Qixiong Ruqun with translucent gauze shawl (NOT wearing Empress Phoenix Crown yet).';
    }
    return 'Radiant Tang Empress (age 23) with delicate crimson forehead huadian mark, wearing regal vermilion-and-gold embroidered Phoenix Empress Gown (凤袍霞帔) with translucent silk drape and ornate nine-tail golden phoenix crown.';
  }

  return (
    HSK5_CHARACTER_VISUAL_LOCKS[name] ??
    'Authentic Tang Dynasty historical attire matching their court or civilian station, pure historical look with strictly no modern glasses.'
  );
}

type SceneSpec = [
  hoi: number,
  scene: number,
  panelLayoutVi: string,
  panelLayoutEn: string,
  cameraAndPose: string,
  lightingPalette: string,
  extraVisualCast?: string[],
];

const HSK5_72_SPECS: SceneSpec[] = [
  // HỒI 1: Đêm Trước Đại Lễ & Ám Mưu Binh Biến Điện Hàm Nguyên
  [
    1,
    1,
    'Khung toàn cảnh rộng trên + 2 ô chéo nghiêng dưới',
    'Wide top panoramic establishing panel over two angled lower close-up panels (3 panels total)',
    'Top wide shot of grand white marble steps of Hanyuan Palace glowing with amber lanterns under a cold crescent moon, Lý Triêu Tu in First-Rank crimson-purple regent robe standing beside Bùi Chiêu Ly overlooking Chang\'an; lower left panel zooms on Lý Triêu Tu\'s vigilant sharp eyes; lower right panel shows Bùi Chiêu Ly and Thẩm Thanh Loan exchanging a hushed warning glance.',
    'Warm amber palace lantern glow contrasting against chilly silver moonlight and midnight indigo sky',
  ],
  [
    1,
    2,
    'Bố cục 3 ô dọc (trên cận vết mực, dưới 2 ô đối thoại căng thẳng)',
    'Top macro close-up horizontal panel over two side-by-side lower reaction panels (3 panels total)',
    'Top macro close-up inside candlelit cabinet duty room: two yellow-paper guard transfer orders laid side by side, Tào Mạnh Linh\'s finger pointing to a faint uneven vermilion seal ink smudge illuminated closely by a flickering bronze candle; lower left panel shows Tào Mạnh Linh furrowed in suspicion; lower right panel shows Thẩm Thanh Loan and Lý Triêu Tu leaning in gravely.',
    'Intimate flickering warm candle flame shadows against deep cedar wood and vermilion wax',
  ],
  [
    1,
    3,
    'Lưới 2×2 nhịp dồn dập góc nghiêng hành động',
    'Dynamic 2x2 four-panel investigative action grid with crisp ink borders',
    'Top-left: Mộ Dung Sương pushing open heavy timber armory doors to reveal half-empty arrow racks; top-right: Ngụy Đồng Trọng frowning tightly while checking the bamboo duty roster; bottom-left: shadowed silhouettes of galloping warhorses moving beyond the palace gate in the mist; bottom-right: Lý Triêu Tu and Mộ Dung Sương gripping her silver spear in fierce readiness.',
    'Torchlit bronze-steel armory reflections, cold steel highlights, and tense deep midnight shadows',
  ],
  [
    1,
    4,
    'Khung hình thang trung tâm + 2 cận cảnh bên phải',
    'Large trapezoidal left-center feature panel paired with two stacked right-side tactical panels (3 panels total)',
    'Left feature panel: inside the golden palace archive chamber, Thẩm Thanh Loan firmly hugging the gold-brocade Imperial Jade Seal chest to her chest with fierce determination; top-right panel: Bùi Chiêu Ly gesturing briskly to split into three defensive routes; bottom-right panel: Lý Triêu Tu nodding calmly as he gives the silent command.',
    'Rich imperial gold, cinnabar vermilion drapery, and focused warm lantern illumination',
  ],
  [
    1,
    5,
    'Toàn cảnh vọng lâu 4:3 + khung cắt chéo bắn pháo hiệu',
    'Sweeping upper watchtower panorama paired with a diagonal action cut below (2-3 panels)',
    'Upper wide panel atop a wind-swept Tang watchtower terrace with billowing robes: Mộ Dung Sương igniting an emerald fire-signal arrow on her drawn bow aimed toward the outer garrison; lower diagonal cut shows the bright green flare streaking into the dark sky while Lý Triêu Tu and Bùi Chiêu Ly watch steadily from the parapet.',
    'Deep midnight indigo sky pierced by vivid emerald signal flare light and cool wind highlights',
  ],
  [
    1,
    6,
    'Khung điện ảnh Panorama 1 tầng rộng + ô thoại cận mặt dưới',
    'Epic upper 2/3 panoramic plaza reveal over two dramatic lower close-up panels (3 panels total)',
    'Upper panoramic reveal: hundreds of blazing crimson rebel torches suddenly encircling the vast white marble plaza of Hanyuan Hall as war drums boom in the night; lower left panel shows Ngụy Đồng Trọng and Mộ Dung Sương bracing beside the palace pillars; lower right close-up captures Lý Triêu Tu standing steel-eyed and unshaken before the torch sea.',
    'Blazing crimson rebel torch sea contrasting dramatically against cold white palace marble',
  ],

  // HỒI 2: Giả Chiếu Chia Rẽ & Hùng Biện Trên Thềm Rồng
  [
    2,
    1,
    'Khung đối đầu ngang chia đôi bất đối xứng',
    'Asymmetric horizontal split confrontation across top and lower reaction panels (3 panels total)',
    'Top wide panel on the dragon marble steps: an armored rebel commander holding aloft a forged yellow silk edict under swaying torches while alarmed court officials murmur in confusion; lower left panel shows venerable Lâm Văn Tuân bristling with quiet indignation; lower right panel shows Lý Triêu Tu and Ngụy Đồng Trọng standing resolute at the top of the steps.',
    'Harsh flickering torch orange, dramatic long shadows across white marble, and deep night indigo',
  ],
  [
    2,
    2,
    'Khung nổi trung tâm tôn dáng Bùi Chiêu Ly + 2 ô phản ứng hai bên',
    'Commanding central spotlight panel on Bùi Chiêu Ly flanked by two reaction panels (3 panels total)',
    'Central dramatic low-angle panel: Bùi Chiêu Ly stepping fearlessly forward in billowing crimson-gold Tang silk Qixiong Ruqun, pointing her jade silk fan straight at three fatal flaws on the forged edict; left inset shows the rebel envoy paling in shock; right inset shows Lý Triêu Tu and Lâm Văn Tuân nodding in quiet admiration.',
    'Dramatic golden rim lighting along silk drapery against dark palace columns',
  ],
  [
    2,
    3,
    'Khung dọc phá khung (lát cắt bàn tay nâng Song Ngọc) + 2 ô bên trái',
    'Vertical breakout right panel highlighting the joined jade pendant paired with two stacked left panels (3 panels total)',
    'Right tall breakout panel: close-up of Lý Triêu Tu\'s steady hands lifting the perfectly joined circular Dragon-Cloud Double Jade glowing softly in moonlight and torchlight; top-left panel shows Bùi Chiêu Ly and Ngụy Đồng Trọng watching solemnly; bottom-left panel shows stunned Imperial Guards widening their eyes and lowering their halberds.',
    'Pure ethereal jade-white luminescence cutting cleanly through warm amber torchlight',
  ],
  [
    2,
    4,
    'Lưới 2×2 giàu cảm xúc nhân chứng & chuyển biến lòng quân',
    'Emotional 2x2 four-panel turning-point grid',
    'Top-left: silver-haired noble matriarch Trình Minh Hà supported gently forward onto the steps raising her hand to bear witness to the royal bloodline; top-right: venerable Lâm Văn Tuân and Ngụy Đồng Trọng solemnly corroborating her testimony; bottom-left: rows of shaken Imperial Guards turning their spears outward; bottom-right: guards kneeling to form a protective shield before Lý Triêu Tu.',
    'Warm golden lantern radiance reclaiming the marble dragon steps from dark shadows',
    ['Lý Triêu Tu'],
  ],
  [
    2,
    5,
    'Góc máy thấp hướng lên (ngưỡng thị) + ô toàn cảnh quân trận',
    'Monumental low-angle upward hero panel paired with a wide troop-reversal panel below (2-3 panels)',
    'Upper monumental upward angle: Lý Triêu Tu standing tall and commanding beneath the carved dragon eaves of Hanyuan Hall delivering a stirring speech to awaken the guards\' conscience; lower wide panel shows front-row Imperial Guards reversing formation in unison to protect the hall alongside Ngụy Đồng Trọng and Bùi Chiêu Ly.',
    'First violet pre-dawn glow breaking above palace roofs over warm torchlight',
  ],
  [
    2,
    6,
    'Khung chéo xé gió tốc độ cao 3 ô',
    'High-velocity 3-panel diagonal action slash layout',
    'Top diagonal panel: humiliated rebel commander raising his blade to order archers to loose flaming arrows; middle slash panel: dense streaks of fire arrows raining across the night courtyard toward Lý Triêu Tu and Bùi Chiêu Ly; bottom sweeping panel: Mộ Dung Sương in lamellar armor charging across the courtyard atop a white warhorse to intercept the volley.',
    'Fiery orange arrow streaks slashing across deep midnight blue shadows',
  ],

  // HỒI 3: Thiết Kỵ Phá Vây & Khúc Khải Hoàn Huyền Vũ Môn
  [
    3,
    1,
    'Khung chiến đấu hành động hình chữ Z 3 nhịp',
    'Dynamic 3-beat Z-flow combat sequence panels',
    'Top panel: Mộ Dung Sương leaping forward and spinning her long silver spear into a luminous circular arc deflecting incoming flaming arrows; middle diagonal panel: scarlet cape billowing sharply as glowing sparks scatter off steel blades; bottom panel: Lý Triêu Tu and Bùi Chiêu Ly coordinating smoothly behind her protective guard.',
    'Blazing ember streaks, crisp silver steel sparks, and high-contrast night combat lighting',
  ],
  [
    3,
    2,
    'Khung chia trên-dưới: sơ đồ khắc trụ đá & cận cảnh chỉ huy',
    'Split upper-lower tactical layout: map close-up over two coordination panels (3 panels total)',
    'Top close-up panel: Lý Triêu Tu swiftly sketching a narrow shortcut route through the Imperial Garden onto a carved stone pillar with chalkstone; lower left panel shows Mộ Dung Sương grasping the flanking path immediately; lower right panel shows Bùi Chiêu Ly signaling guards to cover their swift movement.',
    'Crisp cool moonlight falling across carved palace garden stone and shadowy willow leaves',
  ],
  [
    3,
    3,
    'Lưới 2×2 khí thế dân binh & ám hiệu tường thành',
    'Energetic 2x2 four-panel citizen-militia and wall-signal grid',
    'Top-left: burly jovial Trương Phương Hà hoisting a heavy wooden shoulder pole leading dozens of loyal West Market townsmen clearing rebel roadblocks; top-right: Thẩm Thanh Loan waving twin glowing signal lanterns atop the dark palace ramparts; bottom-left: Mộ Dung Sương spurring her steed toward the cleared Xuanwu Gate lock; bottom-right: cheering citizens raising lanterns in solidarity.',
    'Warm orange bonfire glow illuminating determined faces against cool indigo city walls',
  ],
  [
    3,
    4,
    'Toàn cảnh cổng Huyền Vũ mở tung 4:3 + ô cận kỵ binh',
    'Explosive wide upper gate-breach panorama over two lower kinetic cavalry panels (3 panels total)',
    'Upper wide panel: massive timber doors of Xuanwu Gate bursting wide open through swirling dawn mist as elite Tang heavy cavalry bearing fluttering crimson dragon banners surge inward irresistibly; lower left panel shows Mộ Dung Sương leading the charge with spear raised; lower right panel shows Trương Phương Hà and Lý Triêu Tu watching the tide turn decisively.',
    'First radiant golden dawn rays bursting through gate dust and misty morning air',
  ],
  [
    3,
    5,
    'Khung rộng bình minh quảng trường + cận cảnh khoan nhân',
    'Clean panoramic morning surrender view paired with two lower mercy close-ups (3 panels total)',
    'Upper panoramic dawn shot of Hanyuan Plaza: misled rebel soldiers dropping their spears in neat rows and kneeling in surrender as battle smoke clears; lower left panel shows Mộ Dung Sương securing the perimeter; lower right panel shows Lý Triêu Tu raising a calm merciful hand beside Bùi Chiêu Ly to spare the surrendering troops.',
    'Crisp golden morning sunlight washing cleanly over white marble and fading dawn mist',
  ],
  [
    3,
    6,
    'Khung cắt chéo kịch tính báo động khói tím phía Đông',
    'Urgent diagonal split panel with distant smoke reveal above and sprinting heroes below (3 panels total)',
    'Top diagonal panel: a thin, sinister ribbon of pale violet sleeping-incense smoke curling out from the carved eaves of the Eastern Imperial Bedchamber; lower left panel shows Thẩm Thanh Loan gasping in alarm pointing east; lower right panel shows Lý Triêu Tu and Mộ Dung Sương sprinting rapidly across the sunlit stone courtyard.',
    'Bright morning courtyard daylight contrasted starkly against sinister pale violet smoke',
  ],

  // HỒI 4: Diệu Thủ Hồi Xuân & Giữ Trọn Thánh Giá
  [
    4,
    1,
    'Bố cục 3 ô mềm mại dịu mắt trong tẩm điện',
    'Three calm interior panels inside the silk-curtained imperial bedchamber',
    'Left feature panel: serene Diệp Thanh Dao gently pressing a cool herbal-soaked white cloth over the resting Retired Emperor\'s nose beside silk curtains; top-right panel: pure-Tang physician Ngụy Hồng Linh swiftly pushing open carved wooden lattice windows to clear the violet mist; bottom-right panel: Thẩm Thanh Loan holding a basin of herbal antidote ready beside the bed.',
    'Soft jade lantern glow, warm silk curtains, and dissipating wisps of lavender smoke',
    ['Thái Thượng Hoàng'],
  ],
  [
    4,
    2,
    'Lưới 2×2 phản đòn bất ngờ gọn gàng',
    'Clever 2x2 four-panel ambush-reversal grid',
    'Top-left: a black-clad assassin lunging suddenly through the bedchamber doorway with a dagger; top-right: calm Diệp Thanh Dao blowing a delicate shimmering cloud of golden numbing herbal pollen straight from her palm; bottom-left: the startled assassin stumbling limp onto the floor; bottom-right: Mộ Dung Sương kicking the door wide and pinning the captive cleanly as Lý Triêu Tu arrives.',
    'Sunbeam catching floating golden herbal pollen dust inside warm timber chamber lighting',
  ],
  [
    4,
    3,
    'Cận cảnh thanh tao bàn tay châm kim + ô chuyển sắc thái mặt',
    'Delicate upper macro acupuncture panel over two relief reaction panels (3 panels total)',
    'Upper delicate close-up: Diệp Thanh Dao\'s steady slender fingers placing three fine silver acupuncture needles with precision while Ngụy Hồng Linh checks the Retired Emperor\'s pulse; lower left panel shows the Retired Emperor\'s pale face warming back to rosy health as his eyes flutter open; lower right panel shows Lý Triêu Tu exhaling in deep emotional relief.',
    'Warm amber herbal incense glow and tranquil golden morning interior light',
    ['Thái Thượng Hoàng'],
  ],
  [
    4,
    4,
    'Khung đôi đối xứng xúc động phụ tử trùng phùng',
    'Heartfelt symmetrical twin panels framed by golden silk drapes (2-3 panels)',
    'Left large panel bathed in morning sunbeams through sheer golden bed curtains: Lý Triêu Tu kneeling beside the dragon bed gently placing the united Dragon-Cloud Double Jade into his aged father\'s trembling hands; right panel shows the Retired Emperor smiling tearfully with recognition while Diệp Thanh Dao and Thẩm Thanh Loan watch quietly in the background.',
    'Radiant golden morning sunbeams pouring warmly through sheer imperial yellow silk curtains',
    ['Thái Thượng Hoàng'],
  ],
  [
    4,
    5,
    'Khung toàn cảnh sân trúc thanh tịnh + 2 ô y quán nhân ái',
    'Serene bamboo courtyard field-clinic panorama over two compassionate healing panels (3 panels total)',
    'Upper serene wide panel in an airy bamboo palace courtyard converted into an open field clinic: wounded soldiers from both sides resting peacefully under shade; lower left panel shows Diệp Thanh Dao and Ngụy Hồng Linh carefully wrapping clean linen bandages; lower right panel shows young Lâm An Nhược handing warm bowls of herbal decoction with gentle care.',
    'Fresh spring sunlight dappled through emerald bamboo leaves and crisp clean linen whites',
  ],
  [
    4,
    6,
    'Khung chéo chuyển tiếp khẩn từ cửa Tây Thị',
    'Brisk diagonal transition layout: urgent arrival panel over two close-up briefing panels (3 panels total)',
    'Top diagonal entrance panel: elegant Tô Minh Nguyệt in emerald-gold brocade and female guild matriarch Trình Vân Lăng striding briskly through the courtyard archway carrying urgent grain-price ledgers; lower left panel shows Trình Vân Lăng reporting West Market hoarding rumors earnestly; lower right panel shows Lý Triêu Tu tightening his jaw ready to stabilize the market.',
    'Bright clear midday sunlight with crisp energetic ink lines and warm sandstone tones',
  ],

  // HỒI 5: An Dân Bình Giá & Lập Công Hậu Cần Trường An
  [
    5,
    1,
    'Toàn cảnh phố Tây Thị đông nghịt + ô cận cảnh gian thương',
    'Bustling West Market wide establishing panel over two character contrast panels (3 panels total)',
    'Top wide shot of crowded West Market grain stalls packed with anxious Chang\'an citizens clutching empty cloth rice sacks; lower left panel shows a greedy rice merchant scowling smugly beside tripled price boards; lower right panel shows Tô Minh Nguyệt, Trình Vân Lăng, and burly Trương Phương Hà arriving calmly to reassure the worried crowd.',
    'Warm bustling midday sunlight, golden market dust motes, and vibrant wooden shopfront colors',
  ],
  [
    5,
    2,
    'Khung đối chiếu 3 phần (bảng gỗ niêm yết + cận số liệu)',
    'Three-part analytical layout: large public grain board on left paired with two stacked crowd/official panels on right',
    'Left large panel: Tào Mạnh Linh standing beside a towering timber public notice board displaying neat rows of verified 108-ward granary inventory tallies (abstract ink-brush strokes only, no legible text); top-right panel shows relieved citizens nodding happily as they inspect the open tallies; bottom-right panel shows Lý Triêu Tu and Trình Vân Lăng confirming full granary reserves.',
    'Crisp high-contrast daylight, warm pine notice boards, and clean ink-wash clarity',
  ],
  [
    5,
    3,
    'Lưới 2×2 đối lập công minh & sụp đổ phe đầu cơ',
    'Crisp 2x2 four-panel poetic-justice market grid',
    'Top-left: graceful Tô Minh Nguyệt distributing stamped household grain vouchers smoothly to smiling families; top-right: panicked grain speculator slumping gloomily beside towering unsold rice sacks; bottom-left: determined female guild leader Trình Vân Lăng sealing an illegal hoarding warehouse with official red strips; bottom-right: Lý Triêu Tu overseeing fair orderly rice distribution.',
    'Vibrant emerald silk, cinnabar seal red, and warm rustic market wood tones',
  ],
  [
    5,
    4,
    'Khung ấm áp ngang dài phát cháo nghĩa tình',
    'Heartwarming horizontal upper storytelling panel over two close-up warmth panels (3 panels total)',
    'Upper wide panel at a steaming West Market charity stall: Lý Triêu Tu dressed incognito in a modest dark-cyan scholar tunic ladling hot rice porridge kindly into an elderly citizen\'s wooden bowl beside burly, beaming Trương Phương Hà; lower panels capture grateful elderly smiles and Tô Minh Nguyệt warmly watching the harmony.',
    'Soft golden noon sunlight, rising white porridge steam, and cozy warm ochre tones',
  ],
  [
    5,
    5,
    'Toàn cảnh hoàng hôn Tây Thị phồn hoa trở lại',
    'Lush sunset panorama across upper two-thirds with two joyful lower stroll panels (3 panels total)',
    'Upper sweeping sunset panorama over revitalized West Market: rows of glowing red lanterns lighting up above thriving silk, tea, and grain shops filled with laughing families; lower panels show Tô Minh Nguyệt, Trình Vân Lăng, and Lý Triêu Tu smiling together at the restored prosperity achieved in a single day.',
    'Rich sunset amber, warm rose clouds, and glowing vermilion street lanterns',
  ],
  [
    5,
    6,
    'Khung dọc trang nghiêm cổng Đại Minh Cung ban đêm',
    'Solemn evening Daming Palace gate panorama paired with two close-up council-notice panels (3 panels total)',
    'Left tall architectural panel: imposing illuminated archway of Daming Palace at twilight; top-right panel: Bùi Chiêu Ly gracefully handing a neatly tied conservative royal-clan inquiry scroll to Lý Triêu Tu; bottom-right panel: Ngụy Đồng Trọng standing attentively beside them preparing for tomorrow\'s grand policy debate.',
    'Dusk royal plum-purple sky contrasting with warm golden palace archway lanterns',
  ],

  // HỒI 6: Vấn Sách Điện Thái Cực & Khảo Hạch Giữa Kỳ Chí Tôn
  [
    6,
    1,
    'Toàn cảnh Điện Thái Cực + ô đối đáp trưởng lão',
    'Majestic Taiji Hall council panorama above two dialogue close-up panels (3 panels total)',
    'Top grand interior of Taiji Hall: fragrant incense curling upward between crimson pillars as silver-haired royal clan elders pose formal questions on balancing commerce and agriculture; lower left panel shows Lý Triêu Tu listening with poised composure; lower right panel shows venerable Lâm Văn Tuân and Tô Minh Nguyệt holding trade scrolls ready to support him.',
    'Sacred pale-blue incense haze, cinnabar hall pillars, and crisp morning sunbeams',
  ],
  [
    6,
    2,
    'Khung chân dung nổi bật Bùi Chiêu Ly tranh biện trước triều',
    'Commanding feature portrait of Bùi Chiêu Ly paired with two impressed court reaction panels (3 panels total)',
    'Left commanding feature panel: Bùi Chiêu Ly standing poised in flowing crimson-gold Tang silk Qixiong Ruqun eloquently defending meritocratic governance regardless of birth before the council; top-right panel shows skeptical elders leaning forward captivated by her clarity; bottom-right panel shows Lý Triêu Tu and Ngụy Đồng Trọng exchanging a proud approving glance.',
    'Warm golden sunbeam spotlight illuminating flowing crimson silk drapery',
  ],
  [
    6,
    3,
    'Lưới 2×2 chiến lược biên cương & đồn điền',
    'Grand 2x2 four-panel frontier strategy spread',
    'Top-left: expansive painted Tang frontier scroll map stretching from Guanzhong to the Western Regions laid on a council table; top-right: armored Mộ Dung Sương pointing her baton cleanly at self-sufficient garrison farming hubs; bottom-left: golden vision of fertile frontier wheat fields thriving beside Silk Road caravans; bottom-right: Lý Triêu Tu and Lâm Văn Tuân nodding in strong endorsement.',
    'Antique parchment gold map tones, crisp azure frontier sky, and warm hall timber',
  ],
  [
    6,
    4,
    'Toàn cảnh hào sảng đọc Ngũ Đại Cương Lĩnh Khai Nguyên',
    'Sweeping heroic upper council shot over two riveted court reaction panels (3 panels total)',
    'Upper sweeping wide frame: Lý Triêu Tu standing center-stage in Taiji Hall raising his hand boldly to proclaim the Five Great Kaiyuan Reforms (Law, Agriculture, Commerce, Medicine, Education); lower left panel shows Bùi Chiêu Ly and Ngụy Đồng Trọng radiant with conviction; lower right panel shows rows of court ministers leaning forward deeply inspired.',
    'Brilliant golden sunrays streaming diagonally through tall open palace doors',
  ],
  [
    6,
    5,
    'Khung đối xứng bá quan & thân vương cúi chào tâm phục',
    'Symmetrical high-reverence upper hall panel over two close-up endorsement panels (3 panels total)',
    'Upper symmetrical grand composition: venerable white-bearded Hanlin Chancellor Lâm Văn Tuân and silver-haired royal clan elders rising together in a synchronized bow of wholehearted admiration; lower panels show Ngụy Đồng Trọng bowing in respect and Lý Triêu Tu returning a gracious humble salute.',
    'Rich imperial gold, dignified slate indigo, and warm ceremonial morning radiance',
  ],
  [
    6,
    6,
    'Khung kết Quyển Thượng nắng mai rực rỡ & hoa mai đầu xuân',
    'Radiant Upper-Volume finale panorama over two celebratory decree close-ups (3 panels total)',
    'Upper luminous wide shot: brilliant golden early-spring morning sunbeams pouring through Taiji Hall archway onto Lý Triêu Tu and Bùi Chiêu Ly surrounded by blooming spring plum blossoms across the courtyard; lower panels show lively Thẩm Thanh Loan joyfully delivering the crimson-gold coronation date decree scroll.',
    'Bright auspicious spring morning gold, delicate plum-blossom pink, and warm ivory marble',
  ],

  // HỒI 7: Đại Lễ Đăng Cơ Điện Hàm Nguyên — Cửu Ngũ Chí Tôn
  [
    7,
    1,
    'Khung ghép điện ảnh quá khứ (trái) vs hiện tại (phải)',
    'Poetic cinematic vertical split panel (past left vs present right) with a subtle lower companion panel',
    'Left nostalgic sepia-tinted panel: humble young 9th-rank clerk Lý Triêu Tu in slate-gray robe sipping tea near West Gate clutching his half-jade pendant; right dazzling imperial-gold panel: majestic Emperor Lý Triêu Tu adjusting his black-and-gold Dragon Emperor Robe inside the sunlit hall while Bùi Chiêu Ly and Thẩm Thanh Loan look on warmly.',
    'Nostalgic warm tea-sepia smoothly transitioning into luminous imperial gold brilliance',
  ],
  [
    7,
    2,
    'Toàn cảnh kỳ vĩ 99 bậc ngọc Điện Hàm Nguyên 4:3',
    'Iconic monumental 4:3 ascending-steps panorama with two side honor-guard insets',
    'Sweeping wide view of Emperor Lý Triêu Tu in black-and-gold Dragon Robe striding steadily up the 99 sunlit white marble steps of Hanyuan Hall beneath auspicious multicolored clouds, flanked by fluttering dragon banners, gleaming ceremonial bronze bells, armored Mộ Dung Sương standing guard, and dignified Ngụy Đồng Trọng leading court officials.',
    'Radiant auspicious morning sunlight, rainbow-tinted clouds, vermilion banners, and gleaming gold',
  ],
  [
    7,
    3,
    'Cận cảnh trao Truyền Quốc Ngọc Tỷ đầy xúc động',
    'Emotional medium close-up feature panel flanked by two reverence panels (3 panels total)',
    'Center emotional medium shot: Thẩm Thanh Loan in luminous tangerine-amber silk kneeling with joyful glistening eyes raising the golden box of the Imperial Jade Seal with both hands; side panels show Emperor Lý Triêu Tu lifting the jade seal solemnly toward all four directions while Bùi Chiêu Ly watches proudly.',
    'Pure celebratory morning brilliance, shimmering jade, and radiant gold lacquer',
  ],
  [
    7,
    4,
    'Góc cận oai nghiêm tuyên thệ trước vạn dân',
    'Regal upper close-up oath panel over a vast bowing plaza panorama below (2-3 panels)',
    'Upper regal close-up framed by warm golden halo rays: Emperor Lý Triêu Tu holding aloft his inaugural tax-relief and amnesty edict with deep compassion and resolve; lower wide panel shows Bùi Chiêu Ly, Tô Minh Nguyệt, and thousands of officials and Chang\'an citizens bowing joyfully across the sunlit square.',
    'Luminous golden sun-halo, imperial black-and-gold silk, and festive crimson banners',
  ],
  [
    7,
    5,
    'Toàn cảnh phố Trường An pháo hoa ban ngày & cánh hoa mẫu đơn',
    'Festive aerial Chang\'an celebration panorama over two joyful hero-and-youth panels (3 panels total)',
    'Upper festive aerial street vista across Chang\'an: golden daytime celebratory fireworks sparkling above tiled roofs while peony petals drift over cheering crowds; lower left panel shows Diệp Thanh Dao, Tô Minh Nguyệt, and Mộ Dung Sương smiling together under falling petals; lower right panel shows children Lâm Tú Anh and Lâm Tuấn Minh waving little festive flags happily.',
    'Joyful kaleidoscope of peony pink, sunlit gold, sky azure, and warm festival crimson',
    ['Lâm Tuấn Minh'],
  ],
  [
    7,
    6,
    'Khung hoàng hôn ấm áp trao Kim Sách định hôn hậu',
    'Tender golden-sunset balcony centerpiece paired with two intimate reaction panels (3 panels total)',
    'Center romantic sunset frame on the high balcony of Hanyuan Hall: Emperor Lý Triêu Tu gently taking Bùi Chiêu Ly\'s hand with a warm affectionate smile and presenting the crimson-gold imperial betrothal and investiture scroll (Golden Investiture Book) while lively Thẩm Thanh Loan smiles happily from the doorway holding red silk ribbons.',
    'Romantic rose-gold twilight glow, soft peach clouds, and warm glowing balcony lanterns',
  ],

  // HỒI 8: Sắc Phong Hoàng Hậu Bùi Chiêu Ly & Ngũ Đại Công Thần
  [
    8,
    1,
    'Khung toàn thân lộng lẫy Hoàng Hậu Bùi Chiêu Ly tiến điện',
    'Dazzling full-figure ceremonial procession centerpiece flanked by two admiring court panels (3 panels total)',
    'Grand full-figure procession down the crimson carpet of Linde Hall: Empress Bùi Chiêu Ly breathtaking in her layered vermilion-and-gold embroidered Phoenix Empress Gown and nine-tail golden phoenix crown walking with serene grace toward Emperor Lý Triêu Tu; side panel shows silver-haired matriarch Trình Minh Hà wiping a proud joyful tear.',
    'Opulent imperial ruby crimson, luminous pearl highlights, and spun gold embroidery',
  ],
  [
    8,
    2,
    'Khung đôi cận cảnh Đế Hậu đồng tâm trên thềm ngọc',
    'Regal twin portrait on the white jade dais with a warm lower accompaniment panel (3 panels total)',
    'Left-right twin dais portrait: Empress Bùi Chiêu Ly receiving the Golden Empress Book with both hands, her clear intelligent eyes meeting Emperor Lý Triêu Tu\'s steady devoted smile; lower panel shows Thẩm Thanh Loan raising ceremonial ribbons as court musicians play joyful chimes.',
    'Soft warm palace lantern radiance blending with sunlit gilded columns',
  ],
  [
    8,
    3,
    'Lưới 2×2 kiêu hãnh phong tướng & đại sứ nữ kiệt',
    'Proud 2x2 four-panel heroine investiture spread',
    'Top-left: armored Mộ Dung Sương kneeling proudly to receive the bronze Western Frontier Grand General Tiger Tally from Emperor Lý Triêu Tu; top-right: Mộ Dung Sương rising tall with spear gleaming; bottom-left: elegant Tô Minh Nguyệt in emerald-gold brocade receiving the Golden Silk Road Trade Envoy Medallion; bottom-right: both heroines saluting side by side with radiant pride.',
    'Bold polished silver-bronze armor sheen, emerald jewel silk, and royal gold lighting',
  ],
  [
    8,
    4,
    'Khung đôi thanh nhã Viện trưởng Diệp & Nữ học sĩ Thẩm',
    'Graceful twin celebration panels paired with an approving Emperor inset (3 panels total)',
    'Left graceful frame: serene Diệp Thanh Dao in misty mint-jade silk cradling the Imperial Medical Academy Dean seal with a gentle modest smile; right joyful frame: vivacious Thẩm Thanh Loan hugging her golden Imperial Cabinet Scholar seal brightly; top corner inset shows Emperor Lý Triêu Tu smiling warmly at both.',
    'Fresh celadon jade green, warm tangerine amber, and sparkling palace morning light',
  ],
  [
    8,
    5,
    'Toàn cảnh yến tiệc hoa mẫu đơn cùng toàn thể cố nhân',
    'Warm grand peony-garden banquet panorama over two lively toast panels (3 panels total)',
    'Upper blooming peony garden banquet bathed in spring sun: loyal companions gathered warmly around carved banquet tables; lower left panel shows Ngụy Đồng Trọng, white-bearded Lâm Văn Tuân, female guild leader Trình Vân Lăng, and Tào Mạnh Linh clinking wine cups; lower right panel shows archive keeper Trình Nhật Linh, physician Ngụy Hồng Linh (no glasses), and burly Trương Phương Hà laughing heartily.',
    'Vibrant banquet crimson, lush peony magenta, fresh garden green, and warm afternoon sun',
    ['Lâm Văn Tuân', 'Ngụy Hồng Linh', 'Trương Phương Hà'],
  ],
  [
    8,
    6,
    'Khung cắt chéo bất ngờ chim bồ câu quân báo biên cương',
    'Sudden dramatic diagonal break: landing pigeon top-left over urgent dispatch close-up below (3 panels total)',
    'Top-left panel: a white carrier pigeon fluttering down onto a carved peony marble balustrade with a brass message tube tied to its leg; middle panel: Mộ Dung Sương swiftly unrolling the frontier scroll, her expression hardening into warrior focus; bottom panel: Emperor Lý Triêu Tu and Empress Bùi Chiêu Ly exchanging a calm decisive look.',
    'Cool sudden cloud shadow sweeping across golden afternoon banquet light',
  ],

  // HỒI 9: Bất Chiến Nhi Khuất Nhân Chi Binh — Ngoại Giao Biên Cương
  [
    9,
    1,
    'Toàn cảnh kỳ vĩ núi tuyết Nhạn Môn Quan 4:3',
    'Sweeping snow-dusted Yanmen Pass panorama above two commanding frontier close-ups (3 panels total)',
    'Upper epic vista beneath snow-capped Yanmen Mountain Pass: thirty thousand disciplined Tang heavy cavalry standing immovable as mountains beneath snapping crimson dragon standards while distant steppe envoys look on stunned; lower panels show armored Mộ Dung Sương surveying the pass beside Emperor Lý Triêu Tu and Empress Bùi Chiêu Ly.',
    'Crisp glacial silver mountain sky, snow-white ridges, and bold crimson banners',
  ],
  [
    9,
    2,
    'Khung đối thoại trong trướng gấm đấu trí không tiếng gươm',
    'Tense nomadic grand-tent negotiation layout: wide center frame plus two close-ups (3 panels total)',
    'Center frame inside an ornate fur-draped steppe command tent: weathered Northern Steppe Khan resting a heavy hand on his sword hilt to test Tang resolve; left close-up shows Emperor Lý Triêu Tu and Empress Bùi Chiêu Ly calmly pouring steaming hot Chang\'an tea with serene dignity; right close-up shows Mộ Dung Sương standing poised like steel behind them.',
    'Rich warm tapestry crimson and hearth firelight contrasting against chilly steppe daylight outside',
    ['Khả Hãn Phương Bắc'],
  ],
  [
    9,
    3,
    'Lưới 2×2 thuyết phục mở chợ biên mậu trà — lụa — ngựa',
    'Persuasive 2x2 four-panel border-trade negotiation grid',
    'Top-left: Tô Minh Nguyệt unrolling a detailed map showing three cooperative border trade passes; top-right: steppe chieftains\' eyes lighting up as they examine compressed Chang\'an tea bricks and shimmering rolled silk; bottom-left: sturdy steppe horses grazing peacefully beside merchant trade caravans; bottom-right: Emperor Lý Triêu Tu and Empress Bùi Chiêu Ly smiling at the mutual win-win accord.',
    'Warm amber tent gold, rich woven silk textures, and crisp open steppe daylight',
  ],
  [
    9,
    4,
    'Khung ấm áp nhân ái Diệp Thanh Dao trao thuốc cứu gia súc',
    'Touching diplomatic goodwill panel paired with two emotional reaction insets (3 panels total)',
    'Main panel inside the command tent: serene Diệp Thanh Dao gracefully presenting open cedar chests filled with dried winter herbs to cure steppe herd plague; right top inset shows the deeply moved Northern Steppe Khan rising to place a hand across his heart in a respectful bow; bottom inset shows Emperor Lý Triêu Tu and Mộ Dung Sương nodding in quiet warmth.',
    'Gentle golden hearth glow illuminating cedar herb chests and sincere expressions',
    ['Khả Hãn Phương Bắc'],
  ],
  [
    9,
    5,
    'Khung toàn cảnh hoàng hôn ký hòa ước trên thảo nguyên',
    'Grand golden-hour steppe peace-signing panorama over two joyous celebration panels (3 panels total)',
    'Upper expansive sunset tableau across golden steppe grasslands: Emperor Lý Triêu Tu and the Northern Steppe Khan stamping a ten-year bilateral peace treaty together; lower left panel shows Mộ Dung Sương and Tô Minh Nguyệt witnessing the seal; lower right panel shows steppe horsehead-fiddle players harmonizing with Tang bamboo flutists.',
    'Radiant amber-vermilion steppe sunset washing across vast golden grass',
    ['Khả Hãn Phương Bắc'],
  ],
  [
    9,
    6,
    'Khung khải hoàn nắng xuân cổng thành & đề án Quốc Tử Giám',
    'Bright spring homecoming panorama at Chang\'an Gate paired with two eager reform panels (3 panels total)',
    'Upper bright spring scene: imperial carriage returning through Chang\'an\'s flower-lined city gate under warm spring sunshine; lower left panel shows vivacious Thẩm Thanh Loan skipping beside the carriage holding rolled architectural blueprints for the expanded National Academy; lower right panel shows Emperor Lý Triêu Tu and Empress Bùi Chiêu Ly smiling in anticipation.',
    'Vibrant spring willow green, warm cherry-blossom sunbeams, and joyful gold',
  ],

  // HỒI 10: Hưng Học Quốc Tử Giám & Khoa Cử Chiêu Hiền
  [
    10,
    1,
    'Toàn cảnh Tàng Thư Lâu hai tầng tràn nắng mở cửa dân thường',
    'Sun-drenched two-story Public Library panorama over two joyful visitor panels (3 panels total)',
    'Upper wide view of the newly inaugurated two-story wooden Public Library overflowing with warm sunlight: commoners, young scholars, and children eagerly stepping through tall open lattice doors to read stacked scrolls; lower panels show Emperor Lý Triêu Tu, Empress Bùi Chiêu Ly, and delighted Thẩm Thanh Loan welcoming citizens at the entrance.',
    'Warm golden cedar wood, crisp sunlit paper whites, and inviting morning light',
  ],
  [
    10,
    2,
    'Khung lãng mạn uyên bác Hoàng Hậu khai giảng Nữ Học Viện',
    'Graceful plum-blossom courtyard lecture scene paired with two student close-ups (3 panels total)',
    'Main wide panel in a blooming plum-blossom academy courtyard: Empress Bùi Chiêu Ly standing gracefully at a wooden podium teaching poetry and governance to eager female students; lower panels zoom on poised Lâm An Nhược and cheerful Lâm Tú Anh taking brisk brush notes with bright inspired eyes.',
    'Soft blossom-pink drifting petals, sunlit ivory scrolls, and regal vermilion-gold silk',
  ],
  [
    10,
    3,
    'Lưới 2×2 kỳ thi thực học đa ngành công bằng',
    'Crisp 2x2 four-panel practical civil-examination grid',
    'Top-left: Tào Mạnh Linh drafting practical treasury accounting questions on bamboo slips and paper; top-right: Diệp Thanh Dao grading fresh medicinal herb identification trays; bottom-left: venerable Lâm Văn Tuân overseeing clerks pasting anonymous name-seals over exam papers; bottom-right: focused young examinees writing earnestly in orderly sunlit exam booths.',
    'Clear bright academic morning daylight, crisp black ink, and tidy warm timber',
  ],
  [
    10,
    4,
    'Khung tươi vui Lâm Tuấn Minh trình bày mô hình guồng nước tre',
    'Charming bright demonstration panel paired with two approving imperial reaction panels (3 panels total)',
    'Main bright courtyard panel: clever young boy Lâm Tuấn Minh eagerly turning a finely crafted miniature bamboo irrigation waterwheel model splashing clear water in a wooden basin; top-right panel shows Emperor Lý Triêu Tu smiling warmly with keen interest; bottom-right panel shows Thẩm Thanh Loan clapping cheerfully.',
    'Crisp morning sunshine, sparkling clear water droplets, and fresh bamboo greens',
  ],
  [
    10,
    5,
    'Khung đối thoại trang trọng tân khoa Trạng Nguyên can gián',
    'Solemn palace-exam throne hall panel over two focused reaction close-ups (3 panels total)',
    'Upper dramatic hall shot: a humble cotton-robed top-scoring scholar kneeling courageously on the marble floor presenting his examination essay exposing stone-skimping corruption on the Guanzhong river levee; lower panels show Emperor Lý Triêu Tu leaning forward with deep respect beside Empress Bùi Chiêu Ly and startled Ngụy Đồng Trọng.',
    'Dramatic shaft of golden sunlight piercing the solemn high throne hall',
  ],
  [
    10,
    6,
    'Khung chuyển cảnh vi hành mặc thanh bào lên ngựa',
    'Adventurous incognito departure silhouette above two preparation insets (3 panels total)',
    'Upper scenic departure shot outside the misty city gate: Emperor Lý Triêu Tu dressed simply in a classic sky-cyan scholar travel robe mounting a sturdy horse alongside plain-cloaked Ngụy Đồng Trọng and Tào Mạnh Linh heading toward the mist-veiled Wei River; lower panels capture their quiet determined expressions before the summer rains.',
    'Cool pre-rain slate blue, misty willow river horizon, and crisp rustic cyan',
  ],

  // HỒI 11: Vi Hành Trị Thủy & Thiết Lập Kỷ Cương Pháp Trị
  [
    11,
    1,
    'Khung mưa bụi bờ sông Vị Thủy đầy chân thực',
    'Atmospheric rain-misted river levee panel over two heartfelt interview panels (3 panels total)',
    'Upper atmospheric wide frame on the muddy Wei River embankment in soft drizzle: incognito Emperor Lý Triêu Tu in a sky-cyan scholar robe holding an oiled bamboo umbrella speaking kindly with weathered levee workers about missing foundation boulders; lower panels show Ngụy Đồng Trọng and Tào Mạnh Linh observing the flimsy earthen dam gravely.',
    'Moody rain-soaked river slate gray contrasted with warm amber oiled-paper umbrella glow',
  ],
  [
    11,
    2,
    'Khung điều tra 3 ô đối chiếu sổ sách vs bãi đá thực tế',
    'Investigative 3-panel audit layout: ledger confrontation left over two evidence panels right',
    'Left panel inside a rainy worksite timber shed: Tào Mạnh Linh fanning stone purchase invoices cleanly before a sweating, panicked levee supervisor; top-right panel shows the sparse riverside stone yard holding barely a third of the billed blue-stone boulders; bottom-right panel shows incognito Lý Triêu Tu and female guild ally Trình Vân Lăng exchanging a decisive look.',
    'Sharp overcast storm daylight, pale anxious highlights, and wet blue-gray quarry stone',
  ],
  [
    11,
    3,
    'Lưới 2×2 uy nghiêm lộ diện Thiên Tử xử án đại công vô tư',
    'Commanding 2x2 four-panel imperial-reveal justice grid',
    'Top-left: Ngụy Đồng Trọng striding forward flashing the gleaming Golden Imperial Token as thunder clears; top-right: armored Mộ Dung Sương and Tang guards swiftly apprehending the corrupt noble relative; bottom-left: sky-cyan robed Emperor Lý Triêu Tu standing tall with unmistakable imperial majesty; bottom-right: overjoyed levee laborers kneeling in tears of gratitude.',
    'Striking golden sunbeams breaking sharply through parting dark storm clouds',
  ],
  [
    11,
    4,
    'Khung thư phòng ban hành Luật Khắc Tên Đá Đê phòng họa',
    'Warm evening palace study panel paired with two drafting close-ups (3 panels total)',
    'Main evening candlelit study panel in Daming Palace: Empress Bùi Chiêu Ly in Phoenix silk gracefully drafting the accountability decree requiring each supervisor\'s name to be carved permanently into every levee boulder; side panels show Emperor Lý Triêu Tu in Dragon Robe approving the text and Tào Mạnh Linh organizing inspection seals.',
    'Focused warm desk-lamp amber glow, rich dark wood shelves, and luminous silk tones',
  ],
  [
    11,
    5,
    'Toàn cảnh nắng cầu vồng sau bão trên sông Vị Thủy vững chãi',
    'Breathtaking post-storm rainbow vista panorama above two joyful harvest panels (3 panels total)',
    'Upper breathtaking wide vista along the Wei River after heavy summer rain: the newly rebuilt blue-stone levee holding back foaming floodwaters effortlessly beneath a bright rainbow arching over lush emerald rice paddies; lower panels show burly Trương Phương Hà cheering with farmers while Emperor Lý Triêu Tu and Diệp Thanh Dao smile peacefully on the bank.',
    'Fresh rain-washed emerald green, sparkling turquoise river spray, and radiant rainbow sky',
  ],
  [
    11,
    6,
    'Khung rộng cổng Đại Minh đón quốc thư sứ bộ vạn quốc',
    'Grand welcoming horizon at Daming Palace gate over two gilded-letter close-ups (3 panels total)',
    'Upper wide sunlit panorama from Daming Palace archway: stately caravans of envoys from Persia, the Western Regions, Silla, and Japan approaching with congratulatory banners; lower panels show Tô Minh Nguyệt joyfully presenting stacked gilded state letters to Emperor Lý Triêu Tu and Empress Bùi Chiêu Ly.',
    'Luminous golden noon brilliance, crisp azure sky, and gleaming metallic gold foil',
  ],

  // HỒI 12: Khai Nguyên Sơ Thành & Khải Mở Thịnh Thế HSK 6
  [
    12,
    1,
    'Khung rạng sáng đại điện trình báo cáo Khai Nguyên đại thắng',
    'Bright morning throne-hall report panorama over two proud court close-ups (3 panels total)',
    'Upper radiant dawn throne-hall view: Tào Mạnh Linh and Ngụy Đồng Trọng stepping forward together holding silk-bound first-year Kaiyuan state ledgers showing lower farm taxes yet doubled treasury prosperity; lower panels show Emperor Lý Triêu Tu and Empress Bùi Chiêu Ly smiling with quiet pride from the jade dais.',
    'Crisp joyous palace dawn illumination, sunlit ivory stone, and gilded imperial trim',
    ['Ngụy Đồng Trọng'],
  ],
  [
    12,
    2,
    'Khung trang trọng công bố bộ sách Đại Đường An Dân Sách',
    'Ceremonial publication reveal centerpiece paired with two admiring court panels (3 panels total)',
    'Center ceremonial frame: vivacious Thẩm Thanh Loan lifting a freshly woodblock-printed golden-silk volume while Empress Bùi Chiêu Ly formally introduces the governance compendium to civil and military officials; lower inset shows Emperor Lý Triêu Tu nodding warmly as ministers applaud.',
    'Warm amber lacquer, golden silk bookbinding sheen, and bright hall daylight',
  ],
  [
    12,
    3,
    'Khung tuyệt mỹ Ngũ Mỹ Nhân tề tựu vườn mẫu đơn Ngự Hoa Viên',
    'Showstopping wide ensemble portrait of all Five Heroines framed by blooming imperial peonies (1-3 panels)',
    'Luminous full-spread celebration beneath lush blooming peonies in the Imperial Garden: Empress Bùi Chiêu Ly in vermilion-gold Phoenix Gown, fierce Mộ Dung Sương in silver-crimson armor, elegant Tô Minh Nguyệt in emerald brocade, serene Diệp Thanh Dao in mint-jade silk, and radiant Thẩm Thanh Loan in tangerine-amber silk raising spring porcelain teacups together in sisterhood.',
    'Opulent peony blush, celadon jade, emerald, cinnabar vermilion, and spun golden sunlight',
  ],
  [
    12,
    4,
    'Toàn cảnh đêm hoa đăng Trường An rực dải ngân hà trên mặt đất',
    'Breathtaking night lantern panorama across Chang\'an over two joyful festival close-ups (3 panels total)',
    'Upper sweeping night festival panorama: bustling peaceful avenues of Chang\'an glowing with tens of thousands of lotus lanterns like a river of stars on earth; lower left panel shows happy families and laughing children strolling past burly Trương Phương Hà\'s lantern-lit teahouse; lower right panel shows Emperor Lý Triêu Tu and Empress Bùi Chiêu Ly admiring the peaceful city lights together.',
    'Warm golden lantern reflections glowing richly against deep velvet indigo night sky',
  ],
  [
    12,
    5,
    'Khung bản đồ Con Đường Tơ Lụa vạn thương vân tập',
    'Sweeping illuminated Silk Road map panel paired with two visionary hero panels (3 panels total)',
    'Upper sweeping illustrated parchment-and-gold vista map stretching from Chang\'an westward across oases, deserts, and seas toward India, Persia, and the Mediterranean with tiny shimmering trade caravans; lower panels show Emperor Lý Triêu Tu, Tô Minh Nguyệt, and Mộ Dung Sương looking ahead confidently toward the global summit.',
    'Rich antique parchment gold, lapis lazuli ocean blue, and glowing desert amber',
  ],
  [
    12,
    6,
    'Đại kết cục Panorama 4:3 bình minh Con Đường Tơ Lụa — Khai mở HSK 6',
    'Grand cinematic finale 4:3 single-horizon sunrise panorama framed cleanly in ornate Tang gold border',
    'Apotheosis grand finale panorama atop the sunlit battlements of Chang\'an: Emperor Lý Triêu Tu in black-and-gold Dragon Robe standing at the center flanked harmoniously by all Five Heroines (Empress Bùi Chiêu Ly, Thẩm Thanh Loan, Tô Minh Nguyệt, Diệp Thanh Dao, and Mộ Dung Sương), cloaks and ribbons fluttering in the warm breeze as they gaze together toward the blazing golden sunrise over the Silk Road launching Book 6.',
    'Apotheosis molten-gold sunrise radiance, rose-amber horizon clouds, and luminous imperial splendor',
  ],
];

const CANONICAL_CHARACTER_KEYS = Object.keys(HSK5_CHARACTER_VISUAL_LOCKS);

function collectSceneCharacters(
  bibleCast: string[],
  cameraAndPose: string,
  extraVisualCast?: string[]
): string[] {
  const seen = new Set<string>();
  const ordered: string[] = [];

  const addCanonical = (raw: string) => {
    const matched = CANONICAL_CHARACTER_KEYS.find(
      (key) => raw.includes(key) || key.includes(raw)
    );
    const label = matched ?? raw;
    if (!seen.has(label)) {
      seen.add(label);
      ordered.push(label);
    }
  };

  for (const name of bibleCast) {
    addCanonical(name);
  }
  if (extraVisualCast) {
    for (const name of extraVisualCast) {
      addCanonical(name);
    }
  }
  for (const key of CANONICAL_CHARACTER_KEYS) {
    if (cameraAndPose.includes(key) && !seen.has(key)) {
      seen.add(key);
      ordered.push(key);
    }
  }

  return ordered;
}

function buildAll72Prompts(): Hsk5SceneArtPrompt[] {
  return HSK5_72_SPECS.map(
    ([
      hoiNumber,
      sceneNumber,
      panelLayoutVi,
      panelLayoutEn,
      cameraAndPose,
      lightingPalette,
      extraVisualCast,
    ]) => {
      const bible = HSK5_SCRIPT_BIBLE[hoiNumber - 1];
      const scene = bible?.scenes[sceneNumber - 1];

      const rawCast = scene?.cast ?? ['Lý Triêu Tu', 'Bùi Chiêu Ly'];
      const resolvedCast = collectSceneCharacters(rawCast, cameraAndPose, extraVisualCast);

      const stylingNotes = resolvedCast
        .map((charName) => `- ${charName}: ${resolveHsk5CharacterVisualLock(charName, hoiNumber, sceneNumber)}`)
        .join('\n');

      // Reference-only canonical scene dialogue (NOT baked into image; overlaid interactively by app)
      const speechBubbles = scene
        ? [`${scene.dialogue.speaker}: "${scene.dialogue.hanzi}"`]
        : [];

      const fullPrompt = [
        `[HSK 5 · Episode ${hoiNumber} · Scene ${sceneNumber}/6]`,
        `Style & Frame: ${HSK5_MASTER_ART_STYLE}`,
        `Format & Panel Layout: 4:3 horizontal manhua page — ${panelLayoutEn}.`,
        `Visual Composition & Action: ${cameraAndPose}`,
        `Lighting & Palette: ${lightingPalette}.`,
        `Character Visual Locks (Exact Episode ${hoiNumber} Continuity):\n${stylingNotes}`,
        `Negative & Overlay-Safe Rules: ${HSK5_NEGATIVE_CONSTRAINTS}`,
      ].join('\n\n');

      return {
        hoiNumber,
        sceneNumber,
        title: scene?.title ?? `Cảnh ${sceneNumber}`,
        aspectRatio: '4:3',
        panelLayout: panelLayoutVi,
        panelLayoutEn,
        speechBubbles,
        characterStyling: stylingNotes,
        fullPrompt,
      };
    }
  );
}

export const HSK5_ART_PROMPTS: Hsk5SceneArtPrompt[] = buildAll72Prompts();

export function getHsk5ArtPrompt(hoiNumber: number, sceneNumber: number): Hsk5SceneArtPrompt | null {
  return (
    HSK5_ART_PROMPTS.find(
      (item) => item.hoiNumber === hoiNumber && item.sceneNumber === sceneNumber
    ) ?? null
  );
}

export function formatHsk5ArtPromptsMarkdown(): string {
  const lines: string[] = [
    '# BỘ 72 PROMPT VẼ TRANH MANHUA HSK 5 — THIÊN 5: CỬU NGŨ CHÍ TÔN (4:3 · CHUẨN THỐNG NHẤT)',
    '',
    '## Phong Cách Tổng Thể (Master Visual Bible — Đồng bộ HSK 1–4)',
    `- **Style**: ${HSK5_MASTER_ART_STYLE}`,
    '- **Tỉ lệ khung**: `4:3` ngang, viền giấy cổ kem ánh mây vàng góc khung (khớp chuẩn sân khấu truyện tranh HSK 1–4).',
    '- **Quy tắc không chữ**: Toàn bộ 72 prompt đều yêu cầu **KHÔNG vẽ chữ, KHÔNG vẽ bong bóng thoại sẵn** trên tranh để app tự phủ bong bóng Hán tự + Pinyin tương tác (bấm nghe âm thanh / bật tắt bong bóng sạch sẽ không che mặt).',
    '- **Khóa phục trang tự động theo từng Hồi/Cảnh**:',
    '  - *Lý Triêu Tu*: Hồi 1–6 mặc triều phục Nhất phẩm Nhiếp chính tím-đỏ thêu mây vàng (riêng Hồi 5 Cảnh 4 vi hành chợ Tây mặc thanh bào); Hồi 7 Cảnh 1 tách đôi Quá khứ (Lục sự Cửu phẩm) vs Hiện tại (Long bào); Hồi 7–12 mặc Long bào huyền kim (riêng Hồi 10 Cảnh 6 & Hồi 11 Cảnh 1–3 vi hành sông Vị Thủy mặc thanh bào giản dị).',
    '  - *Bùi Chiêu Ly*: Hồi 1–7 mặc Tề Hung Nhu Quần lụa đỏ-vàng (chưa đội Phượng quan); từ Hồi 8–12 mặc Phượng bào đỏ thắm & mũ Cửu Phượng Hoàng hậu.',
    '  - *Tuyến nhân vật phụ chuẩn xác*: Trình Vân Lăng (nữ chưởng quỹ 46 tuổi), Trình Nhật Linh & Ngụy Hồng Linh & Tào Mạnh Linh thuần cổ trang Đường **tuyệt đối không đeo kính**.',
    '',
  ];

  for (const bible of HSK5_SCRIPT_BIBLE) {
    lines.push('---');
    lines.push(`## Hồi ${bible.hoiNumber}: ${bible.title} (${bible.chineseTitle})`);
    lines.push(`- **Bối cảnh**: ${bible.setting}`);
    lines.push(`- **Ngữ pháp trọng tâm**: ${bible.grammarFocus}`);
    lines.push('');

    const promptsInHoi = HSK5_ART_PROMPTS.filter((p) => p.hoiNumber === bible.hoiNumber);
    for (const promptItem of promptsInHoi) {
      lines.push(`### Hồi ${promptItem.hoiNumber} · Cảnh ${promptItem.sceneNumber}: ${promptItem.title}`);
      lines.push(`- **Bố cục khung**: ${promptItem.panelLayout}`);
      if (promptItem.speechBubbles.length > 0) {
        lines.push(`- **Thoại đinh tham chiếu (App tự phủ bong bóng, không vẽ lên tranh)**: ${promptItem.speechBubbles.join(' | ')}`);
      }
      lines.push('');
      lines.push('```text');
      lines.push(promptItem.fullPrompt);
      lines.push('```');
      lines.push('');
    }
  }

  return lines.join('\n');
}
