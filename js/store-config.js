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
        name: "SILVERY",
        label: "Silver glitter aesthetic",
        swatchColor: "linear-gradient(135deg, #F5F7FA 0%, #C3CFE2 50%, #9BA8C0 100%)",
        image: "assets/variant-silvery.jpg",
        inStock: true,
        stockCount: null
      },
      {
        id: "pink",
        name: "PINK",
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
        checkoutUrl: "https://d7d5419c941d.myxpage.shop/eyJpdiI6Ik5ZYzUweDZ5VUg3ZnZQOUFaQWNmL0E9PSIsInZhbHVlIjoiT0dkbXdOemh0encyMDlPYWlkRjErLzZDS29JOXN0RW92aXVsL05SbU5tbUVkSjZWMjRJZHF0ZGlIM2hJZE9OaSIsIm1hYyI6IjkyODUwN2FlZTU0MjEwMzI4ODE5NTRlZDMwNWIxYmMyYWFkYTJkZjhlMjAzNzIyMDdlZGFiOTY4ZGM1MWMwMTYiLCJ0YWciOiIifQ==/checkout/721d5b66365237b44871f04dc26fccab96e3f4c8385efbad1519f8ded24a570f"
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
        checkoutUrl: "https://d7d5419c941d.myxpage.shop/eyJpdiI6IkF2b0N5TmVzY1A0QTM3K0dDcjBXZUE9PSIsInZhbHVlIjoiOUMxN0JsMnFMZlAyYlN1dUhmZG1zTUFuRDJwSzM3dUhLSnFCOEtGNmgvaVltNHJhWk1tdnlSczdlVzZ3dVZUYiIsIm1hYyI6IjUzZTIwNmI1YjNkYjk3YWY3NzRhNzc4ODI5Zjk0MmIyNmZjNGY5OTM0YjE2ZmI1OGQ2MzRlZGEwZTE2YjAxZjUiLCJ0YWciOiIifQ==/checkout/74d831e4bf7aa18cc3d213afffd325ab7adb452e4de90be5fe1872b856142141"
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
