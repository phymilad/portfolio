/**
 * Copy for the Zoosaic pages under /zoosaic.
 *
 * The privacy policy and terms of service are not in here. They are rendered as
 * written from content/zoosaic/*.md, so their text is never edited in code.
 */

/**
 * The game's Google Play listing. The "Get it on Google Play" badge on /zoosaic
 * links here. If this is null, the page says "Coming soon to Google Play".
 */
export const GOOGLE_PLAY_URL: string | null =
  'https://play.google.com/store/apps/details?id=com.phymilad.zoosaic';

export const zoosaic = {
  name: 'Zoosaic',
  kind: 'Android game',
  tagline: 'A free puzzle game. Color the numbered hexagons and guess the animal.',
  metaDescription:
    'Zoosaic is a free puzzle game for Android: color the numbered hexagons and guess the animal. Privacy policy, terms of service and player support.',
  comingSoon: 'Coming soon to Google Play',
  googlePlay: 'Get it on Google Play',

  featuresTitle: 'Features',
  features: [
    ['Hexagon puzzles', 'Each puzzle is a picture of an animal, divided into numbered hexagons.'],
    [
      'Continue later',
      'Unfinished puzzles are saved on your device, so you can come back to them.',
    ],
    [
      'No account',
      'You do not need to sign up. Your progress, coins and settings are stored on your device.',
    ],
    [
      'Free to play',
      'The game is free and contains ads. Coin packs are optional: you can solve every puzzle without buying anything.',
    ],
  ],

  picturesNote:
    'The pictures in Zoosaic were created with generative AI and converted into hexagon puzzles.',
  ageNote: 'The game is intended for people aged 16 and older.',
} as const;

/** The pages the landing page links to, in this order. */
export const zoosaicPages = {
  privacy: {
    href: '/zoosaic/privacy',
    label: 'Privacy Policy',
    doc: 'privacy-policy',
    summary: 'What is stored on your device, what Google receives, and your rights.',
    metaDescription:
      'Privacy policy for Zoosaic, the Android game by phymilad: what is stored on your device, what Google receives for ads and purchases, and your rights.',
  },
  terms: {
    href: '/zoosaic/terms',
    label: 'Terms of Service',
    doc: 'terms-of-service',
    summary: 'Your license to play, coins, purchases and refunds.',
    metaDescription:
      'Terms of service for Zoosaic, the Android game by phymilad: your license to play, coins, purchases, refunds and ads.',
  },
  support: {
    href: '/zoosaic/support',
    label: 'Support',
    summary: 'Help with a problem, a purchase, ads or your progress.',
    metaDescription:
      'Get help with Zoosaic: missing purchases, refunds, ads and privacy choices, resetting your progress and how your data is stored. Email phy.milad@gmail.com.',
  },
} as const;

export const zoosaicSupport = {
  // Same "Zoosaic: …" form as the titles of the two documents.
  title: 'Zoosaic: Support',
  lead: 'Something not working, or a question about the game? Send an email and we will help.',
  emailSubject: 'Zoosaic support',

  includeTitle: 'What to include',
  includeIntro: 'We can find the problem faster if your email tells us:',
  include: [
    ['Your device', "the brand and model, shown in Android's settings under About phone."],
    ['Your Android version', 'shown in the same place, on some phones under Software information.'],
    ['The game version', "shown in Android's settings under Apps > Zoosaic, at the bottom."],
    ['What happened', 'what you were doing just before, and a screenshot if you can.'],
  ],
  emailUse:
    'We use your email address and what you write to answer you and to help with your question.',

  missingTitle: 'Missing purchases',
  missing:
    'If you bought coins and they are not in the game, first try the steps that Google gives for every app: close the game and open it again, and check in Google Play that the payment is complete.',
  missingLink: 'Google Play help with in-app purchases',
  missingUrl: 'https://support.google.com/googleplay/answer/1050566',
  missingEmail: 'If the coins are still missing, email us and include:',
  missingInclude: [
    [
      'The Google Play order number',
      'it is in the receipt that Google Play emailed to you, and it starts with GPA.',
    ],
    ['What you bought', 'the coin pack and the date.'],
  ],
  missingWarning: 'Never send us card details or passwords. We do not need them to help you.',

  refundsTitle: 'Refunds',
  refunds:
    'You can ask for a refund through Google Play, or email us with your Google Play order number. Your legal rights as a consumer always apply.',
  refundLink: 'Refunds on Google Play',
  refundUrl: 'https://support.google.com/googleplay/answer/2479637',

  adsTitle: 'Ads and privacy choices',
  adsIntro:
    'Zoosaic shows ads from Google AdMob, limited to a G (general audiences) content rating:',
  ads: [
    [
      'Rewarded ads',
      'optional ads that you can watch to get coins, one hint per puzzle, or a doubled coin reward. They may not always be available.',
    ],
    [
      'Full-screen ads',
      'these can appear between puzzles, at most one for every three newly solved puzzles.',
    ],
  ],
  adsConsent:
    "Where consent is required, Google's consent form appears before the ads software starts. If you refuse consent, you may still see limited ads.",
  adsChoices:
    "Where Google's form requires it, the game shows Settings > Privacy choices. There you can change your choice at any time. If you do not see this option, Google's form does not require it.",

  resetTitle: 'Resetting your progress',
  reset:
    'You can reset your progress in the game under Settings > Reset progress. This deletes your stars, coins (including coins you bought), hints and unfinished puzzles. The game warns you about this first.',
  resetKept:
    'A reset does not delete your game settings (sound, vibration, motion and answer mode) or the record of completed purchases. Uninstalling the game removes everything from your device.',
  resetWarning:
    'We hold no copy of this data, so we cannot restore it for you. A copy may remain in your own Google device backup.',

  storageTitle: 'How your data is stored',
  storage:
    'Zoosaic has no accounts, and we have no server. Your stars, coins, hints, unfinished puzzles, game settings and a record of completed purchases are stored on your device. Android may include data from the game in your own Google device backup.',
  storageLoss:
    'If the game is removed and no backup is restored, your progress and coins can be lost. This does not limit your legal rights.',
  privacyLink: 'Read the Privacy Policy',
} as const;
