export type Lang = "en" | "hi";

export interface CeremonyFanEvent {
  id: "mehendi" | "sangeet" | "haldi" | "pheras" | "vidai";
  title: string;
  dateLabel: string;
  timeLabel: string;
  venueName: string;
  description: string;
  startISO: string;
  endISO: string;
  fanPrimary: string;
  fanSecondary: string;
  fanRib: string;
  sealGradient: string;
  sealBorder: string;
}

export interface CurtainMoment {
  id: string;
  caption: string;
  subtitle: string;
  image: string;
}

export interface WeddingData {
  invocation: {
    topMantra: string;
    subtitle: string;
    pullHint: string;
    skipLabel: string;
    openInviteButton: string;
  };
  couple: {
    brideFirst: string;
    brideLast: string;
    brideRelation: string;
    brideParents: string;
    groomFirst: string;
    groomLast: string;
    groomRelation: string;
    groomParents: string;
    monogram: string;
    connector: string;
  };
  weddingDate: {
    targetISO: string;
    year: number;
    /** 1 = January ... 12 = December */
    month: number;
    monthName: string;
    yearLabel: string;
    weddingDay: number;
    weekdayFull: string;
    displayDate: string;
    displayCity: string;
  };
  envelopeCard: {
    headingPlain: string;
    headingAccent: string;
    greeting: string;
    messageLine1: string;
    messageLine2: string;
    closingLine1: string;
    closingLine2: string;
    tapOpenHint: string;
    tapCloseHint: string;
  };
  calendar: {
    headingPlain: string;
    headingAccent: string;
    addToCalendarLabel: string;
    countdownLabel: string;
    unitLabels: {
      days: string;
      hours: string;
      mins: string;
      secs: string;
    };
    weekdays: string[];
  };
  celebrations: {
    headingPlain: string;
    headingAccent: string;
    events: CeremonyFanEvent[];
  };
  moments: {
    headingPlain: string;
    headingAccent: string;
    tapHint: string;
    items: CurtainMoment[];
  };
  dressCode: {
    eyebrow: string;
    headingPlain: string;
    headingAccent: string;
    rows: Array<{
      timeLabel: string;
      description: string;
    }>;
  };
  venue: {
    headingPrefix: string;
    city: string;
    venueName: string;
    addressLines: string[];
    note: string;
    directionsLabel: string;
    mapsUrl: string;
    image: string;
  };
  footer: {
    closingLine: string;
    replayLabel: string;
  };
  assets: {
    silkCurtainBg: string;
    heroMandapVista: string;
    venuePalaceArch: string;
  };
  audio: {
    /** Official YouTube video ID to play as background song (e.g. "z_e1d5_VVfw"). */
    youtubeVideoId: string;
    /** Optional direct MP3 URL inside public/audio/ (e.g. "/audio/song.mp3"). */
    backgroundMusicUrl: string;
    bellSoundUrl: string;
  };
}

const SHARED_ASSETS = {
  silkCurtainBg: "/images/lilac-silk-frame.jpg",
  heroMandapVista: "/images/hero-mandap-vista.jpg",
  venuePalaceArch: "/images/venue-palace-arch.jpg",
};

const SHARED_AUDIO = {
  youtubeVideoId: "z_e1d5_VVfw",
  backgroundMusicUrl: "",
  bellSoundUrl: "",
};

const SHARED_EVENTS_STYLE = {
  mehendi: {
    fanPrimary: "#5da6a0",
    fanSecondary: "#97cbc6",
    fanRib: "#f1e4c9",
    sealGradient: "linear-gradient(145deg, #2d7d77 0%, #1c5551 100%)",
    sealBorder: "#e8d2a6",
  },
  sangeet: {
    fanPrimary: "#9a76c6",
    fanSecondary: "#c4b0e0",
    fanRib: "#f3e6cc",
    sealGradient: "linear-gradient(145deg, #7444a8 0%, #4b2478 100%)",
    sealBorder: "#ebd5ad",
  },
  haldi: {
    fanPrimary: "#e2a73b",
    fanSecondary: "#f2cd78",
    fanRib: "#fff4d9",
    sealGradient: "linear-gradient(145deg, #d4891e 0%, #9b5a0b 100%)",
    sealBorder: "#f8e2b4",
  },
  pheras: {
    fanPrimary: "#9b4f8c",
    fanSecondary: "#cfa0c7",
    fanRib: "#f5e3c2",
    sealGradient: "linear-gradient(145deg, #8e2466 0%, #58103c 100%)",
    sealBorder: "#eed7ad",
  },
  vidai: {
    fanPrimary: "#d88d9a",
    fanSecondary: "#f0c6cd",
    fanRib: "#fff0d8",
    sealGradient: "linear-gradient(145deg, #b8566d 0%, #7f2f45 100%)",
    sealBorder: "#f4d7b2",
  },
};

export const weddingDataByLang: Record<Lang, WeddingData> = {
  en: {
    invocation: {
      topMantra: "With the blessings of Lord Ganesha",
      subtitle: "The Wedding Celebration of",
      pullHint: "Pull the pearls",
      skipLabel: "Skip opening",
      openInviteButton: "Our invitation",
    },
    couple: {
      brideFirst: "Anjali Raj",
      brideLast: "",
      brideRelation: "Daughter of",
      brideParents: "Seema Raj & Sunil Kumar Raj",
      groomFirst: "Bhanu Pratap Singh",
      groomLast: "",
      groomRelation: "Son of",
      groomParents: "Mrs. Manju Singh & Mr. Dinesh Singh",
      monogram: "A & B",
      connector: "&",
    },
    weddingDate: {
      targetISO: "2027-02-15T16:00:00+05:30",
      year: 2027,
      month: 2,
      monthName: "February",
      yearLabel: "2027",
      weddingDay: 15,
      weekdayFull: "Monday, 15 February 2027",
      displayDate: "15 February 2027",
      displayCity: "Ghaghasara Bazar, Gorakhpur",
    },
    envelopeCard: {
      headingPlain: "Our",
      headingAccent: "invitation",
      greeting: "Dear family and friends,",
      messageLine1: "Come join us in Ghaghasara Bazar, Gorakhpur for this joyous celebration.",
      messageLine2:
        "We would love your blessings and laughter as we take our seven steps together.",
      closingLine1: "With love,",
      closingLine2: "Both our families",
      tapOpenHint: "Tap card to open envelope",
      tapCloseHint: "Tap card to fold cover",
    },
    calendar: {
      headingPlain: "Save the",
      headingAccent: "date",
      addToCalendarLabel: "Add to calendar",
      countdownLabel: "Counting down to forever",
      unitLabels: { days: "Days", hours: "Hours", mins: "Mins", secs: "Secs" },
      weekdays: ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"],
    },
    celebrations: {
      headingPlain: "The",
      headingAccent: "celebrations",
      events: [
        {
          id: "mehendi",
          title: "Mehendi",
          dateLabel: "Sun, 14 February",
          timeLabel: "11:00 am",
          venueName: "Vill. & Post Dumari Niwas, Sahjanwa, Gorakhpur - 27309",
          description: "Henna artistry, folk melodies, and sunlit lunch on the lawn",
          startISO: "2027-02-14T11:00:00+05:30",
          endISO: "2027-02-14T14:30:00+05:30",
          ...SHARED_EVENTS_STYLE.mehendi,
        },
        {
          id: "haldi",
          title: "Haldi",
          dateLabel: "Sun, 14 February",
          timeLabel: "9:30 am",
          venueName: "Vill. & Post Dumari Niwas, Sahjanwa, Gorakhpur - 27309",
          description: "Marigold showers, turmeric blessings, and warm morning cheer",
          startISO: "2027-02-14T09:30:00+05:30",
          endISO: "2027-02-14T12:00:00+05:30",
          ...SHARED_EVENTS_STYLE.haldi,
        },
        {
          id: "pheras",
          title: "Shubh Vivah",
          dateLabel: "Mon, 15 February",
          timeLabel: "4:00 pm",
          venueName: "Siddhivinayak Marriage Lawn, Ghaghasara Bazar",
          description: "Sacred seven vows with family blessings, followed by a royal dinner",
          startISO: "2027-02-15T16:00:00+05:30",
          endISO: "2027-02-15T22:00:00+05:30",
          ...SHARED_EVENTS_STYLE.pheras,
        },
        {
          id: "vidai",
          title: "Vidai",
          dateLabel: "Tue, 16 February",
          timeLabel: "7:00 am",
          venueName: "Siddhivinayak Marriage Lawn, Ghaghasara Bazar",
          description: "A tender farewell with blessings, petals, and warm wishes",
          startISO: "2027-02-16T07:00:00+05:30",
          endISO: "2027-02-16T09:00:00+05:30",
          ...SHARED_EVENTS_STYLE.vidai,
        },
      ],
    },
    moments: {
      headingPlain: "Little",
      headingAccent: "moments",
      tapHint: "Tap any photo to view full screen",
      items: [
        {
          id: "m1",
          caption: "Anjali Raj & Bhanu Pratap Singh",
          subtitle: "",
          image: "/images/couple-2.jpg",
        },
        {
          id: "m2",
          caption: "Anjali Raj & Bhanu Pratap Singh",
          subtitle: "",
          image: "/images/couple-1.jpg",
        },
        {
          id: "m3",
          caption: "Anjali Raj & Bhanu Pratap Singh",
          subtitle: "",
          image: "/images/couple-3.jpg",
        },
      ],
    },
    dressCode: {
      eyebrow: "Color Palette & Style",
      headingPlain: "What to",
      headingAccent: "wear",
      rows: [
        {
          timeLabel: "Mehendi",
          description: "Green — Boys: Kurta • Girls: Any",
        },
        {
          timeLabel: "Haldi",
          description: "Pink — Boys: Kurta • Girls: Any",
        },
      ],
    },
    venue: {
      headingPrefix: "Meet us at",
      city: "Siddhivinayak Lawn",
      venueName: "Siddhivinayak Marriage Lawn",
      addressLines: [
        "Tharrapar, Nagar Panchayat Ghaghasara Bazar,",
        "Sahjanwa, Gorakhpur, Uttar Pradesh",
      ],
      note: "Please join us at the floral mandap on Monday.",
      directionsLabel: "Get directions",
      mapsUrl:
        "https://www.google.com/maps/search/ghaghsara+bazar/@26.8352419,83.1546024,16z/data=!3m1!4b1?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D",
      image: "/images/venue-palace-arch.jpg",
    },
    footer: {
      closingLine: "See you in Gorakhpur",
      replayLabel: "Back to the beginning",
    },
    assets: SHARED_ASSETS,
    audio: SHARED_AUDIO,
  },

  hi: {
    invocation: {
      topMantra: "॥ श्री गणेशाय नमः ॥",
      subtitle: "शुभ विवाह निमंत्रण",
      pullHint: "मोती नीचे खींचें",
      skipLabel: "प्रारंभ छोड़ें",
      openInviteButton: "हमारा निमंत्रण",
    },
    couple: {
      brideFirst: "अंजलि राज",
      brideLast: "",
      brideRelation: "सुपुत्री",
      brideParents: "श्रीमती सीमा राज एवं श्री सुनील कुमार राज",
      groomFirst: "भानु प्रताप सिंह",
      groomLast: "",
      groomRelation: "सुपुत्र",
      groomParents: "श्रीमती मंजू सिंह एवं श्री दिनेश सिंह",
      monogram: "अ व भ",
      connector: "व",
    },
    weddingDate: {
      targetISO: "2027-02-15T16:00:00+05:30",
      year: 2027,
      month: 2,
      monthName: "फ़रवरी",
      yearLabel: "२०२७",
      weddingDay: 15,
      weekdayFull: "सोमवार, १५ फ़रवरी २०२७",
      displayDate: "१५ फ़रवरी २०२७",
      displayCity: "घघसरा बाज़ार, गोरखपुर",
    },
    envelopeCard: {
      headingPlain: "हमारा",
      headingAccent: "निमंत्रण",
      greeting: "प्रिय परिवारजनों एवं मित्रों,",
      messageLine1: "घघसरा बाज़ार, गोरखपुर में आइए और हमारे पावन उत्सव के साक्षी बनिए।",
      messageLine2:
        "सात फेरों के इस पवित्र बंधन में आपका स्नेह और आशीर्वाद हमारे लिए अनमोल है।",
      closingLine1: "स्नेह सहित,",
      closingLine2: "दोनों परिवार",
      tapOpenHint: "लिफ़ाफ़ा खोलने हेतु कार्ड छुएँ",
      tapCloseHint: "आवरण बंद करने हेतु कार्ड छुएँ",
    },
    calendar: {
      headingPlain: "तिथि सुरक्षित",
      headingAccent: "रखें",
      addToCalendarLabel: "कैलेंडर में जोड़ें",
      countdownLabel: "शुभ घड़ी की प्रतीक्षा",
      unitLabels: { days: "दिन", hours: "घंटे", mins: "मिनट", secs: "सेकंड" },
      weekdays: ["रवि", "सोम", "मंगल", "बुध", "गुरु", "शुक्र", "शनि"],
    },
    celebrations: {
      headingPlain: "समारोह",
      headingAccent: "कार्यक्रम",
      events: [
        {
          id: "mehendi",
          title: "मेहंदी",
          dateLabel: "रविवार, १४ फ़रवरी",
          timeLabel: "प्रातः ११:०० बजे",
          venueName: "ग्राम एवं पोस्ट डुमरी निवास, सहजनवा, गोरखपुर - २७३०९",
          description: "मेहंदी की रस्म, लोकगीत और धूप में पारंपरिक भोज",
          startISO: "2027-02-14T11:00:00+05:30",
          endISO: "2027-02-14T14:30:00+05:30",
          ...SHARED_EVENTS_STYLE.mehendi,
        },
        {
          id: "haldi",
          title: "हल्दी",
          dateLabel: "रविवार, १४ फ़रवरी",
          timeLabel: "प्रातः ०९:३० बजे",
          venueName: "ग्राम एवं पोस्ट डुमरी निवास, सहजनवा, गोरखपुर - २७३०९",
          description: "गेंदे की फूल वर्षा, हल्दी शगुन एवं प्रातः आनंद",
          startISO: "2027-02-14T09:30:00+05:30",
          endISO: "2027-02-14T12:00:00+05:30",
          ...SHARED_EVENTS_STYLE.haldi,
        },
        {
          id: "pheras",
          title: "शुभ विवाह",
          dateLabel: "सोमवार, १५ फ़रवरी",
          timeLabel: "अपराह्न ०४:०० बजे",
          venueName: "सिद्धिविनायक मैरिज लॉन, घघसरा बाज़ार",
          description: "अपनों के आशीर्वाद संग पावन सात फेरे एवं शाही प्रीतिभोज",
          startISO: "2027-02-15T16:00:00+05:30",
          endISO: "2027-02-15T22:00:00+05:30",
          ...SHARED_EVENTS_STYLE.pheras,
        },
        {
          id: "vidai",
          title: "विदाई",
          dateLabel: "मंगलवार, १६ फ़रवरी",
          timeLabel: "प्रातः ०७:०० बजे",
          venueName: "सिद्धिविनायक मैरिज लॉन, घघसरा बाज़ार",
          description: "स्नेहिल आशीर्वाद, पुष्प वर्षा एवं नव जीवन की मंगल कामनाएँ",
          startISO: "2027-02-16T07:00:00+05:30",
          endISO: "2027-02-16T09:00:00+05:30",
          ...SHARED_EVENTS_STYLE.vidai,
        },
      ],
    },
    moments: {
      headingPlain: "मधुर",
      headingAccent: "पल",
      tapHint: "पूर्ण दृश्य देखने हेतु किसी भी चित्र को छुएँ",
      items: [
        {
          id: "m1",
          caption: "अंजलि राज व भानु प्रताप सिंह",
          subtitle: "",
          image: "/images/couple-2.jpg",
        },
        {
          id: "m2",
          caption: "अंजलि राज व भानु प्रताप सिंह",
          subtitle: "",
          image: "/images/couple-1.jpg",
        },
        {
          id: "m3",
          caption: "अंजलि राज व भानु प्रताप सिंह",
          subtitle: "",
          image: "/images/couple-3.jpg",
        },
      ],
    },
    dressCode: {
      eyebrow: "रंग एवं परिधान",
      headingPlain: "क्या",
      headingAccent: "पहनें",
      rows: [
        {
          timeLabel: "मेहंदी",
          description: "हरा — लड़के: कुर्ता • लड़कियाँ: कोई भी परिधान",
        },
        {
          timeLabel: "हल्दी",
          description: "गुलाबी — लड़के: कुर्ता • लड़कियाँ: कोई भी परिधान",
        },
      ],
    },
    venue: {
      headingPrefix: "मिलें हमसे",
      city: "सिद्धिविनायक लॉन",
      venueName: "सिद्धिविनायक मैरिज लॉन",
      addressLines: [
        "थर्रापार, नगर पंचायत घघसरा बाज़ार,",
        "सहजनवा, गोरखपुर, उत्तर प्रदेश",
      ],
      note: "सोमवार को पुष्प मंडप पर पधारने का आग्रह।",
      directionsLabel: "रास्ता देखें",
      mapsUrl:
        "https://www.google.com/maps/search/ghaghsara+bazar/@26.8352419,83.1546024,16z/data=!3m1!4b1?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D",
      image: "/images/venue-palace-arch.jpg",
    },
    footer: {
      closingLine: "शीघ्र मिलेंगे गोरखपुर में",
      replayLabel: "प्रारंभ पर वापस जाएँ",
    },
    assets: SHARED_ASSETS,
    audio: SHARED_AUDIO,
  },
};

/* Default export kept for helpers like calendar.ts */
export const weddingData = weddingDataByLang.en;
