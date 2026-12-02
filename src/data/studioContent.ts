export type Language = 'my' | 'en';

export type GalleryCategory = 'all' | 'bridal' | 'party' | 'photoshoot' | 'hair';

/**
 * Editable Studio Configuration
 * Replace any "___" placeholder values below with your actual details,
 * and replace gallery image paths with your own studio photographs whenever ready.
 */
export const STUDIO_CONFIG = {
  brandName: 'A Zin Make Up',
  motto: {
    my: '___',
    en: '___',
  },
  experienceYears: '___',
  specialty: {
    my: '___',
    en: '___',
  },
  prices: {
    bridal: { my: '၁,၀၀၀,၀၀၀', en: '1,000,000' },
    party: { my: '၁,၀၀၀,၀၀၀', en: '1,000,000' },
    photoshoot: { my: '၁,၀၀၀,၀၀၀', en: '1,000,000' },
    hair: { my: '၁,၀၀၀,၀၀၀', en: '1,000,000' },
  },
  contact: {
    phoneDisplay: '+95 9 785 667708',
    phoneHref: '+959785667708',
    viberDisplay: '+95 9 785 667708',
    viberNumber: '+959785667708',
    address: {
      my: 'အလယ်ရပ် ဓမ္မရုံလမ်း, Monywa, Myanmar',
      en: 'Ah Lel Yat, Dhammayone Street, Monywa, Myanmar',
    },
    hours: {
      my: 'မနက် ၉ နာရီ – ည ၈ နာရီ (9AM to 8PM)',
      en: '9AM to 8PM',
    },
    facebookDisplay: 'A Zin Make Up',
    facebookUrl: 'https://www.facebook.com/profile.php?id=100080625301349',
    tiktokHandle: '@azinbeautysalon',
    tiktokUrl: 'https://www.tiktok.com/@azinbeautysalon',
  },
  images: {
    logo: '/assets/aistudio/logo_22a6b7cf.jpg',
    hero: '/assets/aistudio/main_fdd87819.jpg',
    about: '/assets/aistudio/banner_c2fa71ca.jpg',
    gallery: [
      {
        id: '01',
        category: 'bridal' as const,
        src: '/assets/aistudio/wedding_107892e8.jpg',
        title: {
          my: 'သတို့သမီး မိတ်ကပ်',
          en: 'Bridal Makeup',
        },
        subtitle: {
          my: 'သဘာဝအတိုင်း ကြည်လင်တောက်ပသော အလှ',
          en: 'Luminous satin finish & rosewood tones',
        },
      },
      {
        id: '02',
        category: 'party' as const,
        src: '/assets/aistudio/dinner_99af9c47.jpg',
        title: {
          my: 'Dinner မိတ်ကပ်',
          en: 'Dinner Makeup',
        },
        subtitle: {
          my: 'ညနေခင်းပွဲတက် ကြည်ရှင်းနေသော အလှ',
          en: 'Clean, radiant evening dinner glam',
        },
      },
      {
        id: '03',
        category: 'photoshoot' as const,
        src: '/assets/aistudio/photoshot_228e3480.jpg',
        title: {
          my: 'ရိုက်ကူးရေး မိတ်ကပ်',
          en: 'Photoshoot Makeup',
        },
        subtitle: {
          my: 'ကင်မရာရှေ့တွင် ပေါ်လွင်သန့်ရှင်းသော မိတ်ကပ်',
          en: 'Camera-ready peach & petal monochrome',
        },
      },
      {
        id: '04',
        category: 'hair' as const,
        src: '/assets/aistudio/swankway_3c62ac53.jpg',
        title: {
          my: 'ဆွမ်းကျွေး မိတ်ကပ်',
          en: 'Morning Ceremony Makeup',
        },
        subtitle: {
          my: 'ကျက်သရေရှိသော ဆံထုံး နှင့် ရွှေရောင်အလှဆင်',
          en: 'Sculpted low chignon with gold leaf pins',
        },
      },
      {
        id: '05',
        category: 'bridal' as const,
        src: '/assets/aistudio/donation_e43e2803.jpg',
        title: {
          my: 'အလှူမိတ်ကပ်',
          en: 'Donation Ceremony Makeup',
        },
        subtitle: {
          my: 'တစ်နေကုန် ကြာရှည်ခံသော အလှူမင်္ဂလာဧည့်ခံပွဲအလှ',
          en: 'Long-lasting radiant look for donation ceremonies',
        },
      },
      {
        id: '06',
        category: 'party' as const,
        src: '/assets/aistudio/UNI_370b54da.jpg',
        title: {
          my: 'ဘွဲ့ယူ မိတ်ကပ်',
          en: 'Graduation Makeup',
        },
        subtitle: {
          my: 'ပေါ့ပါးကြည်လင်ပြီး ချစ်စဖွယ် ဘွဲ့ယူ အလှ',
          en: 'Fresh, lightweight & glowing graduation look',
        },
      },
    ],
  },
  reviewScreenshots: [
    {
      id: '01',
      src: '/assets/aistudio/image_61e3206c.png',
      reviewer: 'Phyo Su Su Swe',
      source: {
        my: 'Facebook Review',
        en: 'Facebook Review',
      },
      alt: {
        my: 'Phyo Su Su Swe ၏ A Zin - Hair & Makeup Salon Customer Review Screenshot',
        en: 'Customer review screenshot by Phyo Su Su Swe recommending A Zin - Hair & Makeup Salon',
      },
    },
  ],
};

export interface ServiceItem {
  number: string;
  key: 'bridal' | 'party' | 'photoshoot' | 'hair';
  title: string;
  priceUnit: string;
  description: string;
  details: string;
}

export interface StudioCopy {
  nav: {
    services: string;
    gallery: string;
    about: string;
    reviews: string;
    contact: string;
    menuLabel: string;
  };
  hero: {
    kicker: string;
    mottoLabel: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    imageAlt: string;
    imageCaption: string;
  };
  services: {
    kicker: string;
    heading: string;
    subheading: string;
    bookAction: string;
    items: ServiceItem[];
  };
  gallery: {
    kicker: string;
    heading: string;
    placeholderNote: string;
    slotLabel: string;
    filters: Record<GalleryCategory, string>;
    lightboxClose: string;
    lightboxPrev: string;
    lightboxNext: string;
  };
  about: {
    kicker: string;
    heading: string;
    experienceLabel: string;
    experienceUnit: string;
    specialtyLabel: string;
    storyParagraph1: string;
    storyParagraph2: string;
    imageAlt: string;
  };
  reviews: {
    kicker: string;
    heading: string;
    subheading: string;
    verifiedNote: string;
    tapToEnlarge: string;
    closeLightbox: string;
  };
  contact: {
    kicker: string;
    heading: string;
    subheading: string;
    labels: {
      phone: string;
      viber: string;
      address: string;
      hours: string;
      facebook: string;
    };
    viberCta: string;
    callCta: string;
    facebookAction: string;
    directNote: string;
  };
  tiktok: {
    kicker: string;
    heading: string;
    description: string;
    followCta: string;
  };
  footer: {
    tagline: string;
    rights: string;
    backToTop: string;
  };
  stickyBar: {
    viber: string;
    call: string;
  };
  toast: {
    placeholderPhone: string;
    placeholderViber: string;
    placeholderFacebook: string;
  };
}

export const CONTENT: Record<Language, StudioCopy> = {
  my: {
    nav: {
      services: 'ဝန်ဆောင်မှု',
      gallery: 'ဓာတ်ပုံများ',
      about: 'အကြောင်းအရာ',
      reviews: 'သုံးသပ်ချက်',
      contact: 'ဆက်သွယ်ရန်',
      menuLabel: 'မီနူး',
    },
    hero: {
      kicker: 'မိတ်ကပ် နှင့် ဆံပင်အလှပြင် စတူဒီယို',
      mottoLabel: 'ဆောင်ပုဒ်',
      subtitle: '"Elegance in every shade, perfection in A Zin."',
      primaryCta: 'ရက်ချိန်းယူရန်',
      secondaryCta: 'ဝန်ဆောင်မှုများကြည့်ရန်',
      imageAlt: 'A Zin Make Up သတို့သမီး မိတ်ကပ် လက်ရာ',
      imageCaption: 'Bridal · Party · Photoshoot · Hair Styling',
    },
    services: {
      kicker: 'ဝန်ဆောင်မှု နှင့် နှုန်းထားများ',
      heading: 'သင့်အတွက် အထူးစီစဉ်ထားသော ဝန်ဆောင်မှုများ',
      subheading:
        'မိမိ အသားအရေ နှင့် လိုက်ဖက်ညီပြီး တစ်နေကုန် ကြာရှည်ခံ လှပ နေစေမည့် မိတ်ကပ်နှင့် ဆံပင် ပုံသွင်း ဝန်ဆောင်မှု့များ',
      bookAction: 'Viber ဖြင့် စုံစမ်းရန်',
      items: [
        {
          number: '01',
          key: 'bridal',
          title: 'Bridal Makeup · သတို့သမီး မိတ်ကပ်',
          priceUnit: 'ကျပ်',
          description:
            'မင်္ဂလာဦးဆွမ်းကျွေး၊ လက်မှတ်ထိုးပွဲ နှင့် ညစာစားပွဲများအတွက် ကျက်သရေရှိပြီး တစ်နေကုန် မပျက်စီးသော သတို့သမီးအလှ ဖန်တီးမှု။',
          details: 'အသားအရေပြင်ဆင်ခြင်း · မျက်တောင်တု · ဆံပင်ပုံသွင်းခြင်း',
        },
        {
          number: '02',
          key: 'party',
          title: 'Dinner Makeup - ပါတီ နှင့် ပွဲတက် မိတ်ကပ်',
          priceUnit: 'ကျပ်',
          description:
            'မွေးနေ့ပွဲ၊ ညစာစားပွဲ နှင့် ဂုဏ်ပြုပွဲများတွင် ထင်ရှားလှပပြီး ပေါ့ပါးသက်သောင့်သက်သာ ရှိစေမည့် ခေတ်မီ ပွဲတက်မိတ်ကပ်။',
          details: 'Soft Glam / Evening Look · ကြာရှည်ခံ Setting',
        },
        {
          number: '03',
          key: 'photoshoot',
          title: 'Photoshoot Makeup · ဓာတ်ပုံရိုက်ကူးရေး မိတ်ကပ်',
          priceUnit: 'ကျပ်',
          description:
            'Pre-wedding၊ စတူဒီယို နှင့် အလှဓာတ်ပုံရိုက်ကူးရေးများအတွက် မီးအလင်းအမှောင်နှင့် ကင်မရာရှေ့တွင် အကောင်းဆုံး ပေါ်လွင်စေသော မိတ်ကပ်။',
          details: 'HD Camera Finish · Lighting-Balanced Tone',
        },
        {
          number: '04',
          key: 'hair',
          title: 'ဆွမ်းကျွေးမိတ်ကပ်',
          priceUnit: 'ကျပ်',
          description:
            'မြန်မာဆံထုံး၊ ခေတ်မီ Updo နှင့် နူးညံ့သော လှိုင်းတွန့်ပုံစံများကို သင့်ဝတ်စုံနှင့် လိုက်ဖက်စွာ သေသပ်လှပစွာ ဖန်တီးပေးခြင်း။',
          details: 'Bridal Updo · Soft Waves · Traditional Styling',
        },
      ],
    },
    gallery: {
      kicker: 'ဓာတ်ပုံများ',
      heading: 'Gallery · စတူဒီယို လက်ရာများ',
      placeholderNote:
        'နမူနာပုံ ၆ ပုံကို နေရာချထားပေးပါသည် — နောက်မှ ကိုယ်ပိုင်လက်ရာပုံများဖြင့် အလွယ်တကူ အစားထိုးနိုင်ပါသည်။',
      slotLabel: 'ပုံ',
      filters: {
        all: 'အားလုံး (၆)',
        bridal: 'သတို့သမီး',
        party: 'ပါတီ',
        photoshoot: 'ဓာတ်ပုံရိုက်ကူးရေး',
        hair: 'ဆံပင်',
      },
      lightboxClose: 'ပိတ်ရန်',
      lightboxPrev: 'အရှေ့ပုံ',
      lightboxNext: 'နောက်ပုံ',
    },
    about: {
      kicker: 'စတူဒီယိုအကြောင်း',
      heading: 'A Zin Make Up နှင့် နူးညံ့သော အလှဖန်တီးမှု',
      experienceLabel: 'လုပ်ငန်းအတွေ့အကြုံ',
      experienceUnit: 'နှစ်',
      specialtyLabel: 'ဝန်ဆောင်မှုအထူးခြားချက်',
      storyParagraph1:
        'A Zin Make Up သည် လူတစ်ဦးချင်းစီ၏ ပင်ကိုယ်အလှတရားကို အထင်ရှားဆုံး ပေါ်လွင်စေရန် အသားအရေပြင်ဆင်မှုမှစ၍ အသေးစိတ် ဂရုတစိုက် ပြင်ဆင်ပေးသော မိတ်ကပ်စတူဒီယို ဖြစ်ပါသည်။',
      storyParagraph2:
        'သန့်ရှင်းသော မိတ်ကပ်ပစ္စည်းများ၊ အရည်အသွေးမြင့် အလှကုန်များ နှင့် နွေးထွေးသော ဝန်ဆောင်မှုဖြင့် သင့်၏ အမှတ်တရနေ့ရက်ကို ယုံကြည်မှုအပြည့်ဖြင့် ဖြတ်သန်းနိုင်စေရန် ကူညီပေးပါသည်။',
      imageAlt: 'A Zin Make Up စတူဒီယို မိတ်ကပ်ပြင်ဆင်ရာ စားပွဲ',
    },
    reviews: {
      kicker: 'Customer များ၏ စကားသံ',
      heading: 'Customer Reviews · ယုံကြည်အားပေးမှုများ',
      subheading:
        'A Zin Make Up ကို ယုံကြည်ရွေးချယ်ခဲ့သော customer များ၏ တကယ့်သုံးသပ်ချက် screenshot များ။',
      verifiedNote: 'Customer Review Screenshots',
      tapToEnlarge: 'ပုံချဲ့ကြည့်ရန် နှိပ်ပါ',
      closeLightbox: 'ပိတ်ရန်',
    },
    contact: {
      kicker: 'ဆက်သွယ်ရန် နှင့် ရက်ချိန်းယူရန်',
      heading: 'Viber သို့မဟုတ် ဖုန်းဖြင့် တိုက်ရိုက် ဆက်သွယ်နိုင်ပါသည်',
      subheading:
        'ရက်ချိန်းစုံစမ်းရန်နှင့် ဘိုကင်ပြုလုပ်ရန် ဖောင်ဖြည့်စရာမလိုဘဲ Viber သို့မဟုတ် ဖုန်းမှတစ်ဆင့် အလွယ်တကူ တိုက်ရိုက်ဆက်သွယ်နိုင်ပါသည်။',
      labels: {
        phone: 'ဖုန်းနံပါတ်',
        viber: 'Viber',
        address: 'လိပ်စာ',
        hours: 'ဖွင့်ချိန်',
        facebook: 'Facebook',
      },
      viberCta: 'Viber ဆက်သွယ်ရန်',
      callCta: 'ဖုန်းခေါ်ဆိုရန်',
      facebookAction: 'Facebook Page ကြည့်ရန်',
      directNote: 'ရက်ချိန်းအတွက် ပွဲရက်နှင့် အချိန်ကို Viber တွင် ကြိုတင်မေးမြန်းနိုင်ပါသည်။',
    },
    tiktok: {
      kicker: 'TikTok တွင် ကြည့်ရှုရန်',
      heading: 'မိတ်ကပ် Video Reels များကို Tik Tok မှာကြည့်ပါ ။',
      description:
        'Before & After မိတ်ကပ်ပြင်ဆင်မှုများ၊ သတို့သမီး လက်ရာများနှင့် အလှအပဆိုင်ရာ ဗီဒီယိုအတိုလေးများကို TikTok တွင် နေ့စဉ် မျှဝေပေးနေပါသည်။',
      followCta: 'TikTok မှာ Follow လုပ်ရန်',
    },
    footer: {
      tagline: 'Bridal, Party & Photoshoot Makeup Studio',
      rights: 'A Zin Make Up. All rights reserved.',
      backToTop: 'အပေါ်သို့ ပြန်သွားရန်',
    },
    stickyBar: {
      viber: 'Viber နဲ့ ဆက်သွယ်ရန်',
      call: 'Call Now',
    },
    toast: {
      placeholderPhone: 'ဖုန်းနံပါတ် ထည့်သွင်းရန် studioContent.ts တွင် ပြင်ဆင်နိုင်ပါသည်။',
      placeholderViber: 'Viber နံပါတ် ထည့်သွင်းရန် studioContent.ts တွင် ပြင်ဆင်နိုင်ပါသည်။',
      placeholderFacebook: 'Facebook Page Link ထည့်သွင်းရန် studioContent.ts တွင် ပြင်ဆင်နိုင်ပါသည်။',
    },
  },
  en: {
    nav: {
      services: 'Services',
      gallery: 'Gallery',
      about: 'About',
      reviews: 'Reviews',
      contact: 'Contact',
      menuLabel: 'Menu',
    },
    hero: {
      kicker: 'Makeup & Hair Styling Studio',
      mottoLabel: 'Motto',
      subtitle: '"Elegance in every shade, perfection in A Zin."',
      primaryCta: 'Book Now',
      secondaryCta: 'Explore Services',
      imageAlt: 'A Zin Make Up signature bridal makeup portrait',
      imageCaption: 'Bridal · Party · Photoshoot · Hair Styling',
    },
    services: {
      kicker: 'Services & Rates',
      heading: 'Bespoke Makeup & Hair Services',
      subheading:
        'Makeup and hair styling services tailored to your skin tone for all-day lasting beauty.',
      bookAction: 'Inquire on Viber',
      items: [
        {
          number: '01',
          key: 'bridal',
          title: 'Bridal Makeup',
          priceUnit: 'MMK',
          description:
            'Radiant, all-day bridal artistry designed for morning ceremonies, signing events, and evening receptions.',
          details: 'Skin prep · Luxury lashes · Bridal touch-up finish',
        },
        {
          number: '02',
          key: 'party',
          title: 'Dinner & Party Makeup',
          priceUnit: 'MMK',
          description:
            'Polished, lightweight soft glam for dinners, birthdays, and special gatherings that feels effortless all night.',
          details: 'Soft Glam / Evening Look · Long-wear setting',
        },
        {
          number: '03',
          key: 'photoshoot',
          title: 'Photoshoot Makeup',
          priceUnit: 'MMK',
          description:
            'Refined, camera-balanced complexion and soft definition crafted for pre-wedding, studio, and portrait shoots.',
          details: 'HD Camera Finish · Studio lighting balance',
        },
        {
          number: '04',
          key: 'hair',
          title: 'Morning Ceremony Makeup',
          priceUnit: 'MMK',
          description:
            'Graceful traditional updos, romantic low chignons, and glossy waves tailored to complement your outfit.',
          details: 'Bridal Updo · Soft Waves · Traditional Styling',
        },
      ],
    },
    gallery: {
      kicker: 'Photos',
      heading: 'Studio Gallery',
      placeholderNote:
        'Six curated placeholder slots ready for you to swap in your own studio photography anytime.',
      slotLabel: 'Photo',
      filters: {
        all: 'All (6)',
        bridal: 'Bridal',
        party: 'Party',
        photoshoot: 'Photoshoot',
        hair: 'Hair',
      },
      lightboxClose: 'Close',
      lightboxPrev: 'Previous photo',
      lightboxNext: 'Next photo',
    },
    about: {
      kicker: 'About the Studio',
      heading: 'Artistry Rooted in Soft, Modern Elegance',
      experienceLabel: 'Experience',
      experienceUnit: 'Years',
      specialtyLabel: 'Service Specialty',
      storyParagraph1:
        'A Zin Make Up is dedicated to enhancing your individual beauty with calm, attentive care—beginning with thorough skin preparation and finishing with luminous, refined detail.',
      storyParagraph2:
        'With sanitized tools, curated luxury products, and warm personal service, we help you step into your milestone moments feeling confident and authentically yourself.',
      imageAlt: 'A Zin Make Up luxury studio vanity table',
    },
    reviews: {
      kicker: 'Customer Voices',
      heading: 'Customer Reviews',
      subheading:
        'Real feedback screenshots shared by clients who trusted A Zin Make Up.',
      verifiedNote: 'Customer Review Screenshots',
      tapToEnlarge: 'Tap to enlarge',
      closeLightbox: 'Close',
    },
    contact: {
      kicker: 'Direct Booking & Contact',
      heading: 'Book Directly via Viber or Phone',
      subheading:
        'No forms needed—message us directly on Viber or call our studio to check date availability and reserve your appointment.',
      labels: {
        phone: 'Phone',
        viber: 'Viber',
        address: 'Address',
        hours: 'Opening Hours',
        facebook: 'Facebook',
      },
      viberCta: 'Contact on Viber',
      callCta: 'Call Now',
      facebookAction: 'Visit Facebook Page',
      directNote: 'Share your event date, time, and service choice on Viber for the quickest confirmation.',
    },
    tiktok: {
      kicker: 'Follow on TikTok',
      heading: 'Watch Makeup Video Reels on TikTok',
      description:
        'Explore behind-the-scenes bridal prep, soft glam tutorials, and real client transformations on our official TikTok.',
      followCta: 'Follow on TikTok',
    },
    footer: {
      tagline: 'Bridal, Party & Photoshoot Makeup Studio',
      rights: 'A Zin Make Up. All rights reserved.',
      backToTop: 'Back to top',
    },
    stickyBar: {
      viber: 'Book on Viber',
      call: 'Call Now',
    },
    toast: {
      placeholderPhone: 'Update your phone number in studioContent.ts to activate direct calling.',
      placeholderViber: 'Update your Viber number in studioContent.ts to activate direct Viber chat.',
      placeholderFacebook: 'Update your Facebook Page URL in studioContent.ts to link your page.',
    },
  },
};
