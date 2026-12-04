export interface FamilyDetail {
  relation: string;
  name: string;
}

export interface EnglishDirection {
  id: 'bally' | 'uttarpara' | 'bus';
  heading: string;
  description: string;
}

export const INVITATION_DATA = {
  invocation: 'শ্রীশ্রী প্রজাপতয়ে নমঃ',
  title: 'বধূবরণ ও প্রীতিভোজ',
  envelopeButton: 'নিমন্ত্রণপত্র উন্মোচন করুন',

  page1: {
    greeting: 'শ্রদ্ধেয় মহাশয় মহাশয়া,',
    paragraphs: [
      'পরম করুণাময় শ্রীশ্রী ভগবানের অশেষ কৃপায়, আমাদের পরম সৌভাগ্য ও আনন্দের বিষয় এই যে, আমার প্রিয় নাতি অনির্বাণ রায়ের সহিত শ্রী অলোক দাস মহাশয়ের একমাত্র কন্যা পাপিয়া দাসের শুভ বিবাহ গত ২২শে ফেব্রুয়ারি, ২০২৭ খ্রিস্টাব্দে পরম আনন্দ ও মঙ্গলময় পরিবেশে সম্পন্ন হইয়াছে।',
      'উক্ত শুভ পরিণয় উপলক্ষে আয়োজিত বধূবরণ ও প্রীতিভোজ অনুষ্ঠানে আপনাকে সাদর আমন্ত্রণ জানাইতেছি।',
      'আগামী ২৫শে ফেব্রুয়ারি, ২০২৭ খ্রিস্টাব্দ, সান্ধ্যকালীন এই শুভ অনুষ্ঠানে আপনার উপস্থিতি ও আন্তরিক আশীর্বাদ নবদম্পতির নবজীবনের পথচলাকে আরও মঙ্গলময় করিয়া তুলিবে—এই একান্ত কামনায় আপনার শুভাগমন প্রত্যাশা করিতেছি।',
      'আপনার স্নেহ, শুভেচ্ছা ও আশীর্বাদান্তে নবদম্পতি ধন্য হইবে।',
    ],
    closing: {
      wellWisherLabel: 'শুভানুধ্যায়ী',
      wellWisherName: 'সুশীল কুমার রায়',
      wellWisherRelation: '(পাত্রের ন-দাদু)',
      hostsLabel: 'সস্নেহ আমন্ত্রণে',
      hostsName: 'রায় ও দাস পরিবার',
    },
    coupleSectionTitle: 'নবদম্পতি',
    groom: {
      roleLabel: 'পাত্র',
      name: 'শ্রী অনির্বাণ রায়',
      residence: 'পঞ্চাননতলা নিবাসী, বালি',
      family: [
        { relation: 'মাতা', name: 'শ্রীমতী জয়শ্রী রায়' },
        { relation: 'পিতা', name: 'স্বর্গীয় কুশল কুমার রায়' },
        { relation: 'পিতামহী', name: 'স্বর্গীয়া রমারাণী রায়' },
        { relation: 'পিতামহ', name: 'স্বর্গীয় সুনীল কুমার রায়' },
        { relation: 'ভগিনী', name: 'অনন্যা রায়' },
      ] satisfies FamilyDetail[],
    },
    bride: {
      roleLabel: 'পাত্রী',
      name: 'শ্রীমতী পাপিয়া দাস',
      residence: 'কামারপাড়া, বালি নিবাসী',
      family: [
        { relation: 'মাতা', name: 'শ্রীমতী জ্যোৎস্না দাস' },
        { relation: 'পিতা', name: 'শ্রী অলোক দাস' },
      ] satisfies FamilyDetail[],
    },
  },

  page2: {
    title: 'BODHUBORON & RECEPTION INVITATION',
    groomLabel: 'GROOM',
    groomName: 'Anirban Ray',
    brideLabel: 'BRIDE',
    brideName: 'Papia Das',
    weddingDateLabel: 'WEDDING DATE',
    weddingDateValue: '22 February 2027',
    receptionLabel: 'BODHUBORON & RECEPTION',
    receptionDate: '25 February 2027',
    receptionTime: 'Evening',
    venueLabel: 'VENUE',
    venueName: 'Bhorer Alo Banquet',
    venueAddressLine1: '9, G.T. Road, Kotrung,',
    venueAddressLine2: 'Uttarpara, West Bengal – 712258',
    landmarkLabel: 'LANDMARK',
    landmarkValue: 'Opposite Crown Gate',
    directionsTitle: 'DIRECTIONS',
    directions: [
      {
        id: 'bally',
        heading: 'From Bally Railway Station:',
        description:
          'Reach Balikhal and take an auto-rickshaw, toto or local rickshaw towards Crown Gate.',
      },
      {
        id: 'uttarpara',
        heading: 'From Uttarpara Railway Station:',
        description:
          'Take a toto, auto-rickshaw or local rickshaw directly towards Crown Gate.',
      },
      {
        id: 'bus',
        heading: 'By Bus:',
        description: 'Get down at Crown Gate bus stop.',
      },
    ] satisfies EnglishDirection[],
    venueIdentificationLabel: 'VENUE IDENTIFICATION:',
    venueIdentificationText:
      'Bhorer Alo Banquet is situated directly opposite Crown Gate and is easily visible.',
  },

  actions: {
    downloadPdf: 'সম্পূর্ণ নিমন্ত্রণপত্র PDF ডাউনলোড করুন',
    pdfFileName: 'বধূবরণ-ও-প্রীতিভোজ-অনির্বাণ-ও-পাপিয়া.pdf',
    pdfPublicPath: `${(import.meta.env.BASE_URL || './').replace(/\/?$/, '/')}bodhuboron-pritibhoj-nimantranpatra.pdf`,
    whatsappLabel: 'হোয়াটসঅ্যাপে পাঠান',
    shareLabel: 'শেয়ার করুন',
    copyLinkLabel: 'লিঙ্ক কপি করুন',
    copiedLabel: 'লিঙ্ক কপি হয়েছে',
    backToTopLabel: 'উপরে যান',
    replayEnvelopeLabel: 'খাম পুনরায় দেখুন',
    shehnaiMuteLabel: 'সানাই বন্ধ করুন',
    shehnaiUnmuteLabel: 'সানাই বাজান',
  },
} as const;
