import { HSK6_SCRIPT_BIBLE } from './hsk6ScriptBible';

export interface Hsk6SceneArtPrompt {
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

export const HSK6_MASTER_ART_STYLE =
  'High-craft High Tang Golden Age historical romance and grand diplomacy manhua matching the Chang\'an series style (HSK 1-5 visual continuity): clean 4:3 horizontal multi-panel comic page framed by a warm antique cream parchment outer border with subtle golden Tang corner cloud scrolls, crisp dark-ink panel borders and gutters, refined hand-drawn ink linework with expressive painterly cel-shading, opulent lapis lazuli, imperial vermilion, celadon jade, twilight gold, and pearl tones, cinematic lighting. STRICTLY NO text, NO speech bubbles, NO Chinese/English/Vietnamese letters, NO captions, NO watermarks, NO modern eyeglasses; leave clean open breathing space near speakers for interactive app dialogue overlays.';

export const HSK6_NEGATIVE_CONSTRAINTS =
  'STRICTLY ZERO text, ZERO speech bubbles, ZERO written characters of any language (even on scrolls, plaques, banners, books, or lanterns—use abstract decorative calligraphy strokes or pure Tang cloud/lotus emblems only), ZERO captions, ZERO watermarks, ZERO modern items or eyeglasses. Keep clear negative space near characters\' upper shoulders/heads so interactive speech bubbles can overlay cleanly without covering faces.';

/**
 * Canonical base visual locks for HSK 6 characters (+3 years continuity from HSK 5,
 * synchronized with heroinesData.ts, supportingCastData.ts, and drawn HSK 1-4 bespoke artwork).
 * Dynamic per-scene costume states (Imperial -> Drought Field -> Incognito -> Grand Festival)
 * are resolved cleanly by resolveHsk6CharacterVisualLock() so no scene ever gets conflicting outfits.
 */
export const HSK6_CHARACTER_VISUAL_LOCKS: Record<string, string> = {
  'Lý Triêu Tu':
    'Charismatic commanding Tang Emperor (age 27), high neat topknot; Imperial court & diplomacy (Hồi 1–2, 3 Cảnh 6, 4–9, 10 Cảnh 1–4, 12): majestic black-and-gold Dragon Emperor Robe (玄底金纹龙袍) with Tang imperial gold crown and jade belt; Guanzhong drought relief (Hồi 3 Cảnh 1–5): simple rolled-sleeve coarse linen field travel tunic (NO Dragon Robe); Incognito West Gate reunion (Hồi 10 Cảnh 5–6 & Hồi 11): classic sky-cyan Tang scholar cloak over ivory silk inner robe with simple jade pin.',
  'Bùi Chiêu Ly':
    'Radiant graceful Tang Empress & diplomat (age 26) with delicate crimson forehead huadian mark; Imperial state occasions (Hồi 1–9, 10 Cảnh 1–4, 12): regal vermilion-and-gold embroidered Phoenix Empress Gown (凤袍霞帔) with translucent silk drape and nine-tail golden phoenix crown; Incognito reunion (Hồi 10 Cảnh 5–6 & Hồi 11): refined crimson-and-gold Tang silk Qixiong Ruqun with fluttering gauze shawl and gold peony hairpins (NO Empress Phoenix Crown).',
  'Mộ Dung Sương':
    'Fierce athletic Naval & Cavalry Grand Marshal (age 27), high dark-brown ponytail with silver hair clasp; Military & maritime scenes: sculpted bronze-and-silver lamellar Tang battle armor over crimson silk tunic with flowing scarlet cape and silver spear or commander saber; Drought trench digging (Hồi 3): practical rolled-sleeve crimson-and-slate field tunic; Incognito stroll (Hồi 10 Cảnh 5–6 & Hồi 11): casual Tang crimson-ivory civilian tunic with brocade-sheathed saber; Finale festival (Hồi 12 Cảnh 2 & 6): festive ruby-crimson and silver embroidered Tang banquet silk gown.',
  'Tô Minh Nguyệt':
    'Elegant shrewd Silk Road Maritime Commerce Envoy (age 26), emerald-teal and spun-gold brocade Tang silk Ruqun gown with graceful drape, pearl drop earrings, holding gilded trade charter, inlaid abacus, or brass maritime compass.',
  'Diệp Thanh Dao':
    'Serene ethereal Imperial Medical Academy Dean (age 25), layered mint-jade and ivory Tang silk Ruqun dress with delicate lotus sash, jade hairpin, carrying rosewood field medicine chest or herbal pouches.',
  'Thẩm Thanh Loan':
    'Vivacious charming Imperial Canon Chief Editor & Palace Scholar (age 24), warm tangerine-amber and cream Tang silk Ruqun with fluttering ribbons, twin jade hairpins, holding gold-silk bound scrolls or writing brush.',
  'Hồ Hồng Nhung':
    'Redeemed Dunhuang Oasis apothecary (age 28): completely unadorned with NO old black pipe and NO lavish purple brocade, hair tied in a simple bun with a plain wooden hairpin, wearing modest sand-beige and muted sage linen medical robe, gentle humble yet resolute expression caring for desert families.',
  'Tào Mạnh Linh':
    'Sharp-eyed veteran Revenue Minister (age 35), tall topknot pinned with horizontal wooden hairpin and two neat side locks, deep indigo-and-gold Tang ministerial robe with geometric Tang trim, holding brass balance scales, abacus, or customs scrolls (strictly NO glasses).',
  'Ngụy Đồng Trọng':
    'Dignified Senior Grand Councilor (age 49) with neatly trimmed silver-streaked beard, black Tang official futou cap, dark violet-gold ministerial robe and jade court tablet.',
  'Lâm Văn Tuân':
    'Venerable white-bearded Imperial Academy Grand Chancellor (age 73), solemn slate-blue silk scholarly robe and black scholar cap, serene wise expression.',
  'Trình Vân Lăng':
    'Charismatic, sharp-eyed Tang woman merchant guild alliance leader (age 49, female) in deep teal Silk Road brocade Tang coat with gold embroidery and neat pinned bun, bold chivalrous bearing.',
  'Trình Nhật Linh':
    'Calm, diligent Tang male archive keeper and master woodblock printer (age 44, male) in neat blue-teal Tang clerk workshop tunic with rolled sleeves and black cloth cap, holding freshly printed botanical block sheet, pure Tang historical look (strictly NO glasses).',
  'Ngụy Hồng Linh':
    'Calm, compassionate senior Tang male imperial physician (age 43, male) in white Tang medical robe with sky-blue trim, neat dark topknot, carrying herbal field satchel, pure Tang historical look (strictly NO glasses).',
  'Trương Phương Hà':
    'Tall, burly, stout-bellied jovial West Gate Teahouse proprietor (age 41) with broad shoulders and hearty warm smile, wearing rugged warm ochre linen coat with rolled sleeves.',
  'Trình Minh Hà':
    'Graceful silver-haired Tang noble matriarch (age 69) in dark burgundy embroidered silk Tang jacket and jade brooch, warm dignified smile.',
  'Lâm An Nhược':
    'Poised young Tang female imperial academy editor (age 20) in refined pastel apricot-peach Tang Ruqun holding editorial brush and silk-bound scroll.',
  'Lâm Tú Anh':
    'Lively radiant young Tang female merchant guild stewardess (age 18) in festive coral-pink Tang silk dress carrying glowing lotus lantern or trade ledger.',
  'Lâm Tuấn Minh':
    'Clever energetic young Tang male waterworks engineer (age 16) in neat sky-cyan craftsman tunic holding miniature tiered wooden waterwheel blueprint.',
};

/**
 * Returns the exact, contradiction-free visual lock for a character in a specific Hồi & Cảnh of HSK 6.
 */
export function resolveHsk6CharacterVisualLock(
  name: string,
  hoiNumber: number,
  sceneNumber: number
): string {
  const isDroughtField = hoiNumber === 3 && sceneNumber <= 5;
  const isIncognito =
    (hoiNumber === 10 && sceneNumber >= 5) || hoiNumber === 11;
  const isFinaleBanquetGown =
    hoiNumber === 12 && (sceneNumber === 2 || sceneNumber === 6);

  if (name === 'Lý Triêu Tu') {
    if (isDroughtField) {
      return 'Charismatic commanding Tang Emperor (age 27) doing hands-on drought relief in a modest rolled-sleeve coarse hemp-linen travel tunic and simple cloth hairband (NO Dragon Robe, NO imperial crown), earnest compassionate expression.';
    }
    if (isIncognito) {
      return 'Charismatic Tang Emperor (age 27) strolling incognito in a classic sky-cyan Tang scholar cloak over ivory silk inner robe with simple jade hairpin and half-jade pendant at waist (NO Dragon Robe, NO imperial crown), warm relaxed smile.';
    }
    return 'Charismatic commanding Tang Emperor (age 27), high topknot with Tang imperial gold crown, majestic black-and-gold Dragon Emperor Robe (玄底金纹龙袍) with imperial jade belt.';
  }

  if (name === 'Bùi Chiêu Ly') {
    if (isIncognito) {
      return 'Graceful radiant Tang noblewoman (age 26) strolling incognito with delicate crimson forehead huadian mark, refined updo with gold peony hairpins, wearing crimson-and-gold Tang silk Qixiong Ruqun with fluttering translucent gauze shawl (NOT wearing Empress Phoenix Crown).';
    }
    return 'Radiant Tang Empress & diplomat (age 26) with delicate crimson forehead huadian mark, wearing regal vermilion-and-gold embroidered Phoenix Empress Gown (凤袍霞帔) with luminous silk drape and ornate nine-tail golden phoenix crown.';
  }

  if (name === 'Mộ Dung Sương') {
    if (isDroughtField) {
      return 'Fierce athletic Tang female general (age 27), high dark-brown ponytail tied with crimson cord, practical rolled-sleeve crimson-and-slate field work tunic and sturdy boots (NO heavy parade armor), energetic resolute gaze.';
    }
    if (isIncognito) {
      return 'Poised athletic Tang woman (age 27) strolling incognito with high dark-brown ponytail and silver clasp, wearing casual crimson-and-ivory Tang civilian silk tunic and light travel cloak with brocade-sheathed saber (NO heavy armor), rare relaxed smile.';
    }
    if (isFinaleBanquetGown) {
      return 'Radiant athletic Tang female Grand Marshal (age 27) in festive ruby-crimson and silver-embroidered High Tang banquet silk gown with high dark-brown ponytail and ornate silver phoenix hairpins (NO heavy battle armor), proud joyous smile.';
    }
    return 'Fierce athletic Naval & Cavalry Grand Marshal (age 27), high dark-brown ponytail with silver clasp, sculpted bronze-and-silver lamellar Tang battle armor fitted over crimson silk tunic, flowing scarlet cape, long silver spear or commander saber, sharp resolute eyes.';
  }

  if (name === 'Tô Minh Nguyệt' && isIncognito) {
    return 'Elegant shrewd Tang woman (age 26) strolling incognito in a lighter early-story emerald-jade and cream Tang silk Ruqun with delicate pearl earrings and folded silk fan, cheerful warm smile.';
  }

  if (name === 'Diệp Thanh Dao' && isIncognito) {
    return 'Serene graceful Tang physician (age 25) strolling incognito in a light mint-jade and ivory casual Tang silk Ruqun with simple jade hairpin, peaceful warm smile.';
  }

  if (name === 'Thẩm Thanh Loan' && isIncognito) {
    return 'Vivacious charming Tang young woman (age 24) strolling incognito in a cheerful early-story tangerine-amber and cream Tang silk Ruqun with fluttering ribbons and twin jade hairpins, bright playful grin.';
  }

  if (name === 'Lâm Tuấn Minh' && hoiNumber <= 4) {
    return 'Clever energetic teenage Tang waterworks inventor (age 14-15) in neat sky-cyan craftsman tunic holding miniature tiered wooden waterwheel model or bronze star chart.';
  }

  if (name === 'Lâm An Nhược' && hoiNumber <= 4) {
    return 'Poised young Tang female scholar (age 18-19) in soft apricot-peach Tang Ruqun holding herbal scroll or translation tablets.';
  }

  return (
    HSK6_CHARACTER_VISUAL_LOCKS[name] ??
    'Authentic High Tang Dynasty historical attire matching their court or civilian station, pure historical look with strictly no modern glasses.'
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

const HSK6_72_SPECS: SceneSpec[] = [
  // HỒI 1: Hội Nghị Vạn Quốc Trường An & Quang Cảnh Thịnh Đường
  [
    1,
    1,
    'Toàn cảnh kỳ vĩ 4:3 mở đầu Đại lộ Chu Tước + 2 cận cảnh Đế Hậu',
    'Monumental upper aerial panorama over two regal lower inset close-up panels (3 panels total)',
    'Upper monumental aerial establishing view down sun-drenched hundred-pace Zhuque Avenue lined with thirty-six foreign envoy delegations riding camels, white elephants, and bearing fluttering silk banners; lower left inset frames Emperor Lý Triêu Tu and Empress Bùi Chiêu Ly smiling serenely from the palace balustrade; lower right inset shows Marshal Mộ Dung Sương standing proudly on ceremonial honor guard.',
    'Blinding golden morning sun, imperial vermilion banners, and luminous lapis lazuli sky',
  ],
  [
    1,
    2,
    'Bố cục 3 ô trang nhã tại sảnh lưu ly Hồng Lô Quán',
    'Graceful wide glazed-pavilion centerpiece paired with two side diplomatic close-ups (3 panels total)',
    'Main panel inside the luminous glazed-tile reception hall of Honglu Pavilion: graceful Empress Bùi Chiêu Ly greeting Persian and Silla ambassadors with regal poise; side panels show vivacious Thẩm Thanh Loan coordinating multilingual court translators beside carved ivory tables while Tô Minh Nguyệt arranges silk welcome gifts.',
    'Warm celadon glaze glow, luminous morning sun shafts, and spun-gold silk highlights',
  ],
  [
    1,
    3,
    'Lưới 2×2 triển lãm tinh hoa thủ công Tơ Lụa',
    'Opulent 2x2 four-panel artisanal Silk Road showcase grid',
    'Top-left: gleaming Tang tricolor glazed ceramic horses; top-right: shimmering Sichuan silk bolts and fragrant compressed Chang\'an tea cakes; bottom-left: blown Persian cobalt glassware admired by Trình Vân Lăng; bottom-right: elegant Tô Minh Nguyệt presenting treasures beside smiling Empress Bùi Chiêu Ly.',
    'Rich jewel tones of emerald jade, Persian cobalt glass, amber ceramic, and spun gold',
  ],
  [
    1,
    4,
    'Khung phân tích 3 ô trạm hối đoái tiền tệ Hộ Bộ',
    'Clean 3-panel horizontal-and-split Treasury exchange showcase',
    'Main panel inside the sunlit Ministry of Revenue currency hall: Tào Mạnh Linh adjusting gleaming brass balance scales beside a polished bronze coin-exchange board decorated with clean round coin emblems while bearded Silk Road caravan leaders nod appreciatively; lower panels show Tô Minh Nguyệt and Emperor Lý Triêu Tu reviewing tidy silver-and-copper trade tallies.',
    'Crisp burnished brass sheen, warm parchment cream, and orderly sunlit cedar wood',
  ],
  [
    1,
    5,
    'Toàn cảnh quảng trường hoa đăng vũ điệu Hồ Toàn & Tỳ Bà',
    'Sweeping moonlit lantern plaza panorama over two joyous musical close-ups (3 panels total)',
    'Upper sweeping night festival plaza: whirling Western Regions dancers in crimson silk sashes harmonizing with Chang\'an pipa and bamboo flute musicians beneath glowing palace lanterns; lower panels show radiant Thẩm Thanh Loan clapping in delight beside Emperor Lý Triêu Tu and Empress Bùi Chiêu Ly.',
    'Dazzling starlight indigo sky contrasting with a warm amber sea of lotus lanterns',
  ],
  [
    1,
    6,
    'Khung cắt chéo bất ngờ tin tranh chấp thuế quan từ Tây Thị',
    'Dramatic diagonal tension split with urgent courier close-up (3 panels total)',
    'Diagonal action panel under night palace eaves: breathless Tào Mạnh Linh and worried Tô Minh Nguyệt hurrying forward to report a heated customs-tariff deadlock between foreign merchant guilds at the West Market; lower right panel frames Emperor Lý Triêu Tu and Empress Bùi Chiêu Ly exchanging a calm, decisive glance.',
    'Cool midnight indigo courtyard shadows sliced by urgent vermilion lantern light',
    ['Tào Mạnh Linh'],
  ],

  // HỒI 2: Tranh Chấp Thuế Quan Con Đường Tơ Lụa & Đạo Luật "Một Cửa"
  [
    2,
    1,
    'Khung đối thoại bàn tròn 12 thương bang căng thẳng',
    'Wide upper roundtable council panel over two contrasting reaction close-ups (3 panels total)',
    'Upper wide panel inside the grand International Trade Hall: agitated Persian and Sogdian guild masters slamming stacked provincial toll tallies onto a carved sandalwood table while Emperor Lý Triêu Tu raises a calm, welcoming hand inviting open dialogue; lower panels show Trình Vân Lăng mediating earnestly beside poised Tô Minh Nguyệt.',
    'High-contrast cedar hall shadows illuminated by crisp sunlit dust motes',
  ],
  [
    2,
    2,
    'Khung biểu đồ 3 phần so sánh chi phí thuế chồng chéo',
    'Investigative 3-panel visual route-map breakdown',
    'Left panel: Tào Mạnh Linh unrolling a vermilion-ink Silk Road route map illustrating eight repeated toll barriers draining caravan profits; top-right panel: Tô Minh Nguyệt tapping beads briskly on an inlaid wooden abacus; bottom-right panel: Emperor Lý Triêu Tu nodding thoughtfully at the transparent cost comparison.',
    'Crisp parchment ivory, sharp cinnabar route lines, and warm antique gold trim',
  ],
  [
    2,
    3,
    'Lưới 2×2 lóe sáng sáng kiến "Một Cửa Toàn Tuyến"',
    'Dynamic 2x2 four-panel policy breakthrough grid',
    'Top-left: elegant Tô Minh Nguyệt raising a newly embossed golden Single-Pass Trade Charter scroll; top-right: relieved foreign caravan elders recalculating profits on wooden abacuses; bottom-left: Trình Vân Lăng clasping hands warmly with Western Regions merchants; bottom-right: Tào Mạnh Linh lifting a clean jade customs stamp.',
    'Vibrant celadon jade, polished gold leaf, and optimistic bright morning daylight',
  ],
  [
    2,
    4,
    'Khung chân dung uy nghiêm Hoàng hậu đề xuất Trọng Tài Viện',
    'Regal spotlight portrait centerpiece paired with two admiring diplomatic panels (3 panels total)',
    'Center regal spotlight inside the trade hall: Empress Bùi Chiêu Ly standing gracefully in flowing phoenix silk proposing the Sino-Foreign Commercial Arbitration Board with serene eloquence; side panels show deeply impressed foreign envoys bowing in respect while Emperor Lý Triêu Tu and Ngụy Đồng Trọng listen with proud approval.',
    'Radiant golden sun rim-light illuminating flowing vermilion silk folds',
  ],
  [
    2,
    5,
    'Khung trang trọng 12 ấn triện đóng trên Hiến Chương Lụa Trắng',
    'Historic wide signing tableau over two ceremonial close-ups (3 panels total)',
    'Upper ceremonial tableau: twelve distinctive jade and bronze guild seals stamped neatly in crimson vermilion wax along an immaculate white silk Chang\'an Trade Charter; lower panels show Emperor Lý Triêu Tu and Tô Minh Nguyệt shaking hands warmly with jubilant foreign ambassadors and Trình Vân Lăng.',
    'Pure ceremonial white silk, vibrant cinnabar seal vermilion, and warm antique gold',
  ],
  [
    2,
    6,
    'Khung chuyển cảnh khẩn đất nứt Quan Trung & tin đại hạn',
    'Stark vertical tension panel paired with an urgent throne-room report panel (2-3 panels)',
    'Left stark sunlight panel: parched, sun-cracked Guanzhong wheat fields under a merciless cloudless summer sky; right panel inside the palace hall: Senior Grand Councilor Ngụy Đồng Trọng striding urgently before Emperor Lý Triêu Tu and Empress Bùi Chiêu Ly holding a wooden tray of dry cracked earth.',
    'Harsh parched ochre glare contrasting against cool shadowed imperial pillars',
  ],

  // HỒI 3: Đại Hạn Quan Trung & Thủy Lợi Cứu Dân
  [
    3,
    1,
    'Toàn cảnh đồng bằng Quan Trung nứt nẻ & Thiên tử chân trần',
    'Poignant wide drought-plain panorama over two heartfelt ground-level close-ups (3 panels total)',
    'Upper wide panorama across sun-baked cracked Guanzhong paddies: Emperor Lý Triêu Tu dressed in a modest rolled-sleeve hemp travel tunic kneeling barefoot in dry soil listening intently to weathered elderly farmers; lower panels show anxious Ngụy Đồng Trọng and clever teenage engineer Lâm Tuấn Minh surveying the dry riverbeds.',
    'Scorching golden ochre summer sky, dusty amber earth, and earnest warm skin tones',
  ],
  [
    3,
    2,
    'Khung hội nghị thủy lợi bên mô hình guồng nước bậc thang',
    'Sunlit field command tent centerpiece paired with two blueprint close-up panels (3 panels total)',
    'Main panel inside a sunlit linen field tent: energetic Lâm Tuấn Minh proudly rotating a miniature multi-tier wooden bamboo waterwheel model beside veteran farmers\' hand-drawn Wei River groundwater map; side panels show Emperor Lý Triêu Tu nodding approvingly while Mộ Dung Sương marks canal excavation lines.',
    'Warm filtered canvas tent daylight and crisp carved woodcraft textures',
  ],
  [
    3,
    3,
    'Lưới 2×2 quân dân đào kênh xuyên đêm rực ánh đuốc',
    'Kinetic 2x2 four-panel torchlit night engineering grid',
    'Top-left: Mộ Dung Sương in practical rolled-sleeve field tunic swinging a heavy iron pickaxe side by side with soldiers cutting a stone canal trench; top-right: Emperor Lý Triêu Tu hauling timber shoring beside cheering peasants; bottom-left: tall burly Trương Phương Hà carrying two steaming buckets of cool herbal water; bottom-right: long winding torchlit channel snaking toward the river.',
    'Blazing orange pine-torch flame against deep midnight earth and sweat-glistening highlights',
  ],
  [
    3,
    4,
    'Khung nhân ái Diệp Thanh Dao tại trạm lọc nước phòng dịch',
    'Compassionate open-air medical pavilion centerpiece over two careful preparation close-ups (3 panels total)',
    'Upper panel under a spreading ancient locust tree: serene Diệp Thanh Dao demonstrating clear water trickling through layered bamboo-charcoal and river-sand filtration jars; lower panels show Ngụy Hồng Linh ladling boiled cooling herbal decoction and Lâm An Nhược guiding village mothers calmly.',
    'Cool emerald tree shade, sparkling pure clear water reflections, and soothing mint-ivory tones',
  ],
  [
    3,
    5,
    'Toàn cảnh vỡ òa mở cửa đập — dòng nước bạc ùa về xanh đồng',
    'Explosive wide joyful sluice-opening panorama over two triumphant close-ups (3 panels total)',
    'Upper sweeping panorama: massive timber sluice gates hoisting open through glittering mist as surging silver river water rushes down the newly dug canal into parched terraced fields; lower panels capture ecstatic farmers cheering beside mud-splashed Emperor Lý Triêu Tu, Mộ Dung Sương, and grinning Lâm Tuấn Minh.',
    'Sparkling turquoise water spray bursting under radiant golden afternoon sunbeams',
  ],
  [
    3,
    6,
    'Khung chiều dịu tiếp nhận thư mời giao lưu học giả bốn phương',
    'Warm late-afternoon palace terrace centerpiece paired with a serene close-up (2-3 panels)',
    'Peaceful golden-hour palace terrace back in Chang\'an: Empress Bùi Chiêu Ly and Diệp Thanh Dao presenting Emperor Lý Triêu Tu a silk-wrapped diplomatic invitation bundle sealed with crimson wax ribbons from foreign physicians and astronomers requesting scientific exchange.',
    'Soft honeyed sunset amber bathing an emerald palace garden courtyard',
  ],

  // HỒI 4: Giao Lưu Khoa Học — Bản Thảo, Thiên Văn & Dịch Thuật
  [
    4,
    1,
    'Khung hội thảo Bản Thảo đa quốc gia rực sắc thảo mộc',
    'Sunlit long-table botanical symposium panel over two detailed specimen close-ups (3 panels total)',
    'Upper wide panel inside the Imperial Medical Hall: serene Diệp Thanh Dao and Ngụy Hồng Linh comparing vibrant saffron crocus petals, nutmeg pods, ginseng roots, and botanical brush illustrations alongside bearded Indian and Persian physicians; lower panels capture respectful cross-cultural exchange and delicate herb drawings.',
    'Fresh botanical emerald green, radiant saffron gold, and clean ivory silk',
  ],
  [
    4,
    2,
    'Toàn cảnh Đài Quan Thiên đêm sao quanh Hỗn Thiên Nghi đồng',
    'Atmospheric starlit observatory panorama over two focused stargazing panels (3 panels total)',
    'Upper sweeping night terrace atop the Imperial Observatory: a gleaming bronze Tang Armillary Sphere silhouetted against the shimmering Milky Way while Emperor Lý Triêu Tu, Empress Bùi Chiêu Ly, and young Lâm Tuấn Minh align brass rings with Western Regions star charts beside Persian astronomers.',
    'Deep celestial indigo sky, starlight silver, and burnished antique bronze',
  ],
  [
    4,
    3,
    'Lưới 2×2 Học viện Dịch thuật Tam Ngữ Hán — Phạn — Ba Tư',
    'Scholarly 2x2 four-panel translation academy montage',
    'Top-left: vivacious Thẩm Thanh Loan cross-checking bundled lexicon scrolls beside bilingual scholars; top-right: poised Lâm An Nhược grinding ink delicately at a sunlit cedar desk; bottom-left: freshly brushed reference scrolls hanging neatly to dry across wooden racks; bottom-right: Empress Bùi Chiêu Ly smiling warmly while inspecting neat botanical and astronomical diagrams.',
    'Crisp inkstone black, warm cedar study tables, and luminous ivory paper',
  ],
  [
    4,
    4,
    'Cận cảnh xưởng in khắc mộc bản thoang thoảng mực thông',
    'Intimate 3-panel imperial woodblock printshop sequence',
    'Main panel inside the fragrant pine-ink imperial printing workshop: master artisan Trình Nhật Linh lifting a crisp freshly printed sheet displaying intricate carved medicinal plant illustrations from a pearwood block; side panels show Thẩm Thanh Loan admiring the fine linework and Diệp Thanh Dao checking herbal diagrams carefully.',
    'Warm amber workshop lantern light over polished pearwood blocks and crisp paper',
  ],
  [
    4,
    5,
    'Khung trang trọng trao bộ Tân Tu Bản Thảo bọc gấm thanh ngọc',
    'Harmonious sunlit courtyard presentation centerpiece with two grateful reaction panels (3 panels total)',
    'Main panel in a sunlit willow-shaded courtyard: Diệp Thanh Dao and Empress Bùi Chiêu Ly presenting jade-brocade boxed volumes of the newly compiled Materia Medica to deeply grateful Indian and Persian scholars; lower panels show Emperor Lý Triêu Tu bowing warmly in scholarly fellowship.',
    'Auspicious jade-brocade green, soft willow leaves, and crisp sunlit stone',
  ],
  [
    4,
    6,
    'Khung chiều muộn chồng tấu chương đỏ phe bảo thủ phản đối',
    'Quiet tense twilight study centerpiece paired with a solemn close-up (2-3 panels)',
    'Quiet evening study inside Daming Palace: a tall stack of vermilion-bound conservative court memorials piled on the rosewood imperial desk; venerable white-bearded Lâm Văn Tuân standing respectfully beside calm Emperor Lý Triêu Tu and poised Empress Bùi Chiêu Ly as twilight deepens.',
    'Deep twilight plum shadows illuminated by a single steady bronze desk candle',
  ],

  // HỒI 5: Đại Biện Triều Đường — Dung Hợp Văn Hóa Hay Bảo Thủ?
  [
    5,
    1,
    'Toàn cảnh chính điện Đại Minh Cung mở cuộc đại biện bình đẳng',
    'Majestic wide throne-hall debate panorama over two respectful close-ups (3 panels total)',
    'Upper sweeping view of the Daming Palace Grand Hall: venerable conservative court elders holding jade tablets bowing firmly to voice worries over preserving heritage while Emperor Lý Triêu Tu listens attentively with open respectful posture; lower panels show Ngụy Đồng Trọng and white-bearded Lâm Văn Tuân weighing both sides earnestly.',
    'Solemn cinnabar court pillars pierced by clear golden shafts of morning sunlight',
  ],
  [
    5,
    2,
    'Khung chân dung rực sáng Bùi Chiêu Ly tranh biện sâu sắc',
    'Commanding portrait spotlight paired with two captivated ministerial reaction panels (3 panels total)',
    'Center commanding portrait on the white jade dais: Empress Bùi Chiêu Ly standing radiant in flowing Phoenix Empress Gown speaking with luminous grace and clarity before the assembled court; side panels capture captivated elders nodding thoughtfully beside Emperor Lý Triêu Tu and Thẩm Thanh Loan.',
    'Luminous golden sunbeam spotlight highlighting rich vermilion-and-gold silk folds',
  ],
  [
    5,
    3,
    'Lưới 2×2 dẫn chứng sống động từ Tỳ Bà, Thảo Dược & Tây Thị',
    'Vibrant 2x2 four-panel cultural synthesis visual proof mosaic',
    'Top-left: an inlaid five-string pipa resting beside Tang flutes; top-right: golden walnuts, pomegranates, and fragrant saffron bowls; bottom-left: bustling West Market stalls alive with glass and silk; bottom-right: elegant Tô Minh Nguyệt gesturing calmly toward thriving Chang\'an streets alongside Trình Vân Lăng and Tào Mạnh Linh.',
    'Vibrant Silk Road tapestry colors and lively sunlit metropolitan warmth',
  ],
  [
    5,
    4,
    'Góc máy thấp hào sảng tuyên ngôn "Hải Nạp Bách Xuyên"',
    'Monumental low-angle hero portrait over a sweeping bowing court panorama (2-3 panels)',
    'Upper monumental low-angle hero frame of Emperor Lý Triêu Tu bathed in golden archway sunlight delivering his soaring speech on inclusive greatness with a sweeping commanding arm gesture; lower wide panel shows Empress Bùi Chiêu Ly and senior ministers stirred deeply beside Ngụy Đồng Trọng.',
    'Auspicious radiant sunbeam halo gleaming across black-and-gold Dragon Robe silk',
  ],
  [
    5,
    5,
    'Khung hòa giải ấm áp cựu thần & tân quan bắt tay đồng thuận',
    'Heartwarming wide reconciliation panel paired with two joyful close-ups (3 panels total)',
    'Main panel across the sunlit marble floor of Daming Hall: white-bearded Lâm Văn Tuân smiling deeply and clasping hands cordially with Ngụy Đồng Trọng and younger reform scholars in heartfelt harmony while Emperor Lý Triêu Tu looks on warmly.',
    'Warm balanced morning gold illuminating ivory marble columns and festive robes',
  ],
  [
    5,
    6,
    'Khung hoàng hôn vàng Tào Mạnh Linh ôm sổ tổng kết 5 năm',
    'Golden-sunset palace walkway panorama paired with an eager close-up panel (2-3 panels)',
    'Upper twilight walkway outside Daming Hall: Tào Mạnh Linh striding briskly carrying a neat stack of five gold-tied national review ledgers toward Emperor Lý Triêu Tu and Empress Bùi Chiêu Ly waiting beneath painted eaves.',
    'Burnished sunset amber sky fading into calm imperial palace indigo',
  ],

  // HỒI 6: Khai Nguyên Thịnh Thế & Hành Trình Con Đường Tơ Lụa Trên Biển
  [
    6,
    1,
    'Toàn cảnh 5 bảng sơn son báo cáo thành tựu Ngũ Niên Khai Nguyên',
    'Grand wide assembly hall panorama over two proud ministerial panels (3 panels total)',
    'Upper wide view of the Grand Assembly Hall displaying five towering crimson-lacquered wooden boards decorated with clean pictorial harvest, school, and granary emblems (no readable text); lower panels show Ngụy Đồng Trọng and Tào Mạnh Linh reporting the five-year prosperity milestones proudly to Emperor Lý Triêu Tu.',
    'Rich imperial lacquer crimson, warm sunlit wood grain, and crisp daylight',
  ],
  [
    6,
    2,
    'Khung cận nghiêm cẩn Hoàng đế tự soi 3 điểm cần hoàn thiện',
    'Focused close-up desk study paired with two collaborative counsel panels (3 panels total)',
    'Main close-up inside the imperial study: Emperor Lý Triêu Tu leaning over rolled southern highway and rural school maps circling three frontier regions gently with a vermilion brush; side panels show Empress Bùi Chiêu Ly and Thẩm Thanh Loan offering earnest practical notes.',
    'Focused warm desk lantern glow and crisp ink-and-vermilion map contrast',
  ],
  [
    6,
    3,
    'Lưới 2×2 hải đồ xanh mở ra Con Đường Tơ Lụa Trên Biển',
    'Sweeping 2x2 four-panel maritime trade vision spread',
    'Top-left: elegant Tô Minh Nguyệt unrolling a vibrant azure ocean chart tracing sea lanes from Yangzhou and Guangzhou across Southeast Asia toward the Indian Ocean; top-right: detailed wooden model of a sleek multi-masted Tang ocean junk; bottom-left: Trình Vân Lăng tracing wind currents excitedly; bottom-right: Emperor Lý Triêu Tu gazing toward distant seas with vision.',
    'Brilliant oceanic turquoise, antique gold maritime map tones, and crisp white sail accents',
  ],
  [
    6,
    4,
    'Khung kiêu hãnh Mộ Dung Sương tuyên thệ lập hạm đội hộ tống',
    'Heroic low-angle shipyard portrait paired with two proud fleet panels (3 panels total)',
    'Main heroic frame at the imperial shipyard: Grand Marshal Mộ Dung Sương in sculpted bronze-and-silver Tang battle armor standing tall beside a carved dragon warship prow pledging peaceful naval escort across southern waters; side panels show Emperor Lý Triêu Tu and Tô Minh Nguyệt nodding with steadfast confidence.',
    'Steely silver armor highlights, carved cedar hulls, and deep sea-slate blue sky',
  ],
  [
    6,
    5,
    'Khung tỉ mỉ chuẩn bị tủ thuốc viễn dương & hải đồ song ngữ',
    'Cozy 3-panel maritime preparation alcove montage',
    'Left panel: serene Diệp Thanh Dao sealing moisture-proof rosewood sea chests filled with dried citrus slices and anti-seasickness herbs; top-right: Thẩm Thanh Loan tying silk cords around illustrated star-and-coastline navigation scrolls; bottom-right: Tô Minh Nguyệt inspecting brass compasses with quiet satisfaction.',
    'Warm sandalwood brown, fresh sage herb greens, and sunlit harbor amber',
  ],
  [
    6,
    6,
    'Toàn cảnh bình minh Dương Châu trăm cánh buồm trắng căng gió',
    'Breathtaking wide sunrise harbor panorama over two triumphant saluting panels (3 panels total)',
    'Upper breathtaking dawn horizon over Yangzhou port: hundreds of crisp white silk sails billowing across golden river waters heading toward the open ocean; lower panels capture Emperor Lý Triêu Tu, Empress Bùi Chiêu Ly, and Tô Minh Nguyệt raising a joyful farewell salute from the harbor terrace.',
    'Triumphant molten-gold sunrise reflecting across vast shimmering silver-blue waters',
  ],

  // HỒI 7: Thương Cảng Quảng Châu & Thu Phục Hải Tặc Bể Nam
  [
    7,
    1,
    'Toàn cảnh thương cảng Quảng Châu rực nắng nhiệt đới bốn phương',
    'Vivid tropical Guangzhou harbor panorama over two lively dockside panels (3 panels total)',
    'Upper sweeping tropical maritime port panorama at Guangzhou: towering crimson-sailed Tang merchant ships moored beside Arabian dhows and Southeast Asian vessels unloading celadon porcelain, tea bricks, and fragrant spices; lower panels show Tô Minh Nguyệt greeting foreign sea captains beside Emperor Lý Triêu Tu and Mộ Dung Sương.',
    'Bright tropical azure water, terracotta tiled harbor roofs, and vibrant sunlit gold',
  ],
  [
    7,
    2,
    'Khung hành động Mộ Dung Sương đứng mũi kỳ hạm rẽ sóng bao vây',
    'Dynamic naval flagship action centerpiece paired with two sea-tactics panels (3 panels total)',
    'Main dynamic frame on the surging flagship bow: fierce Mộ Dung Sương bracing her wind-whipped scarlet cape on the towering Tang warship prow directing a disciplined crescent encirclement around a mist-shrouded cove; lower panels show Emperor Lý Triêu Tu signaling restraint beside alert naval officers.',
    'Crisp sea-foam white, deep storm-teal swells, and vivid fluttering scarlet cape',
  ],
  [
    7,
    3,
    'Lưới 2×2 thẩm vấn nhân văn vạch rõ nỗi khổ ngư dân mất thuyền',
    'Emotional 2x2 four-panel ship-deck compassion grid',
    'Top-left: ragged weather-beaten coastal fishermen kneeling on the wooden deck explaining typhoon-shattered boats and debts; top-right: close-up of Emperor Lý Triêu Tu\'s deeply empathetic eyes discerning truth beyond surface labels; bottom-left: Mộ Dung Sương sheathing her saber thoughtfully; bottom-right: Empress Bùi Chiêu Ly offering warm tea and dry cloaks to the fishermen\'s children.',
    'Clear honest midday sea-deck light with gentle warm human shadows',
  ],
  [
    7,
    4,
    'Khung ấm áp trao thẻ Hoa Tiêu Hải Lộ & thuyền mới cho ngư dân',
    'Inspiring sunlit wharf ceremony centerpiece over two joyful family panels (3 panels total)',
    'Upper inspiring wharf tableau: Emperor Lý Triêu Tu and Tô Minh Nguyệt presenting gleaming bronze compass-emblem maritime pilot tokens and gesturing toward freshly caulked fishing skiffs lined along the dock; lower panels capture weeping, grateful coastal families bowing beside smiling Trình Vân Lăng.',
    'Joyful warm harbor afternoon sunlight and shimmering jade coastal waves',
  ],
  [
    7,
    5,
    'Toàn cảnh hoàng hôn tím hồng bên ngọn Hải Đăng Đá Trường Thọ',
    'Iconic coastal twilight panorama over two serene lighthouse terrace panels (3 panels total)',
    'Upper breathtaking twilight headland panorama: a tall white-stone coastal lighthouse blazing warmly atop rocky cliffs guiding international merchant sails safely across calm indigo surf; lower panels show Emperor Lý Triêu Tu, Empress Bùi Chiêu Ly, and Mộ Dung Sương gazing peacefully out over the tranquil sea.',
    'Luminous lavender-rose twilight sky, calm indigo waves, and warm amber beacon glow',
  ],
  [
    7,
    6,
    'Khung cắt chéo bất ngờ lá thư không dấu sen từ phương Tây',
    'Dramatic quiet ship-cabin reveal with two solemn close-up panels (3 panels total)',
    'Main quiet candlelit cabin panel: Emperor Lý Triêu Tu unfolding a plain, unadorned Western Regions linen-paper letter bearing no red lotus seal (contrasting sharply with old memories) beside Empress Bùi Chiêu Ly and Diệp Thanh Dao, their expressions turning deeply compassionate at an urgent frontier desert-fever plea.',
    'Soft warm ship-cabin lantern gold against cool moonlit ocean porthole blue',
  ],

  // HỒI 8: Hồi Ức Tây Vực — Cuộc Gặp Lại Hồ Hồng Nhung Hoàn Lương
  [
    8,
    1,
    'Toàn cảnh đoàn xe Ngự Y cờ đỏ phi nhanh giữa nắng vàng sa mạc',
    'Dynamic wide desert caravan panorama over two resolute medical-escort panels (3 panels total)',
    'Upper sweeping desert caravan panorama: imperial medical wagons flying crisp red herb-emblem banners racing across billowing golden sand dunes toward a distant emerald Dunhuang oasis; lower panels show Diệp Thanh Dao checking herbal chests beside Ngụy Hồng Linh and resolute Emperor Lý Triêu Tu.',
    'Blazing golden desert sand dunes contrasting against a hopeful emerald oasis horizon',
  ],
  [
    8,
    2,
    'Khung xúc động gặp lại Hồ Hồng Nhung giản dị áo vải chăm trẻ',
    'Deeply moving tent-threshold reunion centerpiece paired with two tender close-ups (3 panels total)',
    'Main heartfelt reunion frame inside a sunlit canvas oasis clinic: completely transformed Hồ Hồng Nhung in plain sand-beige linen apothecary robe with simple wooden hairpin tenderly spooning cooling herbal broth to a feverish desert child, looking up with quiet humility as Diệp Thanh Dao and Empress Bùi Chiêu Ly enter warmly.',
    'Soft humble sunlit tent glow filled with floating golden dust motes',
  ],
  [
    8,
    3,
    'Lưới 2×2 Diệp Thanh Dao — Hồ Hồng Nhung — Ngụy Hồng Linh cứu dịch',
    'Heartfelt 2x2 four-panel selfless desert healing montage',
    'Top-left: serene Diệp Thanh Dao gently checking a feverish elder\'s pulse; top-right: redeemed Hồ Hồng Nhung soothing anxious oasis villagers warmly in their local dialect; bottom-left: Ngụy Hồng Linh stirring a steaming giant bronze herbal cauldron beside glowing embers; bottom-right: cool damp cloths bringing relief under the starry desert sky.',
    'Warm comforting hearthfire orange blending with soothing mint-herb steam and indigo dusk',
  ],
  [
    8,
    4,
    'Khung tuyệt mỹ trăng bạc hồ Nguyệt Nha Tuyền hóa giải ân oán',
    'Poetic nocturnal crescent-oasis tableau over two serene closure panels (3 panels total)',
    'Upper poetic moonlit panorama beside the silvery Crescent Moon Spring nestled among desert dunes: still water reflecting bright stars as Hồ Hồng Nhung bows deeply with clasped hands in peaceful closure while Emperor Lý Triêu Tu and Empress Bùi Chiêu Ly return a serene, forgiving nod.',
    'Luminous moonlight silver, deep desert night indigo, and mirror-calm spring reflections',
  ],
  [
    8,
    5,
    'Khung khánh thành Trạm Y Tế Hữu Nghị Đại Đường — Tây Vực',
    'Sunlit multi-ethnic oasis clinic celebration centerpiece over two warm farewell panels (3 panels total)',
    'Upper sunlit oasis gathering: a freshly carved wooden clinic signboard adorned with an intertwined Tang lotus and oasis palm emblem raised above cheering desert families; lower panels show Diệp Thanh Dao and Emperor Lý Triêu Tu entrusting herbal medical scrolls to smiling Hồ Hồng Nhung.',
    'Bright hopeful desert morning sun, warm terracotta timber, and fresh oasis greenery',
  ],
  [
    8,
    6,
    'Khung sao trời Đôn Hoàng 36 sứ thần gửi thiệp Hòa Bình Trường An',
    'Star-studded Dunhuang terrace panorama paired with a glowing invitation close-up (2-3 panels)',
    'Upper starlit Dunhuang pavilion terrace: Emperor Lý Triêu Tu, Empress Bùi Chiêu Ly, and Tô Minh Nguyệt holding thirty-six gilded silk peace-summit invitation scrolls tied with multicolor tassels beneath clear Silk Road constellations.',
    'Sparkling deep cobalt desert night sky and auspicious shimmering gold foil',
  ],

  // HỒI 9: Hiệp Ước Hòa Bình Trường An & Đỉnh Cao Ngoại Giao Đại Đường
  [
    9,
    1,
    'Toàn cảnh Thượng đỉnh 36 nước tại Điện Lân Đức bàn tròn đàn hương',
    'Magnificent symmetrical wide Linde Hall summit panorama over two diplomatic close-ups (3 panels total)',
    'Upper grand summit vista inside Linde Hall: thirty-six foreign ambassadors in diverse ceremonial robes seated equally around a vast circular sandalwood table draped in silk banners while Emperor Lý Triêu Tu opens equal dialogue; lower panels show Empress Bùi Chiêu Ly and Ngụy Đồng Trọng welcoming delegates warmly.',
    'Regal emerald, crimson silk banners, polished sandalwood, and radiant palace daylight',
  ],
  [
    9,
    2,
    'Khung trang nghiêm Hoàng Hậu Bùi Chiêu Ly tuyên đọc Tuyên Ngôn 4 Trụ Cột',
    'Majestic ceremonial podium portrait paired with two applauding assembly panels (3 panels total)',
    'Main majestic podium view: radiant Empress Bùi Chiêu Ly in full Phoenix Empress Gown proclaiming the Four Pillars of Friendship from a carved white-jade lectern with serene dignity; side panels show standing foreign envoys applauding warmly beside proud Emperor Lý Triêu Tu and Thẩm Thanh Loan.',
    'Luminous golden sun backlight illuminating imperial crimson tapestry and jade carvings',
  ],
  [
    9,
    3,
    'Lưới 2×2 nghi thức ký kết song ngữ 5 văn tự trên cuộn lụa vàng',
    'Historic 2x2 four-panel multi-nation treaty sealing spread',
    'Top-left: a sweeping golden silk treaty scroll unfurled with neat decorative rhythmic brush-stroke columns (abstract calligraphy texture, no readable letters); top-right: Thẩm Thanh Loan guiding ambassadors calmly; bottom-left: Tào Mạnh Linh presenting cinnabar vermilion seal boxes; bottom-right: thirty-six distinctive wax and jade impressions gleaming side by side.',
    'Gilded silk sheen, crisp cinnabar vermilion seals, and luminous ceremonial light',
  ],
  [
    9,
    4,
    'Khung tươi xanh trồng hàng cây hữu nghị Mẫu Đơn — Lựu — Ô Liu',
    'Vibrant lakeside Peace Garden panorama over two joyful sapling-planting panels (3 panels total)',
    'Upper sunlit lakeside palace garden: serene Diệp Thanh Dao, armored Grand Marshal Mộ Dung Sương, and smiling Tô Minh Nguyệt planting blooming peony, pomegranate, and olive saplings side by side with diverse foreign ambassadors.',
    'Crisp spring botanical greens, blossom pinks, and sparkling turquoise palace lake',
  ],
  [
    9,
    5,
    'Toàn cảnh Quốc yến thơ ca & ẩm thực bốn phương rực hoa đăng',
    'Lavish moonlit open-air state banquet panorama over two festive close-ups (3 panels total)',
    'Upper opulent open-air palace banquet illuminated by floating lotus lanterns: international envoys raising wine cups in joyful poetic toast while hearty burly Trương Phương Hà and palace chefs present steaming multicultural dishes; lower panels show Emperor Lý Triêu Tu and Empress Bùi Chiêu Ly smiling radiantly.',
    'Festive ruby crimson, glowing golden lantern sea, and warm culinary hearth hues',
  ],
  [
    9,
    6,
    'Khung đêm tĩnh tại Tàng Thư Các khởi thảo Đại Đường Khai Nguyên Điển',
    'Quiet midnight candlelit Imperial Library centerpiece paired with an intimate brush close-up (2-3 panels)',
    'Main tranquil midnight library panel: surrounded by towering cedar scroll shelves, Emperor Lý Triêu Tu, Empress Bùi Chiêu Ly, and venerable white-bearded Lâm Văn Tuân opening a pristine blank gold-silk bound codex volume ready to chronicle the era\'s wisdom.',
    'Focused warm bronze candlelight, deep cedar library shelves, and luminous ivory paper',
  ],

  // HỒI 10: Đại Đường Khai Nguyên Điển & Kế Thừa Thế Hệ Mới
  [
    10,
    1,
    'Toàn cảnh 60 quyển Đại Đường Khai Nguyên Điển gáy lụa vàng rực nắng',
    'Sun-flooded Imperial Archive wide table panorama over two emotional close-ups (3 panels total)',
    'Upper sunlit Imperial Archive chamber: sixty pristine gold-silk bound volumes stacked majestically across a long rosewood table with subtle golden Tang cloud-scroll borders on their covers; lower panels show elderly Chancellor Lâm Văn Tuân wiping a joyful tear beside proud Emperor Lý Triêu Tu and Empress Bùi Chiêu Ly.',
    'Pure golden morning sunbeams illuminating reverent antique cedar and spun gold silk',
  ],
  [
    10,
    2,
    'Khung xúc động lễ trao ấn kế thừa cho An Nhược, Tuấn Minh & Tú Anh',
    'Vibrant National Academy courtyard ceremony centerpiece over two proud generational close-ups (3 panels total)',
    'Upper celebratory courtyard beneath blooming crimson flame trees: grown-up young leaders Lâm An Nhược, Lâm Tuấn Minh, and Lâm Tú Anh bowing gracefully to receive jade editorial, engineering, and commerce seals from Emperor Lý Triêu Tu as proud mentors beam from the colonnade.',
    'Fresh celebratory floral corals, bright sky cyan, warm apricot silk, and crisp sunlight',
  ],
  [
    10,
    3,
    'Lưới 2×2 văn hóa đọc sách & tiếng Hán lan khắp 108 phường',
    'Lively 2x2 four-panel everyday Chang\'an reading culture montage',
    'Top-left: bustling neighborhood bookstalls crowded with eager students; top-right: smiling Silk Road merchants practicing graceful ink brushwork at an outdoor pavilion; bottom-left: cheerful Thẩm Thanh Loan and Trình Nhật Linh distributing fresh woodblock primers; bottom-right: radiant Lâm Tú Anh listening as children recite verse beneath a locust tree.',
    'Cheerful warm street daylight, cozy paper ivory, and vibrant daily Tang textures',
  ],
  [
    10,
    4,
    'Khung hoài niệm ấm áp trước ngọc bội & cây bút lông Hồi 1',
    'Intimate quiet palace study centerpiece paired with a treasured keepsake macro close-up (2-3 panels)',
    'Main tender close-up inside a sunlit quiet study: a humble bamboo writing brush, a worn brass West Market clerk badge, and the joined Dragon-Cloud Double Jade resting on a rosewood stand beside Emperor Lý Triêu Tu\'s gentle hand; side panel shows Empress Bùi Chiêu Ly and Thẩm Thanh Loan smiling softly in fond remembrance.',
    'Soft nostalgic honey-amber window light and luminous translucent emerald jade',
  ],
  [
    10,
    5,
    'Khung tươi vui Đế Hậu & Ngũ Mỹ Nhân đổi thường phục chuẩn bị vi hành',
    'Delightful lively palace gallery panorama over two playful incognito prep panels (3 panels total)',
    'Main joyful sunlit palace gallery: Lý Triêu Tu dressed in his classic incognito sky-cyan scholar cloak alongside all five heroines—Bùi Chiêu Ly, Thẩm Thanh Loan, Tô Minh Nguyệt, Diệp Thanh Dao, and Mộ Dung Sương—dressed in light, breezy early-story casual Tang silk Ruqun and tunics giggling warmly as they prepare to slip out for tea.',
    'Fresh youthful pastel apricot, mint jade, emerald teal, and sky-cyan morning light',
    ['Thẩm Thanh Loan'],
  ],
  [
    10,
    6,
    'Toàn cảnh nắng thu dịu nhẹ trở lại Cổng Tây Trường An năm xưa',
    'Warm nostalgic autumn West Gate panorama mirroring Series Opening over two happy stroll panels (3 panels total)',
    'Upper nostalgic sunlit panorama of the grand West Gate archway of Chang\'an bathed in golden autumn mist—echoing the very first scene of the series yet far cleaner, richer, and teeming with smiling townsfolk; lower panels show incognito Lý Triêu Tu, Bùi Chiêu Ly, and Thẩm Thanh Loan strolling happily through the gate.',
    'Golden autumn foliage glow, soft morning mist, and classic warm Chang\'an dawn',
  ],

  // HỒI 11: Trở Lại Quán Trà Cửa Tây & Chén Trà Tri Âm
  [
    11,
    1,
    'Khung ấm áp Trương Phương Hà mở cửa Trà Lâu Cửa Tây đón cố nhân',
    'Cozy steaming teahouse doorway welcome centerpiece paired with two joyful greeting panels (3 panels total)',
    'Main warm panel at the timber doorway of the West Gate Teahouse with fragrant tea steam drifting beneath glowing yellow lanterns: burly jovial Trương Phương Hà beaming widely with a steaming Longjing teapot as incognito sky-cyan-clad Lý Triêu Tu and playful Thẩm Thanh Loan pause merrily at the threshold.',
    'Rich roasted-tea amber, cozy wooden lantern radiance, and curling white tea steam',
  ],
  [
    11,
    2,
    'Khung hài hước Thẩm Thanh Loan diễn lại cú va rơi công văn Hồi 1',
    'Delightful lighthearted comedy centerpiece paired with two laughing close-ups (3 panels total)',
    'Main joyful comedy panel inside the sunlit timber teahouse: vivacious Thẩm Thanh Loan hugging an armful of bamboo scrolls playfully reenacting her clumsy Episode 1 collision with sparkling mischievous eyes; lower panels show Bùi Chiêu Ly laughing gracefully behind her silk sleeve and Lý Triêu Tu grinning warmly.',
    'Bright cheerful wood-paneled daylight, warm amber accents, and glowing joyful expressions',
  ],
  [
    11,
    3,
    'Lưới 2×2 Tào Mạnh Linh, Trình Vân Lăng & Ngụy Đồng Trọng nâng chén',
    'Heartwarming 2x2 four-panel old-friends teahouse reunion grid',
    'Top-left: Tào Mạnh Linh laughing heartily while ribbing his old three-hour ledger puzzle; top-right: Trình Vân Lăng raising her porcelain teacup with bold warm camaraderie; bottom-left: dignified Ngụy Đồng Trọng smiling serenely beside steaming teapots; bottom-right: all three clinking porcelain cups across the round mahogany tea table in lifelong friendship.',
    'Warm camaraderie amber, deep indigo-teal silk, and rich polished mahogany wood',
  ],
  [
    11,
    4,
    'Khung thanh thản Diệp Thanh Dao rót trà cúc & Mộ Dung Sương tra kiếm vào vỏ',
    'Peaceful afternoon teahouse balcony panel paired with two tranquil close-ups (3 panels total)',
    'Main serene afternoon booth overlooking bustling West Market rooftops: Diệp Thanh Dao pouring pale golden chrysanthemum tea gently into celadon cups while Mộ Dung Sương rests her brocade-sheathed saber calmly on the table with a rare relaxed smile beside Tô Minh Nguyệt.',
    'Soft sage-green chrysanthemum tea hues and tranquil late-afternoon golden light',
  ],
  [
    11,
    5,
    'Khung lãng mạn lắng đọng Lý Triêu Tu & Bùi Chiêu Ly trên cầu đá hoàng hôn',
    'Poetic romantic sunset bridge centerpiece paired with a tender hand-holding close-up (2-3 panels)',
    'Main poetic centerpiece on the arched West Market stone bridge bathed in molten honey sunset: incognito sky-cyan-robed Lý Triêu Tu gently clasping Bùi Chiêu Ly\'s hand as they gaze over glowing canal boats drifting beneath willow branches, while Tô Minh Nguyệt smiles fondly from the distant embankment.',
    'Molten honey sunset reflections, soft rose-violet sky, and tranquil golden canal water',
  ],
  [
    11,
    6,
    'Khung pháo hoa ngọc lục bảo & vàng rực bầu trời khai hội Đêm Thịnh Thế',
    'Dazzling festival-opening night sky panorama over an excited friends-rising panel (2-3 panels)',
    'Upper dramatic night vista above Chang\'an rooftops: the first grand emerald-and-gold fireworks blooming brightly over the distant Daming Palace silhouette; lower panel shows Lý Triêu Tu, Bùi Chiêu Ly, and Thẩm Thanh Loan rising eagerly from the teahouse terrace toward the evening celebration.',
    'Dramatic twilight violet sky illuminated by bursting emerald and imperial-gold sparks',
  ],

  // HỒI 12: Trường An Phong Hoa Lục — Đại Kết Cục Thịnh Thế Vĩnh Cửu
  [
    12,
    1,
    'Toàn cảnh biển đèn hoa đăng Trường An trải dài tới Cổng Chu Tước',
    'Dreamlike full-width festival night panorama over two awestruck balcony panels (3 panels total)',
    'Upper breathtaking night panorama: tens of thousands of glowing lotus and phoenix lanterns turning the entire grand avenue from West Market to Zhuque Gate into a shimmering river of warm golden fire beneath drifting sky lanterns; lower panels show Emperor Lý Triêu Tu, Empress Bùi Chiêu Ly, and Tô Minh Nguyệt marveling in quiet joy.',
    'Dazzling golden lantern sea glowing against deep celestial starlit midnight indigo',
  ],
  [
    12,
    2,
    'Khung tuyệt mỹ Ngũ Mỹ Nhân đứng cạnh nhau giữa đêm pháo hoa',
    'Showstopping horizontal glamour ensemble centerpiece on Phoenix Pavilion balcony (1 grand centerpiece + subtle glowing corner framing)',
    'Showstopping grand ensemble portrait on the carved white-jade balcony of Phoenix Pavilion: Empress Bùi Chiêu Ly, Thẩm Thanh Loan, Tô Minh Nguyệt, Diệp Thanh Dao, and Mộ Dung Sương standing side by side in breathtaking festive High Tang silk gowns, backlit by cascading golden and celadon fireworks across the velvet sky.',
    'Opulent pearl moonlight, cinnabar vermilion, mint jade, emerald teal, and shimmering firework gold',
  ],
  [
    12,
    3,
    'Lưới 2×2 đại đoàn viên toàn bộ tuyến nhân vật phụ nâng đèn trời',
    'Heartwarming 2x2 four-panel full supporting-cast sky-lantern reunion collage',
    'Top-left: Ngụy Đồng Trọng, white-bearded Lâm Văn Tuân, and silver-haired Trình Minh Hà smiling warmly while steadying a glowing paper sky lantern; top-right: Trình Vân Lăng, Tào Mạnh Linh, and Trình Nhật Linh laughing together; bottom-left: burly Trương Phương Hà and compassionate Ngụy Hồng Linh raising lanterns joyfully; bottom-right: grown youths Lâm An Nhược, Lâm Tuấn Minh, and Lâm Tú Anh releasing bright lanterns into the night sky.',
    'Unified warm molten paper-lantern radiance illuminating every joyful familiar face',
    ['Trình Nhật Linh', 'Ngụy Hồng Linh', 'Lâm An Nhược', 'Lâm Tuấn Minh', 'Lâm Tú Anh'],
  ],
  [
    12,
    4,
    'Cận cảnh Đế Hậu thả đèn Khổng Minh vàng rực lên bầu trời sao',
    'Emotional intimate lantern-release centerpiece paired with a rising sky-lantern panel (2-3 panels)',
    'Main heartfelt close-up bathed in warm amber paper glow: Emperor Lý Triêu Tu, Empress Bùi Chiêu Ly, and Diệp Thanh Dao gently lifting and releasing a grand golden Kongming sky lantern adorned with delicate Tang cloud-and-peony silhouettes (no text) rising gracefully amidst thousands of floating golden lights.',
    'Intimate molten golden paper-lantern glow contrasting against deep velvet starlit black',
  ],
  [
    12,
    5,
    'Góc máy rộng bao trọn Đại Minh Cung & kinh thành Trường An huy hoàng',
    'Majestic sweeping crane-shot panorama over Daming Palace with two reflective hero close-ups (3 panels total)',
    'Upper soaring aerial vista gliding above luminous Daming Palace roofs and peaceful lantern-lit Chang\'an streets as a radiant golden cloud-dragon aurora shimmers serenely across the moonlit clouds (pure visual glow, zero text); lower panels frame proud Emperor Lý Triêu Tu, Mộ Dung Sương, and Thẩm Thanh Loan gazing forward with eternal hope.',
    'Sacred imperial gold leaf radiance, pearl moonlight, and luminous drifting night clouds',
  ],
  [
    12,
    6,
    'Đại kết cục Panorama 4:3 toàn thể dàn nhân vật vẫy tay chào người học',
    'Ultimate Grand Finale single sweeping 4:3 panoramic tableau framed by ornate white-jade and golden Tang cloud-scroll borders',
    'Ultimate heartwarming Grand Finale ensemble panorama: centered Emperor Lý Triêu Tu and Empress Bùi Chiêu Ly flanked closely by Thẩm Thanh Loan, Tô Minh Nguyệt, Diệp Thanh Dao, and festive-gowned Mộ Dung Sương, surrounded in a warm welcoming semicircle by Ngụy Đồng Trọng, Lâm Văn Tuân, Trình Minh Hà, Trình Vân Lăng, Tào Mạnh Linh, Trình Nhật Linh, Trương Phương Hà, Ngụy Hồng Linh, Lâm An Nhược, Lâm Tuấn Minh, and Lâm Tú Anh—all smiling straight toward the viewer and waving joyfully beneath a dazzling sky of golden lanterns and celebratory peony petals.',
    'Apotheosis eternal imperial-gold and starlit-indigo brilliance with warm festive lantern sparkle',
    [
      'Ngụy Đồng Trọng',
      'Lâm Văn Tuân',
      'Trình Minh Hà',
      'Trình Vân Lăng',
      'Tào Mạnh Linh',
      'Trình Nhật Linh',
      'Trương Phương Hà',
      'Ngụy Hồng Linh',
      'Lâm An Nhược',
      'Lâm Tuấn Minh',
      'Lâm Tú Anh',
    ],
  ],
];

function collectSceneCharacters(
  bibleCast: string[],
  cameraAndPose: string,
  extraVisualCast?: string[]
): string[] {
  const ordered: string[] = [];
  const seen = new Set<string>();

  const addIfKnown = (rawName: string) => {
    const known = Object.keys(HSK6_CHARACTER_VISUAL_LOCKS).find(
      (k) => rawName === k || rawName.includes(k) || k.includes(rawName)
    );
    const key = known ?? rawName;
    if (!seen.has(key)) {
      seen.add(key);
      ordered.push(key);
    }
  };

  for (const name of bibleCast) addIfKnown(name);
  if (extraVisualCast) {
    for (const name of extraVisualCast) addIfKnown(name);
  }
  for (const key of Object.keys(HSK6_CHARACTER_VISUAL_LOCKS)) {
    if (cameraAndPose.includes(key) && !seen.has(key)) {
      seen.add(key);
      ordered.push(key);
    }
  }

  return ordered;
}

function buildAll72Prompts(): Hsk6SceneArtPrompt[] {
  return HSK6_72_SPECS.map(
    ([
      hoiNumber,
      sceneNumber,
      panelLayoutVi,
      panelLayoutEn,
      cameraAndPose,
      lightingPalette,
      extraVisualCast,
    ]) => {
      const bible = HSK6_SCRIPT_BIBLE[hoiNumber - 1];
      const scene = bible?.scenes[sceneNumber - 1];

      const rawCast = scene?.cast ?? ['Lý Triêu Tu', 'Bùi Chiêu Ly'];
      const resolvedCast = collectSceneCharacters(rawCast, cameraAndPose, extraVisualCast);

      const stylingNotes = resolvedCast
        .map((charName) => `- ${charName}: ${resolveHsk6CharacterVisualLock(charName, hoiNumber, sceneNumber)}`)
        .join('\n');

      // Reference-only canonical scene dialogue (NOT baked into image; overlaid interactively by app)
      const speechBubbles = scene
        ? [`${scene.dialogue.speaker}: "${scene.dialogue.hanzi}"`]
        : [];

      const fullPrompt = [
        `[HSK 6 · Episode ${hoiNumber} · Scene ${sceneNumber}/6]`,
        `Style & Frame: ${HSK6_MASTER_ART_STYLE}`,
        `Format & Panel Layout: 4:3 horizontal manhua page — ${panelLayoutEn}.`,
        `Visual Composition & Action: ${cameraAndPose}`,
        `Lighting & Palette: ${lightingPalette}.`,
        `Character Visual Locks (Exact Episode ${hoiNumber} Continuity):\n${stylingNotes}`,
        `Negative & Overlay-Safe Rules: ${HSK6_NEGATIVE_CONSTRAINTS}`,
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

export const HSK6_ART_PROMPTS: Hsk6SceneArtPrompt[] = buildAll72Prompts();

export function getHsk6ArtPrompt(hoiNumber: number, sceneNumber: number): Hsk6SceneArtPrompt | null {
  return (
    HSK6_ART_PROMPTS.find(
      (item) => item.hoiNumber === hoiNumber && item.sceneNumber === sceneNumber
    ) ?? null
  );
}

export function formatHsk6ArtPromptsMarkdown(): string {
  const lines: string[] = [
    '# BỘ 72 PROMPT VẼ TRANH MANHUA HSK 6 — THIÊN 6: THỊNH THẾ TRƯỜNG AN (4:3 · CHUẨN THỐNG NHẤT)',
    '',
    '## Phong Cách Tổng Thể (Master Visual Bible — Đồng bộ HSK 1–5)',
    `- **Style**: ${HSK6_MASTER_ART_STYLE}`,
    '- **Tỉ lệ khung**: `4:3` ngang, viền giấy cổ kem ánh mây vàng góc khung (khớp chuẩn sân khấu truyện tranh HSK 1–5).',
    '- **Quy tắc không chữ**: Toàn bộ 72 prompt đều yêu cầu **KHÔNG vẽ chữ, KHÔNG vẽ bong bóng thoại sẵn** trên tranh (kể cả trên biển gỗ, sách hay đèn trời) để app tự phủ bong bóng Hán tự + Pinyin tương tác sạch sẽ, không lỗi chữ AI.',
    '- **Khóa phục trang tự động theo từng Hồi/Cảnh**:',
    '  - *Lý Triêu Tu (27 tuổi)*: Hồi 1–2, 3 Cảnh 6, 4–9, 10 Cảnh 1–4 & 12 mặc Long bào huyền kim; Hồi 3 Cảnh 1–5 đi thị sát đại hạn Quan Trung mặc áo vải bố xắn tay giản dị (KHÔNG mặc Long bào); Hồi 10 Cảnh 5–6 & Hồi 11 vi hành Cổng Tây mặc thanh bào nho sĩ.',
    '  - *Bùi Chiêu Ly (26 tuổi)*: Hồi 1–9, 10 Cảnh 1–4 & 12 mặc Phượng bào Hoàng hậu & mũ Cửu Phượng; Hồi 10 Cảnh 5–6 & Hồi 11 vi hành mặc Tề Hung Nhu Quần lụa đỏ-vàng (KHÔNG đội Phượng quan).',
    '  - *Mộ Dung Sương (27 tuổi)*: Giáp trụ Đường khi ra trận/tuần hải; áo vải lao động khi đào kênh Hồi 3; thường phục vi hành Hồi 10–11; lễ phục lụa đỏ-bạc dự tiệc đêm pháo hoa Hồi 12 Cảnh 2 & 6.',
    '  - *Hồ Hồng Nhung (28 tuổi · Hồi 8)*: Hoàn lương mặc áo vải lương y mộc mạc tại ốc đảo Đôn Hoàng, tuyệt đối không tẩu thuốc đen hay gấm tía cũ.',
    '  - *Tuyến nhân vật phụ chuẩn xác*: Trình Vân Lăng (nữ 49 tuổi), bộ ba hậu bối đúng thứ tự tuổi (Lâm An Nhược 20 · Lâm Tú Anh 18 · Lâm Tuấn Minh 16), Tào Mạnh Linh & Trình Nhật Linh & Ngụy Hồng Linh thuần cổ trang Đường **tuyệt đối không đeo kính**.',
    '',
  ];

  for (const bible of HSK6_SCRIPT_BIBLE) {
    lines.push('---');
    lines.push(`## Hồi ${bible.hoiNumber}: ${bible.title} (${bible.chineseTitle})`);
    lines.push(`- **Bối cảnh**: ${bible.setting}`);
    lines.push(`- **Ngữ pháp trọng tâm**: ${bible.grammarFocus}`);
    lines.push('');

    const promptsInHoi = HSK6_ART_PROMPTS.filter((p) => p.hoiNumber === bible.hoiNumber);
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
