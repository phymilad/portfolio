/**
 * Copy for the Moonmender pages under /moonmender.
 *
 * The privacy policy and terms of service are not in here. They are rendered as
 * written from content/moonmender/*.md, so their text is never edited in code.
 */

/**
 * The game's Google Play listing. The "Get it on Google Play" button on
 * /moonmender is hidden while this is null. Set it to the listing URL, e.g.
 * 'https://play.google.com/store/apps/details?id=…', and the button appears.
 */
export const GOOGLE_PLAY_URL: string | null = null;

export const moonmender = {
  name: 'Moonmender',
  kind: 'Android game',
  tagline: 'A cozy-spooky roguelike where your light is your life.',
  metaDescription:
    'Moonmender is a cozy-spooky roguelike for Android where your light is your life. Privacy policy, terms of service and player support.',
  googlePlay: 'Get it on Google Play',
} as const;

/** The pages the landing page links to, in this order. */
export const moonmenderPages = {
  privacy: {
    href: '/moonmender/privacy',
    label: 'Privacy Policy',
    doc: 'privacy-policy',
    summary: 'What stays on your phone, what Google receives, and your rights.',
    metaDescription:
      'Privacy policy for Moonmender, the Android game by phymilad: what stays on your phone, what Google receives for ads and purchases, and your rights.',
  },
  terms: {
    href: '/moonmender/terms',
    label: 'Terms of Service',
    doc: 'terms-of-service',
    summary: 'Your license to play, items in the game, purchases and refunds.',
    metaDescription:
      'Terms of service for Moonmender, the Android game by phymilad: your license to play, items in the game, purchases, refunds and fair play.',
  },
  support: {
    href: '/moonmender/support',
    label: 'Support',
    summary: 'How to get help with a problem or a purchase.',
    metaDescription:
      'Get help with Moonmender: email phy.milad@gmail.com with your phone model, Android version and game version. Purchases and refunds go through Google Play.',
  },
} as const;

export const moonmenderSupport = {
  // Same "Moonmender: …" form as the titles of the two documents.
  title: 'Moonmender: Support',
  lead: 'Something not working, or a question about the game? Send an email and we will help.',
  emailSubject: 'Moonmender support',

  includeTitle: 'What to include',
  includeIntro: 'We can find the problem faster if your email tells us:',
  include: [
    ['Your phone model', 'the brand and model, shown in Settings > About phone.'],
    [
      'Your Android version',
      'also in Settings > About phone, on some phones under Software information.',
    ],
    ['The game version', 'shown at the bottom of Settings > Apps > Moonmender.'],
    ['What happened', 'what you were doing just before, and a screenshot if you can.'],
  ],

  purchasesTitle: 'Purchases and refunds',
  purchases:
    'Purchases are made and paid for through Google Play, and refunds are handled by Google Play under its refund policy.',
  refundLink: 'Request a refund on Google Play',
  refundUrl: 'https://support.google.com/googleplay/answer/2479637',
  missingPurchase:
    'If something you bought did not arrive in the game or does not work, email us with the order number from your Google Play receipt (it starts with GPA.) and we will help.',
} as const;
