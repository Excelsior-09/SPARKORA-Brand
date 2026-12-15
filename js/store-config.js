/**
 * SPARKORA Store Configuration
 * ---------------------------------------------------------------------------
 * Single-bottle price is fixed at $34.99 USD.
 * Bundle discounts default to 0% (regular calculated totals: $34.99, $69.98, $104.97)
 * and can be edited here or via the Store Pricing Configurator.
 */
window.SPARKORA_CONFIG = {
  brand: {
    name: "SPARKORA",
    slogan: "LET YOUR GLOW SPEAK.",
    tagline: "YOUR GLOW. YOUR MOMENT.",
    supportEmail: "admin@toumitrading.org",
    currencySymbol: "$",
    currencyCode: "USD",
    announcement: {
      enabled: true,
      text: "YOUR NEXT FAVORITE BEAUTY ESSENTIAL IS HERE",
      promoEndsAt: null
    }
  },

  product: {
    id: "sparkora-radiance-shimmer-spray",
    name: "SPARKORA™ Radiance Shimmer Body Glitter Spray",
    shortDescription:
      "Add an irresistible touch of sparkle to your look with SPARKORA's beautiful shimmering glitter spray.",
    variants: [
      {
        id: "silvery",
        name: "Diamond Light Star River",
        label: "Silver glitter aesthetic",
        swatchColor: "linear-gradient(135deg, #F5F7FA 0%, #C3CFE2 50%, #9BA8C0 100%)",
        image: "assets/variant-silvery.jpg",
        inStock: true,
        stockCount: null
      },
      {
        id: "pink",
        name: "Ice Peach Nude Pink",
        label: "Pink glitter aesthetic",
        swatchColor: "linear-gradient(135deg, #FF9CE3 0%, #D94CA9 55%, #8E2DE2 100%)",
        image: "assets/variant-pink.jpg",
        inStock: true,
        stockCount: null
      }
    ],
    // Product Image Gallery (5 product images, no videos)
    galleryImages: [
      {
        src: "Images/Sparkora_Glitter_Spray_Glow_Ad.png",
        alt: "SPARKORA Radiance Shimmer Body Glitter Spray in Silvery and Pink",
        label: "Silvery & Pink Duo"
      },
      {
        src: "Images/SPARKORA_shimmer_glitter_spray_a…_43ed30bd_2K.jpg",
        alt: "SPARKORA Radiance Shimmer Body Glitter Spray Silvery bottle with shimmering skin",
        label: "Shimmer Finish"
      },
      {
        src: "Images/Create_product_comparison_advert…_e14ef6be_2K.jpg",
        alt: "SPARKORA Two Shades Endless Sparkle — Silvery and Pink comparison",
        label: "Two Shades"
      },
      {
        src: "Images/sparkora-three-simple-steps.jpg",
        alt: "SPARKORA Your Sparkle in Three Simple Steps — Shake, Spray, Shine",
        label: "How to Use"
      },
      {
        src: "Images/sparkora-easy-to-remove.jpg",
        alt: "SPARKORA Easy to Remove Just Add Water — Water-Removable Shimmer Spray",
        label: "Easy to Remove"
      }
    ],
    // UGC Videos: Positioned BELOW the FAQ section (never inside the product image gallery)
    ugcVideos: [
      {
        src: "Videos/IMG_1282.mp4",
        poster: "assets/ugc-poster-1.jpg",
        caption: "Shimmer Application",
        label: "UGC Video 1"
      },
      {
        src: "Videos/IMG_1289.mp4",
        poster: "assets/ugc-poster-2.jpg",
        caption: "Light-Catching Glow",
        label: "UGC Video 2"
      },
      {
        src: "Videos/IMG_1292.mp4",
        poster: "assets/ugc-poster-3.jpg",
        caption: "Party & Event Sparkle",
        label: "UGC Video 3"
      }
    ]
  },

  pricing: {
    unitPrice: 34.99,
    compareAtUnitPrice: null,
    bundles: [
      {
        id: "buy1",
        name: "BUY 1",
        label: "SINGLE BOTTLE",
        subtitle: "1 × SPARKORA Glitter Spray",
        quantity: 1,
        badge: "SINGLE BOTTLE",
        discountBadge: null,
        originalPrice: 34.99,
        bundlePrice: 34.99,
        savingsAmount: 0,
        perBottlePrice: 34.99,
        checkoutUrls: {
          "1-0": "https://d7d5419c941d.myxpage.shop/eyJpdiI6InZYMmRUQXZKQU9FY3dGU2JSeElQbUE9PSIsInZhbHVlIjoiZTV2RHlzeXJzOEpXc0lFREc5cjUraEdpOGNPSEhLYTV5cnB6dTdwWTRhWnlERnpxdGFLREF4SUtvRnEyVGpJcCIsIm1hYyI6IjY5ZDdmOGIzNTNkNjk2MDFiNGMzOGUzZDQwNjViOWQzYTBlMjZjYjQyNWNjYzFhNTFkMTlmMjk4MGVlZDRlMWIiLCJ0YWciOiIifQ==/checkout/2c14912a4242343c67c9f359b8a14dad316d26543c437cc7550802a8f390d807",
          "0-1": "https://d7d5419c941d.myxpage.shop/eyJpdiI6Ik91dU0rdW9EeW43WlpkdzZIZk1zTGc9PSIsInZhbHVlIjoiZXRpUU05bTlQVTgvMitHL1MzRStQU0J6S0JkMXlHTkU2S1Z2RGlNT1BRMElpRjhzdEljUmhteUxzbitHcjhpSCIsIm1hYyI6Ijk1OWE0Zjc5ZWEzOTJhZWQ5YzYyY2VhZDU1ZjZhNWUyMzc2NzgwZTYyNmY0NzIwZjJjYTk5MTJjYzI2NmRlYmUiLCJ0YWciOiIifQ==/checkout/a8a1d0119866266856d7f11caf5a8157501d86b771cdadfe04a6a333f66012a4"
        },
        checkoutUrl: "https://d7d5419c941d.myxpage.shop/eyJpdiI6InZYMmRUQXZKQU9FY3dGU2JSeElQbUE9PSIsInZhbHVlIjoiZTV2RHlzeXJzOEpXc0lFREc5cjUraEdpOGNPSEhLYTV5cnB6dTdwWTRhWnlERnpxdGFLREF4SUtvRnEyVGpJcCIsIm1hYyI6IjY5ZDdmOGIzNTNkNjk2MDFiNGMzOGUzZDQwNjViOWQzYTBlMjZjYjQyNWNjYzFhNTFkMTlmMjk4MGVlZDRlMWIiLCJ0YWciOiIifQ==/checkout/2c14912a4242343c67c9f359b8a14dad316d26543c437cc7550802a8f390d807"
      },
      {
        id: "buy2",
        name: "BUY 2",
        label: "MOST POPULAR",
        subtitle: "2 × SPARKORA Glitter Spray",
        quantity: 2,
        badge: "MOST POPULAR",
        discountBadge: "SAVE 7%",
        originalPrice: 69.98,
        bundlePrice: 64.99,
        savingsAmount: 4.99,
        perBottlePrice: 32.50,
        checkoutUrls: {
          "2-0": "https://d7d5419c941d.myxpage.shop/eyJpdiI6InB6V24veGRZZklGdnpJVTVsNFFjS0E9PSIsInZhbHVlIjoidUFUdzB4NjU4aW5CbDMyL1FyaEtwME5FLzIydFpiUjFXT2JLNUVLUDEzbzVubHp5Yk9kSGZHMzdFOUtFUmRBNiIsIm1hYyI6IjQ3NDg4ZDZlMGRmODhhMDFkMGE5ZDliMDUyMjQxMjY1MzBlOTQ0M2JiZDU3ZmQwNzE5YmUxYTgwNTY3M2QzMDgiLCJ0YWciOiIifQ==/checkout/208b47a68082cfffc361c7a69a9ac1e9353881e3c31d18e9994026966ff9e5ea",
          "0-2": "https://d7d5419c941d.myxpage.shop/eyJpdiI6Inp3OFFTdTdydG5Mbm5DL2xhcGdubmc9PSIsInZhbHVlIjoiZEtVZjdEbFNoYkp3eklGbmsvTE1IS0lnUHRxRGtzay9pS3dWQVM4Z3hFLzMxazhnT1dGakd3WnBnTzZaVlZkdCIsIm1hYyI6IjgyODdkZGNkNWNmYzBjZTI1MmIyODRlNmQ2MDNhZGFkMzVkMDgzYmZkNDYwYjcyM2FmOTM1MTFiMjRjM2VlYjAiLCJ0YWciOiIifQ==/checkout/3f6f26314ee86ded3938733d0200b7805bc398b32136b3a4deb7d2b4d8560797",
          "1-1": "https://d7d5419c941d.myxpage.shop/eyJpdiI6IndzcVkyYUJMTGJISXdXNUd2RmRQK1E9PSIsInZhbHVlIjoiYzZTRFNFbjFBSFZ0N3hwS3hOTURBbysxTXBzNlhDN0U4TjNtVkZ3MUcvZ3RtU0Z2dkEwZXB4a0ZBQ2czb2VtQSIsIm1hYyI6IjU2MmFjNDJiNzNmYWNlODYwYWU0ZjFjMDMwNjBmNzRhZWNlZTk0ODJhOThkMjNkYjU0YjQxYTk4MmYzNzNhNjIiLCJ0YWciOiIifQ==/checkout/503c2e61acb5fba634eb722c873b13a299def9e969d5a6727c585f2c607ea6fc"
        },
        checkoutUrl: "https://d7d5419c941d.myxpage.shop/eyJpdiI6IndzcVkyYUJMTGJISXdXNUd2RmRQK1E9PSIsInZhbHVlIjoiYzZTRFNFbjFBSFZ0N3hwS3hOTURBbysxTXBzNlhDN0U4TjNtVkZ3MUcvZ3RtU0Z2dkEwZXB4a0ZBQ2czb2VtQSIsIm1hYyI6IjU2MmFjNDJiNzNmYWNlODYwYWU0ZjFjMDMwNjBmNzRhZWNlZTk0ODJhOThkMjNkYjU0YjQxYTk4MmYzNzNhNjIiLCJ0YWciOiIifQ==/checkout/503c2e61acb5fba634eb722c873b13a299def9e969d5a6727c585f2c607ea6fc"
      },
      {
        id: "buy3",
        name: "BUY 3",
        label: "BEST VALUE",
        subtitle: "3 × SPARKORA Glitter Spray",
        quantity: 3,
        badge: "BEST VALUE",
        discountBadge: "SAVE 14%",
        originalPrice: 104.97,
        bundlePrice: 89.99,
        savingsAmount: 14.98,
        perBottlePrice: 30.00,
        checkoutUrls: {
          "3-0": "https://d7d5419c941d.myxpage.shop/eyJpdiI6IjFRaEwxWFJZcElRbno2TXRYNW82Y3c9PSIsInZhbHVlIjoiNGNpMUl4ZTB1Sk02VEtBTk1yY0NwU1o4dmw5UjZCOHZxY3hVcWxyMTFNTklCZmsyRjRCQzhGcVQ3THdsRy9VTyIsIm1hYyI6IjVhMDQzZDBiNTg0N2VjODhiNDZiNmE0MjY2OWNiODEwYzFlNzYxN2M3ODA5Y2I0OWEzNmZjOGRmMjA4MjUzMGEiLCJ0YWciOiIifQ==/checkout/3b194f06a83bba5f5b1e879c7e3c864c21347998857968c8e5585dfd02bab955",
          "0-3": "https://d7d5419c941d.myxpage.shop/eyJpdiI6Ik5NZTU2SHZ3cFN1dWl1Qy9IbWtCeWc9PSIsInZhbHVlIjoiNGJ0UUV6Tm51dVdleDlPbnhjNSs2Znp3TVh2SGlyaXNmN2IyRndXUEJvTHdQWU5tWll5ajNUS1dWbXRyM3NmVCIsIm1hYyI6IjRjNTAzZDI1NTJhODg1NjIyNTA1MzEwYjE0NDhlNjJhOWRkZWMwZmIyYTc0YzJhYTc3N2QzMDUzNDRjMDM4MWMiLCJ0YWciOiIifQ==/checkout/bf5db67c5c024c51416e15ab5a193dbd78fa151b9d1069d4511a9d9596c1c164",
          "2-1": "https://d7d5419c941d.myxpage.shop/eyJpdiI6Ikh6dHhkZFZodkRJU3AvREVxTmpJM3c9PSIsInZhbHVlIjoiQkpNU1NtNy9LaDlYNm81UEdPekJYTFhwUkVvUzh4ZlZzem83MWU4SDRUeGpjYWhXZEdVSHhabTVReGp0aitmZyIsIm1hYyI6ImVjYjlmNDAzYjk3NWVjZGNkYTE1NDg2OWI1ZWJhMTI5OGIzNTRjMjY2ZTJiMDkyNDE5NDE2MWI0MjQyMDI3ZTUiLCJ0YWciOiIifQ==/checkout/b4aaca407175b6b9d2f8a5d30c2d13f1a24694cbfc91cda704fb4b77ab34307b",
          "1-2": "https://d7d5419c941d.myxpage.shop/eyJpdiI6IjNmRDZaR2hhVGYvbmdWK2h2Ykh0YWc9PSIsInZhbHVlIjoiMVNRTW5WVVJJTWlydHE2MWlkL1VwQ25lRTYrWHBxbDQxZmV1MGUycnJkbTlhVUR3VXEvemdrcU83ZGh3dzFJMCIsIm1hYyI6ImI1NTE1NjVlZDNkOGEwOTBkNmFhMjQ4NmMyZTJlOTg5OGJjNTI2MmJmZTBmZDdhMjYyODcxNTdlZTgzYmM5MjEiLCJ0YWciOiIifQ==/checkout/1e4f36f4071d34a8075321e180cff83bab2d3e5e8c18f9746eb4f167f31c0f2a"
        },
        checkoutUrl: "https://d7d5419c941d.myxpage.shop/eyJpdiI6IjFRaEwxWFJZcElRbno2TXRYNW82Y3c9PSIsInZhbHVlIjoiNGNpMUl4ZTB1Sk02VEtBTk1yY0NwU1o4dmw5UjZCOHZxY3hVcWxyMTFNTklCZmsyRjRCQzhGcVQ3THdsRy9VTyIsIm1hYyI6IjVhMDQzZDBiNTg0N2VjODhiNDZiNmE0MjY2OWNiODEwYzFlNzYxN2M3ODA5Y2I0OWEzNmZjOGRmMjA4MjUzMGEiLCJ0YWciOiIifQ==/checkout/3b194f06a83bba5f5b1e879c7e3c864c21347998857968c8e5585dfd02bab955"
      }
    ],
    defaultBundleId: "buy2"
  },

  shipping: {
    freeShippingThreshold: 0,
    standardShippingCost: 0,
    estimatedDelivery: null
  },

  discountCodes: {
    SPARKLE10: { type: "percent", value: 10, label: "10% Off" }
  },

  // Hidden until real gifts are configured
  gifts: [],

  // Hidden until real complementary products are configured
  upsells: [],

  paymentMethods: [
    "Visa",
    "Mastercard",
    "Maestro",
    "American Express",
    "Discover",
    "JCB",
    "Diners Club",
    "UnionPay",
    "Apple Pay",
    "Google Pay"
  ],

  policies: {
    moneyBackGuarantee: false,
    shippingSummary: "Orders are processed and dispatched with tracking provided upon shipment.",
    returnSummary: "Please contact our support team for return and refund eligibility details on unopened items.",
    shippingFull:
      "Orders are processed in the order they are received. Once your order ships, a confirmation email with tracking details is sent to your email address. Shipping rates and any applicable free-shipping threshold are calculated automatically at checkout.",
    returnFull:
      "If you have an issue with your order, please reach out to admin@toumitrading.org with your order number. Eligible returns for unused, unopened items are reviewed promptly by our customer care team.",
    privacyFull:
      "SPARKORA respects your privacy. Personal information collected during checkout or support inquiries is used solely to fulfill your order and provide customer service.",
    termsFull:
      "By placing an order with SPARKORA, you agree to provide accurate billing and shipping information. Always use SPARKORA Radiance Shimmer Body Glitter Spray in well-ventilated areas and keep out of reach of children."
  },

  // Genuine customer reviews (empty until real reviews are imported or submitted)
  genuineReviews: [],

  // Development-only sample reviews for visual preview (clearly labeled SAMPLE REVIEW, never marked verified)
  samplePreviewReviews: [
    {
      author: "Emily Carter",
      rating: 5,
      shade: "SILVERY & PINK",
      title: "Gorgeous bottle presentation",
      body: "Ordered the two-bottle pack so I could try both Silvery and Pink. The packaging looks sleek on my vanity and the spray mist is super easy to apply.",
      date: "Sample Preview",
      isSample: true
    },
    {
      author: "Olivia Bennett",
      rating: 5,
      shade: "PINK",
      title: "Love the Pink shade for nights out",
      body: "Picked Pink for a birthday party and loved how the shimmer caught the light. Checkout was smooth and mixing shades in bundles is a great option.",
      date: "Sample Preview",
      isSample: true
    },
    {
      author: "Madison Brooks",
      rating: 5,
      shade: "SILVERY",
      title: "Clean silver sparkle",
      body: "The Silvery shade gives a bright, festive shimmer without any messy loose glitter jars. Great for concerts and celebrations.",
      date: "Sample Preview",
      isSample: true
    },
    {
      author: "Sophia Mitchell",
      rating: 4,
      shade: "PINK",
      title: "Fun addition to my festival kit",
      body: "Bought a bundle with friends and everyone chose their favorite shade. Very happy with the overall presentation and delivery tracking.",
      date: "Sample Preview",
      isSample: true
    },
    {
      author: "Chloe Anderson",
      rating: 5,
      shade: "SILVERY & PINK",
      title: "Easy spray application",
      body: "Shake, spray, and shine—super straightforward to use before heading out. Both colors look lovely.",
      date: "Sample Preview",
      isSample: true
    }
  ]
};
