/* ==========================================================================
   SITE CONTENT: this is the only file you need to edit day to day.
   Add a video or a product by copying its "Example" block below
   into the list between the [ and ].
   While a list is empty, its page shows a "coming soon" message.
   ========================================================================== */

const SITE = {
  name: "SiphonTokens",
  email: "siphontokens@gmail.com",
  // Change this if your channel handle is different
  youtube: "https://www.youtube.com/@siphontokens",
  // Used to pull new uploads onto the site automatically (every 6 hours)
  youtubeChannelId: "UCPRhft6Frd5mwmZqNhx3QTQ",
  // Set to true to also show YouTube Shorts on the site
  includeShorts: false,
};

/* --------------------------------------------------------------------------
   VIDEOS
   New uploads on your YouTube channel appear on the site AUTOMATICALLY
   (checked every 6 hours). You don't need to add them here.

   Use this list only to change how an uploaded video shows on the site,
   matched by its id (the part after "v=" in the YouTube link):
     category  = the filter button it's under on the Videos page (default "Lessons")
     level     = Beginner / Intermediate / Advanced
     duration  = e.g. "12:34"
     title / description = replace what YouTube has
     hide: true = don't show this video on the site

   Example:
  {
    id: "dQw4w9WgXcQ",
    title: "Your First AI Side Hustle",
    description: "One or two sentences about the video.",
    category: "Getting Started",
    level: "Beginner",
    duration: "12:34",
  },
   -------------------------------------------------------------------------- */

const VIDEOS = [
];

/* --------------------------------------------------------------------------
   STORE
   type     = "software"  (something you made and sell)
            | "affiliate" (someone else's tool you earn a commission on)
   link     = where the button goes: the product's checkout page
              (Gumroad, Lemon Squeezy, Stripe Payment Link...) or your affiliate link.
              Leave it "" to show "Coming soon".
   price    = text shown on the card, e.g. "$19", "Free", "From $9/mo"
   featured = true to show it on the home page (up to 3)

   Example:
  {
    type: "software",
    name: "Prompt Vault",
    tagline: "Ready-to-use prompts",
    description: "One or two sentences about the product.",
    features: ["First feature", "Second feature"],
    price: "$19",
    priceNote: "one-time",
    link: "https://yourname.gumroad.com/l/prompt-vault",
    cta: "Get it",
    featured: true,
  },
   -------------------------------------------------------------------------- */

const PRODUCTS = [
];
