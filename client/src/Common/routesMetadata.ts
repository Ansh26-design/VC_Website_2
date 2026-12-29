import { CSUITE_ROLES } from './csuiteRoles';

export interface RouteMeta {
  path: string;
  title: string;
  description: string;
  keywords: string;
  image?: string;
  schema?: object;
}

export const ROUTES_METADATA: Record<string, RouteMeta> = {
  '/': {
    path: '/',
    title: 'VisCommerce | Interactive 3D Commerce & Digital Twins for Lighting Manufacturers',
    description:
      'Spaces365 by VisCommerce empowers lighting manufacturers to win bids before RFP close, cut mock-up waste, simulate photoreal IES lighting, provide interactive photorealistic walkthroughs (3D Gaussian Splats), and accelerate B2B specification approvals.',
    keywords:
      '3D commerce for lighting, luminaire digital twin, lighting manufacturer software, Spaces365, VisCommerce, photometric simulation, AGi32 Radiance Revit lighting twin, 3D Gaussian splatting, interactive photorealistic walkthrough, B2B lighting sales',
    image:
      'https://d3t7cnf9sa42u5.cloudfront.net/websiteAssets/website_social_media/VisCommerce_social_preview.png',
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Organization',
          '@id': 'https://viscommerce.com/#organization',
          name: 'VisCommerce',
          url: 'https://viscommerce.com',
          logo: 'https://d3t7cnf9sa42u5.cloudfront.net/VC_Website_lighting/websiteAssets/NavAssets/logo.svg',
          description:
            'Enterprise 3D Commerce and digital twin platform for lighting manufacturers.',
          founder: {
            '@type': 'Person',
            name: 'Ramakrishna Tumuluri',
            sameAs: 'https://www.linkedin.com/in/ramakrishna-tumuluri',
          },
          sameAs: ['https://www.linkedin.com/in/ramakrishna-tumuluri'],
          knowsAbout: [
            '3D Commerce',
            'Digital Twins',
            'Lighting Photometry',
            '3D Gaussian Splatting',
            'Interactive Photorealistic Walkthroughs',
            'IES Photometric Simulation',
            'Revit and AGi32 Compliance',
            'Radiance Lighting Calculation',
            'AI 3D Reconstruction',
          ],
          contactPoint: {
            '@type': 'ContactPoint',
            contactType: 'sales',
            url: 'https://viscommerce.com/book-demo',
          },
        },
        {
          '@type': 'WebSite',
          '@id': 'https://viscommerce.com/#website',
          url: 'https://viscommerce.com',
          name: 'VisCommerce',
          description:
            'Interactive 3D Commerce & Digital Twins for Lighting Manufacturers',
          publisher: {
            '@id': 'https://viscommerce.com/#organization',
          },
        },
        {
          '@type': 'SoftwareApplication',
          '@id': 'https://viscommerce.com/#spaces365',
          name: 'Spaces365',
          applicationCategory: 'BusinessApplication, DesignApplication',
          operatingSystem: 'Web, WebGPU, iOS AR, Windows, macOS',
          offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'USD',
            description:
              'Enterprise pricing calibrated to catalog SKU footprint, modular variant multipliers, and geometry complexity',
          },
          description:
            'Enterprise 3D commerce and digital twin platform enabling lighting manufacturers to simulate photoreal IES lighting, CCT controls, 3D Gaussian Splatting interactive walkthroughs, Collaborate3D multi-user sessions, and Revit/AGi32/Radiance compliance.',
          featureList: [
            'Space (CAD Grade & CAD Free: Reconstructed from pictures (AI))',
            'Catalog3D (High-fidelity 3D Luminaire Twins with IES & CCT Support)',
            'Design (Drag & Drop 3D Lighting Layout & Real-time Controls)',
            'Collaborate3D (Multi-stakeholder Consensus & Real-time Workflows)',
            'Photometry (Radiance calculations from your IES data, checkable in AGi32)',
            'Approvals (Interactive Photorealistic Walkthroughs & GPU Cloud Renders)',
          ],
        },
        {
          '@type': 'FAQPage',
          '@id': 'https://viscommerce.com/#faq',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'Which file formats do you support?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'IFC from Revit/BIM, IES photometric files (LM-63), product photos (JPG/PNG/WEBP/HEIC), and GLB catalog assets. You can also export AGi32 packages (ZIP) and bring results back as DXF. Upload exported IFC from Revit (File → Export → IFC).'
              }
            },
            {
              '@type': 'Question',
              name: 'What is the turnaround time?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Radiance lighting calculations typically finish in minutes. Photo-to-space reconstruction and interactive photorealistic walkthrough renders can take up to a day or two. IFC conversion runs asynchronously in the background; exact timing depends on model size.'
              }
            },
            {
              '@type': 'Question',
              name: 'How accurate are the photometrics?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Illuminance is calculated from IES data with LBNL Radiance against DOE/IES-style targets (GO / CONDITIONAL / NO-GO). You can also validate the same scene in AGi32 and compare results side by side.'
              }
            },
            {
              '@type': 'Question',
              name: 'Web or native?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Spaces365 runs in the browser on WebGPU (Chrome/Firefox on PC, laptop, or tablet). Collaborate and share rooms online without installing a desktop app. Photorealistic image, video, and interactive photorealistic walkthroughs are available from the same scene.'
              }
            },
            {
              '@type': 'Question',
              name: 'How much does it cost?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'The Founding Pilot is $9,500 for 25 SKUs, 1 project and 30 days. It is credited in full to roll-out when you sign within 90 days of the read-out. Roll-out is priced by SKUs and spaces. See the Pricing page.'
              }
            },
            {
              '@type': 'Question',
              name: 'How is my data secured?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Your catalogs and scenes stay private to your account. Sign-in uses Keycloak SSO (Google federation optional), with role-based access for designers, analysts, sales agents, and clients. Uploads for photo reconstruction are used only to rebuild that space.'
              }
            },
            {
              '@type': 'Question',
              name: 'Is it accurate?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Light is calculated from IES data using Radiance, with optional AGi32 as an independent oracle check. Method, GO/NO-GO criteria, and heat-map overlays are available in Photometry.'
              }
            },
            {
              '@type': 'Question',
              name: 'Who owns our data?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'You do. Scenes, catalogs, and CAD imports remain under your account. Export in open formats (including IFC) and request deletion when needed.'
              }
            },
            {
              '@type': 'Question',
              name: 'How long to start?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'You can open a catalog template or start a guest session immediately. Full pilot onboarding (catalog + SSO) is confirmed at kickoff — typically days from catalog share.'
              }
            },
            {
              '@type': 'Question',
              name: 'What does it cost for enterprise?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Plans scale by catalog SKUs, spaces, and seats. Ask for current pilot and Growth/Enterprise options.'
              }
            },
            {
              '@type': 'Question',
              name: 'Does it work for agents and distributors?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. Sales-agent roles can design and present in shared rooms; invite collaborators by email and move from the showroom into checkout when ready.'
              }
            }
          ]
        }
      ],
    },
  },
  '/spaces365-platform': {
    path: '/spaces365-platform',
    title: 'Spaces365 Platform | 3D Digital Twin Platform for Lighting | VisCommerce',
    description:
      'An end-to-end 3DCommerce platform for lighting manufacturers. Transform 2D photos, CAD & BIM into interactive 3D digital twins with real-time photometry and multi-user collaboration.',
    keywords:
      'Spaces365 platform, 3D commerce platform, luminaire digital twin, IES photometric simulation, real-time lighting controls, BIM Revit 3D twin, photo to 3D reconstruction, VisCommerce',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: 'Spaces365 Platform',
      applicationCategory: 'DesignApplication',
      operatingSystem: 'Web, iOS, Windows, macOS',
      description:
        'Transform 2D photos, CAD & BIM into interactive 3D digital twins with real-time photometry and multi-user collaboration.',
      url: 'https://viscommerce.com/spaces365-platform',
      publisher: {
        '@type': 'Organization',
        name: 'VisCommerce',
        url: 'https://viscommerce.com',
      },
    },
  },
  '/solutions-use-cases': {
    path: '/solutions-use-cases',
    title: 'Solutions & Use Cases | Commercial, Residential, Retrofit & Luminaires | VisCommerce',
    description:
      'Turn every spec sheet into a closed deal faster. Interactive 3D twins for commercial new builds, renovations, residential showhomes, retrofits, and multi-category luminaires.',
    keywords:
      'lighting solutions, commercial lighting visualization, residential lighting 3D, retrofit workflow lighting, luminaire gallery, architectural lighting 3D, spec sheet to closed deal, VisCommerce',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Spaces365 Solutions & Use Cases',
      description:
        'Interactive 3D twins for commercial new builds, renovations, residential showhomes, retrofits, and multi-category luminaires.',
      url: 'https://viscommerce.com/solutions-use-cases',
    },
  },
  '/c-suite': {
    path: '/c-suite',
    title: 'C-Suite ROI Blueprint | Shorten Sales Cycles & Maximize Margins | VisCommerce',
    description:
      'Executive guide for CEOs, CROs, CFOs, CMOs, and CIOs to shorten sales cycles through shared consensus, reduce physical mock-up waste, defend pricing power, and scale digital showrooms.',
    keywords:
      'lighting C-suite ROI, lighting manufacturer margins, sales cycle compression, mock-up cost reduction, digital twin ROI, lighting spec win rate, VisCommerce',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: 'C-Suite ROI Blueprint: Shorten Sales Cycles & Maximize Margins in Lighting',
      description:
        'Executive guide for CEOs, CROs, CFOs, CMOs, and CIOs to shorten sales cycles through shared consensus and reduce physical mock-up waste.',
      author: {
        '@type': 'Organization',
        name: 'VisCommerce',
      },
      publisher: {
        '@type': 'Organization',
        name: 'VisCommerce',
        url: 'https://viscommerce.com',
      },
      url: 'https://viscommerce.com/c-suite',
    },
  },
  '/hd-render': {
    path: '/hd-render',
    title: 'HD Render & Multi-Scene Simulation | Interactive Photorealistic Walkthrough & Photometry | VisCommerce',
    description:
      'Photorealistic HD renders, interactive photorealistic walkthroughs (3D Gaussian Splatting), multi-scene lighting simulations, and product-in-context videos for faster design sign-offs and reduced mockup costs.',
    keywords:
      'HD lighting renders, interactive photorealistic walkthrough, 3D Gaussian splatting, photometric rendering, multi-scene lighting simulation, luminaire 3D render, ray tracing lighting, VisCommerce',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'HD Renders & Photometry Simulation',
      description:
        'Photorealistic HD renders, interactive photorealistic walkthroughs (3D Gaussian Splatting), multi-scene lighting simulations, product-in-context showcases, and HD image & video galleries.',
      url: 'https://viscommerce.com/hd-render',
    },
  },
  '/pricing': {
    path: '/pricing',
    title: 'Pricing | Priced to Your Catalog. Proven Before You Scale | Spaces365 | VisCommerce',
    description:
      'Spaces365 turns your lighting catalog into approved, specifiable lit spaces. See how investment is built, four stages from Founding Pilot to Global Enterprise, and 100% Founding Pilot credit.',
    keywords:
      'Spaces365 pricing, lighting catalog digitization pricing, Founding Pilot credit, Proof Twin, SKU band pricing, enterprise lighting SaaS, VisCommerce',
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          name: 'Spaces365 Enterprise Catalog Digitization & Pricing',
          description:
            'Priced to your catalog across four clear stages from Founding Pilot ($9,500, 25 SKUs, 1 project, 30 days, 100% credited to roll-out) to Global Enterprise (1,000+ SKUs).',
          url: 'https://viscommerce.com/pricing',
          provider: {
            '@type': 'Organization',
            name: 'VisCommerce',
            url: 'https://viscommerce.com',
          },
        },
        {
          '@type': 'FAQPage',
          '@id': 'https://viscommerce.com/pricing#faq',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'Will this win us more specifications and bids?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'The pilot is designed to answer this with your own data. We agree outcome KPIs with your sponsor before kickoff, then report against them at the readout.'
              }
            },
            {
              '@type': 'Question',
              name: 'What will it cost, when, and are there surprises?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'The Founding Pilot is $9,500: 25 SKUs, 1 project, 30 days. After that, investment is a one-time catalog build, an annual platform fee and optional render packs. Project cost and subscription are shown separately, the pilot fee is credited in full to roll-out when you sign within 90 days of the readout, and founding customers receive a written price lock.'
              }
            },
            {
              '@type': 'Question',
              name: 'Will reps and agents actually use it?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Approvers and viewers are priced low or free, so agents and reps can join without a licence debate. Shared rooms let a designer and a specifier review the same lit space together.'
              }
            },
            {
              '@type': 'Question',
              name: 'Does it fit our site, brand and assets?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Spaces365 embeds in your existing web experience and you own 100% of your twins. Your catalog, your brand, your data.'
              }
            },
            {
              '@type': 'Question',
              name: 'Is a young vendor safe, and what about lock-in?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Single sign-on, data privacy controls and IFC export are standard, and exit terms are written into the agreement. Your twins stay portable.'
              }
            },
            {
              '@type': 'Question',
              name: 'What about contract, timeline and support?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'A mutual NDA comes first. The pilot runs on a fixed timeline with a defined conversion window, and support is scoped into each stage.'
              }
            }
          ]
        }
      ],
    },
  },
  '/executive-brief': {
    path: '/executive-brief',
    title: 'Executive Brief | Sell the light, not the spec sheet | Spaces365 | VisCommerce',
    description:
      'How lighting companies help home builders show buyers their lighting before it is installed: win more specs, get faster approvals and cut sample & mockup costs. Led by residential new construction, then commercial retrofit and street & outdoor lighting.',
    keywords:
      'VisCommerce executive brief, residential new construction lighting, home builder lighting, design center lighting upgrades, commercial retrofit lighting, street and outdoor lighting, Spaces365, lighting digital twin, Radiance, AGi32',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Sell the light, not the spec sheet',
      description:
        'How lighting companies help home builders show buyers their lighting before it is installed: win more specs, get faster approvals and cut sample & mockup costs. Led by residential new construction, then commercial retrofit and street & outdoor lighting.',
      author: {
        '@type': 'Organization',
        name: 'VisCommerce',
      },
      publisher: {
        '@type': 'Organization',
        name: 'VisCommerce',
        url: 'https://viscommerce.com',
      },
      url: 'https://viscommerce.com/executive-brief',
    },
  },
  '/demos': {
    path: '/demos',
    title: 'Interactive 3D Demos | Web, AR & Native Lighting Visualization | VisCommerce',
    description:
      'Test-drive interactive 3D lighting layouts and luminaire controls in real time across WebGL, iOS AR, and Native desktop applications.',
    keywords:
      '3D lighting demo, interactive webGL lighting, AR luminaire placement, real-time lighting customizer, Spaces365 live demo, VisCommerce',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: 'Spaces365 Interactive Demos',
      applicationCategory: 'MultimediaApplication',
      operatingSystem: 'WebGL, iOS, Windows, macOS',
      url: 'https://viscommerce.com/demos',
    },
  },
  '/team': {
    path: '/team',
    title: 'Leadership & Engineering Team | About VisCommerce | VisCommerce',
    description:
      'Meet the multidisciplinary team of 3D commerce pioneers, enterprise technology engineers, and lighting industry strategists at VisCommerce.',
    keywords:
      'VisCommerce team, Ramakrishna Tumuluri, 3D commerce leadership, lighting software engineers, enterprise 3D technology, about VisCommerce',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      name: 'About VisCommerce Team',
      description:
        'Leadership, 3D commerce technology, and vision behind VisCommerce.',
      url: 'https://viscommerce.com/team',
    },
  },
  '/book-demo': {
    path: '/book-demo',
    title: 'Book a 30-min demo | Spaces365 | VisCommerce',
    description:
      'Book a 30-min demo: see a fixture like yours lit in a real space, and leave with a written pilot scope. Pick a weekday time in your own time zone.',
    keywords:
      'book a 30-min demo, Spaces365 demo, luminaire digital twin demo, Founding Pilot, VisCommerce',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      name: 'Book a 30-min demo',
      description:
        'Book a 30-min demo: a fixture like yours lit in a real space, and a written pilot scope.',
      url: 'https://viscommerce.com/book-demo',
    },
  },
};

// One route per C-Suite role (/c-suite/cro … /c-suite/cmo): same page, that tab
// pre-selected, with its own title, description and OG image for link previews.
for (const role of CSUITE_ROLES) {
  const path = `/c-suite/${role.id}`;
  ROUTES_METADATA[path] = {
    path,
    title: `For ${role.label}s: ${role.line} | VisCommerce`,
    description: `${role.line} ${role.bullets[0]}`,
    keywords: `Spaces365 for ${role.label}s, lighting manufacturer ${role.label}, luminaire digital twin, VisCommerce`,
    image: role.ogImage,
    schema: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: `Spaces365 for ${role.label}s`,
      description: role.line,
      url: `https://viscommerce.com${path}`,
    },
  };
}
