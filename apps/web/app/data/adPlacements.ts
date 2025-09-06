import { AdPlacementInfo, AdPlacement } from '../types/advertising';

export const adPlacements: AdPlacementInfo[] = [
  // Homepage placements
  {
    placement: AdPlacement.HOMEPAGE_HERO,
    name: 'Homepage Hero Banner',
    description: 'Large banner at the top of the homepage - highest visibility',
    dimensions: { width: 1200, height: 400 },
    pricing: { min: 500, max: 2000, currency: 'USD' },
    estimatedReach: { daily: 10000, monthly: 300000 },
    features: ['Premium placement', 'High visibility', 'Mobile responsive', 'Analytics included'],
    restrictions: ['Real estate related only', 'Professional content required']
  },
  {
    placement: AdPlacement.HOMEPAGE_SIDEBAR,
    name: 'Homepage Sidebar',
    description: 'Right sidebar on homepage - consistent visibility',
    dimensions: { width: 300, height: 250 },
    pricing: { min: 200, max: 800, currency: 'USD' },
    estimatedReach: { daily: 8000, monthly: 240000 },
    features: ['Consistent visibility', 'Multiple ad slots', 'Targeted placement'],
    restrictions: ['Non-intrusive design', 'Real estate related preferred']
  },
  {
    placement: AdPlacement.HOMEPAGE_FEED,
    name: 'Homepage Feed (Sponsored)',
    description: 'Native ads within the main content feed',
    dimensions: { width: 600, height: 300 },
    pricing: { min: 300, max: 1200, currency: 'USD' },
    estimatedReach: { daily: 12000, monthly: 360000 },
    features: ['Native integration', 'High engagement', 'Mobile optimized'],
    restrictions: ['Must blend with content', 'Clear sponsorship disclosure']
  },
  {
    placement: AdPlacement.HOMEPAGE_BOTTOM,
    name: 'Homepage Bottom Banner',
    description: 'Banner at the bottom of the homepage',
    dimensions: { width: 1200, height: 200 },
    pricing: { min: 150, max: 600, currency: 'USD' },
    estimatedReach: { daily: 6000, monthly: 180000 },
    features: ['Affordable option', 'Good visibility', 'Mobile friendly'],
    restrictions: ['Non-intrusive', 'Professional appearance']
  },

  // Property pages
  {
    placement: AdPlacement.PROPERTY_DETAIL,
    name: 'Property Detail Page',
    description: 'Ads on individual property listing pages',
    dimensions: { width: 300, height: 250 },
    pricing: { min: 100, max: 400, currency: 'USD' },
    estimatedReach: { daily: 5000, monthly: 150000 },
    features: ['High-intent audience', 'Property-related context', 'Multiple placements'],
    restrictions: ['Real estate related only', 'Competitor restrictions apply']
  },
  {
    placement: AdPlacement.PROPERTY_SEARCH,
    name: 'Property Search Results',
    description: 'Ads within property search results',
    dimensions: { width: 600, height: 200 },
    pricing: { min: 200, max: 800, currency: 'USD' },
    estimatedReach: { daily: 8000, monthly: 240000 },
    features: ['Search-intent targeting', 'High conversion potential', 'Multiple ad slots'],
    restrictions: ['Real estate related only', 'Location-based targeting available']
  },

  // Agent pages
  {
    placement: AdPlacement.AGENT_PROFILE,
    name: 'Agent Profile Page',
    description: 'Ads on individual agent profile pages',
    dimensions: { width: 300, height: 250 },
    pricing: { min: 80, max: 300, currency: 'USD' },
    estimatedReach: { daily: 3000, monthly: 90000 },
    features: ['Professional audience', 'Agent-related context', 'Local targeting'],
    restrictions: ['Real estate related only', 'Professional content required']
  },
  {
    placement: AdPlacement.AGENT_LISTING,
    name: 'Agent Directory',
    description: 'Ads within the agent directory/listing pages',
    dimensions: { width: 600, height: 200 },
    pricing: { min: 150, max: 600, currency: 'USD' },
    estimatedReach: { daily: 4000, monthly: 120000 },
    features: ['Agent-focused audience', 'Directory integration', 'Local targeting'],
    restrictions: ['Real estate related only', 'Professional appearance required']
  },

  // News pages
  {
    placement: AdPlacement.NEWS_ARTICLE,
    name: 'News Article Page',
    description: 'Ads on real estate news article pages',
    dimensions: { width: 300, height: 250 },
    pricing: { min: 120, max: 500, currency: 'USD' },
    estimatedReach: { daily: 4000, monthly: 120000 },
    features: ['Engaged audience', 'Content-relevant context', 'Multiple placements'],
    restrictions: ['Real estate related preferred', 'Professional content only']
  },

  // Mobile placements
  {
    placement: AdPlacement.MOBILE_BANNER,
    name: 'Mobile Banner',
    description: 'Banner ads optimized for mobile devices',
    dimensions: { width: 320, height: 50 },
    pricing: { min: 100, max: 400, currency: 'USD' },
    estimatedReach: { daily: 15000, monthly: 450000 },
    features: ['Mobile optimized', 'High reach', 'Touch-friendly', 'Fast loading'],
    restrictions: ['Mobile-first design', 'Lightweight content', 'Fast loading required']
  },
  {
    placement: AdPlacement.MOBILE_INTERSTITIAL,
    name: 'Mobile Interstitial',
    description: 'Full-screen ads between app screens',
    dimensions: { width: 320, height: 568 },
    pricing: { min: 200, max: 800, currency: 'USD' },
    estimatedReach: { daily: 10000, monthly: 300000 },
    features: ['Full-screen impact', 'High engagement', 'Skippable after 5 seconds'],
    restrictions: ['Non-intrusive timing', 'Clear skip option', 'Fast loading required']
  },

  // Video placements
  {
    placement: AdPlacement.VIDEO_PRE_ROLL,
    name: 'Video Pre-Roll',
    description: 'Video ads before property videos',
    dimensions: { width: 1280, height: 720 },
    pricing: { min: 300, max: 1200, currency: 'USD' },
    estimatedReach: { daily: 5000, monthly: 150000 },
    features: ['High engagement', 'Video format', 'Skippable after 5 seconds'],
    restrictions: ['Professional video quality', 'Real estate related only', 'Clear skip option']
  },
  {
    placement: AdPlacement.VIDEO_MID_ROLL,
    name: 'Video Mid-Roll',
    description: 'Video ads in the middle of property videos',
    dimensions: { width: 1280, height: 720 },
    pricing: { min: 400, max: 1500, currency: 'USD' },
    estimatedReach: { daily: 3000, monthly: 90000 },
    features: ['Captive audience', 'High completion rate', 'Video format'],
    restrictions: ['Professional video quality', 'Real estate related only', 'Appropriate timing']
  },

  // Email placements
  {
    placement: AdPlacement.EMAIL_HEADER,
    name: 'Email Header',
    description: 'Banner ads in email newsletters',
    dimensions: { width: 600, height: 100 },
    pricing: { min: 200, max: 800, currency: 'USD' },
    estimatedReach: { daily: 2000, monthly: 60000 },
    features: ['Email integration', 'High open rates', 'Professional audience'],
    restrictions: ['Email-safe design', 'Real estate related only', 'Professional content']
  },
  {
    placement: AdPlacement.EMAIL_FOOTER,
    name: 'Email Footer',
    description: 'Banner ads in email footers',
    dimensions: { width: 600, height: 80 },
    pricing: { min: 100, max: 400, currency: 'USD' },
    estimatedReach: { daily: 2000, monthly: 60000 },
    features: ['Email integration', 'Consistent visibility', 'Professional audience'],
    restrictions: ['Email-safe design', 'Non-intrusive', 'Professional content']
  }
];

export const getAdPlacement = (placement: AdPlacement): AdPlacementInfo | undefined => {
  return adPlacements.find(p => p.placement === placement);
};

export const getPlacementsByCategory = (category: string) => {
  const categories = {
    homepage: [
      AdPlacement.HOMEPAGE_HERO,
      AdPlacement.HOMEPAGE_SIDEBAR,
      AdPlacement.HOMEPAGE_FEED,
      AdPlacement.HOMEPAGE_BOTTOM
    ],
    property: [
      AdPlacement.PROPERTY_DETAIL,
      AdPlacement.PROPERTY_LISTING,
      AdPlacement.PROPERTY_SEARCH
    ],
    agent: [
      AdPlacement.AGENT_PROFILE,
      AdPlacement.AGENT_LISTING
    ],
    news: [
      AdPlacement.NEWS_ARTICLE,
      AdPlacement.NEWS_LISTING
    ],
    mobile: [
      AdPlacement.MOBILE_BANNER,
      AdPlacement.MOBILE_INTERSTITIAL
    ],
    video: [
      AdPlacement.VIDEO_PRE_ROLL,
      AdPlacement.VIDEO_MID_ROLL,
      AdPlacement.VIDEO_POST_ROLL
    ],
    email: [
      AdPlacement.EMAIL_HEADER,
      AdPlacement.EMAIL_FOOTER,
      AdPlacement.EMAIL_SIDEBAR
    ]
  };

  const placementIds = categories[category as keyof typeof categories] || [];
  return adPlacements.filter(p => placementIds.includes(p.placement));
};
