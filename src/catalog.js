// Class > Subject > Chapter list. Topics are not listed here: they are picked up automatically
// from content/<class>/<subject>/<chapter no>/<topic>.md (see CONTENT-GUIDE.md).
// group: 'all' = everyone, 'science' | 'humanities' | 'business' = that group only.

export const GROUPS = {
  all: 'সবার জন্য',
  science: 'বিজ্ঞান',
  humanities: 'মানবিক',
  business: 'ব্যবসায় শিক্ষা',
};

const ch = (...titles) => titles.map((title, i) => ({ no: i + 1, title }));

export const CLASSES = [
  { id: 'class-6', name: 'ষষ্ঠ শ্রেণি', short: '৬', active: true },
  { id: 'class-7', name: 'সপ্তম শ্রেণি', short: '৭', active: true },
  { id: 'class-8', name: 'অষ্টম শ্রেণি', short: '৮', active: true },
  { id: 'class-9', name: 'নবম শ্রেণি', short: '৯', active: true },
  { id: 'class-10', name: 'দশম শ্রেণি', short: '১০', active: true, same: 'class-9' },
  { id: 'class-11', name: 'একাদশ শ্রেণি', short: '১১' },
  { id: 'class-12', name: 'দ্বাদশ শ্রেণি', short: '১২' },
];

export const SUBJECTS = {
  'class-6': [
    {
      id: 'math', name: 'গণিত', group: 'all', color: '#0f766e', glyph: '∑',
      chapters: ch('স্বাভাবিক সংখ্যা ও ভগ্নাংশ', 'অনুপাত ও শতকরা', 'পূর্ণসংখ্যা', 'বীজগণিতীয় রাশি', 'সরল সমীকরণ',
        'জ্যামিতির মৌলিক ধারণা', 'ব্যবহারিক জ্যামিতি', 'তথ্য ও উপাত্ত'),
    },
  ],
  'class-7': [
    {
      id: 'math', name: 'গণিত', group: 'all', color: '#0f766e', glyph: '∑',
      chapters: ch('মূলদ ও অমূলদ সংখ্যা', 'সমানুপাত ও লাভ-ক্ষতি', 'পরিমাপ', 'বীজগণিতীয় রাশির গুণ ও ভাগ',
        'বীজগণিতীয় সূত্রাবলি ও প্রয়োগ', 'বীজগণিতীয় ভগ্নাংশ', 'সরল সমীকরণ', 'সমান্তরাল সরলরেখা', 'ত্রিভুজ',
        'সর্বসমতা ও সদৃশতা', 'তথ্য ও উপাত্ত'),
    },
  ],
  'class-8': [
    {
      id: 'bangla-1', name: 'বাংলা ১ম পত্র', group: 'all', color: '#c2410c', glyph: 'অ',
      chapters: ch('সৃজনশীল প্রশ্নের কৌশল', 'গদ্য', 'কবিতা'),
    },
    {
      id: 'bangla-2', name: 'বাংলা ২য় পত্র', group: 'all', color: '#b45309', glyph: 'ব্যা',
      chapters: ch('ভাষা ও ব্যাকরণ', 'ধ্বনি, বর্ণ ও সন্ধি', 'শব্দ ও পদ', 'কারক ও বিভক্তি', 'সমাস', 'প্রত্যয় ও উপসর্গ',
        'বাক্য', 'বাচ্য ও উক্তি', 'বানান ও বিরামচিহ্ন', 'নির্মিতি'),
    },
    {
      id: 'english-1', name: 'English 1st Paper', group: 'all', color: '#1d4ed8', glyph: 'En',
      chapters: ch('Reading Comprehension', 'Vocabulary and Cloze', 'Information Transfer and Summary', 'Writing'),
    },
    {
      id: 'english-2', name: 'English 2nd Paper', group: 'all', color: '#4338ca', glyph: 'Gr',
      chapters: ch('Articles and Prepositions', 'Tenses and Right Form of Verbs', 'Voice', 'Narration', 'Transformation of Sentences',
        'Tag Questions and Connectors', 'Suffix, Prefix and Punctuation', 'Letter, Application and Paragraph'),
    },
    {
      id: 'math', name: 'গণিত', group: 'all', color: '#0f766e', glyph: '∑',
      chapters: ch('প্যাটার্ন', 'মুনাফা', 'পরিমাপ', 'বীজগণিতীয় সূত্রাবলি ও প্রয়োগ', 'বীজগণিতীয় ভগ্নাংশ', 'সরল সহসমীকরণ', 'সেট', 'চতুর্ভুজ', 'পিথাগোরাসের উপপাদ্য', 'বৃত্ত', 'তথ্য ও উপাত্ত'),
    },
    {
      id: 'science', name: 'বিজ্ঞান', group: 'all', color: '#16a34a', glyph: '⚛',
      chapters: ch('প্রাণিজগতের শ্রেণিবিন্যাস', 'জীবের বৃদ্ধি ও বংশগতি', 'ব্যাপন, অভিস্রবণ ও প্রস্বেদন', 'উদ্ভিদের বংশবৃদ্ধি',
        'সমন্বয় ও নিঃসরণ', 'পরমাণুর গঠন', 'পৃথিবী ও মহাকর্ষ', 'রাসায়নিক বিক্রিয়া', 'তড়িৎ ও চুম্বক', 'অম্ল, ক্ষারক ও লবণ',
        'খাদ্য ও পুষ্টি', 'আলোর ঘটনা', 'আমাদের জীবনে প্রযুক্তি', 'পরিবেশ ও বাস্তুতন্ত্র'),
    },
    {
      id: 'bgs', name: 'বাংলাদেশ ও বিশ্বপরিচয়', group: 'all', color: '#9333ea', glyph: '◍',
      chapters: ch('ঔপনিবেশিক যুগ ও স্বাধিকার আন্দোলন', 'বাংলাদেশের মুক্তিযুদ্ধ', 'বাংলাদেশের সংস্কৃতি', 'বাংলাদেশের অর্থনীতি',
        'সামাজিকীকরণ ও উন্নয়ন', 'বাংলাদেশের নৃগোষ্ঠী', 'রাষ্ট্রব্যবস্থা ও স্থানীয় সরকার', 'বাংলাদেশের জলবায়ু ও দুর্যোগ মোকাবিলা',
        'বাংলাদেশের জনসংখ্যা', 'বাংলাদেশের সামাজিক সমস্যা', 'বাংলাদেশ ও আন্তর্জাতিক সহযোগিতা'),
    },
    {
      id: 'ict', name: 'তথ্য ও যোগাযোগ প্রযুক্তি', group: 'all', color: '#0369a1', glyph: '</>',
      chapters: ch('তথ্য ও যোগাযোগ প্রযুক্তির গুরুত্ব', 'কম্পিউটার নেটওয়ার্ক', 'আইসিটির নিরাপদ ও নৈতিক ব্যবহার', 'স্প্রেডশিটের ব্যবহার',
        'শিক্ষা ও দৈনন্দিন জীবনে ইন্টারনেট'),
    },
    {
      id: 'islam', name: 'ইসলাম ও নৈতিক শিক্ষা', group: 'all', color: '#15803d', glyph: '☪',
      chapters: ch('আকাইদ', 'ইবাদত', 'কুরআন ও হাদিস শিক্ষা', 'আখলাক', 'আদর্শ জীবনচরিত'),
    },
    {
      id: 'agriculture', name: 'কৃষিশিক্ষা', group: 'all', color: '#4d7c0f', glyph: '❀',
      chapters: ch('বাংলাদেশের কৃষি ও আন্তর্জাতিক প্রেক্ষাপট', 'কৃষিপ্রযুক্তি', 'কৃষি উপকরণ', 'কৃষি ও জলবায়ু', 'কৃষিজ উৎপাদন', 'বনায়ন'),
    },
    {
      id: 'home-science', name: 'গার্হস্থ্য বিজ্ঞান', group: 'all', color: '#be185d', glyph: '⌂',
      chapters: ch('গৃহ ব্যবস্থাপনা ও গৃহায়ন', 'শিশুবিকাশ ও পারিবারিক সম্পর্ক', 'খাদ্য ও পুষ্টি ব্যবস্থাপনা', 'বয়ঃসন্ধি, পোশাক ও বয়ন'),
    },
  ],
  'class-9': [
    {
      id: 'bangla-1', name: 'বাংলা ১ম পত্র', group: 'all', color: '#c2410c', glyph: 'অ',
      chapters: ch('পরীক্ষার কৌশল', 'গদ্য', 'কবিতা', 'সহপাঠ: উপন্যাস (কাকতাড়ুয়া)', 'সহপাঠ: নাটক (বহিপীর)'),
    },
    {
      id: 'bangla-2', name: 'বাংলা ২য় পত্র', group: 'all', color: '#b45309', glyph: 'ব্যা',
      chapters: ch('ভাষা ও ব্যাকরণ', 'ধ্বনি ও বর্ণ', 'সন্ধি', 'প্রমিত বানান', 'শব্দ ও পদ', 'সমাস', 'কারক ও বিভক্তি',
        'প্রত্যয় ও উপসর্গ', 'বাক্য ও বাক্যান্তর', 'বাচ্য ও উক্তি', 'যতিচিহ্ন ও শব্দভান্ডার',
        'নির্মিতি: ভাবসম্প্রসারণ ও সারাংশ', 'নির্মিতি: পত্র, অনুচ্ছেদ ও প্রবন্ধ'),
    },
    {
      id: 'english-1', name: 'English 1st Paper', group: 'all', color: '#1d4ed8', glyph: 'En',
      chapters: ch('Exam Overview & Reading Skills', 'Seen Comprehension', 'Unseen Comprehension',
        'Vocabulary & Cloze Test', 'Guided Writing', 'Free Writing'),
    },
    {
      id: 'english-2', name: 'English 2nd Paper', group: 'all', color: '#4338ca', glyph: 'Gr',
      chapters: ch('Articles', 'Prepositions', 'Tense & Right Form of Verbs', 'Subject-Verb Agreement', 'Voice',
        'Narration', 'Transformation of Sentences', 'Completing Sentences & Connectors', 'Tag Questions',
        'Suffix & Prefix', 'Punctuation & Capitalization', 'Formal Writing: Letters, Applications & CV'),
    },
    {
      id: 'math', name: 'গণিত', group: 'all', color: '#0f766e', glyph: '∑',
      chapters: ch('বাস্তব সংখ্যা', 'সেট ও ফাংশন', 'বীজগাণিতিক রাশি', 'সূচক ও লগারিদম', 'এক চলকবিশিষ্ট সমীকরণ',
        'রেখা, কোণ ও ত্রিভুজ', 'ব্যবহারিক জ্যামিতি', 'বৃত্ত', 'ত্রিকোণমিতিক অনুপাত', 'দূরত্ব ও উচ্চতা',
        'বীজগাণিতিক অনুপাত ও সমানুপাত', 'দুই চলকবিশিষ্ট সরল সহসমীকরণ', 'সসীম ধারা', 'অনুপাত, সদৃশতা ও প্রতিসমতা',
        'ক্ষেত্রফল সম্পর্কিত উপপাদ্য ও সম্পাদ্য', 'পরিমিতি', 'পরিসংখ্যান'),
    },
    { id: 'ict', name: 'তথ্য ও যোগাযোগ প্রযুক্তি', group: 'all', color: '#0369a1', glyph: '</>', chapters: [] },
    { id: 'religion', name: 'ধর্ম ও নৈতিক শিক্ষা', group: 'all', color: '#15803d', glyph: '☪', chapters: [] },
    {
      id: 'physics', name: 'পদার্থবিজ্ঞান', group: 'science', color: '#7c3aed', glyph: 'F',
      chapters: ch('ভৌত রাশি ও পরিমাপ', 'গতি', 'বল', 'কাজ, ক্ষমতা ও শক্তি', 'পদার্থের অবস্থা ও চাপ',
        'বস্তুর উপর তাপের প্রভাব', 'তরঙ্গ ও শব্দ', 'আলোর প্রতিফলন', 'আলোর প্রতিসরণ', 'স্থির তড়িৎ', 'চল তড়িৎ',
        'তড়িতের চৌম্বক ক্রিয়া', 'আধুনিক পদার্থবিজ্ঞান ও ইলেকট্রনিক্স', 'জীবন বাঁচাতে পদার্থবিজ্ঞান'),
    },
    {
      id: 'chemistry', name: 'রসায়ন', group: 'science', color: '#db2777', glyph: '⚗',
      chapters: ch('রসায়নের ধারণা', 'পদার্থের অবস্থা', 'পদার্থের গঠন', 'পর্যায় সারণি', 'রাসায়নিক বন্ধন',
        'মোলের ধারণা ও রাসায়নিক গণনা', 'রাসায়নিক বিক্রিয়া', 'রসায়ন ও শক্তি', 'এসিড-ক্ষারক সমতা',
        'খনিজ সম্পদ: ধাতু-অধাতু', 'খনিজ সম্পদ: জীবাশ্ম', 'আমাদের জীবনে রসায়ন'),
    },
    {
      id: 'biology', name: 'জীববিজ্ঞান', group: 'science', color: '#16a34a', glyph: '❦',
      chapters: ch('জীবন পাঠ', 'জীবকোষ ও টিস্যু', 'কোষ বিভাজন', 'জীবনীশক্তি', 'খাদ্য, পুষ্টি এবং পরিপাক',
        'জীবে পরিবহন', 'গ্যাসীয় বিনিময়', 'রেচন প্রক্রিয়া', 'দৃঢ়তা প্রদান ও চলন', 'সমন্বয়', 'জীবের প্রজনন',
        'জীবের বংশগতি ও বিবর্তন', 'জীবের পরিবেশ', 'জীবপ্রযুক্তি'),
    },
    {
      id: 'higher-math', name: 'উচ্চতর গণিত', group: 'science', color: '#0e7490', glyph: '∫',
      chapters: ch('সেট ও ফাংশন', 'বীজগাণিতিক রাশি', 'জ্যামিতি', 'জ্যামিতিক অঙ্কন', 'সমীকরণ', 'অসমতা', 'অসীম ধারা',
        'ত্রিকোণমিতি', 'সূচকীয় ও লগারিদমীয় ফাংশন', 'দ্বিপদী বিস্তৃতি', 'স্থানাঙ্ক জ্যামিতি', 'সমতলীয় ভেক্টর',
        'ঘন জ্যামিতি', 'সম্ভাবনা'),
    },
    { id: 'general-science', name: 'সাধারণ বিজ্ঞান', group: 'humanities', also: ['business'], color: '#65a30d', glyph: '⚛', chapters: ch('উন্নততর জীবনধারা', 'জীবনের জন্য পানি', 'হৃদযন্ত্রের যত কথা', 'নবজীবনের সূচনা', 'দেখতে হলে আলো চাই', 'পলিমার', 'অম্ল, ক্ষারক ও লবণের ব্যবহার', 'আমাদের সম্পদ', 'দুর্যোগের সাথে বসবাস', 'এসো বলকে জানি', 'জীবপ্রযুক্তি', 'প্রাত্যহিক জীবনে তড়িৎ', 'সবাই কাছাকাছি', 'জীবন বাঁচাতে বিজ্ঞান') },
    { id: 'bgs', name: 'বাংলাদেশ ও বিশ্বপরিচয়', group: 'science', color: '#9333ea', glyph: '◍', chapters: [] },
    { id: 'history', name: 'বাংলাদেশের ইতিহাস ও বিশ্বসভ্যতা', group: 'humanities', color: '#a16207', glyph: '⌛', chapters: [] },
    { id: 'geography', name: 'ভূগোল ও পরিবেশ', group: 'humanities', color: '#0891b2', glyph: '🜨', chapters: [] },
    { id: 'civics', name: 'পৌরনীতি ও নাগরিকতা', group: 'humanities', color: '#be123c', glyph: '⚖', chapters: [] },
    { id: 'economics', name: 'অর্থনীতি', group: 'humanities', color: '#ca8a04', glyph: '৳', chapters: [] },
    { id: 'accounting', name: 'হিসাববিজ্ঞান', group: 'business', color: '#475569', glyph: '≡', chapters: [] },
    { id: 'finance', name: 'ফিন্যান্স ও ব্যাংকিং', group: 'business', color: '#047857', glyph: '%', chapters: [] },
    { id: 'business-ent', name: 'ব্যবসায় উদ্যোগ', group: 'business', color: '#c026d3', glyph: '◆', chapters: [] },
  ],
};

export const bn = n => String(n).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]);

// Class 9 and 10 use the same SSC books: class 10 shows class 9's subjects and topics.
SUBJECTS['class-10'] = SUBJECTS['class-9'];
