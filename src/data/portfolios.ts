import type { ImageMetadata } from 'astro';

export interface BilingualText {
  th: string;
  en: string;
}

export interface PortfolioItem {
  title: BilingualText;
  description: BilingualText;
  images: ImageMetadata[];
  videos?: string[];
}

export interface ClientData {
  name: BilingualText;
  /** Shown on white. Make one with scripts/build-client-logos.mjs. Leave out to show the name as text. */
  logo?: string;
  color: string;
  portfolio: PortfolioItem[];
}

// Eager-load all portfolio images. Astro will hash, cache and (eventually)
// generate responsive variants for each entry. Drop a new .webp / .jpg /
// .png into src/assets/portfolios/<client>/ and it shows up automatically.
const portfolioImageModules = import.meta.glob<ImageMetadata>(
  '../assets/portfolios/**/*.{webp,jpg,jpeg,png,avif}',
  { eager: true, import: 'default' }
);

function getPortfolioImages(folder: string): ImageMetadata[] {
  const prefix = `../assets/portfolios/${folder}/`;
  return Object.entries(portfolioImageModules)
    .filter(([path]) => path.startsWith(prefix))
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([, img]) => img);
}

export const clients: ClientData[] = [
  {
    name: { th: 'Huawei', en: 'Huawei' },
    logo: '/clients/tile/Huawei.webp',
    color: '#CF0A2C',
    portfolio: [
      {
        title: {
          th: 'Huawei Experience 2026',
          en: 'Huawei Experience 2026',
        },
        description: {
          th: 'พัฒนา Interactive Exhibition และประสบการณ์ดิจิทัลหลากหลายจุดสำหรับ Huawei ครอบคลุมกิจกรรม Mini Workout, Emotional Wellbeing และสื่อ Interactive ที่เปิดโอกาสให้ผู้เข้าชมมีส่วนร่วมกับแบรนด์',
          en: 'Developed an interactive exhibition and multiple digital experiences for Huawei, including Mini Workout, Emotional Wellbeing, and interactive media that encouraged visitors to engage with the brand.',
        },
        images: getPortfolioImages('huawei_cmo_01'),
        videos: [],
      },
    ],
  },
  {
    name: { th: 'Real Bangkok Energy', en: 'Real Bangkok Energy' },
    logo: '/clients/tile/On.webp',
    color: '#19BFE8',
    portfolio: [
      {
        title: {
          th: 'Real Bangkok Energy 2026',
          en: 'Real Bangkok Energy 2026',
        },
        description: {
          th: 'พัฒนา Interactive Running Experience พร้อมระบบแข่งขันวิ่งและ Leaderboard แบบเรียลไทม์ เพื่อสร้างการมีส่วนร่วมภายในงาน Real Bangkok Energy 2026',
          en: 'Developed an interactive running experience with a race system and real-time leaderboard to engage participants at Real Bangkok Energy 2026.',
        },
        images: getPortfolioImages('real_bangkok_energy_01'),
        videos: ['/portfolio-videos/real_bangkok_energy_01_01.mp4'],
      },
    ],
  },
  {
    name: { th: 'True Digital Park', en: 'True Digital Park' },
    logo: '/clients/tile/TrueDigitalPark.webp',
    color: '#00B74A',
    portfolio: [
      {
        title: {
          th: 'Interactive Floor และ Curved LED',
          en: 'Interactive Floor & Curved LED',
        },
        description: {
          th: 'พัฒนา Interactive Floor ที่ตอบสนองต่อการเคลื่อนไหวของผู้เข้าชม พร้อมสร้างสภาพแวดล้อมดิจิทัลบนจอ Curved LED ขนาดใหญ่ ให้เกิดประสบการณ์ภาพที่สมจริงและมีส่วนร่วมภายใน True Digital Park',
          en: 'Developed an interactive floor that responds to visitor movement and a large curved LED digital environment, creating an immersive and engaging visual experience at True Digital Park.',
        },
        images: getPortfolioImages('true_digital_park_01'),
        videos: [],
      },
    ],
  },
  {
    name: { th: 'GISTDA', en: 'GISTDA' },
    logo: '/clients/tile/Gistda.webp',
    color: "#1B3D6F",
    portfolio: [
      {
        title: {
          th: 'GISTDA Interactive Exhibition',
          en: 'GISTDA Interactive Exhibition',
        },
        description: {
          th: 'ออกแบบและผลิตประสบการณ์ Interactive Exhibition ให้กับสำนักงานพัฒนาเทคโนโลยีอวกาศและภูมิสารสนเทศ (GISTDA) ผสานการเล่าเรื่องด้านเทคโนโลยีอวกาศและภูมิสารสนเทศเข้ากับสื่อโต้ตอบ เพื่อให้ผู้เข้าชมได้สัมผัสและเข้าใจภารกิจของ GISTDA อย่างใกล้ชิด',
          en: 'Designed and produced an Interactive Exhibition for the Geo-Informatics and Space Technology Development Agency (GISTDA), blending storytelling of space and geo-informatics technology with interactive media so visitors can experience GISTDA\'s missions firsthand.',
        },
        images: getPortfolioImages('gistda_01'),
        videos: ['/portfolio-videos/gistda_01_01.mp4'],
      },
    ],
  },
  {
    name: { th: 'Makro', en: 'Makro' },
    logo: '/clients/tile/Makro.webp',
    color: "#D71920",
    portfolio: [
      {
        title: {
          th: 'Makro ตลาดนัดโชห่วย 16 รวมมิตร',
          en: 'Makro Wholesale Market 16 — Reunion',
        },
        description: {
          th: 'พัฒนาระบบลงทะเบียนผู้เข้าร่วมงาน และ Interactive Display ภายในงาน Makro ตลาดนัดโชห่วย 16 รวมมิตร',
          en: 'Developed an attendee registration system and Interactive Display for the Makro Wholesale Market 16 — Reunion event.',
        },
        images: getPortfolioImages('makro_02'),
        videos: [],
      },
      {
        title: {
          th: 'Makro โชห่วยออนทัวร์รวมมิตร 2025 ครั้งที่ 16',
          en: 'Makro Wholesale On Tour — Reunion 2025 (Vol. 16)',
        },
        description: {
          th: 'พัฒนา Interactive Mini Game บนเครื่อง POS ภายในงาน Makro โชห่วย สร้างประสบการณ์แปลกใหม่ที่ดึงดูดผู้ร่วมงานให้มีส่วนร่วมกับแบรนด์',
          en: 'Developed an Interactive Mini Game on POS devices for the Makro Wholesale event, creating a novel experience that engaged attendees with the brand.',
        },
        images: getPortfolioImages('makro_01'),
        videos: [],
      },
      {
        title: {
          th: 'Makro ตลาดนัดโชห่วย ครั้งที่ 16 — Trends Square',
          en: 'Makro Wholesale Market 16 — Trends Square',
        },
        description: {
          th: 'พัฒนาแอปพลิเคชันถ่ายภาพแบบเลือกฉากหลังได้สำหรับ Makro ในงานตลาดนัดโชห่วย ครั้งที่ 16 โซน Trends Square (ภาพหน้าจอแอปพลิเคชัน)',
          en: 'Developed a photo application with selectable backgrounds for Makro at the Trends Square zone of Makro Wholesale Market 16 (application screens shown).',
        },
        images: getPortfolioImages('makro_trends_square_01'),
        videos: [],
      },
      {
        title: {
          th: 'Makro HoReCa ครั้งที่ 19 — ระบบลงทะเบียนและลุ้นโชค',
          en: 'Makro HoReCa 19 — Registration & Lucky Draw',
        },
        description: {
          th: 'พัฒนาระบบลงทะเบียนและระบบลุ้นโชคสำหรับงาน Makro HoReCa ครั้งที่ 19 ลงทะเบียนออนไลน์และหน้างาน เช็กอินด้วย QR และสแกน QR บนใบเสร็จเพื่อพิมพ์คูปองลุ้นโชค พร้อมป้องกันการใช้สิทธิ์ซ้ำ',
          en: 'Developed the registration and lucky draw systems for Makro HoReCa 19: online and on-site registration, QR check-in, and receipt scanning that prints one lucky draw ticket and blocks repeat use.',
        },
        images: getPortfolioImages('makro_horeca_01'),
        videos: ['/portfolio-videos/makro_horeca_01_01.mp4'],
      },
    ],
  },
  {
    name: { th: 'CPF', en: 'CPF' },
    logo: '/clients/tile/CPF.webp',
    color: "#1B7D3A",
    portfolio: [
      {
        title: {
          th: 'CPF SX Sustainability Expo 2025 Booth',
          en: 'CPF SX Sustainability Expo 2025 Booth',
        },
        description: {
          th: 'พัฒนา Interactive Exhibition และ ระบบ POS ให้ความรู้สินค้าของ CPF สำหรับงาน CPF SX Sustainability Expo 2025 Booth',
          en: 'Developed an Interactive Exhibition and POS system to educate visitors about CPF products for the CPF SX Sustainability Expo 2025 Booth.',
        },
        images: getPortfolioImages('cpf_01'),
        videos: [],
      },
      {
        title: {
          th: 'CPF SX 2026 — The Journey Foodiversity',
          en: 'CPF SX 2026 — The Journey Foodiversity',
        },
        description: {
          th: 'ออกแบบและพัฒนาสื่อ Immersive และ Interactive สำหรับบูธ CPF Foodiversity ในงาน SX 2026 ได้แก่ อุโมงค์ LED Ozone-to-Ocean ที่เล่าเรื่องจากผืนป่าสู่ท้องทะเล ประสบการณ์ขบวนรถไฟ The Journey และควิซ The Action ที่ชวนผู้ชมเลือก ปรุง กิน และจัดการอาหารอย่างยั่งยืน',
          en: 'Designed and developed immersive and interactive media for the CPF Foodiversity booth at SX 2026: the Ozone-to-Ocean LED tunnel, telling a story from the forest to the ocean, The Journey train experience, and The Action, a quiz about choosing, cooking, eating and managing food in a sustainable way.',
        },
        images: [...getPortfolioImages('cpf_sx2026_tunnel_01'), ...getPortfolioImages('cpf_foodiversity_01')],
        videos: ['/portfolio-videos/cpf_foodiversity_01_01.mp4'],
      },
      {
        title: {
          th: 'CP Life Expo 2026 — Real Food Beyond Protein',
          en: 'CP Life Expo 2026 — Real Food Beyond Protein',
        },
        description: {
          th: 'พัฒนาสื่อ Interactive สำหรับบูธ "โปรตีนถึงยัง?" ของ CP ในงาน Life Expo 2026 ได้แก่ Protein Scan ที่ให้ผู้ชมสแกนสินค้าเพื่อดูปริมาณโปรตีนและสารอาหารบนจอใหญ่ เกมทัชสกรีน Protein Challenge ให้จัดเมนูอาหาร 3 มื้อแล้วเช็กว่าได้โปรตีนพอหรือยัง และ Body Scan Kiosk ที่แสดงผลการวัดองค์ประกอบร่างกายให้ผู้ร่วมงาน',
          en: 'Developed interactive media for the CP "Real Food Beyond Protein" booth at Life Expo 2026: Protein Scan, where visitors scan a product to see its protein and nutrients on a large screen; Protein Challenge, a touchscreen game where visitors plan three meals and check if they get enough protein; and a body scan kiosk that shows visitors their body composition results.',
        },
        images: getPortfolioImages('cp_lifeexpo_01'),
        videos: ['/portfolio-videos/cp_lifeexpo_01_01.mp4'],
      },
      {
        title: {
          th: 'CPF Partner Day 2026 — Bubble Wall',
          en: 'CPF Partner Day 2026 — Bubble Wall',
        },
        description: {
          th: 'พัฒนาระบบ Interactive Message Wall สำหรับ CPF Partner Day 2026 ผู้ร่วมงานสแกน QR ส่งข้อความผ่านมือถือ และข้อความที่ผ่านการอนุมัติจะปรากฏเป็นบับเบิลบนจอ LED (ภาพงานออกแบบหน้าจอ)',
          en: 'Developed an interactive message wall for CPF Partner Day 2026. Guests scan a QR code, send a message from their phone, and approved messages appear as bubbles on the LED screen (screen design shown).',
        },
        images: getPortfolioImages('cpf_bubble_wall_01'),
        videos: [],
      },
    ],
  },
  {
    name: { th: 'Maybelline', en: 'Maybelline' },
    logo: '/clients/tile/Maybelline.webp',
    color: "#1A1A1A",
    portfolio: [
      {
        title: {
          th: 'Maybelline x TikTok Shop — Teddy Land',
          en: 'Maybelline x TikTok Shop — Teddy Land',
        },
        description: {
          th: 'พัฒนา Interactive Photo Booth สำหรับกิจกรรม Maybelline Superstay Teddy Tint ภายในงาน Teddy Land ให้ผู้เข้าชมสร้างภาพและคอนเทนต์ที่เชื่อมโยงกับแบรนด์ผ่านประสบการณ์ดิจิทัลแบบมีส่วนร่วม',
          en: 'Developed an interactive photo booth for the Maybelline Superstay Teddy Tint activation at Teddy Land, allowing visitors to create branded photos and content through an engaging digital experience.',
        },
        images: getPortfolioImages('maybelline_teddy_land_01'),
        videos: [],
      },
    ],
  },
  {
    name: { th: 'ThaiBev', en: 'ThaiBev' },
    logo: "/clients/ThaiBev.png",
    color: "#006B3F",
    portfolio: [],
  },
  {
    name: { th: 'TCP', en: 'TCP' },
    logo: "/clients/TCP.png",
    color: "#1E3A8A",
    portfolio: [],
  },
  {
    name: { th: 'EGAT', en: 'EGAT' },
    logo: '/clients/tile/EGAT.webp',
    color: "#1D4ED8",
    portfolio: [
      {
        title: {
          th: 'EGAT Learning Center',
          en: 'EGAT Learning Center',
        },
        description: {
          th: 'พัฒนาโปรแกรม Interactive 3D Coloring ให้ผู้เข้าชมระบายสีโมเดล 3 มิติ แล้วนำผลงานขึ้นแสดงบนผนังขนาดใหญ่ในสภาพแวดล้อมเสมือนจริง ช่วยให้การเรียนรู้ด้านพลังงานสนุกและเข้าใจง่ายขึ้น',
          en: 'Developed an interactive 3D coloring program that lets visitors customize 3D models and display their creations on a large virtual environment wall, making energy education more engaging and accessible.',
        },
        images: getPortfolioImages('egat_learning_center_01'),
        videos: [],
      },
    ],
  },
  {
    name: { th: 'TCC', en: 'TCC' },
    logo: '/clients/tile/TCC.webp',
    color: "#B8860B",
    portfolio: [
      {
        title: {
          th: 'Muay Thai VR',
          en: 'Muay Thai VR',
        },
        description: {
          th: 'พัฒนาเกม VR จำลองประสบการณ์ชกมวยไทยในเวทีมวยเสมือนจริง รองรับการเล่นคนเดียว เล่นกับเพื่อน และโหมดฝึกซ้อม ผสานศิลปะมวยไทยเข้ากับเทคโนโลยีเพื่อสร้างประสบการณ์การเรียนรู้ที่สนุกและเข้าถึงง่าย',
          en: 'Developed a VR game that simulates Muay Thai boxing in a virtual ring, with solo, multiplayer, and training modes that combine traditional martial arts with immersive technology.',
        },
        images: getPortfolioImages('tcc_muay_thai_vr_01'),
        videos: [],
      },
    ],
  },
  {
    name: { th: 'คณะแพทยศาสตร์ศิริราชพยาบาล', en: 'Faculty of Medicine Siriraj Hospital' },
    logo: '/clients/tile/MU.webp',
    color: "#1E3A5F",
    portfolio: [
      {
        title: {
          th: 'Physical Therapy Tracking',
          en: 'Physical Therapy Tracking',
        },
        description: {
          th: 'พัฒนาระบบติดตามรูปแบบการเดินสำหรับผู้ป่วยกายภาพบำบัด โดยใช้เซนเซอร์ตรวจจับการเคลื่อนไหวและแสดงผลข้อมูลแบบเรียลไทม์ ช่วยให้นักกายภาพบำบัดวิเคราะห์ความก้าวหน้าและปรับแผนการรักษาเฉพาะบุคคลได้อย่างมีประสิทธิภาพ',
          en: 'Developed a physical therapy tracking system that monitors patients’ walking patterns and presents movement data in real time, helping therapists evaluate progress and tailor individual treatment plans.',
        },
        images: getPortfolioImages('siriraj_tracking_01'),
        videos: [],
      },
    ],
  },
  {
    name: { th: 'Central Pattana', en: 'Central Pattana' },
    logo: "/clients/CentralP.png",
    color: "#8B6914",
    portfolio: [],
  },
  {
    name: { th: 'The Mall', en: 'The Mall' },
    logo: '/clients/tile/TheMall.webp',
    color: "#C41230",
    portfolio: [
      {
        title: {
          th: 'Interactive Photo Booth',
          en: 'Interactive Photo Booth',
        },
        description: {
          th: 'พัฒนา Interactive Photo Booth พร้อมหน้าจอสัมผัสขนาดใหญ่ ให้ผู้เข้าชมถ่ายภาพ เลือกธีม และใส่เอฟเฟกต์แบบเรียลไทม์ เพื่อสร้างกิจกรรมที่สนุกและน่าจดจำภายในงานของ The Mall',
          en: 'Developed an interactive photo booth with a large touchscreen, allowing visitors to take photos, choose themes, and apply real-time effects for a fun and memorable event experience at The Mall.',
        },
        images: getPortfolioImages('the_mall_photo_booth_01'),
        videos: [],
      },
    ],
  },
  {
    name: { th: 'Grab', en: 'Grab' },
    logo: "/clients/Grab.png",
    color: "#00B14F",
    portfolio: [],
  },
  {
    name: { th: 'NT', en: 'NT' },
    logo: '/clients/tile/NT.webp',
    color: '#FFD100',
    portfolio: [
      {
        title: {
          th: 'NT Digital Showcase — ONE NT ONE AI',
          en: 'NT Digital Showcase — ONE NT ONE AI',
        },
        description: {
          th: 'พัฒนา Interactive Touchscreen หลายจุดสำหรับงาน NT Digital Showcase นำเสนอบริการดิจิทัลของ NT เช่น CCTV x AI, Data Center, GDCC และ AI Enterprise Solutions (ภาพหน้าจอแอปพลิเคชัน)',
          en: 'Developed a set of interactive touchscreens for the NT Digital Showcase, presenting NT digital services such as CCTV x AI, Data Center, GDCC, and AI Enterprise Solutions (application screens shown).',
        },
        images: getPortfolioImages('nt_one_ai_01'),
        videos: [],
      },
    ],
  },
  {
    name: { th: 'PTTEP', en: 'PTTEP' },
    logo: '/clients/tile/PTTEP.webp',
    color: '#0072BC',
    portfolio: [
      {
        title: {
          th: 'PTTEP at ADIPEC 2026',
          en: 'PTTEP at ADIPEC 2026',
        },
        description: {
          th: 'พัฒนา Interactive Touchscreen Kiosk สำหรับ PTTEP ในงาน ADIPEC 2026 นำเสนอธุรกิจและเทคโนโลยีผ่านหน้าจอสัมผัส (ภาพหน้าจอแอปพลิเคชัน)',
          en: 'Developed interactive touchscreen kiosks for PTTEP at ADIPEC 2026, presenting its business and technology (application screens shown).',
        },
        images: getPortfolioImages('pttep_adipec_01'),
        videos: [],
      },
      {
        title: {
          th: 'PTTEP CEO Handover — Interactive Greeting Wall',
          en: 'PTTEP CEO Handover — Interactive Greeting Wall',
        },
        description: {
          th: 'พัฒนากำแพงอวยพร Interactive สำหรับงาน CEO Handover ของ PTTEP ผู้ร่วมงานเขียนข้อความด้วยลายมือบนแท็บเล็ต และข้อความที่ผ่านการอนุมัติจะปรากฏบนจอ LED (ข้อความในภาพเป็นตัวอย่าง)',
          en: 'Developed an interactive greeting wall for the PTTEP CEO Handover. Guests write messages by hand on tablets, and approved messages appear on the LED wall (sample messages shown).',
        },
        images: getPortfolioImages('pttep_greeting_wall_01'),
        videos: ['/portfolio-videos/pttep_greeting_wall_01_01.mp4'],
      },
    ],
  },
  {
    name: { th: 'Fanta', en: 'Fanta' },
    logo: '/clients/tile/Fanta.webp',
    color: '#F58220',
    portfolio: [
      {
        title: {
          th: 'Fanta มูติดซ่า — Halloween Wish Wall',
          en: 'Fanta Halloween Wish Wall',
        },
        description: {
          th: 'พัฒนาเว็บแอปพลิเคชันขอพรสำหรับ Fanta ฮาโลวีน 2026 ผู้ร่วมงานสแกน QR พิมพ์คำขอ รับผลลัพธ์ 1 ใน 4 แบบ และคำขอจะปรากฏสดบนจอ LED ในงาน (ภาพหน้าจอแอปพลิเคชัน)',
          en: 'Developed a wish-making web app for Fanta Halloween 2026. Guests scan a QR code, type a wish, get one of four results, and see the wish live on the event LED screen (application screens shown).',
        },
        images: getPortfolioImages('fanta_halloween_01'),
        videos: [],
      },
    ],
  },
  {
    name: { th: 'Unicharm', en: 'Unicharm' },
    logo: '/clients/tile/Unicharm.webp',
    color: '#0068B7',
    portfolio: [
      {
        title: {
          th: 'Find Your Green Level',
          en: 'Find Your Green Level',
        },
        description: {
          th: 'พัฒนาควิซบนมือถือสำหรับ Unicharm วัดระดับความรักษ์โลกด้วย 6 คำถาม พร้อมผลลัพธ์คาแรคเตอร์ 4 แบบที่แชร์และดาวน์โหลดได้ (ภาพหน้าจอแอปพลิเคชัน)',
          en: 'Developed a mobile quiz for Unicharm that measures how green you are with six questions and four character results to share or download (application screens shown).',
        },
        images: getPortfolioImages('unicharm_green_level_01'),
        videos: [],
      },
    ],
  },
  {
    name: { th: 'World Bank', en: 'World Bank' },
    color: '#00A3E0',
    portfolio: [
      {
        title: {
          th: 'ลอยกระทงและโคมลอยดิจิทัล',
          en: 'Digital Loy Krathong & Sky Lantern',
        },
        description: {
          th: 'พัฒนาสื่อ Interactive ลอยกระทงและโคมลอยดิจิทัลสำหรับ World Bank ผู้ร่วมงานใส่ชื่อเล่น เลือกคำอธิษฐาน และปล่อยกระทงหรือโคมลอย รองรับภาษาไทยและอังกฤษ',
          en: 'Developed a digital Loy Krathong experience for World Bank. Guests enter a nickname, choose a wish, and release a krathong or sky lantern, in Thai or English.',
        },
        images: getPortfolioImages('worldbank_loykrathong_01'),
        videos: ['/portfolio-videos/worldbank_loykrathong_01_01.mp4'],
      },
    ],
  },
  {
    name: { th: 'กรมพัฒนาที่ดิน', en: 'Land Development Department' },
    logo: '/clients/tile/LDD.webp',
    color: '#B3541E',
    portfolio: [
      {
        title: {
          th: 'นิทรรศการวันดินโลก',
          en: 'World Soil Day Exhibition',
        },
        description: {
          th: 'พัฒนาสื่อ Interactive 2 ระบบสำหรับนิทรรศการวันดินโลกของกรมพัฒนาที่ดิน ได้แก่ โต๊ะทัชสกรีนความรู้เรื่องการจัดการดิน 12 หัวข้อ และเกมจับคู่บนตู้ Kiosk',
          en: 'Developed two interactive systems for the Land Development Department at World Soil Day: a touch table with 12 soil management topics and a matching game on a kiosk.',
        },
        images: getPortfolioImages('world_soil_day_01'),
        videos: ['/portfolio-videos/world_soil_day_01_01.mp4'],
      },
    ],
  },
  {
    name: { th: 'ทีทีบี (ttb)', en: 'ttb' },
    logo: '/clients/tile/ttb.webp',
    color: '#0050F0',
    portfolio: [
      {
        title: {
          th: 'Fly High — WebAR ผีเสื้อ',
          en: 'Fly High — Butterfly WebAR',
        },
        description: {
          th: 'พัฒนา WebAR สำหรับ ttb ผู้ร่วมงานเปิดผ่านเบราว์เซอร์มือถือ แล้วเห็นผีเสื้อ AR บนใบหน้าแบบเรียลไทม์',
          en: 'Developed a WebAR experience for ttb. Guests open it in a mobile browser and see AR butterflies on their face in real time.',
        },
        images: getPortfolioImages('ttb_butterfly_ar_01'),
        videos: ['/portfolio-videos/ttb_butterfly_ar_01_01.mp4'],
      },
    ],
  },
  {
    name: { th: 'CMO', en: 'CMO' },
    color: '#39B54A',
    portfolio: [
      {
        title: {
          th: 'นิทรรศการขนอม — Tomorrow Mission',
          en: 'Khanom Exhibition — Tomorrow Mission',
        },
        description: {
          th: 'พัฒนาสื่อ Interactive 2 ระบบสำหรับนิทรรศการขนอม ร่วมกับ CMO ได้แก่ Tomorrow Message Wall ฝากข้อความถึงอนาคต และเกมทัชสกรีน Community Balance',
          en: 'Developed two interactive systems for the Khanom exhibition with CMO: the Tomorrow Message Wall and the Community Balance touchscreen game.',
        },
        images: getPortfolioImages('cmo_khanom_01'),
        videos: [],
      },
    ],
  },
];
