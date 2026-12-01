// TODO: personalise the letter, captions, reasons and signature. Photos: add `src` once real images are added.
export interface IWishPhoto {
  caption: string;
  src?: string;
}

export const WISHES = {
  name: "Megha",
  fullName: "Dr. P. Meghana",
  heroLine: "Today the world celebrates the day it got a little brighter.",
  letter: {
    greeting: "My dearest Megha,",
    paragraphs: [
      "Happy birthday, Bangaram. As I write this, my heart keeps wandering back to all the time we have spent together. Every hour with you has quietly become my favourite kind of memory.",
      "I treasure our late-night talks, when the world goes silent and it is just your voice and mine, talking about everything and nothing until the clock stops mattering. And our laughs, the silly jokes and the giggles we could never stop, are the sweetest sound I know.",
      "Our spiritual trips hold a special place in my heart. Standing beside you at those sacred places, sharing quiet prayers and long journeys, I have never felt more peaceful or more blessed, not only by God, but by having you next to me.",
      "You care for so many people every single day, and yet you never forget to care for me. The way you check on me, worry about me and look after me without being asked is a kind of love I will never take for granted.",
      "And your smile, your beautiful smile, is my favourite sight in the whole world. It can turn my worst day around in a second, and I would spend a lifetime finding new ways to see it.",
      "On your birthday, I pray that life gives back to you all the love and care you give everyone else. Here is to many more late nights, endless laughs and journeys together.",
    ],
    closing: "Forever yours,",
    signature: "— with all my love",
  },
  photos: [
    { caption: "Where it all began", src: "/whereItBegan.jpg" },
    { caption: "Your most beautiful smile", src: "/yourBeautifulSmile.JPG" },
    { caption: "Our favourite trip", src: "/ourFavTrip.JPG" },
    { caption: "Celebrating you", src: "/celebratingYou.jpg" },
    { caption: "Little us, destined from the start", src: "/childPic.jpg" },
    { caption: "Us, always", src: "/usAlways.jpg" },
  ] as IWishPhoto[],
  reasons: [
    "Your kind, healing heart",
    "Your strength and dedication",
    "Your quiet, beautiful faith",
    "How you feel like home",
    "How you make me a better person",
    "Simply, for being you",
  ],
  wish: "May every wish you make tonight find its way to you.",
  promises: {
    title: "My promises to you",
    intro: "From the bottom of my heart, I promise…",
    items: [
      "To never leave you, in good times or bad.",
      "To never hurt you or break your heart.",
      "To shower you with love, every single day.",
      "To care for you the way you care for everyone.",
      "To wait for you, however long it takes.",
      "To be patient with you, even on hard days.",
      "To stay true to you, always.",
    ],
    closing: "Not just for today, but for the rest of my life.",
    signature: "Pinky promise",
  },
};
