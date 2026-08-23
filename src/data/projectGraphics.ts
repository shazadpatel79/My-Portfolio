// Dedicated high-resolution SVG artwork generator for portfolio case studies and creative gallery
// These SVG Data URIs guarantee 100% offline reliability, zero external network dependencies, and retina crispness.

const encodeSvg = (svgString: string): string => {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgString.trim())}`;
};

export const PROJECT_GRAPHICS = {
  // 1. Kayani Bakery Pune
  kayaniThumbnail: encodeSvg(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 750" width="100%" height="100%">
      <defs>
        <linearGradient id="bg-kayani" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#1F1813" />
          <stop offset="50%" stop-color="#2D221A" />
          <stop offset="100%" stop-color="#15100C" />
        </linearGradient>
        <radialGradient id="gold-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#D4AF37" stop-opacity="0.25" />
          <stop offset="100%" stop-color="#D4AF37" stop-opacity="0" />
        </radialGradient>
        <linearGradient id="gold-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#F9E29C" />
          <stop offset="50%" stop-color="#D4AF37" />
          <stop offset="100%" stop-color="#996515" />
        </linearGradient>
      </defs>
      <rect width="1200" height="750" fill="url(#bg-kayani)" />
      <circle cx="600" cy="375" r="350" fill="url(#gold-glow)" />
      
      <!-- Vintage Border Frame -->
      <rect x="40" y="40" width="1120" height="670" rx="20" fill="none" stroke="url(#gold-grad)" stroke-width="2" stroke-dasharray="8 6" opacity="0.6" />
      <rect x="55" y="55" width="1090" height="640" rx="14" fill="none" stroke="#D4AF37" stroke-width="1" opacity="0.3" />
      
      <!-- Heritage Seal Badge -->
      <g transform="translate(600, 230)">
        <circle cx="0" cy="0" r="70" fill="#201712" stroke="url(#gold-grad)" stroke-width="3" />
        <circle cx="0" cy="0" r="60" fill="none" stroke="#D4AF37" stroke-width="1" stroke-dasharray="4 4" opacity="0.8" />
        <path d="M-25,-10 L0,-35 L25,-10 L15,25 L-15,25 Z" fill="url(#gold-grad)" opacity="0.9" />
        <text x="0" y="8" font-family="Georgia, serif" font-size="28" font-weight="bold" fill="#15100C" text-anchor="middle">KB</text>
        <text x="0" y="95" font-family="'Courier New', monospace" font-size="14" font-weight="bold" fill="#D4AF37" letter-spacing="4" text-anchor="middle">EST. 1955 • PUNE</text>
      </g>

      <!-- Typography -->
      <text x="600" y="390" font-family="Georgia, serif" font-size="44" font-weight="bold" fill="#FBF7EE" text-anchor="middle" letter-spacing="2">
        KAYANI BAKERY PUNE
      </text>
      <text x="600" y="440" font-family="Georgia, serif" font-size="22" font-style="italic" fill="#D4AF37" text-anchor="middle">
        Heritage Brand Strategy &amp; Shrewsbury Biscuit Packaging Revitalization
      </text>
      
      <!-- Badges -->
      <g transform="translate(600, 520)">
        <rect x="-240" y="0" width="150" height="36" rx="18" fill="#D4AF37" fill-opacity="0.15" stroke="#D4AF37" stroke-width="1" />
        <text x="-165" y="23" font-family="monospace" font-size="12" font-weight="bold" fill="#F9E29C" text-anchor="middle">HERITAGE PR</text>

        <rect x="-75" y="0" width="150" height="36" rx="18" fill="#D4AF37" fill-opacity="0.15" stroke="#D4AF37" stroke-width="1" />
        <text x="0" y="23" font-family="monospace" font-size="12" font-weight="bold" fill="#F9E29C" text-anchor="middle">PACKAGING</text>

        <rect x="90" y="0" width="150" height="36" rx="18" fill="#D4AF37" fill-opacity="0.15" stroke="#D4AF37" stroke-width="1" />
        <text x="165" y="23" font-family="monospace" font-size="12" font-weight="bold" fill="#F9E29C" text-anchor="middle">STORYTELLING</text>
      </g>
    </svg>
  `),

  // 2. Amul Topical Moment Marketing
  amulThumbnail: encodeSvg(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 750" width="100%" height="100%">
      <defs>
        <linearGradient id="bg-amul" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#0A1838" />
          <stop offset="50%" stop-color="#102E6B" />
          <stop offset="100%" stop-color="#060E24" />
        </linearGradient>
        <linearGradient id="butter-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#FFF385" />
          <stop offset="100%" stop-color="#FFC800" />
        </linearGradient>
      </defs>
      <rect width="1200" height="750" fill="url(#bg-amul)" />
      
      <!-- Polka Dots Background pattern -->
      <g fill="#FFF" opacity="0.05">
        <circle cx="100" cy="100" r="15" /><circle cx="300" cy="100" r="15" /><circle cx="500" cy="100" r="15" />
        <circle cx="700" cy="100" r="15" /><circle cx="900" cy="100" r="15" /><circle cx="1100" cy="100" r="15" />
        <circle cx="200" cy="250" r="15" /><circle cx="400" cy="250" r="15" /><circle cx="600" cy="250" r="15" />
        <circle cx="800" cy="250" r="15" /><circle cx="1000" cy="250" r="15" />
        <circle cx="100" cy="400" r="15" /><circle cx="300" cy="400" r="15" /><circle cx="500" cy="400" r="15" />
        <circle cx="700" cy="400" r="15" /><circle cx="900" cy="400" r="15" /><circle cx="1100" cy="400" r="15" />
      </g>

      <!-- Center Topical Headline Poster Card -->
      <rect x="250" y="90" width="700" height="560" rx="24" fill="#0D1F47" stroke="#FFC800" stroke-width="2" />
      
      <rect x="250" y="90" width="700" height="70" rx="24" fill="#FFC800" />
      <text x="600" y="138" font-family="'Arial Black', sans-serif" font-size="28" font-weight="900" fill="#0A1838" text-anchor="middle" letter-spacing="3">
        AMUL TOPICAL STRATEGY
      </text>

      <!-- Butter Mascot / Star Icon -->
      <g transform="translate(600, 260)">
        <circle cx="0" cy="0" r="65" fill="#14316D" stroke="#FFF" stroke-width="3" />
        <path d="M-25,15 Q0,-35 25,15 Q0,0 -25,15 Z" fill="url(#butter-grad)" />
        <circle cx="-10" cy="-5" r="4" fill="#0A1838" />
        <circle cx="10" cy="-5" r="4" fill="#0A1838" />
        <path d="M-8,10 Q0,18 8,10" stroke="#0A1838" stroke-width="2" fill="none" />
      </g>

      <text x="600" y="390" font-family="'Arial Black', Impact, sans-serif" font-size="38" font-weight="bold" fill="#FFF" text-anchor="middle">
        MOMENT MARKETING PLAYBOOK
      </text>
      <text x="600" y="435" font-family="sans-serif" font-size="20" fill="#FFC800" text-anchor="middle" font-weight="600">
        "Utterly Butterly Topical: Rapid Social Listening &amp; Cultural Commentary"
      </text>
      
      <g transform="translate(600, 520)">
        <rect x="-220" y="0" width="130" height="34" rx="17" fill="#FFC800" fill-opacity="0.2" stroke="#FFC800" stroke-width="1" />
        <text x="-155" y="22" font-family="monospace" font-size="11" font-weight="bold" fill="#FFF385" text-anchor="middle">REAL-TIME PR</text>

        <rect x="-65" y="0" width="130" height="34" rx="17" fill="#FFC800" fill-opacity="0.2" stroke="#FFC800" stroke-width="1" />
        <text x="0" y="22" font-family="monospace" font-size="11" font-weight="bold" fill="#FFF385" text-anchor="middle">VIRAL HOOKS</text>

        <rect x="90" y="0" width="130" height="34" rx="17" fill="#FFC800" fill-opacity="0.2" stroke="#FFC800" stroke-width="1" />
        <text x="155" y="22" font-family="monospace" font-size="11" font-weight="bold" fill="#FFF385" text-anchor="middle">TWITTER/X</text>
      </g>
    </svg>
  `),

  // 3. Meesho Tier 2/3 Regional Growth
  meeshoThumbnail: encodeSvg(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 750" width="100%" height="100%">
      <defs>
        <linearGradient id="bg-meesho" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#26081A" />
          <stop offset="50%" stop-color="#3F0E2C" />
          <stop offset="100%" stop-color="#1A0412" />
        </linearGradient>
        <linearGradient id="meesho-pink" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#F472B6" />
          <stop offset="100%" stop-color="#DB2777" />
        </linearGradient>
      </defs>
      <rect width="1200" height="750" fill="url(#bg-meesho)" />

      <!-- Center Creator & Shopping Bag Icon -->
      <g transform="translate(600, 230)">
        <circle cx="0" cy="0" r="70" fill="#4D1336" stroke="url(#meesho-pink)" stroke-width="3" />
        <!-- Shopping Bag -->
        <rect x="-24" y="-12" width="48" height="42" rx="6" fill="#F472B6" />
        <path d="M-12,-12 C-12,-28 12,-28 12,-12" stroke="#FFF" stroke-width="4" fill="none" />
      </g>

      <text x="600" y="390" font-family="'Helvetica Neue', sans-serif" font-size="44" font-weight="900" fill="#FFF" text-anchor="middle" letter-spacing="2">
        MEESHO REGIONAL UGC PLAYBOOK
      </text>
      <text x="600" y="440" font-family="sans-serif" font-size="20" fill="#FBCFE8" text-anchor="middle" font-weight="400">
        "Tier 2/3 Vernacular Influencers, Unboxing Trust &amp; WhatsApp Growth Funnels"
      </text>

      <g transform="translate(600, 520)">
        <rect x="-240" y="0" width="150" height="36" rx="18" fill="#DB2777" fill-opacity="0.2" stroke="#F472B6" stroke-width="1" />
        <text x="-165" y="23" font-family="monospace" font-size="12" font-weight="bold" fill="#FDF2F8" text-anchor="middle">VERNACULAR UGC</text>

        <rect x="-75" y="0" width="150" height="36" rx="18" fill="#DB2777" fill-opacity="0.2" stroke="#F472B6" stroke-width="1" />
        <text x="0" y="23" font-family="monospace" font-size="12" font-weight="bold" fill="#FDF2F8" text-anchor="middle">TIER 2/3 CAC</text>

        <rect x="90" y="0" width="150" height="36" rx="18" fill="#DB2777" fill-opacity="0.2" stroke="#F472B6" stroke-width="1" />
        <text x="165" y="23" font-family="monospace" font-size="12" font-weight="bold" fill="#FDF2F8" text-anchor="middle">E-COMMERCE</text>
      </g>
    </svg>
  `),

  // 4. LEGO India - Mindfulness
  legoThumbnail: encodeSvg(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 750" width="100%" height="100%">
      <defs>
        <linearGradient id="bg-lego" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#0E231F" />
          <stop offset="50%" stop-color="#143831" />
          <stop offset="100%" stop-color="#0B1A17" />
        </linearGradient>
        <linearGradient id="leaf-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#A7F3D0" />
          <stop offset="100%" stop-color="#10B981" />
        </linearGradient>
      </defs>
      <rect width="1200" height="750" fill="url(#bg-lego)" />

      <!-- Center Botanical Flower Geometry -->
      <g transform="translate(600, 240)">
        <circle cx="0" cy="0" r="75" fill="#0E2D27" stroke="#34D399" stroke-width="2" />
        <!-- Petals -->
        <ellipse cx="0" cy="-35" rx="14" ry="26" fill="url(#leaf-grad)" opacity="0.9" />
        <ellipse cx="0" cy="35" rx="14" ry="26" fill="url(#leaf-grad)" opacity="0.9" />
        <ellipse cx="-35" cy="0" rx="26" ry="14" fill="url(#leaf-grad)" opacity="0.9" />
        <ellipse cx="35" cy="0" rx="26" ry="14" fill="url(#leaf-grad)" opacity="0.9" />
        <circle cx="0" cy="0" r="16" fill="#F59E0B" />
      </g>

      <text x="600" y="390" font-family="'Helvetica Neue', sans-serif" font-size="44" font-weight="900" fill="#ECFDF5" text-anchor="middle" letter-spacing="3">
        LEGO BOTANICAL MINDFULNESS
      </text>
      <text x="600" y="440" font-family="Georgia, serif" font-size="22" font-style="italic" fill="#6EE7B7" text-anchor="middle">
        "Adults Welcome: Screen-Free De-Stressing &amp; Urban Wellness Campaign"
      </text>

      <g transform="translate(600, 520)">
        <rect x="-240" y="0" width="150" height="36" rx="18" fill="#10B981" fill-opacity="0.15" stroke="#34D399" stroke-width="1" />
        <text x="-165" y="23" font-family="monospace" font-size="12" font-weight="bold" fill="#A7F3D0" text-anchor="middle">WELLNESS BBA</text>

        <rect x="-75" y="0" width="150" height="36" rx="18" fill="#10B981" fill-opacity="0.15" stroke="#34D399" stroke-width="1" />
        <text x="0" y="23" font-family="monospace" font-size="12" font-weight="bold" fill="#A7F3D0" text-anchor="middle">EXPERIENTIAL</text>

        <rect x="90" y="0" width="150" height="36" rx="18" fill="#10B981" fill-opacity="0.15" stroke="#34D399" stroke-width="1" />
        <text x="165" y="23" font-family="monospace" font-size="12" font-weight="bold" fill="#A7F3D0" text-anchor="middle">COMMUNITY</text>
      </g>
    </svg>
  `),

  // 5. Nykaa Conscious Beauty / Beauty Fest
  nykaaThumbnail: encodeSvg(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 750" width="100%" height="100%">
      <defs>
        <linearGradient id="bg-nykaa" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#2D1120" />
          <stop offset="50%" stop-color="#3D192C" />
          <stop offset="100%" stop-color="#1F0B15" />
        </linearGradient>
        <linearGradient id="rose-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#FBCFE8" />
          <stop offset="100%" stop-color="#F43F5E" />
        </linearGradient>
      </defs>
      <rect width="1200" height="750" fill="url(#bg-nykaa)" />
      
      <!-- Minimalist Serum Bottle & Leaf Icon -->
      <g transform="translate(600, 230)">
        <circle cx="0" cy="0" r="65" fill="#4A1D36" stroke="url(#rose-grad)" stroke-width="2" />
        <rect x="-14" y="-20" width="28" height="45" rx="6" fill="#FFF" opacity="0.9" />
        <rect x="-8" y="-35" width="16" height="15" rx="2" fill="#F43F5E" />
        <path d="M0,0 Q18,-18 30,-5 Q18,18 0,0 Z" fill="#34D399" />
      </g>

      <text x="600" y="390" font-family="'Didot', 'Playfair Display', serif" font-size="44" font-weight="bold" fill="#FFF" text-anchor="middle" letter-spacing="3">
        NYKAA OMNICHANNEL BEAUTY FEST
      </text>
      <text x="600" y="440" font-family="sans-serif" font-size="20" fill="#FDA4AF" text-anchor="middle" font-weight="300">
        "#GlowInYourTone: AR Shade Finders, Creator Live-Streams &amp; Campus Buzz"
      </text>

      <g transform="translate(600, 520)">
        <rect x="-240" y="0" width="150" height="36" rx="18" fill="#F43F5E" fill-opacity="0.15" stroke="#FB7185" stroke-width="1" />
        <text x="-165" y="23" font-family="monospace" font-size="12" font-weight="bold" fill="#FECDD3" text-anchor="middle">AR FILTER</text>

        <rect x="-75" y="0" width="150" height="36" rx="18" fill="#F43F5E" fill-opacity="0.15" stroke="#FB7185" stroke-width="1" />
        <text x="0" y="23" font-family="monospace" font-size="12" font-weight="bold" fill="#FECDD3" text-anchor="middle">UGC CHALLENGE</text>

        <rect x="90" y="0" width="150" height="36" rx="18" fill="#F43F5E" fill-opacity="0.15" stroke="#FB7185" stroke-width="1" />
        <text x="165" y="23" font-family="monospace" font-size="12" font-weight="bold" fill="#FECDD3" text-anchor="middle">INFLUENCER</text>
      </g>
    </svg>
  `),

  // 6. Zepto Quick Commerce
  zeptoThumbnail: encodeSvg(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 750" width="100%" height="100%">
      <defs>
        <linearGradient id="bg-zepto" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#170B2C" />
          <stop offset="50%" stop-color="#28114B" />
          <stop offset="100%" stop-color="#120624" />
        </linearGradient>
        <linearGradient id="neon-bolt" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#FACC15" />
          <stop offset="100%" stop-color="#E11D48" />
        </linearGradient>
      </defs>
      <rect width="1200" height="750" fill="url(#bg-zepto)" />

      <!-- Lightning Stopwatch Icon -->
      <g transform="translate(600, 230)">
        <circle cx="0" cy="0" r="70" fill="#3B186E" stroke="#FACC15" stroke-width="3" />
        <path d="M-5,-40 L15,-40 L10,-10 L30,-10 L-20,40 L-5,5 L-25,5 Z" fill="url(#neon-bolt)" />
        <text x="0" y="85" font-family="'Arial Black', sans-serif" font-size="16" font-weight="bold" fill="#FACC15" text-anchor="middle">10-MIN EXPRESS</text>
      </g>

      <text x="600" y="390" font-family="'Impact', 'Arial Black', sans-serif" font-size="44" font-weight="900" fill="#FFFFFF" text-anchor="middle" letter-spacing="2">
        ZEPTO 10-MIN HYPERLOCAL PR
      </text>
      <text x="600" y="440" font-family="sans-serif" font-size="20" fill="#E9D5FF" text-anchor="middle" font-weight="500">
        "Contextual Push Notifications &amp; College Neighborhood Billboard Guerrilla Ads"
      </text>

      <g transform="translate(600, 520)">
        <rect x="-240" y="0" width="150" height="36" rx="18" fill="#8B5CF6" fill-opacity="0.2" stroke="#A78BFA" stroke-width="1" />
        <text x="-165" y="23" font-family="monospace" font-size="12" font-weight="bold" fill="#FDF4FF" text-anchor="middle">HYPERLOCAL</text>

        <rect x="-75" y="0" width="150" height="36" rx="18" fill="#8B5CF6" fill-opacity="0.2" stroke="#A78BFA" stroke-width="1" />
        <text x="0" y="23" font-family="monospace" font-size="12" font-weight="bold" fill="#FDF4FF" text-anchor="middle">GUERRILLA OOH</text>

        <rect x="90" y="0" width="150" height="36" rx="18" fill="#8B5CF6" fill-opacity="0.2" stroke="#A78BFA" stroke-width="1" />
        <text x="165" y="23" font-family="monospace" font-size="12" font-weight="bold" fill="#FDF4FF" text-anchor="middle">PUSH COPY</text>
      </g>
    </svg>
  `),

  // 7. Starbucks Sustainable Sipping
  starbucksThumbnail: encodeSvg(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 750" width="100%" height="100%">
      <defs>
        <linearGradient id="bg-sb" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#091A14" />
          <stop offset="50%" stop-color="#122A20" />
          <stop offset="100%" stop-color="#05100C" />
        </linearGradient>
        <linearGradient id="sb-green" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#6EE7B7" />
          <stop offset="100%" stop-color="#059669" />
        </linearGradient>
      </defs>
      <rect width="1200" height="750" fill="url(#bg-sb)" />

      <!-- Center Coffee Cup & Leaf -->
      <g transform="translate(600, 230)">
        <circle cx="0" cy="0" r="70" fill="#143429" stroke="url(#sb-green)" stroke-width="3" />
        <path d="M-22,-20 L22,-20 L16,28 L-16,28 Z" fill="#D97706" />
        <rect x="-24" y="-30" width="48" height="12" rx="6" fill="#FEF3C7" />
        <path d="M0,5 Q12,-10 20,-3 Q12,12 0,5 Z" fill="#34D399" />
      </g>

      <text x="600" y="390" font-family="'Helvetica Neue', sans-serif" font-size="44" font-weight="900" fill="#F0FDF4" text-anchor="middle" letter-spacing="2">
        STARBUCKS SUSTAINABLE SIPPING
      </text>
      <text x="600" y="440" font-family="Georgia, serif" font-size="22" font-style="italic" fill="#A7F3D0" text-anchor="middle">
        "Gamified BYO-Tumbler Loyalty &amp; Digital Tree Planting Community Rewards"
      </text>

      <g transform="translate(600, 520)">
        <rect x="-240" y="0" width="150" height="36" rx="18" fill="#059669" fill-opacity="0.2" stroke="#34D399" stroke-width="1" />
        <text x="-165" y="23" font-family="monospace" font-size="12" font-weight="bold" fill="#D1FAE5" text-anchor="middle">LOYALTY UX</text>

        <rect x="-75" y="0" width="150" height="36" rx="18" fill="#059669" fill-opacity="0.2" stroke="#34D399" stroke-width="1" />
        <text x="0" y="23" font-family="monospace" font-size="12" font-weight="bold" fill="#D1FAE5" text-anchor="middle">CSR STRATEGY</text>

        <rect x="90" y="0" width="150" height="36" rx="18" fill="#059669" fill-opacity="0.2" stroke="#34D399" stroke-width="1" />
        <text x="165" y="23" font-family="monospace" font-size="12" font-weight="bold" fill="#D1FAE5" text-anchor="middle">1ST PLACE</text>
      </g>
    </svg>
  `),

  // 8. Titan Watches Timeless Stories
  titanThumbnail: encodeSvg(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 750" width="100%" height="100%">
      <defs>
        <linearGradient id="bg-titan" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#0A1628" />
          <stop offset="50%" stop-color="#132440" />
          <stop offset="100%" stop-color="#060E1A" />
        </linearGradient>
        <linearGradient id="gold-dial" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#FDE68A" />
          <stop offset="50%" stop-color="#F59E0B" />
          <stop offset="100%" stop-color="#B45309" />
        </linearGradient>
      </defs>
      <rect width="1200" height="750" fill="url(#bg-titan)" />

      <!-- Center Watch Dial -->
      <g transform="translate(600, 230)">
        <circle cx="0" cy="0" r="70" fill="#0D1F38" stroke="url(#gold-dial)" stroke-width="3" />
        <circle cx="0" cy="0" r="60" fill="none" stroke="#60A5FA" stroke-width="1" opacity="0.4" />
        <!-- Watch Hands -->
        <line x1="0" y1="0" x2="0" y2="-35" stroke="url(#gold-dial)" stroke-width="3" stroke-linecap="round" />
        <line x1="0" y1="0" x2="25" y2="10" stroke="url(#gold-dial)" stroke-width="2" stroke-linecap="round" />
        <circle cx="0" cy="0" r="4" fill="#FDE68A" />
      </g>

      <text x="600" y="390" font-family="'Georgia', serif" font-size="44" font-weight="bold" fill="#FFFFFF" text-anchor="middle" letter-spacing="2">
        TITAN TIMELESS STORIES
      </text>
      <text x="600" y="440" font-family="sans-serif" font-size="20" fill="#93C5FD" text-anchor="middle" font-weight="300">
        "Emotional Storyboarding &amp; Milestone Gifting Ad Campaign for Gen Z"
      </text>

      <g transform="translate(600, 520)">
        <rect x="-240" y="0" width="150" height="36" rx="18" fill="#2563EB" fill-opacity="0.2" stroke="#60A5FA" stroke-width="1" />
        <text x="-165" y="23" font-family="monospace" font-size="12" font-weight="bold" fill="#DBEAFE" text-anchor="middle">STORYBOARD</text>

        <rect x="-75" y="0" width="150" height="36" rx="18" fill="#2563EB" fill-opacity="0.2" stroke="#60A5FA" stroke-width="1" />
        <text x="0" y="23" font-family="monospace" font-size="12" font-weight="bold" fill="#DBEAFE" text-anchor="middle">VIDEO SCRIPT</text>

        <rect x="90" y="0" width="150" height="36" rx="18" fill="#2563EB" fill-opacity="0.2" stroke="#60A5FA" stroke-width="1" />
        <text x="165" y="23" font-family="monospace" font-size="12" font-weight="bold" fill="#DBEAFE" text-anchor="middle">BRAND EMOTION</text>
      </g>
    </svg>
  `),

  // 9. Personal Brand GA4 Telemetry Platform
  ga4Thumbnail: encodeSvg(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 750" width="100%" height="100%">
      <defs>
        <linearGradient id="bg-ga4" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#0E1428" />
          <stop offset="50%" stop-color="#142144" />
          <stop offset="100%" stop-color="#0A0E1C" />
        </linearGradient>
        <linearGradient id="chart-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#60A5FA" />
          <stop offset="100%" stop-color="#3B82F6" />
        </linearGradient>
      </defs>
      <rect width="1200" height="750" fill="url(#bg-ga4)" />

      <!-- Center Telemetry Chart & Pulse -->
      <g transform="translate(600, 230)">
        <circle cx="0" cy="0" r="70" fill="#13234F" stroke="#3B82F6" stroke-width="3" />
        <!-- Graph line -->
        <polyline points="-35,20 -15,-10 5,15 25,-25 38,-15" fill="none" stroke="#60A5FA" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
        <circle cx="25" cy="-25" r="5" fill="#FACC15" />
      </g>

      <text x="600" y="390" font-family="'Helvetica Neue', sans-serif" font-size="44" font-weight="900" fill="#FFFFFF" text-anchor="middle" letter-spacing="2">
        GA4 TELEMETRY &amp; BRAND HUB
      </text>
      <text x="600" y="440" font-family="sans-serif" font-size="20" fill="#93C5FD" text-anchor="middle" font-weight="300">
        "Custom Event Instrumentation, Real-Time Conversion Logging &amp; UX System"
      </text>

      <g transform="translate(600, 520)">
        <rect x="-240" y="0" width="150" height="36" rx="18" fill="#3B82F6" fill-opacity="0.2" stroke="#60A5FA" stroke-width="1" />
        <text x="-165" y="23" font-family="monospace" font-size="12" font-weight="bold" fill="#EFF6FF" text-anchor="middle">GA4 ENGINE</text>

        <rect x="-75" y="0" width="150" height="36" rx="18" fill="#3B82F6" fill-opacity="0.2" stroke="#60A5FA" stroke-width="1" />
        <text x="0" y="23" font-family="monospace" font-size="12" font-weight="bold" fill="#EFF6FF" text-anchor="middle">REAL-TIME LOGS</text>

        <rect x="90" y="0" width="150" height="36" rx="18" fill="#3B82F6" fill-opacity="0.2" stroke="#60A5FA" stroke-width="1" />
        <text x="165" y="23" font-family="monospace" font-size="12" font-weight="bold" fill="#EFF6FF" text-anchor="middle">PORTFOLIO UX</text>
      </g>
    </svg>
  `),
};

// Generic Creative Visual Assets for Deep-Dive Modals & Creative Gallery
export const CREATIVE_GRAPHICS = {
  amulPoster: encodeSvg(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="100%" height="100%">
      <rect width="800" height="600" fill="#0A1838" />
      <rect x="30" y="30" width="740" height="540" rx="16" fill="#102E6B" stroke="#FFC800" stroke-width="2" />
      <text x="400" y="100" font-family="'Arial Black', sans-serif" font-size="32" font-weight="bold" fill="#FFC800" text-anchor="middle">CHANDRAYAAN-3 MOON LANDING</text>
      <text x="400" y="160" font-family="sans-serif" font-size="20" fill="#FFF" text-anchor="middle">"Chaand Par Maska: Over The Moon With Taste!"</text>
      <circle cx="400" cy="300" r="80" fill="#FFF385" opacity="0.9" />
      <text x="400" y="315" font-family="'Arial Black', sans-serif" font-size="48" font-weight="900" fill="#0A1838" text-anchor="middle">AMUL</text>
      <text x="400" y="450" font-family="monospace" font-size="16" font-weight="bold" fill="#60A5FA" text-anchor="middle">1.2M+ Impressions in 24 Hours • 94% Positive Sentiment</text>
    </svg>
  `),

  zeptoPoster: encodeSvg(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="100%" height="100%">
      <rect width="800" height="600" fill="#170B2C" />
      <rect x="30" y="30" width="740" height="540" rx="16" fill="#28114B" stroke="#FACC15" stroke-width="2" />
      <text x="400" y="100" font-family="'Impact', sans-serif" font-size="36" fill="#FACC15" text-anchor="middle">MIDNIGHT CRAVINGS? 10-MINUTES FLAT.</text>
      <text x="400" y="150" font-family="sans-serif" font-size="18" fill="#E9D5FF" text-anchor="middle">Hyperlocal Metro Station Guerrilla Print Ad</text>
      <rect x="250" y="220" width="300" height="150" rx="16" fill="#8B5CF6" />
      <text x="400" y="305" font-family="'Arial Black', sans-serif" font-size="44" font-weight="bold" fill="#FFF" text-anchor="middle">⚡ ZEPTO</text>
      <text x="400" y="450" font-family="monospace" font-size="15" fill="#FACC15" text-anchor="middle">Location: Mumbai Metro Lines 2A &amp; 7</text>
    </svg>
  `),

  cultfitReel: encodeSvg(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="100%" height="100%">
      <rect width="800" height="600" fill="#1E1408" />
      <rect x="30" y="30" width="740" height="540" rx="16" fill="#301F09" stroke="#F97316" stroke-width="2" />
      <text x="400" y="100" font-family="'Arial Black', sans-serif" font-size="32" font-weight="bold" fill="#F97316" text-anchor="middle">30-DAY STREAK CHALLENGE</text>
      <text x="400" y="150" font-family="sans-serif" font-size="18" fill="#FFEDD5" text-anchor="middle">Dynamic Gamified Story Reel for Instagram</text>
      <circle cx="400" cy="300" r="70" fill="none" stroke="#F97316" stroke-width="10" stroke-dasharray="350 440" />
      <text x="400" y="312" font-family="sans-serif" font-size="28" font-weight="bold" fill="#FFF" text-anchor="middle">DAY 28 🔥</text>
      <text x="400" y="450" font-family="monospace" font-size="15" fill="#FDBA74" text-anchor="middle">+42% Higher Story Retention Rate</text>
    </svg>
  `),

  kayaniIdentity: encodeSvg(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="100%" height="100%">
      <rect width="800" height="600" fill="#1F1813" />
      <rect x="30" y="30" width="740" height="540" rx="16" fill="#2D221A" stroke="#D4AF37" stroke-width="2" />
      <text x="400" y="100" font-family="Georgia, serif" font-size="34" font-weight="bold" fill="#F9E29C" text-anchor="middle">VINTAGE HERITAGE IDENTITY</text>
      <text x="400" y="150" font-family="Georgia, serif" font-size="18" font-style="italic" fill="#D4AF37" text-anchor="middle">Shrewsbury Packaging &amp; Monogram Seal</text>
      <circle cx="400" cy="300" r="75" fill="#1F1813" stroke="#D4AF37" stroke-width="3" />
      <text x="400" y="315" font-family="Georgia, serif" font-size="44" font-weight="bold" fill="#D4AF37" text-anchor="middle">KB</text>
      <text x="400" y="450" font-family="monospace" font-size="15" fill="#F9E29C" text-anchor="middle">Eco-Kraft Paper Packaging with Gold Leaf Foil</text>
    </svg>
  `),

  spotifyCarousel: encodeSvg(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="100%" height="100%">
      <rect width="800" height="600" fill="#081C14" />
      <rect x="30" y="30" width="740" height="540" rx="16" fill="#0E2E20" stroke="#1ED760" stroke-width="2" />
      <text x="400" y="100" font-family="'Circular', sans-serif" font-size="32" font-weight="bold" fill="#1ED760" text-anchor="middle">SPOTIFY INDIE WAVES</text>
      <text x="400" y="150" font-family="sans-serif" font-size="18" fill="#D1FAE5" text-anchor="middle">Multi-Slide Educational Carousel for Indie Artists</text>
      <g transform="translate(300, 250)">
        <rect x="0" y="0" width="40" height="80" rx="6" fill="#1ED760" />
        <rect x="60" y="-30" width="40" height="140" rx="6" fill="#1ED760" />
        <rect x="120" y="-10" width="40" height="100" rx="6" fill="#1ED760" />
        <rect x="180" y="-40" width="40" height="160" rx="6" fill="#1ED760" />
      </g>
      <text x="400" y="450" font-family="monospace" font-size="15" fill="#6EE7B7" text-anchor="middle">Tracked via Spotify Radar Campaign Engine</text>
    </svg>
  `),

  legoDeck: encodeSvg(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="100%" height="100%">
      <rect width="800" height="600" fill="#0E231F" />
      <rect x="30" y="30" width="740" height="540" rx="16" fill="#143831" stroke="#34D399" stroke-width="2" />
      <text x="400" y="100" font-family="'Helvetica Neue', sans-serif" font-size="30" font-weight="bold" fill="#ECFDF5" text-anchor="middle">LEGO BOTANICAL PITCH DECK</text>
      <text x="400" y="150" font-family="Georgia, serif" font-size="18" font-style="italic" fill="#6EE7B7" text-anchor="middle">18-Slide Marketing Launch Deck &amp; ROI Forecasts</text>
      <rect x="250" y="220" width="300" height="140" rx="12" fill="#0E231F" stroke="#10B981" stroke-width="2" />
      <text x="400" y="295" font-family="monospace" font-size="24" font-weight="bold" fill="#A7F3D0" text-anchor="middle">BUILD CALM</text>
      <text x="400" y="450" font-family="monospace" font-size="15" fill="#34D399" text-anchor="middle">Targeting Working Urban Millennials</text>
    </svg>
  `),

  nykaaPackaging: encodeSvg(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="100%" height="100%">
      <rect width="800" height="600" fill="#2D1120" />
      <rect x="30" y="30" width="740" height="540" rx="16" fill="#3D192C" stroke="#FB7185" stroke-width="2" />
      <text x="400" y="100" font-family="'Playfair Display', serif" font-size="32" font-weight="bold" fill="#FECDD3" text-anchor="middle">MINIMALIST ECO PACKAGING</text>
      <text x="400" y="150" font-family="sans-serif" font-size="18" fill="#FDA4AF" text-anchor="middle">100% Recycled Sugarcane Tubes &amp; Glass Droppers</text>
      <circle cx="400" cy="300" r="70" fill="#4A1D36" stroke="#FB7185" stroke-width="2" />
      <text x="400" y="310" font-family="monospace" font-size="18" font-weight="bold" fill="#FFF" text-anchor="middle">NYKAA BIO</text>
      <text x="400" y="450" font-family="monospace" font-size="15" fill="#FECDD3" text-anchor="middle">Zero-Waste Beauty Movement</text>
    </svg>
  `),

  synergyPRDeck: encodeSvg(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="100%" height="100%">
      <rect width="800" height="600" fill="#0E101D" />
      <rect x="30" y="30" width="740" height="540" rx="16" fill="#161828" stroke="#818CF8" stroke-width="2" />
      <text x="400" y="100" font-family="sans-serif" font-size="30" font-weight="bold" fill="#C7D2FE" text-anchor="middle">SYNERGY PR SOCIAL LISTENING</text>
      <text x="400" y="150" font-family="monospace" font-size="16" fill="#A5B4FC" text-anchor="middle">Brand Sentiment &amp; Crisis Diffusion Strategy Deck</text>
      <rect x="250" y="220" width="300" height="140" rx="12" fill="#0E101D" stroke="#6366F1" stroke-width="2" />
      <text x="400" y="295" font-family="monospace" font-size="22" font-weight="bold" fill="#818CF8" text-anchor="middle">98.4% SOV ACCURACY</text>
      <text x="400" y="450" font-family="monospace" font-size="15" fill="#C7D2FE" text-anchor="middle">Synergy PR Agency Internship Deliverable</text>
    </svg>
  `),
};
