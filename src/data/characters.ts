import { VisualIllustrationType } from '../components/StorybookIllustrations';

export type CharCategory =
  | 'en-alpha'
  | 'en-num'
  | 'bn-vowel'
  | 'bn-consonant'
  | 'bn-num';

export interface WordOption {
  word: string;
  wordMeaning?: string;
  visualType: VisualIllustrationType;
  speechText: string;
  countObjectLabel?: string;
}

export interface LearningChar {
  id: string;
  char: string;
  subChar?: string;
  category: CharCategory;
  lang: 'en' | 'bn';
  isNumeric?: boolean;
  numericValue?: number;
  phoneticHint: string;
  speechLetterOnly: string;
  keyboardKey: string;
  wordOptions: WordOption[];
}

export interface ColorPalette {
  id: string;
  name: string;
  bg: string;
  text: string;
  accent: string;
  isDark?: boolean;
}

export const COLOR_PALETTES: ColorPalette[] = [
  { id: 'sunbeam', name: 'Sunbeam', bg: '#FEF3C7', text: '#1E1B4B', accent: '#D97706' },
  { id: 'mint', name: 'Mint Meadow', bg: '#D1FAE5', text: '#064E3B', accent: '#059669' },
  { id: 'sky', name: 'Sky Cloud', bg: '#DBEAFE', text: '#1E3A8A', accent: '#2563EB' },
  { id: 'berry', name: 'Berry Milk', bg: '#FCE7F3', text: '#701A75', accent: '#DB2777' },
  { id: 'peach', name: 'Warm Peach', bg: '#FFEDD5', text: '#7C2D12', accent: '#EA580C' },
  { id: 'lavender', name: 'Lavender', bg: '#EDE9FE', text: '#4C1D95', accent: '#7C3AED' },
  { id: 'seafoam', name: 'Seafoam', bg: '#CCFBF1', text: '#134E4A', accent: '#0D9488' },
  { id: 'lemon', name: 'Lemonade', bg: '#FEF9C3', text: '#713F12', accent: '#CA8A04' },
  { id: 'rose', name: 'Rose Petal', bg: '#FFE4E6', text: '#881337', accent: '#E11D48' },
  { id: 'night', name: 'Starry Night', bg: '#1E1B4B', text: '#FDE047', accent: '#FACC15', isDark: true },
  { id: 'chalk', name: 'Chalkboard', bg: '#064E3B', text: '#A7F3D0', accent: '#34D399', isDark: true },
  { id: 'plum', name: 'Berry Night', bg: '#4A044E', text: '#FBCFE8', accent: '#F472B6', isDark: true },
];

export const MANUAL_BG_COLORS = [
  '#FEF3C7',
  '#D1FAE5',
  '#DBEAFE',
  '#FCE7F3',
  '#FFEDD5',
  '#EDE9FE',
  '#FFE4E6',
  '#FAF7F2',
  '#1E1B4B',
  '#064E3B',
];

export const MANUAL_TEXT_COLORS = [
  '#1E1B4B',
  '#064E3B',
  '#1E3A8A',
  '#701A75',
  '#7C2D12',
  '#881337',
  '#1C1917',
  '#D97706',
  '#FDE047',
  '#FFFFFF',
];

const en = (
  char: string,
  phoneticHint: string,
  words: Array<[string, VisualIllustrationType]>
): LearningChar => ({
  id: `en-${char}`,
  char,
  subChar: char.toLowerCase(),
  category: 'en-alpha',
  lang: 'en',
  phoneticHint,
  speechLetterOnly: char,
  keyboardKey: char.toLowerCase(),
  wordOptions: words.map(([word, visualType]) => ({
    word,
    visualType,
    speechText: `${char}! ${char} is for ${word}!`,
  })),
});

export const ENGLISH_LETTERS: LearningChar[] = [
  en('A', 'Ay', [['Apple', 'apple'], ['Ant', 'ant'], ['Airplane', 'airplane']]),
  en('B', 'Bee', [['Ball', 'ball'], ['Butterfly', 'butterfly'], ['Banana', 'banana']]),
  en('C', 'See', [['Cat', 'cat'], ['Car', 'car'], ['Cake', 'cake']]),
  en('D', 'Dee', [['Dog', 'dog'], ['Duck', 'duck'], ['Drum', 'drum']]),
  en('E', 'Ee', [['Elephant', 'elephant'], ['Egg', 'egg'], ['Eagle', 'eagle']]),
  en('F', 'Ef', [['Fish', 'fish'], ['Frog', 'frog'], ['Flower', 'flower']]),
  en('G', 'Jee', [['Grapes', 'grapes'], ['Giraffe', 'giraffe'], ['Guitar', 'guitar']]),
  en('H', 'Aitch', [['Hat', 'hat'], ['House', 'house'], ['Honeybee', 'bee']]),
  en('I', 'Eye', [['Ice Cream', 'icecream'], ['Igloo', 'igloo'], ['Island', 'island']]),
  en('J', 'Jay', [['Jug', 'jug'], ['Jellyfish', 'jellyfish'], ['Jeep', 'jeep']]),
  en('K', 'Kay', [['Kite', 'kite'], ['Kangaroo', 'kangaroo'], ['Key', 'key']]),
  en('L', 'El', [['Lion', 'lion'], ['Leaf', 'leaf'], ['Lamp', 'lamp']]),
  en('M', 'Em', [['Moon', 'moon'], ['Mango', 'mango'], ['Monkey', 'monkey']]),
  en('N', 'En', [['Nest', 'nest'], ['Net', 'net'], ['Nut', 'nut']]),
  en('O', 'Oh', [['Orange', 'orange'], ['Owl', 'owl'], ['Octopus', 'octopus']]),
  en('P', 'Pee', [['Parrot', 'parrot'], ['Penguin', 'penguin'], ['Pineapple', 'pineapple']]),
  en('Q', 'Kyoo', [['Queen', 'crown'], ['Quilt', 'quilt'], ['Quail', 'quail']]),
  en('R', 'Ar', [['Rabbit', 'rabbit'], ['Rainbow', 'rainbow'], ['Rocket', 'rocket']]),
  en('S', 'Ess', [['Sun', 'sun'], ['Star', 'star'], ['Ship', 'ship']]),
  en('T', 'Tee', [['Tree', 'tree'], ['Tiger', 'tiger'], ['Train', 'train']]),
  en('U', 'Yoo', [['Umbrella', 'umbrella'], ['Unicorn', 'unicorn'], ['Urn', 'urn']]),
  en('V', 'Vee', [['Violin', 'violin'], ['Van', 'van'], ['Vase', 'vase']]),
  en('W', 'Double-u', [['Whale', 'whale'], ['Watch', 'watch'], ['Watermelon', 'watermelon']]),
  en('X', 'Ex', [['Xylophone', 'xylophone'], ['Xmas Tree', 'tree'], ['X-ray Fish', 'fish']]),
  en('Y', 'Why', [['Yak', 'yak'], ['Yo-yo', 'yoyo'], ['Yam', 'yam']]),
  en('Z', 'Zee', [['Zebra', 'zebra'], ['Zipper', 'zipper'], ['Zero', 'star']]),
];

const enNum = (
  digit: string,
  value: number,
  word: string,
  phoneticHint: string
): LearningChar => {
  const plural = value === 1 ? '' : 's';
  const countItems: Array<[string, VisualIllustrationType]> = [
    [`Star${plural}`, 'star'],
    [`Apple${plural}`, 'apple'],
    [`Balloon${plural}`, 'balloon'],
    [`Butterfly`, 'butterfly'],
  ];
  return {
    id: `en-${digit}`,
    char: digit,
    category: 'en-num',
    lang: 'en',
    isNumeric: true,
    numericValue: value,
    phoneticHint,
    speechLetterOnly: word,
    keyboardKey: digit,
    wordOptions: countItems.map(([objLabel, visualType]) => ({
      word: value === 0 ? `${word} (${objLabel})` : `${word} ${objLabel}`,
      visualType,
      countObjectLabel: objLabel,
      speechText:
        value === 0
          ? `${word}! Zero.`
          : `${word}! Count ${value} ${objLabel}!`,
    })),
  };
};

export const ENGLISH_NUMBERS: LearningChar[] = [
  enNum('0', 0, 'Zero', 'Zee-ro'),
  enNum('1', 1, 'One', 'Wun'),
  enNum('2', 2, 'Two', 'Too'),
  enNum('3', 3, 'Three', 'Three'),
  enNum('4', 4, 'Four', 'For'),
  enNum('5', 5, 'Five', 'Fyv'),
  enNum('6', 6, 'Six', 'Siks'),
  enNum('7', 7, 'Seven', 'Sev-en'),
  enNum('8', 8, 'Eight', 'Ayt'),
  enNum('9', 9, 'Nine', 'Nyn'),
];

const bn = (
  char: string,
  category: 'bn-vowel' | 'bn-consonant',
  phoneticHint: string,
  keyboardKey: string,
  words: Array<[string, string, VisualIllustrationType]>
): LearningChar => ({
  id: `bn-${char}`,
  char,
  category,
  lang: 'bn',
  phoneticHint,
  speechLetterOnly: char,
  keyboardKey,
  wordOptions: words.map(([word, wordMeaning, visualType]) => ({
    word,
    wordMeaning,
    visualType,
    speechText: `${char}! ${char}-তে ${word}!`,
  })),
});

export const BENGALI_VOWELS: LearningChar[] = [
  bn('অ', 'bn-vowel', 'Aw', 'a', [
    ['অজগর', 'Python', 'python'],
    ['অলি', 'Honeybee', 'bee'],
    ['অশ্ব', 'Horse', 'horse'],
  ]),
  bn('আ', 'bn-vowel', 'Aa', 's', [
    ['আম', 'Mango', 'mango'],
    ['আনারস', 'Pineapple', 'pineapple'],
    ['আপেল', 'Apple', 'apple'],
  ]),
  bn('ই', 'bn-vowel', 'E', 'd', [
    ['ইলিশ', 'Hilsa Fish', 'fish'],
    ['ইঁদুর', 'Mouse', 'mouse'],
    ['ইট', 'Brick', 'brick'],
  ]),
  bn('ঈ', 'bn-vowel', 'Eee', 'f', [
    ['ঈগল', 'Eagle', 'eagle'],
    ['ঈদ', 'Crescent Moon', 'moon'],
    ['ঈশান', 'Sky Cloud', 'cloud'],
  ]),
  bn('উ', 'bn-vowel', 'Oo', 'g', [
    ['উট', 'Camel', 'camel'],
    ['উড়োজাহাজ', 'Airplane', 'airplane'],
    ['উল', 'Wool Ball', 'wool'],
  ]),
  bn('ঊ', 'bn-vowel', 'Ooo', 'h', [
    ['ঊষা', 'Sunrise', 'sun'],
    ['ঊর্মি', 'Ocean Wave', 'wave'],
    ['ঊর্ণনাভ', 'Spider', 'spider'],
  ]),
  bn('ঋ', 'bn-vowel', 'Ri', 'j', [
    ['ঋতু', 'Flower Season', 'flower'],
    ['ঋক্ষ', 'Bear', 'bear'],
    ['ঋষভ', 'Bull', 'bull'],
  ]),
  bn('এ', 'bn-vowel', 'Ey', 'k', [
    ['একতারা', 'Ektara', 'ektara'],
    ['এক', 'One Star', 'star'],
    ['এলাচ', 'Green Leaf', 'leaf'],
  ]),
  bn('ঐ', 'bn-vowel', 'Oi', 'l', [
    ['ঐরাবত', 'Elephant', 'elephant'],
    ['ঐক্য', 'Heart', 'heart'],
    ['ঐশ্বর্য', 'Treasure', 'treasure'],
  ]),
  bn('ও', 'bn-vowel', 'O', 'z', [
    ['ওল', 'Yam', 'yam'],
    ['ওড়না', 'Scarf', 'scarf'],
    ['ওজন', 'Coin', 'coin'],
  ]),
  bn('ঔ', 'bn-vowel', 'Ou', 'x', [
    ['ঔষধ', 'Medicine', 'medicine'],
    ['ঔষধি', 'Herb Leaf', 'leaf'],
    ['গৌরব', 'Crown', 'crown'],
  ]),
];

export const BENGALI_CONSONANTS: LearningChar[] = [
  bn('ক', 'bn-consonant', 'Kaw', 'k', [
    ['কলা', 'Banana', 'banana'],
    ['কমলা', 'Orange', 'orange'],
    ['কাক', 'Crow', 'crow'],
  ]),
  bn('খ', 'bn-consonant', 'Khaw', 'c', [
    ['খরগোশ', 'Rabbit', 'rabbit'],
    ['খাতা', 'Notebook', 'notebook'],
    ['খেজুর', 'Date Fruit', 'datefruit'],
  ]),
  bn('গ', 'bn-consonant', 'Gaw', 'g', [
    ['গাছ', 'Tree', 'tree'],
    ['গরু', 'Cow', 'cow'],
    ['গাড়ি', 'Car', 'car'],
  ]),
  bn('ঘ', 'bn-consonant', 'Ghaw', 'v', [
    ['ঘুড়ি', 'Kite', 'kite'],
    ['ঘড়ি', 'Clock', 'clock'],
    ['ঘর', 'House', 'house'],
  ]),
  bn('ঙ', 'bn-consonant', 'Ungo', 'b', [
    ['ব্যাঙ', 'Frog', 'frog'],
    ['শঙ্খ', 'Conch Shell', 'conch'],
    ['রংধনু', 'Rainbow', 'rainbow'],
  ]),
  bn('চ', 'bn-consonant', 'Chaw', 'n', [
    ['চাঁদ', 'Moon', 'moon'],
    ['চশমা', 'Glasses', 'glasses'],
    ['চাবি', 'Key', 'key'],
  ]),
  bn('ছ', 'bn-consonant', 'Chhaw', 'm', [
    ['ছাতা', 'Umbrella', 'umbrella'],
    ['ছাগল', 'Goat', 'goat'],
    ['ছবি', 'Picture', 'frame'],
  ]),
  bn('জ', 'bn-consonant', 'Jaw', 'j', [
    ['জাহাজ', 'Ship', 'ship'],
    ['জগ', 'Jug', 'jug'],
    ['জামা', 'Shirt', 'shirt'],
  ]),
  bn('ঝ', 'bn-consonant', 'Jhaw', 'q', [
    ['ঝুড়ি', 'Basket', 'basket'],
    ['ঝড়', 'Cloud', 'cloud'],
    ['ঝরনা', 'Water Wave', 'wave'],
  ]),
  bn('ঞ', 'bn-consonant', 'Inyo', 'w', [
    ['মিঞা', 'Cat', 'cat'],
    ['খঞ্জন', 'Bird', 'bird'],
    ['অঞ্জলি', 'Flower', 'flower'],
  ]),
  bn('ট', 'bn-consonant', 'Taw', 't', [
    ['টিয়া', 'Parrot', 'parrot'],
    ['টমেটো', 'Tomato', 'tomato'],
    ['টাকা', 'Coin', 'coin'],
  ]),
  bn('ঠ', 'bn-consonant', 'Thaw', 'e', [
    ['ঠেলাগাড়ি', 'Pushcart', 'cart'],
    ['ঠোঁট', 'Heart Smile', 'heart'],
    ['ঠাণ্ডা', 'Ice Cream', 'icecream'],
  ]),
  bn('ড', 'bn-consonant', 'Daw', 'd', [
    ['ডিম', 'Egg', 'egg'],
    ['ডাব', 'Green Coconut', 'coconut'],
    ['ডালিম', 'Pomegranate', 'pomegranate'],
  ]),
  bn('ঢ', 'bn-consonant', 'Dhaw', 'r', [
    ['ঢোল', 'Drum', 'drum'],
    ['ঢাল', 'Shield', 'shield'],
    ['ঢেউ', 'Wave', 'wave'],
  ]),
  bn('ণ', 'bn-consonant', 'Murdhonno Naw', 'y', [
    ['হরিণ', 'Deer', 'deer'],
    ['বীণা', 'Violin', 'violin'],
    ['বর্ণ', 'Rainbow', 'rainbow'],
  ]),
  bn('ত', 'bn-consonant', 'Taw', 'u', [
    ['তালা', 'Lock', 'lock'],
    ['তরমুজ', 'Watermelon', 'watermelon'],
    ['তারা', 'Star', 'star'],
  ]),
  bn('থ', 'bn-consonant', 'Thaw', 'i', [
    ['থালা', 'Plate', 'plate'],
    ['থলে', 'Bag', 'bag'],
    ['থাম', 'House Pillar', 'house'],
  ]),
  bn('দ', 'bn-consonant', 'Daw', 'o', [
    ['দোয়েল', 'Bird', 'bird'],
    ['দরজা', 'Door', 'door'],
    ['দোলনা', 'Swing', 'swing'],
  ]),
  bn('ধ', 'bn-consonant', 'Dhaw', 'p', [
    ['ধান', 'Paddy Wheat', 'wheat'],
    ['ধনু', 'Rainbow', 'rainbow'],
    ['ধরা', 'Island', 'island'],
  ]),
  bn('ন', 'bn-consonant', 'Naw', 'a', [
    ['নৌকা', 'Boat', 'boat'],
    ['নদী', 'River', 'river'],
    ['নক্ষত্র', 'Star', 'star'],
  ]),
  bn('প', 'bn-consonant', 'Paw', 's', [
    ['পাখি', 'Bird', 'bird'],
    ['পাতা', 'Leaf', 'leaf'],
    ['পেঁপে', 'Papaya', 'papaya'],
  ]),
  bn('ফ', 'bn-consonant', 'Phaw', 'f', [
    ['ফুল', 'Flower', 'flower'],
    ['ফড়িং', 'Dragonfly', 'dragonfly'],
    ['ফল', 'Grapes', 'grapes'],
  ]),
  bn('ব', 'bn-consonant', 'Baw', 'h', [
    ['বই', 'Book', 'book'],
    ['বাঘ', 'Tiger', 'tiger'],
    ['বেলুন', 'Balloon', 'balloon'],
  ]),
  bn('ভ', 'bn-consonant', 'Bhaw', 'l', [
    ['ভালুক', 'Bear', 'bear'],
    ['ভেড়া', 'Sheep', 'sheep'],
    ['ভেলা', 'Boat', 'boat'],
  ]),
  bn('ম', 'bn-consonant', 'Maw', 'z', [
    ['ময়ূর', 'Peacock', 'peacock'],
    ['মাছ', 'Fish', 'fish'],
    ['মৌমাছি', 'Bee', 'bee'],
  ]),
  bn('য', 'bn-consonant', 'Jaw', 'x', [
    ['যাদু', 'Magic Wand', 'magic'],
    ['যান', 'Airplane', 'airplane'],
    ['যুগল', 'Heart', 'heart'],
  ]),
  bn('র', 'bn-consonant', 'Raw', '1', [
    ['রংধনু', 'Rainbow', 'rainbow'],
    ['রাজহাঁস', 'Swan', 'swan'],
    ['রকেট', 'Rocket', 'rocket'],
  ]),
  bn('ল', 'bn-consonant', 'Law', '2', [
    ['লাটিম', 'Spinning Top', 'top'],
    ['লেবু', 'Lemon', 'lemon'],
    ['লণ্ঠন', 'Lantern', 'lantern'],
  ]),
  bn('শ', 'bn-consonant', 'Shaw', '3', [
    ['শাপলা', 'Water Lily', 'waterlily'],
    ['শিয়াল', 'Fox', 'fox'],
    ['শামুক', 'Snail', 'snail'],
  ]),
  bn('ষ', 'bn-consonant', 'Shaw', '4', [
    ['ষাঁড়', 'Bull', 'bull'],
    ['ষড়ভুজ', 'Hexagon', 'hexagon'],
    ['পুষ্প', 'Flower', 'flower'],
  ]),
  bn('স', 'bn-consonant', 'Saw', '5', [
    ['সূর্য', 'Sun', 'sun'],
    ['সিংহ', 'Lion', 'lion'],
    ['সাপ', 'Snake', 'python'],
  ]),
  bn('হ', 'bn-consonant', 'Haw', '6', [
    ['হাতি', 'Elephant', 'elephant'],
    ['হাঁস', 'Duck', 'duck'],
    ['হাত', 'Hand', 'hand'],
  ]),
  bn('ড়', 'bn-consonant', 'Raw', '7', [
    ['ঘড়ি', 'Clock', 'clock'],
    ['গাড়ি', 'Car', 'car'],
    ['বাড়ি', 'House', 'house'],
  ]),
  bn('ঢ়', 'bn-consonant', 'Rhaw', '8', [
    ['আষাঢ়', 'Rain Cloud', 'cloud'],
    ['দৃঢ়', 'Shield', 'shield'],
    ['মুঢ়', 'Wave', 'wave'],
  ]),
  bn('য়', 'bn-consonant', 'Yaw', '9', [
    ['ময়না', 'Bird', 'bird'],
    ['পেয়ারা', 'Guava', 'guava'],
    ['আয়না', 'Mirror', 'mirror'],
  ]),
  bn('ৎ', 'bn-consonant', 'Khanda Ta', '0', [
    ['শরৎ', 'Cloud', 'cloud'],
    ['মৎস্য', 'Fish', 'fish'],
    ['উৎসব', 'Balloon', 'balloon'],
  ]),
  bn('ং', 'bn-consonant', 'Anuswar', '-', [
    ['চিংড়ি', 'Shrimp', 'shrimp'],
    ['সিংহ', 'Lion', 'lion'],
    ['বংশী', 'Flute', 'flute'],
  ]),
  bn('ঃ', 'bn-consonant', 'Bisarga', '=', [
    ['প্রাতঃ', 'Sunrise', 'sun'],
    ['অন্তঃপুর', 'House', 'house'],
    ['নিঃসীম', 'Wave', 'wave'],
  ]),
  bn('ঁ', 'bn-consonant', 'Chandrabindu', '/', [
    ['চাঁদ', 'Moon', 'moon'],
    ['হাঁস', 'Duck', 'duck'],
    ['বাঁশি', 'Flute', 'flute'],
  ]),
];

const bnNum = (
  digit: string,
  value: number,
  word: string,
  phoneticHint: string
): LearningChar => {
  const countItems: Array<[string, VisualIllustrationType]> = [
    ['তারা', 'star'],
    ['আম', 'mango'],
    ['বেলুন', 'balloon'],
    ['পাখি', 'bird'],
  ];
  return {
    id: `bn-${digit}`,
    char: digit,
    category: 'bn-num',
    lang: 'bn',
    isNumeric: true,
    numericValue: value,
    phoneticHint,
    speechLetterOnly: word,
    keyboardKey: String(value),
    wordOptions: countItems.map(([objLabel, visualType]) => ({
      word: value === 0 ? `${word}` : `${word}টি ${objLabel}`,
      visualType,
      countObjectLabel: objLabel,
      speechText:
        value === 0
          ? `${word}! শূন্য!`
          : `${word}! চলো গুনি ${word}টি ${objLabel}!`,
    })),
  };
};

export const BENGALI_NUMBERS: LearningChar[] = [
  bnNum('০', 0, 'শূন্য', 'Shunno'),
  bnNum('১', 1, 'এক', 'Ek'),
  bnNum('২', 2, 'দুই', 'Dui'),
  bnNum('৩', 3, 'তিন', 'Tin'),
  bnNum('৪', 4, 'চার', 'Char'),
  bnNum('৫', 5, 'পাঁচ', 'Pach'),
  bnNum('৬', 6, 'ছয়', 'Choy'),
  bnNum('৭', 7, 'সাত', 'Saat'),
  bnNum('৮', 8, 'আট', 'Aat'),
  bnNum('৯', 9, 'নয়', 'Noy'),
];

export const ALL_CHARACTERS: LearningChar[] = [
  ...ENGLISH_LETTERS,
  ...ENGLISH_NUMBERS,
  ...BENGALI_VOWELS,
  ...BENGALI_CONSONANTS,
  ...BENGALI_NUMBERS,
];

export function getWordOption(charObj: LearningChar, variantIndex: number): WordOption {
  const options = charObj.wordOptions;
  return options[Math.abs(variantIndex) % options.length];
}

export interface RewardSticker {
  id: string;
  name: string;
  subtitle: string;
  imagePath?: string;
  badgeColor: string;
  cheerLine: string;
}

export const REWARD_STICKERS: RewardSticker[] = [
  {
    id: 'sticker-owl',
    name: 'Wise Baby Owl',
    subtitle: 'English Vowels Star',
    imagePath: '/src/assets/images/nursery_tutor_owl_1797251917816.jpg',
    badgeColor: '#FEF3C7',
    cheerLine: 'Hoo-ray! You know your vowels!',
  },
  {
    id: 'sticker-elephant',
    name: 'Balloon Elephant',
    subtitle: 'ABC Explorer',
    imagePath: '/src/assets/images/reward_sticker_elephant_1797251918413.jpg',
    badgeColor: '#DBEAFE',
    cheerLine: 'Trumpet hooray! Amazing letters!',
  },
  {
    id: 'sticker-panda',
    name: 'Party Panda',
    subtitle: 'Full Alphabet Hero',
    imagePath: '/src/assets/images/reward_sticker_panda_1797251918041.jpg',
    badgeColor: '#FCE7F3',
    cheerLine: 'Woohoo! You finished the rainbow letters!',
  },
  {
    id: 'sticker-star-fox',
    name: 'Counting Star Fox',
    subtitle: 'English 123 Counter',
    badgeColor: '#EDE9FE',
    cheerLine: '1, 2, 3, you can count them all!',
  },
  {
    id: 'sticker-parrot',
    name: 'Mango Parrot',
    subtitle: 'স্বরবর্ণ বন্ধু',
    imagePath: '/src/assets/images/reward_sticker_parrot_1797251917676.jpg',
    badgeColor: '#D1FAE5',
    cheerLine: 'মিষ্টি টিয়া! অ আ ই ঈ দারুণ হয়েছে!',
  },
  {
    id: 'sticker-rainbow-sun',
    name: 'Rainbow Sunshine',
    subtitle: 'স্বরবর্ণ চ্যাম্পিয়ন',
    badgeColor: '#FEF9C3',
    cheerLine: 'শাবাশ! সব স্বরবর্ণ শিখে ফেলেছ!',
  },
  {
    id: 'sticker-tiger',
    name: 'Bengal Tiger Cub',
    subtitle: 'ব্যঞ্জনবর্ণ বীর',
    imagePath: '/src/assets/images/reward_sticker_tiger_1797251917771.jpg',
    badgeColor: '#FFEDD5',
    cheerLine: 'বাহ! ক খ গ ঘ একদম পাকা!',
  },
  {
    id: 'sticker-lotus-bee',
    name: 'Honey Bee',
    subtitle: 'বাংলা সংখ্যা গণনা',
    badgeColor: '#CCFBF1',
    cheerLine: 'এক দুই তিন! গণনা শিখে গেছ!',
  },
];

export interface NurseryLesson {
  id: string;
  title: string;
  subtitle: string;
  lang: 'en' | 'bn';
  levelLabel: string;
  charIds: string[];
  stickerId: string;
  starsReward: number;
}

export const NURSERY_LESSONS: NurseryLesson[] = [
  {
    id: 'lesson-en-vowels',
    title: 'English Vowels',
    subtitle: 'Tap A, E, I, O, U with your Owl tutor',
    lang: 'en',
    levelLabel: 'Starter 1',
    charIds: ['en-A', 'en-E', 'en-I', 'en-O', 'en-U'],
    stickerId: 'sticker-owl',
    starsReward: 5,
  },
  {
    id: 'lesson-en-first',
    title: 'First Letters A to H',
    subtitle: 'Meet Apple, Ball, Cat, and friends',
    lang: 'en',
    levelLabel: 'Starter 2',
    charIds: ['en-A', 'en-B', 'en-C', 'en-D', 'en-E', 'en-F', 'en-G', 'en-H'],
    stickerId: 'sticker-elephant',
    starsReward: 8,
  },
  {
    id: 'lesson-en-more',
    title: 'Rainbow Letters I to Z',
    subtitle: 'Play with bright letters up to Zebra',
    lang: 'en',
    levelLabel: 'Explorer',
    charIds: ['en-I', 'en-K', 'en-L', 'en-M', 'en-P', 'en-R', 'en-S', 'en-Z'],
    stickerId: 'sticker-panda',
    starsReward: 8,
  },
  {
    id: 'lesson-en-count',
    title: 'Count 1 to 9',
    subtitle: 'Count stars and tap the matching number',
    lang: 'en',
    levelLabel: 'Numbers',
    charIds: ['en-1', 'en-2', 'en-3', 'en-4', 'en-5', 'en-6', 'en-7', 'en-8', 'en-9'],
    stickerId: 'sticker-star-fox',
    starsReward: 9,
  },
  {
    id: 'lesson-bn-swara-1',
    title: 'বাংলা স্বরবর্ণ (অ – ঊ)',
    subtitle: 'অজগর, আম ও ইলিশের সাথে প্রথম পাঠ',
    lang: 'bn',
    levelLabel: 'বাংলা ১',
    charIds: ['bn-অ', 'bn-আ', 'bn-ই', 'bn-ঈ', 'bn-উ', 'bn-ঊ'],
    stickerId: 'sticker-parrot',
    starsReward: 6,
  },
  {
    id: 'lesson-bn-swara-2',
    title: 'বাকি স্বরবর্ণ (ঋ – ঔ)',
    subtitle: 'ঋতু, একতারা ও ঐরাবত চিনে নাও',
    lang: 'bn',
    levelLabel: 'বাংলা ২',
    charIds: ['bn-ঋ', 'bn-এ', 'bn-ঐ', 'bn-ও', 'bn-ঔ'],
    stickerId: 'sticker-rainbow-sun',
    starsReward: 5,
  },
  {
    id: 'lesson-bn-byanjan-1',
    title: 'প্রথম ব্যঞ্জনবর্ণ (ক – ঝ)',
    subtitle: 'কলা, খরগোশ, চাঁদ আর ছাতার মজা',
    lang: 'bn',
    levelLabel: 'বাংলা ৩',
    charIds: ['bn-ক', 'bn-খ', 'bn-গ', 'bn-ঘ', 'bn-চ', 'bn-ছ', 'bn-জ', 'bn-ঝ'],
    stickerId: 'sticker-tiger',
    starsReward: 8,
  },
  {
    id: 'lesson-bn-num',
    title: 'বাংলা সংখ্যা (১ – ৯)',
    subtitle: 'এক, দুই, তিন করে তারা গোনা শিখি',
    lang: 'bn',
    levelLabel: 'গণনা',
    charIds: ['bn-১', 'bn-২', 'bn-৩', 'bn-৪', 'bn-৫', 'bn-৬', 'bn-৭', 'bn-৮', 'bn-৯'],
    stickerId: 'sticker-lotus-bee',
    starsReward: 9,
  },
];
