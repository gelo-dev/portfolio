import lbeLighting from '../assets/lbe-lighting-cover.webp'
import capitalizeCover from '../assets/capitalize-cover.webp'
import magneticMoments from '../assets/magnetic-moments-cover.webp'
import geloXpress from '../assets/gelo-xpress.svg'
import littleECreations from '../assets/little-e-creations.svg'
import growthWizard from '../assets/growthwizard-cover.webp'
import cansAndFans from '../assets/cans-and-fans-email.svg'
import landscapeLighting from '../assets/landscape-lighting-experts-cover.webp'
import stillroom from '../assets/stillroom.svg'
import afterHours from '../assets/after-hours.svg'
import fieldnotes from '../assets/fieldnotes.svg'
import commonGround from '../assets/common-ground.svg'
import frameByFrame from '../assets/frame-by-frame.svg'
import sundaySend from '../assets/sunday-send.svg'

const projectExports = import.meta.glob('../assets/{cans-and-fans,landscape-lighting-experts,growthwizard,little-e-creations,capitalize,canva-portfolio,lbe-lighting}/*.{png,webp}', { eager: true, query: '?url', import: 'default' })

function projectDesigns(folder, items) {
  return items.map(([name, title]) => {
    const path = `../assets/${folder}/${name}`
    return { title, url: projectExports[`${path}.png`], preview: projectExports[`${path}.webp`] }
  })
}

const lbeRedesignScreens = import.meta.glob('../assets/lbe-site/*.webp', { eager: true, query: '?url', import: 'default' })

export const categories = ['Web Development', 'Graphic Design', 'Email Marketing']

// Completed work appears first. Each slug becomes a case-study URL.
export const projects = [
  {
    slug: 'gelo-xpress', title: 'Gelo Xpress', category: categories[0], type: 'E-commerce website',
    image: geloXpress, alt: 'Gelo Xpress wordmark and blue-and-orange brand logo',
    liveUrl: 'https://gelo-xpress.netlify.app/',
    repoUrl: 'https://github.com/gelo-dev/gelo-xpress-ecommerce-web',
    techStack: [
      { name: 'React, Vite & Tailwind CSS', use: 'React renders the storefront, Vite runs the development server and builds the client, and Tailwind styles the interface.' },
      { name: 'Framer Motion, Heroicons & React Icons', use: 'Framer Motion animates section reveals. Heroicons and React Icons provide interface and social icons.' },
      { name: 'Node.js, Express & Axios', use: 'Node.js runs the Express API, and the client includes an Axios module for making HTTP requests.' },
      { name: 'MySQL & Sequelize', use: 'MySQL stores data, and Sequelize maps the user, product, and category models to the database.' },
      { name: 'JSON Web Tokens & bcrypt', use: 'The server uses JWTs for session authentication and bcrypt to hash passwords.' },
      { name: 'Multer & Cloudinary', use: 'Multer receives product image uploads, and Cloudinary stores and serves the images.' },
      { name: 'Netlify', use: 'Hosts the public storefront frontend.' },
    ],
    description: 'My personal e-commerce website.',
    brief: 'Create a personal storefront for the web.',
    approach: 'I created the storefront and published it on Netlify.',
    deliverables: ['E-commerce website', 'Live Netlify deployment'],
  },
  {
    slug: 'little-e-creations', title: 'Little E Creations', category: categories[0], type: 'WordPress website',
    image: littleECreations, alt: 'Little E Creations homepage preview with a black-and-white photo booth hero and event photography',
    liveUrl: 'https://littleecreations.com/',
    pdfUrl: '/project-files/little-e-creations-homepage.pdf',
    description: 'A website I designed in Figma and built from scratch in WordPress.',
    brief: 'Create a website that introduces Little E Creations, helps visitors explore photo booth experiences and packages, and gives them a path to book.',
    approach: 'I designed the site in Figma, then used those designs to build the website in WordPress.',
    deliverables: ['Figma website design', 'WordPress website', 'Homepage and six supporting page designs'],
    websiteShowcase: {
      eyebrow: 'Figma · WordPress',
      title: 'Website design',
      description: 'Explore the seven page designs I created in Figma before building the Little E Creations site in WordPress.',
      highlights: [
        { title: 'Home and About Us', detail: 'Introduce the photo booth brand and show how it helps guests capture and share memories.' },
        { title: 'Experiences, Events, and Packages', detail: 'Help visitors explore booth options and compare packages for their event.' },
        { title: 'Cities and Booking', detail: 'Show where the service is available and give visitors a clear path to booking.' },
      ],
      screens: [
        ['home-showcase.webp', 'Home', 1100, 6390, 'Little E Creations homepage with a photo booth hero, service highlights, package comparisons, and an event gallery'],
        ['experiences.png', 'Experiences', 1440, 5995, 'Experiences page showcasing Little E Creations photo booth options'],
        ['events.png', 'Events', 1440, 4208, 'Events page showing photo booth options for different occasions'],
        ['packages.png', 'Packages', 1440, 2947, 'Packages page with photo booth offerings and pricing'],
        ['cities.png', 'Cities', 1440, 2139, 'Cities page showing the areas served by Little E Creations'],
        ['about-us.png', 'About Us', 1440, 3797, 'About Us page introducing Little E Creations'],
        ['booking.png', 'Booking', 1440, 2014, 'Booking page with the Little E Creations inquiry form'],
      ].map(([filename, title, width, height, alt]) => ({ title, width, height, alt, image: projectExports[`../assets/little-e-creations/${filename}`] })),
    },
  },
  {
    slug: 'growthwizard', title: 'GrowthWizard', category: categories[0], type: 'WordPress redesign & Meta ads',
    image: growthWizard, alt: 'GrowthWizard website mockup alongside two original Meta ads in navy, cyan, and purple',
    liveUrl: 'https://growthwizard.com/',
    description: 'I redesigned the GrowthWizard website in Figma, built it in WordPress, and created two sets of ads for the same brand.',
    brief: 'Redesign the GrowthWizard website and create Meta ads that communicate the brand’s focus on building systems for growth.',
    approach: 'I translated the Figma redesign into WordPress. For the ads, I paired bold copy with navy backgrounds, cyan accents, and graphics that illustrate the systems behind growth.',
    deliverables: ['Figma website redesign', 'WordPress implementation', 'Five original Meta ads', 'Nine static ad designs across seven concepts'],
    designGalleryTitle: 'Original Meta ad designs',
    designPreviewHeight: 420,
    designFiles: projectDesigns('growthwizard', [
      ['meta-ad-1', 'Build to scale'],
      ['meta-ad-2', 'System first, growth always — wizard'],
      ['meta-ad-3', 'System first, growth always — dashboard'],
      ['meta-ad-4', 'Build the system, then scale'],
      ['meta-ad-5', 'Outgrown your marketing agency?'],
    ]),
    additionalDesignGalleries: [
      {
        title: 'Static ad campaign',
        description: 'I designed nine square ads across seven concepts to show what happens after someone clicks. I used a junk drawer to illustrate a disorganized CRM, a countdown to show the urgency of lead follow-up, and journey diagrams to trace ad spend through to sales. I made two visual treatments each for the CRM and countdown concepts. The figures shown are part of the creative examples.',
        previewHeight: 420,
        files: projectDesigns('growthwizard', [
          ['ad-spend-journey', 'The ad spend journey'],
          ['crm-junk-drawer-v1', 'CRM junk drawer · Version 1'],
          ['crm-junk-drawer-v2', 'CRM junk drawer · Version 2'],
          ['invisible-customer-journey', 'The invisible customer journey'],
          ['would-you-hire', 'Would you hire this employee?'],
          ['cost-per-lead', 'Cost per lead'],
          ['60-second-lead-v1', 'The 60-second lead · Version 1'],
          ['60-second-lead-v2', 'The 60-second lead · Version 2'],
          ['most-expensive-button', 'The most expensive button on your website'],
        ]),
      },
    ],
  },
  {
    slug: 'cans-and-fans', title: 'Cans & Fans', category: categories[2], type: 'Promotional & lifecycle email design',
    designFiles: projectDesigns('cans-and-fans', [
      ['abandoned-cart', 'Abandoned-cart reminder'],
      ['welcome-offer', 'Welcome-offer reminder'],
      ['post-purchase', 'Post-purchase support'],
    ]),
    image: cansAndFans, alt: 'Illustrated preview of three Cans & Fans emails in a warm neutral palette',
    description: 'I designed lifecycle emails and a pre–Memorial Day sale campaign for Cans & Fans, a retailer of lighting and fans.',
    brief: 'Support three points in the customer journey: an unfinished cart, a first-order offer about to expire, and an order already on its way.',
    approach: 'I used warm neutrals, lighting imagery, and bold headings to tie the series together. Each design gives readers one primary next step: return to their cart, shop before the offer expires, or contact the team for help.',
    deliverables: [
      'Abandoned-cart reminder featuring a final 16% off offer',
      'Welcome-offer reminder with a discount code and product recommendations',
      'Post-purchase support email with help for product questions and installation',
      'Four pre–Memorial Day promotional emails',
    ],
    additionalDesignGalleries: [
      {
        title: 'Pre–Memorial Day sale',
        description: 'I designed a four-email sequence for a 15% sitewide lighting and fans promotion. The first two emails announce the early sale and repeat the offer, the third emphasizes the deadline, and the fourth announces a four-day extension through the weekend. I used red and navy headlines, stars, and flag-inspired accents alongside the brand’s warm interior imagery to give the campaign a distinct seasonal look.',
        files: [
          ...projectDesigns('cans-and-fans', [
            ['memorial-day-1', 'Early sale announcement'],
            ['memorial-day-2', '15% sitewide offer reminder'],
            ['memorial-day-3', 'Sale ends tonight'],
          ]),
          {
            title: 'Weekend extension · PDF',
            url: '/project-files/cans-and-fans-memorial-day-extension.pdf',
            preview: projectExports['../assets/cans-and-fans/memorial-day-extension.webp'],
          },
        ],
      },
    ],
  },
  {
    slug: 'landscape-lighting-experts', title: 'Landscape Lighting Experts', category: categories[2], type: 'Lifecycle email design',
    image: landscapeLighting, alt: 'Landscape Lighting Experts welcome, cart offer, and product support emails',
    description: 'I designed a 10-email collection for Landscape Lighting Experts, an outdoor lighting retailer. The designs cover first orders, abandoned carts, and post-purchase support.',
    brief: 'Give new shoppers a reason to place their first order, remind returning shoppers about items in their carts, and help customers after checkout.',
    approach: 'I used outdoor lighting photography, deep green accents, and repeated shopping and contact buttons across the series. Offer-led designs emphasize the discount and deadline, while post-purchase messages use a more reassuring tone.',
    deliverables: ['Three welcome emails', 'Four abandoned-cart emails', 'Three post-purchase emails'],
    additionalDesignGalleries: [
      {
        title: 'Welcome series',
        description: 'The series introduces an 11% first-order offer, raises it to 16%, and closes with a final reminder.',
        files: projectDesigns('landscape-lighting-experts', [
          ['welcome-first-order', 'Welcome and 11% first-order offer'],
          ['welcome-increased-offer', 'First-order offer increased to 16%'],
          ['welcome-offer', 'Final first-order reminder'],
        ]),
      },
      {
        title: 'Cart recovery',
        description: 'The sequence starts with a cart reminder, follows with 11% and 16% offers, and ends with a last-chance message.',
        files: projectDesigns('landscape-lighting-experts', [
          ['cart-reminder', 'Cart reminder'], ['cart-offer', '11% off your cart'],
          ['cart-increased-offer', '16% off your cart'], ['cart-final-reminder', 'Final cart reminder'],
        ]),
      },
      {
        title: 'Post-purchase and support',
        description: 'Two distinct thank-you designs acknowledge the order and follow up after confirmation. The product-help email gives customers a way to contact the lighting team.',
        files: projectDesigns('landscape-lighting-experts', [
          ['order-thank-you', 'Order thank-you'], ['order-confirmation-follow-up', 'Order confirmation follow-up'],
          ['product-help', 'Product help'],
        ]),
      },
    ],
  },
  {
    slug: 'lbe-lighting', title: 'LBE Lighting', category: categories[2], type: 'Figma website redesign & email design',
    additionalCategories: [categories[0]],
    image: lbeLighting, alt: 'Three LBE Lighting email designs in cream, olive, and gold',
    description: 'I designed a client-approved storefront redesign in Figma and 11 e-commerce emails for LBE Lighting (Light Bulbs Etc.), a home lighting retailer.',
    brief: 'Redesign how customers browse lighting, view product details, and manage their cart and account. Design email campaigns that support first orders, cart recovery, and seasonal promotions.',
    approach: 'I used warm interior imagery, cream backgrounds, olive accents, and prominent calls to action across the collection. The sale emails use oversized offer lettering, while the welcome and cart emails lead with the offer or message relevant to that step.',
    deliverables: ['Eight Figma storefront screens', 'Three pre–Black Friday emails', 'Four cart recovery emails and an order thank-you', 'Three welcome-series emails'],
    websiteShowcase: {
      eyebrow: 'Figma · Client approved',
      title: 'Website redesign',
      description: 'I built the approved redesign in Figma using reusable components and prototyped animations to show how the storefront would behave. Explore eight design exports covering product discovery, account access, and the shopping cart.',
      highlights: [
        { title: 'Reusable components', detail: 'Shared navigation, product cards, buttons, and form controls keep the storefront consistent across screens.' },
        { title: 'Shopping states', detail: 'Empty and filled mini-cart designs show how the same component adapts as shoppers add products.' },
        { title: 'Prototype motion', detail: 'I used Figma animations to demonstrate transitions and interactions during design review.' },
      ],
      screens: [
        ['home', 'Home', 4425, 'LBE Lighting homepage with room-based shopping and featured lighting collections'],
        ['products', 'Product list', 2694, 'Product listing with sidebar filters and a grid of lighting products'],
        ['product-detail', 'Product detail', 2245, 'Product detail with image gallery, product information, and related items'],
        ['mini-cart-empty', 'Empty mini cart', 2245, 'Product detail with an empty mini-cart panel'],
        ['mini-cart-filled', 'Filled mini cart', 2245, 'Product detail with a mini-cart panel showing products and a subtotal'],
        ['cart', 'Cart page', 1538, 'Shopping cart with item quantities and an order summary'],
        ['sign-in', 'Sign in', 1485, 'Account sign-in screen with an option to register'],
        ['register', 'Create account', 1720, 'Account registration form'],
      ].map(([name, title, height, alt]) => ({ title, width: 1458, height, alt, image: lbeRedesignScreens[`../assets/lbe-site/${name}.webp`] })),
    },
    additionalDesignGalleries: [
      {
        title: 'Pre–Black Friday sale',
        description: 'A launch, reminder, and last-chance email for a 20% sitewide promotion.',
        files: projectDesigns('lbe-lighting', [
          ['sale-launch', 'Sale launch'], ['sale-reminder', 'Sale reminder'], ['sale-final', 'Final sale reminder'],
        ]),
      },
      {
        title: 'Cart recovery and order thank-you',
        description: 'The cart sequence starts with a reminder, introduces an 11% offer, then highlights a 16% offer and a final reminder. A separate thank-you design acknowledges the order.',
        files: projectDesigns('lbe-lighting', [
          ['cart-1', 'Cart reminder'], ['cart-2', '11% cart offer'], ['cart-3', '16% cart offer'],
          ['cart-4', 'Final cart reminder'], ['order-thank-you', 'Order thank-you'],
        ]),
      },
      {
        title: 'Welcome series',
        description: 'The first email introduces Light Bulbs Etc. with an 11% first-order offer. The next two announce an increase to 16% and remind shoppers before it expires.',
        files: projectDesigns('lbe-lighting', [
          ['welcome-1', 'Welcome and first-order offer'], ['welcome-2', 'Increased first-order offer'], ['welcome-3', 'Final welcome reminder'],
        ]),
      },
    ],
  },
  {
    slug: 'magnetic-moments', title: 'Magnetic Moments', category: categories[1], type: 'Presentation design',
    image: magneticMoments, alt: 'Magnetic Moments presentation cover and two sample slides in navy and rose',
    pdfUrl: '/project-files/magnetic-moments-presentation.pdf',
    pdfLabel: 'View presentation PDF',
    description: 'I designed a 13-slide presentation for Magnetic Moments Photobooth, a South Florida event photo booth service.',
    brief: 'Help event planners understand the guest experience, compare print formats, and find the setup requirements and package details.',
    approach: 'I organized the deck around the guest journey, from choosing props and taking photos to receiving prints and sharing digitally. A dark palette, rose accents, and recurring slide headers keep the presentation consistent, while diagrams and callouts make the options easier to scan.',
    deliverables: [
      'Branded cover, company introduction, and host profiles',
      'Guest walkthrough, digital sharing, and 2×6 and 4×6 print layout options',
      'Magnetic print and keychain highlights, venue setup, add-ons, FAQs, and pricing',
    ],
  },
  {
    slug: 'capitalize', title: 'Capitalize', category: categories[1], type: 'Paid social ad design',
    image: capitalizeCover, alt: 'Capitalize ad designs featuring a conversation, a green Meta creative, and a yellow apology ad',
    liveUrl: 'https://www.capitalize.io/',
    description: 'I designed three sets of social ad creatives for Capitalize, an AI-powered commercial real estate (CRE) financing platform that helps professionals find relevant lenders, financing options, and deal opportunities.',
    brief: 'Make Capitalize’s value clear to CRE mortgage brokers, lenders, and originators who spend time researching property owners, investors, and leads.',
    approach: 'I explored three ways to get the message across: X-style conversations that read like a peer recommendation, type-led Meta ads, and tongue-in-cheek apologies that turn the frustrations of manual prospecting into headlines.',
    deliverables: ['Four X-style ad designs, including a 9:16 version', 'Two Meta creative color treatments', 'Fourteen apology-themed designs, including two letter treatments'],
    additionalDesignGalleries: [
      {
        title: 'X (Twitter) post ads',
        description: 'I used a conversation format to frame questions CRE professionals ask while prospecting, including how to find better leads or identify the investor behind a property. The four exports include a vertical 9:16 version.',
        files: projectDesigns('capitalize', [
          ['x-post-1', 'Finding the investor behind a property'],
          ['x-post-2', 'Prospecting for better leads'],
          ['x-post-3', 'Identifying the investor behind a deal'],
          ['x-vertical', 'Vertical conversation ad'],
        ]),
      },
      {
        title: 'Meta creative ads',
        description: 'I used the headline “Claude for CRE originators” as the focal point and designed light and brand-green versions with the same typographic hierarchy.',
        files: projectDesigns('capitalize', [
          ['meta-light', 'Claude for CRE originators · Light'],
          ['meta-green', 'Claude for CRE originators · Green'],
        ]),
      },
      {
        title: 'Apologetic Ads',
        description: 'I used mock apology headlines to call out familiar prospecting frustrations, from looking up property owners by hand to switching between data providers. The set includes six messages in yellow and light treatments, plus two versions of a formal apology letter.',
        files: projectDesigns('capitalize', [
          ...['Our apologies', 'We owe you an apology', 'Sorry you found us this late', 'Please accept our apology', 'We apologize in advance', 'Sorry to your other data providers'].flatMap((headline, index) => [
            [`apology-yellow-${index + 1}`, `${headline} · Yellow`],
            [`apology-light-${index + 1}`, `${headline} · Light`],
          ]),
          ['apology-letter-light', 'Formal apology letter · Light'],
          ['apology-letter-green', 'Formal apology letter · Green'],
        ]),
      },
    ],
  },
  {
    slug: "jj-catering", title: "J&J Catering Service", category: categories[1], type: "Logo design",
    image: projectExports["../assets/canva-portfolio/jj-catering-cover.webp"],
    alt: "J&J Catering Service logo shown on an apron and a hang tag",
    description: "I designed the official logo for J&J Catering Service.",
    brief: "Translate the client’s catering concept into a recognizable mark for the business.",
    approach: "I started with the theme provided by the client and developed a logo concept that could be applied to branded items. The portfolio mockups show it on an apron and hang tag.",
    deliverables: ["Logo design", "Apron and hang-tag mockups"],
    designGalleryTitle: 'Canva portfolio excerpts',
    designPreviewHeight: 280,
    designFiles: projectDesigns('canva-portfolio', [["page-5", "Logo and branded-item mockups"]]),
  },
  {
    slug: "arlenes-closet", title: "Arlene’s Closet", category: categories[1], type: "Logo design",
    image: projectExports["../assets/canva-portfolio/arlenes-closet-cover.webp"],
    alt: "Arlene’s Closet logo shown on a storefront sign and shopping bag",
    description: "I designed a minimalist logo for Arlene’s Closet and presented it in storefront and packaging mockups.",
    brief: "Create a visual identity that suits the client’s business and preferred aesthetic.",
    approach: "I used a restrained composition and presented the mark on a circular shop sign and shopping bag to show how it could work at different scales.",
    deliverables: ["Logo design", "Storefront sign mockup", "Shopping bag mockup"],
    designGalleryTitle: 'Canva portfolio excerpts',
    designPreviewHeight: 280,
    designFiles: projectDesigns('canva-portfolio', [["page-6", "Logo applications"]]),
  },
  {
    slug: "sexual-health-social-graphics", title: "Sexual Health Awareness", category: categories[1], type: "Social media graphics",
    image: projectExports["../assets/canva-portfolio/sexual-health-social-graphics-cover.webp"],
    alt: "Sexual health advocacy graphic with bold gold lettering on burgundy",
    description: "I designed social media graphics to introduce a client’s sexual health advocacy and make educational messages easy to scan.",
    brief: "Create shareable posts that introduce the topic and invite readers to learn more.",
    approach: "I paired short headlines with burgundy and gold typography and monochrome imagery. The examples use two hooks: an empowerment message and a “Did you know?” prompt.",
    deliverables: ["Advocacy introduction graphic", "Educational social graphic"],
    designGalleryTitle: 'Canva portfolio excerpts',
    designPreviewHeight: 280,
    designFiles: projectDesigns('canva-portfolio', [["page-7", "Advocacy introduction"], ["page-8", "Educational graphic"]]),
  },
  {
    slug: "tinapay-ni-kabayan", title: "Tinapay ni Kabayan", category: categories[1], type: "Promotional poster",
    image: projectExports["../assets/canva-portfolio/tinapay-ni-kabayan-cover.webp"],
    alt: "Tinapay ni Kabayan opening promotion with bread photography and buy-one-get-one typography",
    description: "I designed an opening promotion for Tinapay ni Kabayan, a bakeshop in General Trias, Cavite.",
    brief: "Introduce the new shop and make its buy-one-get-one pandesal offer, opening hours, and location easy to find.",
    approach: "I used bread photography, warm bakery colors, and oversized promotional lettering to give the offer priority while keeping the practical details visible.",
    deliverables: ["Bakeshop opening poster"],
    designGalleryTitle: 'Canva portfolio excerpts',
    designPreviewHeight: 280,
    designFiles: projectDesigns('canva-portfolio', [["page-9", "Promotional poster"]]),
  },
  {
    slug: "digital-illustration", title: "Digital Illustration", category: categories[1], type: "Digital illustration",
    image: projectExports["../assets/canva-portfolio/digital-illustration-cover.webp"],
    alt: "Detailed colorful illustration of characters surrounding an oversized pencil",
    description: "I created a detailed digital illustration that brings expressive characters, a large pencil, and geometric shapes into one composition.",
    brief: "Develop a more detailed digital drawing and refine my illustration techniques.",
    approach: "I used bold outlines and contrasting colors to separate overlapping characters and maintain a clear focal point in a dense composition.",
    deliverables: ["Digital illustration", "Portfolio presentation layouts"],
    designGalleryTitle: 'Canva portfolio excerpts',
    designPreviewHeight: 280,
    designFiles: projectDesigns('canva-portfolio', [["page-10", "Digital illustration introduction"], ["page-11", "Finished illustration"]]),
  },
  {
    slug: "hand-drawn-illustration", title: "Hand-drawn Illustration", category: categories[1], type: "Traditional illustration",
    image: projectExports["../assets/canva-portfolio/hand-drawn-illustration-cover.webp"],
    alt: "Hand-drawn character illustration partly colored, surrounded by markers",
    description: "A selection of my original hand-drawn illustrations, including anime-inspired work and character drawings.",
    brief: "Show my traditional drawing practice alongside my commissioned work.",
    approach: "I use pen linework and color to develop original artwork. The portfolio excerpts show drawings at different stages, including detailed outlines and colored pieces.",
    deliverables: ["Traditional drawings", "Work-in-progress photographs"],
    designGalleryTitle: 'Canva portfolio excerpts',
    designPreviewHeight: 280,
    designFiles: projectDesigns('canva-portfolio', [["page-12", "Drawing in progress"], ["page-13", "Selected drawings"]]),
  },
  {
    slug: 'stillroom-studio', title: 'Stillroom Studio', category: categories[0], type: 'WordPress website', concept: true,
    image: stillroom, alt: 'Warm-toned Stillroom Studio homepage mockup with an arched architectural illustration',
    description: 'An editorial website concept for an interiors studio, built around a quieter way to browse its work.',
    brief: 'Create a home for an interiors portfolio that gives photography and project narratives equal room.',
    approach: 'Use a restrained type scale and warm neutrals. Structure the WordPress content around repeatable project pages and a simple inquiry path.',
    deliverables: ['Homepage design', 'Project template', 'WordPress content model'],
  },
  {
    slug: 'after-hours', title: 'After Hours', category: categories[1], type: 'Event branding', concept: true,
    image: afterHours, alt: 'Orange After Hours music poster with heavy black typography',
    description: 'An expressive visual identity concept for an independent music night.',
    brief: 'Create an identity that stays legible at poster scale and carries the same energy into social announcements.',
    approach: 'Combine oversized typography with a single graphic motif and a warm, high-contrast palette.',
    deliverables: ['Event identity', 'Poster artwork', 'Social announcement templates'],
  },
  {
    slug: 'fieldnotes', title: 'Fieldnotes', category: categories[0], type: 'Web application', concept: true,
    image: fieldnotes, alt: 'Green project dashboard mockup with summary cards and a line chart',
    description: 'A dashboard concept for organizing project notes and seeing progress at a glance.',
    brief: 'Give a small creative team one place to review project activity and capture decisions.',
    approach: 'Build the interface around readable summaries, reusable components, and keyboard-friendly interactions.',
    deliverables: ['Dashboard prototype', 'Component library', 'Responsive layouts'],
  },
  {
    slug: 'common-ground', title: 'Common Ground', category: categories[1], type: 'Marketing creatives', concept: true,
    image: commonGround, alt: 'Yellow and cream Common Ground campaign mockups',
    description: 'A coordinated set of campaign assets for a concept community brand.',
    brief: 'Make one visual direction work across formats with very different proportions.',
    approach: 'Repeat a clear type hierarchy and a small set of graphic elements across the asset family.',
    deliverables: ['Campaign artwork', 'Social layouts', 'Print mockup'],
  },
  {
    slug: 'frame-by-frame', title: 'Frame by Frame', category: categories[1], type: 'Photobooth mockups', concept: true,
    image: frameByFrame, alt: 'Two illustrated pink and plum photobooth strip layouts',
    description: 'A pair of photobooth strip templates designed around different event moods.',
    brief: 'Design keepsakes with space for event details and enough room for each photo to breathe.',
    approach: 'Keep the photo grid consistent and use palette and typography to distinguish each version.',
    deliverables: ['Photo strip templates', 'Print mockups', 'Color variants'],
  },
  {
    slug: 'sunday-send', title: 'Sunday Send', category: categories[2], type: 'Klaviyo email campaign', concept: true,
    image: sundaySend, alt: 'Sunday Send email concept shown in a mobile mockup',
    description: 'A mobile-first Klaviyo campaign concept for a weekend editorial newsletter.',
    brief: 'Create a repeatable email that accommodates changing imagery, copy, and calls to action.',
    approach: 'Use a single-column layout, concise sections, and a prominent call to action that holds up on narrow screens.',
    deliverables: ['Email design', 'Reusable modules', 'Mobile layout'],
  },
]
