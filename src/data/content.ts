export interface Achievement {
  id: string;
  title: string;
  medals: string;
  year?: string;
  tier: 'india' | 'state' | 'regional' | 'district';
  goldCount: number;
  silverCount?: number;
}

export interface StudentAchievement {
  id: string;
  name?: string;
  title?: string;
  year?: string;
  photo: string;
  category?: string;
  medalType?: 'gold' | 'silver';
  details?: string;
}

export interface FeePlan {
  id: string;
  duration: string;
  durationTamil: string;
  originalPrice: string;
  offerPrice: string;
  bonus?: string;
  featured?: boolean;
  tag?: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  icon: 'dumbbell' | 'globe' | 'flask';
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
}

// Automatically gather all non-coach photos placed in public/photos/ for the gallery
const publicPhotoModules = import.meta.glob('/public/photos/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;

const discoveredPhotos: GalleryItem[] = Object.entries(publicPhotoModules)
  .filter(([path]) => {
    const filename = (path.split('/').pop() ?? '').toLowerCase();
    return !filename.startsWith('coach');
  })
  .map(([, url], index) => ({
    id: `photo-${index + 1}`,
    src: url,
    alt: `Gym photo ${index + 1}`,
    caption: '',
  }));

const placeholderStudents: StudentAchievement[] = [
  {
    id: 'student-1',
    name: '[STUDENT NAME 1]',
    title: '[GOLD MEDAL / TITLE]',
    year: '[YEAR]',
    photo: '',
    category: '[CATEGORY]',
    medalType: 'gold',
    details: '[FULL ACHIEVEMENT DETAILS — TAP TO FLIP BACK]',
  },
  {
    id: 'student-2',
    name: '[STUDENT NAME 2]',
    title: '[SILVER MEDAL / TITLE]',
    year: '[YEAR]',
    photo: '',
    category: '[CATEGORY]',
    medalType: 'silver',
    details: '[FULL ACHIEVEMENT DETAILS — TAP TO FLIP BACK]',
  },
  {
    id: 'student-3',
    name: '[STUDENT NAME 3]',
    title: '[GOLD MEDAL / TITLE]',
    year: '[YEAR]',
    photo: '',
    category: '[CATEGORY]',
    medalType: 'gold',
    details: '[FULL ACHIEVEMENT DETAILS — TAP TO FLIP BACK]',
  },
  {
    id: 'student-4',
    name: '[STUDENT NAME 4]',
    title: '[GOLD MEDAL / TITLE]',
    year: '[YEAR]',
    photo: '',
    category: '[CATEGORY]',
    medalType: 'gold',
    details: '[FULL ACHIEVEMENT DETAILS — TAP TO FLIP BACK]',
  },
];

// Any non-coach photos in public/photos/ are also surfaced in Student Achievements without inventing names/titles
const discoveredStudentPhotos: StudentAchievement[] = Object.entries(publicPhotoModules)
  .filter(([path]) => {
    const filename = (path.split('/').pop() ?? '').toLowerCase();
    return !filename.startsWith('coach');
  })
  .map(([, url], index) => ({
    id: `student-photo-${index + 1}`,
    photo: url,
    medalType: 'gold',
  }));

export const SITE_CONTENT = {
  gym: {
    name: '[GYM NAME]',
    tagline: 'FORGED IN IRON. TRAINED BY A CHAMPION.',
    subTagline: 'Strength, conditioning, competition prep & online coaching led by Mr. India Gold Medalist Selva Kumar.',
    mottoTamil: 'எம்மதமும்! சம்மதம் !!!',
  },

  coach: {
    name: 'Selva Kumar',
    alias: 'Coach Selva',
    qualification: 'A. Selvakumar D.E.E.E.',
    roles: ['Fitness Trainer', 'Online Trainer'],
    bio: 'Head coach and competitive bodybuilder with multiple state, regional, and national titles. Dedicated to building disciplined strength, stage-ready physiques, and sustainable fitness—both on the gym floor and through structured online coaching.',
    referenceImage: '/coach-cutout.png',
    cinematicImage: '/coach-cutout.png',
    cutoutImage: '/coach-cutout.png',
    portraitImage: '/coach-cutout.png',
    loopVideo: '/coach-loop.webm',
    highlights: [
      'Mr. India Gold Medalist (2022)',
      '5× Mr. Tamil Nadu Gold',
      '2× Open South India Gold',
      '3× Mr. Tuticorin Gold',
    ],
  },

  quotes: [
    'No pain, no gain.',
    'Train insane or remain the same.',
    'Sweat now, shine later.',
    'Your only limit is you.',
  ],

  achievements: [
    {
      id: 'mr-india',
      title: 'Mr. India',
      medals: 'Gold Medalist',
      year: '2022',
      tier: 'india',
      goldCount: 1,
    },
    {
      id: 'mr-tamilnadu',
      title: 'Mr. Tamil Nadu',
      medals: '5 Gold • 1 Silver',
      tier: 'state',
      goldCount: 5,
      silverCount: 1,
    },
    {
      id: 'open-south-india',
      title: 'Open South India',
      medals: '2× Gold Medalist',
      tier: 'regional',
      goldCount: 2,
    },
    {
      id: 'mr-tuticorin',
      title: 'Mr. Tuticorin',
      medals: '3× Gold Medalist',
      tier: 'district',
      goldCount: 3,
    },
  ] satisfies Achievement[],

  students: (discoveredStudentPhotos.length > 0
    ? discoveredStudentPhotos
    : placeholderStudents) satisfies StudentAchievement[],

  fees: {
    heading: 'Membership Fees',
    offerBadge: 'Offer Price • ஆஃபர் விலையில்',
    equipmentNote: 'Includes electrical equipment',
    equipmentNoteTamil: 'இதில் எலெக்ட்ரிக்கல் சாதனமும் அடங்கும்',
    plans: [
      {
        id: '3-months',
        duration: '3 Months',
        durationTamil: '3 மாத சந்தா',
        originalPrice: '₹3,000',
        offerPrice: '₹2,499',
        tag: 'Starter',
      },
      {
        id: '6-months',
        duration: '6 Months',
        durationTamil: '6 மாத சந்தா',
        originalPrice: '₹6,000',
        offerPrice: '₹5,299',
        tag: 'Popular',
      },
      {
        id: '12-months',
        duration: '12 Months',
        durationTamil: '12 மாத சந்தா',
        originalPrice: '₹12,000',
        offerPrice: '₹9,999',
        bonus: '+ 1 Month Free',
        featured: true,
        tag: 'Best Value',
      },
    ] satisfies FeePlan[],
  },

  services: [
    {
      id: 'gym-training',
      title: 'Gym Training',
      subtitle: 'In-Person Floor Coaching',
      description:
        'Structured strength, hypertrophy, fat loss, and competition prep under the direct supervision of Coach Selva.',
      highlights: [
        'Form correction & progressive overload',
        'Strength & bodybuilding splits',
        'Includes electrical cardio equipment',
      ],
      icon: 'dumbbell',
    },
    {
      id: 'online-training',
      title: 'Online Training',
      subtitle: 'Remote Coaching Worldwide',
      description:
        'Custom workout programming, diet guidance, and weekly check-ins tailored to your schedule and equipment access.',
      highlights: [
        'Personalized training & macro plan',
        'Weekly physique & progress check-ins',
        'Direct WhatsApp coach support',
      ],
      icon: 'globe',
    },
    {
      id: 'supplements',
      title: 'Supplements',
      subtitle: 'Supplements Sale & Guidance',
      description:
        'Authentic sports nutrition and supplement guidance matched to your training phase and recovery goals.',
      highlights: [
        'Genuine whey, creatine & essentials',
        'Goal-specific stack recommendations',
        'Available directly at the gym',
      ],
      icon: 'flask',
    },
  ] satisfies ServiceItem[],

  gallery: discoveredPhotos satisfies GalleryItem[],

  contact: {
    phoneNumber: '[NUMBER]',
    whatsappNumber: '[NUMBER]',
    whatsappMessage: 'Hi Coach, I want to join the gym',
    address: '[ADDRESS]',
    timings: '[TIMINGS]',
    googleMapsUrl: '[GOOGLE MAPS LINK]',
    instagramHandle: '@coach_sk_112',
    instagramUrl: 'https://www.instagram.com/coach_sk_112/',
    youtubeLabel: 'youtube.com/@selvakumar-xk2sb',
    youtubeUrl: 'https://www.youtube.com/@selvakumar-xk2sb',
  },

  credits: {
    modelsNote: '3D gym environment (squat rack, dumbbell rack, barbell, weight plates, kettlebells, bench) modeled in Three.js.',
  },
} as const;

export function getWhatsAppUrl(customMessage?: string): string {
  const num = SITE_CONTENT.contact.whatsappNumber;
  const msg = encodeURIComponent(customMessage ?? SITE_CONTENT.contact.whatsappMessage);
  return `https://wa.me/91${num}?text=${msg}`;
}

export function getCallUrl(): string {
  return `tel:+91${SITE_CONTENT.contact.phoneNumber}`;
}
