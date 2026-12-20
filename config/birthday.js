/**
 * Central configuration for "A Little World for Aditi"
 * ---------------------------------------------------
 * Edit this single file to customize Aditi's birthday date,
 * photographs, captions, personal letter, wishes, and music.
 */

export const birthdayConfig = {
  // Friend's name displayed across all screens
  friendName: "Aditi",

  // Secret Birthday Gate PIN (Day & Month only — no birth year)
  // Example: 15th August -> day: 15, month: 8
  birthday: {
    day: 15,
    month: 8,
  },

  // Website metadata
  siteTitle: "A Little World for Aditi",
  siteDescription:
    "A dreamy, personalized birthday surprise created especially for Aditi.",

  // Optional background music path (place your MP3 at public/music/birthday-music.mp3)
  music: {
    src: "/music/birthday-music.mp3",
    title: "Birthday Serenade",
  },

  // Screen 1: Secret Birthday Gate
  gate: {
    heading: "A little surprise is waiting for you...",
    subtitle: "But first, I need to know something special.",
    prompt: "Do you remember your special day?",
    buttonText: "Unlock Your Surprise ♡",
    errorMessages: [
      "Oops! Try once more, Aditi. 💗",
      "Almost! Think about your special day, Aditi.",
      "Hmm, not quite that date — try again!",
    ],
  },

  // Screen 2: The Magical Welcome
  welcome: {
    heading: "Happy Birthday, Aditi!",
    subheading:
      "Today, the world gets a little more beautiful because it's your day.",
    ctaText: "Enter Your Little World ✨",
  },

  // Screen 3: A Little Birthday Story
  story: {
    eyebrow: "Chapter I · A Note on You",
    heading: "Today is all about YOU.",
    paragraphs: [
      "There are people who make ordinary days feel lighter just by being around — and you are effortlessly one of them.",
      "Your warmth, your kindness, and the way your smile brightens every room are things worth celebrating not just today, but every single day.",
      "As you step into a brand-new year, I hope you chase every dream that excites your heart, laugh until your cheeks hurt, and discover how deeply appreciated you truly are.",
      "So many wonderful chapters are waiting for you ahead — and this little corner of the internet is just a small reminder of how special you are.",
    ],
    highlights: [
      { label: "Your Smile", note: "Effortlessly brightens every moment" },
      { label: "Your Kindness", note: "Makes everyone around you feel valued" },
      { label: "Your Dreams", note: "May every single one take flight" },
    ],
  },

  // Screen 4: Our Little Memories (Polaroid Scrapbook Gallery)
  // Place your photos in: public/images/gallery/
  // Recommended: 6 photos named photo-1.jpg through photo-6.jpg
  gallery: {
    eyebrow: "Chapter II · Scrapbook",
    heading: "Little Moments, Beautiful Memories",
    subtitle: "Some moments deserve to be remembered forever.",
    photos: [
      {
        id: 1,
        src: "/images/gallery/photo-1.jpg",
        caption: "A favorite smile",
        date: "Memory 01",
        rotation: -3,
        size: "tall",
      },
      {
        id: 2,
        src: "/images/gallery/photo-2.jpg",
        caption: "Golden hour glow",
        date: "Memory 02",
        rotation: 2.5,
        size: "wide",
      },
      {
        id: 3,
        src: "/images/gallery/photo-3.jpg",
        caption: "Unfiltered laughter",
        date: "Memory 03",
        rotation: -2,
        size: "square",
      },
      {
        id: 4,
        src: "/images/gallery/photo-4.jpg",
        caption: "Simply you",
        date: "Memory 04",
        rotation: 3.5,
        size: "tall",
      },
      {
        id: 5,
        src: "/images/gallery/photo-5.jpg",
        caption: "Little adventures",
        date: "Memory 05",
        rotation: -2.5,
        size: "square",
      },
      {
        id: 6,
        src: "/images/gallery/photo-6.jpg",
        caption: "Forever a classic",
        date: "Memory 06",
        rotation: 2,
        size: "wide",
      },
    ],
  },

  // Screen 5: A Letter for Aditi
  letter: {
    eyebrow: "Chapter III · Handwritten Note",
    heading: "Something I wanted to tell you...",
    buttonText: "Open Your Letter",
    salutation: "Dear Aditi,",
    paragraphs: [
      "First of all, a very, very Happy Birthday!",
      "I hope this new chapter of your life brings you endless happiness, beautiful memories and countless reasons to smile.",
      "Always keep being the wonderful person you are. Never stop believing in yourself, never stop chasing your dreams and never let anything take away that beautiful smile.",
      "May every little wish in your heart find its way to becoming reality.",
      "I'm genuinely glad to have a friend like you.",
      "Enjoy your special day, make beautiful memories and remember that you deserve all the happiness in the world.",
    ],
    closing: "Once again, Happy Birthday, Aditi! 💗",
  },

  // Screen 6: Make a Wish (Birthday Cake)
  cake: {
    eyebrow: "Chapter IV · Make a Wish",
    heading: "Now, It's Time to Make a Wish!",
    instruction: "Close your eyes, think of something wonderful, and blow out the candles.",
    buttonText: "Blow the Candles ✨",
    wishHeadline: "May all your dreams come true, Aditi!",
    wishSubtext:
      "Here's to another year of happiness, adventures and unforgettable memories.",
  },

  // Screen 7: A Little Gift
  gift: {
    eyebrow: "Chapter V · One More Surprise",
    heading: "Wait... There's One More Thing!",
    buttonText: "Open Your Gift",
    finalMessage:
      "Never forget how special you are. Keep smiling, keep shining and keep making this world a little more beautiful.",
  },

  // Screen 8: Final Goodbye
  final: {
    heading: "Happy Birthday Once Again, Aditi!",
    supportingMessage:
      "May your life always be filled with flowers, sunshine, beautiful surprises and endless happiness.",
    signatureLine1: "With lots of good wishes,",
    signatureLine2: "Your Friend ♡",
    replayButtonText: "Replay Your Surprise",
  },
};
