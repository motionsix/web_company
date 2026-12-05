import type { Lang } from '../contexts/LanguageContext';

export type Bilingual = { th: string; en: string };

export const tx = {
  nav: {
    work: { th: 'ผลงาน', en: 'WORK' },
    services: { th: 'บริการ', en: 'SERVICES' },
    about: { th: 'เกี่ยวกับเรา', en: 'ABOUT' },
    contact: { th: 'ติดต่อ', en: 'CONTACT' },
  },
  hero: {
    tagline: { th: 'เราทำให้มันเกิดขึ้น', en: 'We make it happen.' },
    intro: {
      th: 'เราออกแบบและพัฒนา Interactive Game, Immersive Experience และสื่อดิจิทัล สำหรับแบรนด์ อีเวนต์ และนิทรรศการ',
      en: 'We design and build interactive games, immersive experiences, and digital media for brands, events, and exhibitions.',
    },
    ctaStart: { th: 'เริ่มต้นโปรเจกต์', en: 'Start a project' },
    ctaWork: { th: 'ดูผลงาน', en: 'See our work' },
    photoFrom: { th: 'ภาพจากงาน:', en: 'Photo:' },
    slide: { th: 'ภาพที่', en: 'Photo' },
    pause: { th: 'หยุดเลื่อนภาพ', en: 'Pause slideshow' },
    play: { th: 'เล่นภาพต่อ', en: 'Play slideshow' },
  },
  work: {
    titlePrefix: { th: 'ผลงาน', en: 'OUR ' },
    titleHighlight: { th: 'ของเรา', en: 'WORK' },
    description: {
      th: 'งานจริงที่เราพัฒนาให้กับแบรนด์ พิพิธภัณฑ์ และองค์กร กดที่ภาพเพื่อดูรายละเอียด',
      en: 'Real projects we built for brands, museums, and organizations. Select a photo to see more.',
    },
    filterLabel: { th: 'เลือกประเภทผลงาน', en: 'Filter projects by type' },
    filters: {
      all: { th: 'ทั้งหมด', en: 'All' },
      event: { th: 'งานอีเวนต์', en: 'Events' },
      exhibition: { th: 'นิทรรศการและพื้นที่', en: 'Exhibitions & spaces' },
      tech: { th: 'VR, AR, AI และเซนเซอร์', en: 'VR, AR, AI & sensors' },
    },
    video: { th: 'วิดีโอ', en: 'Video' },
    showAll: { th: 'ดูผลงานทั้งหมด', en: 'See all projects' },
  },
  ctaBand: {
    title: { th: 'มีไอเดียสำหรับงานของคุณแล้วหรือยัง?', en: 'Have an idea for your next event?' },
    text: {
      th: 'เล่าโจทย์ให้เราฟัง แล้วมาคิดประสบการณ์ที่เหมาะกับงานของคุณด้วยกัน',
      en: 'Tell us what you need, and we will plan the right experience together.',
    },
    button: { th: 'ปรึกษาเรา', en: 'Talk to us' },
    floating: { th: 'ติดต่อเรา', en: 'Contact us' },
  },
  about: {
    subtitle: { th: 'เกี่ยวกับเรา', en: 'About Us' },
    titlePrefix: { th: 'เราคือ', en: 'WHO WE' },
    titleHighlight: { th: 'ใคร', en: 'ARE' },
    quote: {
      th: 'เพื่อส่งมอบความแปลกใหม่และความประทับใจที่ไม่รู้ลืม',
      en: 'To deliver novelty and impressions that last forever.',
    },
    cta: {
      th: 'มาร่วมมือกับเราเพื่อสร้างมาตรฐานใหม่และกำหนดอนาคตของประสบการณ์ดิจิทัลไปด้วยกัน',
      en: 'Join us to set new standards and define the future of digital experiences together.',
    },
    capabilities: {
      interactiveInstallation: { th: 'Interactive Installation', en: 'Interactive Installation' },
      eventProduction: { th: 'Event Production', en: 'Event Production' },
      arVr: { th: 'AR / VR', en: 'AR / VR' },
    },
  },
  services: {
    subtitle: { th: 'สิ่งที่เราทำ', en: 'What We Do' },
    titlePrefix: { th: 'บริการ', en: 'OUR' },
    titleHighlight: { th: 'ของเรา', en: 'SERVICES' },
    description: {
      th: 'ผสมผสานเทคโนโลยีและความคิดสร้างสรรค์เพื่อสร้างประสบการณ์ที่ไม่เหมือนใคร',
      en: 'Blending technology and creativity to craft one-of-a-kind experiences',
    },
    ask: { th: 'สอบถามบริการนี้', en: 'Ask about this service' },
    items: [
      {
        title: 'Immersive Experience',
        tagline: { th: 'เปลี่ยนพื้นที่ให้เป็นอีกโลกหนึ่ง', en: 'Turn any space into another world' },
        description: {
          th: 'พาผู้ชมก้าวเข้าสู่อีกโลกผ่านห้อง LED โค้ง, Projection Mapping แบบเรียลไทม์, VR/XR และ AI Generative Installation ที่เปลี่ยนทุกพื้นที่จริงให้กลายเป็นเวที',
          en: 'Curved LED rooms, real-time projection mapping, VR/XR and AI generative installations that turn any physical space into a stage.',
        },
        capabilities: [
          'Immersive LED Room',
          'Real-time Projection Mapping',
          'VR / XR',
          'Mixed Reality Activity',
          'Interactive Installations',
          'AI Generative Installation',
        ],
      },
      {
        title: 'Interactive Media',
        tagline: { th: 'จุดสัมผัสที่ผู้คนอยากเล่น', en: 'Touchpoints people want to play with' },
        description: {
          th: 'ตั้งแต่พื้นและผนังอินเทอร์แอคทีฟ ตู้คีออสก์จอสัมผัส เกมตรวจจับการเคลื่อนไหว ไปจนถึง AI Photo Booth, WebAR และ Live Message Wall ที่ควบคุมได้ทั้งระบบ',
          en: 'Interactive floors and walls, touchscreen kiosks, motion-tracking games, AI photo booths, WebAR and live message walls, all run from one control system.',
        },
        capabilities: [
          'Interactive Floor & Wall',
          'Touchscreen & Kiosk',
          'Motion Tracking Game',
          'AI Photo Booth',
          'WebAR',
          'Live Message Wall',
          'Control System',
          'AI Prompt to Physical / Digital Asset',
        ],
      },
      {
        title: 'Digital Platform Solutions',
        tagline: { th: 'ระบบที่ทำให้แคมเปญและอีเวนต์เดินได้', en: 'Systems that run campaigns and events' },
        description: {
          th: 'พัฒนาเกมแอป เกมบนเว็บ Game Simulator และแพลตฟอร์มสำหรับแคมเปญแบรนด์และอีเวนต์ขนาดใหญ่ รวมถึงระบบลงทะเบียน เช็กอินด้วย QR และลุ้นโชค',
          en: 'Game apps, web games, simulators and platforms for brand campaigns and large events, plus registration, QR check-in and lucky draws.',
        },
        capabilities: [
          'Game App',
          'Game Web',
          'Game Simulator',
          'Mobile Quiz & Campaign',
          'Web Platform',
          'Event Registration & QR Check-in',
          'Lucky Draw System',
        ],
      },
    ],
  },
  clients: {
    subtitle: { th: 'เราทำงานร่วมกับ', en: 'We Work With' },
    titlePrefix: { th: 'ลูกค้า', en: 'OUR' },
    titleHighlight: { th: 'ของเรา', en: 'CLIENTS' },
    hint: { th: 'กดที่โลโก้เพื่อดูผลงาน', en: 'Click on a logo to view portfolio' },
    yourBrand: { th: 'แบรนด์ของคุณ', en: 'Your brand' },
    yourBrandCta: { th: 'คุยกับเรา', en: 'Talk to us' },
  },
  contact: {
    subtitle: { th: 'ติดต่อ', en: 'Contact' },
    titlePrefix: { th: "มาเชื่อมต่อ", en: "LET'S" },
    titleHighlight: { th: 'กัน', en: 'CONNECT' },
    getInTouch: { th: 'ติดต่อเรา', en: 'GET IN TOUCH' },
    followUs: { th: 'ติดตามเรา', en: 'Follow Us' },
    form: {
      name: { th: 'ชื่อ', en: 'Name' },
      email: { th: 'อีเมล', en: 'Email' },
      phone: { th: 'เบอร์โทรศัพท์', en: 'Phone Number' },
      projectType: { th: 'ประเภทโปรเจกต์', en: 'Project Type' },
      budget: { th: 'งบประมาณโดยประมาณ', en: 'Estimated Budget' },
      message: { th: 'ข้อความ', en: 'Message' },
      send: { th: 'ส่งข้อความ', en: 'Send Message' },
      sending: { th: 'กำลังส่ง...', en: 'Sending...' },
      success: { th: 'ส่งข้อความสำเร็จแล้ว! เราจะติดต่อกลับเร็วๆ นี้', en: 'Message sent successfully! We\'ll get back to you soon.' },
      error: { th: 'เกิดข้อผิดพลาด กรุณาลองใหม่อีกครั้ง', en: 'Something went wrong. Please try again.' },
      placeholders: {
        name: { th: 'ชื่อของคุณ', en: 'Your name' },
        email: { th: 'อีเมลของคุณ', en: 'Your email' },
        phone: { th: 'เบอร์ติดต่อของคุณ (ไม่บังคับ)', en: 'Your phone number (optional)' },
        message: { th: 'บอกเราเกี่ยวกับโปรเจกต์ของคุณ...', en: 'Tell us about your project...' },
      },
      projectTypes: {
        immersive: { th: 'Immersive Experience', en: 'Immersive Experience' },
        interactive: { th: 'Interactive Media', en: 'Interactive Media' },
        digital: { th: 'Digital Platform', en: 'Digital Platform' },
        event: { th: 'Event Production', en: 'Event Production' },
        other: { th: 'อื่นๆ', en: 'Other' },
      },
      validation: {
        nameRequired: { th: 'กรุณากรอกชื่อ', en: 'Name is required' },
        emailRequired: { th: 'กรุณากรอกอีเมล', en: 'Email is required' },
        emailInvalid: { th: 'รูปแบบอีเมลไม่ถูกต้อง', en: 'Invalid email format' },
        messageRequired: { th: 'กรุณากรอกข้อความ', en: 'Message is required' },
        messageMin: { th: 'ข้อความต้องมีอย่างน้อย 10 ตัวอักษร', en: 'Message must be at least 10 characters' },
      },
    },
  },
  footer: {
    rights: { th: 'สงวนลิขสิทธิ์', en: 'All rights reserved.' },
    work: { th: 'ผลงาน', en: 'Work' },
    services: { th: 'บริการ', en: 'Services' },
    about: { th: 'เกี่ยวกับ', en: 'About' },
    contact: { th: 'ติดต่อ', en: 'Contact' },
  },
  portfolio: {
    comingSoon: { th: 'เร็วๆ นี้', en: 'Coming Soon' },
    comingSoonDesc: {
      th: 'ผลงานกำลังจะถูกเพิ่มเร็วๆ นี้ รอติดตามนะครับ',
      en: 'Portfolio will be added soon. Stay tuned!',
    },
    projects: { th: 'โปรเจกต์', en: 'projects' },
    project: { th: 'โปรเจกต์', en: 'project' },
    videos: { th: 'วิดีโอผลงาน', en: 'Videos' },
    close: { th: 'ปิด', en: 'Close' },
    prevImage: { th: 'ภาพก่อนหน้า', en: 'Previous image' },
    nextImage: { th: 'ภาพถัดไป', en: 'Next image' },
    image: { th: 'ภาพที่', en: 'Image' },
    imageError: { th: 'โหลดภาพไม่ได้', en: 'Image not available' },
  },
} as const;

export function t(bilingual: Bilingual, lang: Lang): string {
  return bilingual[lang];
}
