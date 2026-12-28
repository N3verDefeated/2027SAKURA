// 吉卜力風櫻花插畫與每日區域動態路線圖 (100% 離線 SVG)

function getSpotSvgIllustration(key) {
  const svgs = {
    pokemon: `
      <svg viewBox="0 0 600 320" class="art-svg" aria-label="寶可夢中心插畫">
        <defs>
          <linearGradient id="g-poke" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#FFE6EE"/>
            <stop offset="100%" stop-color="#FFF7E6"/>
          </linearGradient>
        </defs>
        <rect width="600" height="320" fill="url(#g-poke)"/>
        <circle cx="95" cy="65" r="36" fill="#FFD6E0" opacity="0.65"/>
        <circle cx="510" cy="80" r="46" fill="#FFE8A3" opacity="0.55"/>
        <!-- Building storefront -->
        <rect x="145" y="100" width="310" height="175" rx="22" fill="#FFFFFF" stroke="#E89CB0" stroke-width="4"/>
        <path d="M135 120 Q300 72 465 120 L455 152 L145 152 Z" fill="#F48CA4"/>
        <rect x="215" y="175" width="170" height="100" rx="14" fill="#FFF3F6" stroke="#E89CB0" stroke-width="3"/>
        <!-- Cute Pokeball emblem -->
        <circle cx="300" cy="126" r="24" fill="#FFF" stroke="#5C4033" stroke-width="4"/>
        <path d="M276 126 A24 24 0 0 1 324 126 Z" fill="#EF6C7C"/>
        <line x1="276" y1="126" x2="324" y2="126" stroke="#5C4033" stroke-width="4"/>
        <circle cx="300" cy="126" r="7" fill="#FFF" stroke="#5C4033" stroke-width="3"/>
        <!-- Sakura trees -->
        <circle cx="95" cy="200" r="42" fill="#F9B8C9"/>
        <circle cx="122" cy="182" r="32" fill="#FAD0DC"/>
        <rect x="92" y="232" width="12" height="45" rx="5" fill="#9A7265"/>
        <circle cx="505" cy="205" r="44" fill="#F9B8C9"/>
        <circle cx="478" cy="186" r="30" fill="#FAD0DC"/>
        <rect x="500" y="238" width="12" height="40" rx="5" fill="#9A7265"/>
        <!-- Shopping bags -->
        <rect x="255" y="218" width="36" height="42" rx="6" fill="#FFD166" stroke="#5C4033" stroke-width="2.5"/>
        <path d="M264 218 Q273 202 282 218" fill="none" stroke="#5C4033" stroke-width="2.5"/>
        <rect x="308" y="224" width="34" height="36" rx="6" fill="#F497AE" stroke="#5C4033" stroke-width="2.5"/>
        <path d="M317 224 Q325 210 333 224" fill="none" stroke="#5C4033" stroke-width="2.5"/>
        <rect x="0" y="275" width="600" height="45" fill="#D5E8C8"/>
        <text x="300" y="303" text-anchor="middle" font-size="18" font-weight="700" fill="#5C4033">Pokémon Center・限定周邊逛起來！</text>
      </svg>`,

    katsudon: `
      <svg viewBox="0 0 600 320" class="art-svg" aria-label="明治亭醬汁豬排丼插畫">
        <rect width="600" height="320" fill="#FFF6EC"/>
        <circle cx="510" cy="70" r="45" fill="#FDE0E7" opacity="0.8"/>
        <circle cx="88" cy="80" r="34" fill="#FFE6BA" opacity="0.7"/>
        <!-- Wooden table -->
        <rect x="0" y="225" width="600" height="95" fill="#E8CFAF"/>
        <!-- Steam swirls -->
        <path d="M250 105 Q240 82 254 62" fill="none" stroke="#E8A598" stroke-width="4" stroke-linecap="round" opacity="0.7"/>
        <path d="M300 95 Q290 70 305 48" fill="none" stroke="#E8A598" stroke-width="4" stroke-linecap="round" opacity="0.8"/>
        <path d="M350 105 Q340 82 354 62" fill="none" stroke="#E8A598" stroke-width="4" stroke-linecap="round" opacity="0.7"/>
        <!-- Donburi Bowl -->
        <path d="M180 185 Q185 268 300 268 Q415 268 420 185 Z" fill="#C94E5C" stroke="#5C4033" stroke-width="4"/>
        <ellipse cx="300" cy="185" rx="120" ry="30" fill="#FFFDF8" stroke="#5C4033" stroke-width="4"/>
        <!-- Shredded cabbage -->
        <path d="M210 180 Q255 158 300 165 Q345 158 390 180 Z" fill="#A5D68A"/>
        <!-- Crispy Katsu slices -->
        <rect x="222" y="144" width="156" height="44" rx="20" fill="#D4883A" stroke="#5C4033" stroke-width="3.5"/>
        <path d="M248 145 L242 187 M276 144 L272 188 M305 144 L303 188 M334 144 L336 188 M360 146 L364 186" stroke="#7A4419" stroke-width="3"/>
        <!-- Sauce glaze -->
        <path d="M235 156 Q275 146 305 157 Q335 166 368 154" fill="none" stroke="#6E351B" stroke-width="5" stroke-linecap="round" opacity="0.85"/>
        <!-- Chopsticks -->
        <line x1="425" y1="220" x2="540" y2="205" stroke="#8C5A3C" stroke-width="7" stroke-linecap="round"/>
        <line x1="425" y1="234" x2="540" y2="225" stroke="#8C5A3C" stroke-width="7" stroke-linecap="round"/>
        <!-- Sakura petals -->
        <ellipse cx="130" cy="160" rx="10" ry="6" transform="rotate(-25 130 160)" fill="#F5A3B7"/>
        <ellipse cx="475" cy="145" rx="10" ry="6" transform="rotate(20 475 145)" fill="#F5A3B7"/>
        <text x="300" y="300" text-anchor="middle" font-size="18" font-weight="700" fill="#5C4033">駒根名物・酥脆厚切醬汁豬排丼</text>
      </svg>`,

    rokudo: `
      <svg viewBox="0 0 600 320" class="art-svg" aria-label="六道堤櫻花倒影插畫">
        <defs>
          <linearGradient id="g-sky-r" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#DDF0FF"/>
            <stop offset="100%" stop-color="#FFF2F6"/>
          </linearGradient>
        </defs>
        <rect width="600" height="320" fill="url(#g-sky-r)"/>
        <!-- Snowy Alps -->
        <polygon points="40,185 170,70 295,185" fill="#B5CBE0"/>
        <polygon points="170,70 132,108 165,100 198,112" fill="#FFFFFF"/>
        <polygon points="210,185 360,58 510,185" fill="#A4BED9"/>
        <polygon points="360,58 318,100 356,92 396,105" fill="#FFFFFF"/>
        <!-- Embankment -->
        <rect x="0" y="175" width="600" height="30" fill="#8CC084"/>
        <!-- Row of sakura trees -->
        <g fill="#F8B4C6">
          <circle cx="95" cy="150" r="34"/><circle cx="155" cy="146" r="38"/>
          <circle cx="220" cy="150" r="34"/><circle cx="290" cy="144" r="40"/>
          <circle cx="365" cy="148" r="36"/><circle cx="440" cy="145" r="38"/>
          <circle cx="510" cy="150" r="34"/>
        </g>
        <g fill="#FCE0E8" opacity="0.8">
          <circle cx="130" cy="136" r="22"/><circle cx="265" cy="134" r="24"/>
          <circle cx="405" cy="136" r="22"/><circle cx="485" cy="138" r="20"/>
        </g>
        <!-- Pond water reflection -->
        <rect x="0" y="205" width="600" height="115" fill="#C9E4F6"/>
        <g fill="#F8B4C6" opacity="0.45">
          <ellipse cx="155" cy="240" rx="45" ry="18"/><ellipse cx="295" cy="242" rx="55" ry="20"/>
          <ellipse cx="445" cy="240" rx="50" ry="18"/>
        </g>
        <text x="300" y="298" text-anchor="middle" font-size="18" font-weight="700" fill="#4A352F">六道堤・雪山與櫻花池畔水鏡</text>
      </svg>`,

    starbucks_toyama: `
      <svg viewBox="0 0 600 320" class="art-svg" aria-label="富山環水公園星巴克插畫">
        <defs>
          <linearGradient id="g-sunset" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#FFE0D6"/>
            <stop offset="55%" stop-color="#FFF2E2"/>
            <stop offset="100%" stop-color="#D4ECFA"/>
          </linearGradient>
        </defs>
        <rect width="600" height="320" fill="url(#g-sunset)"/>
        <!-- Sun -->
        <circle cx="485" cy="78" r="36" fill="#FFD28E" opacity="0.85"/>
        <!-- Tenmon Bridge -->
        <path d="M55 188 Q165 138 275 188" fill="none" stroke="#8C9EAE" stroke-width="5"/>
        <rect x="85" y="135" width="18" height="55" fill="#9BB0C1"/>
        <rect x="225" y="135" width="18" height="55" fill="#9BB0C1"/>
        <!-- Green lawn -->
        <path d="M0 195 Q300 175 600 198 L600 235 L0 235 Z" fill="#99C78F"/>
        <!-- Glass Starbucks Pavilion -->
        <rect x="295" y="132" width="215" height="75" rx="6" fill="#FFF8E8" stroke="#5C4033" stroke-width="3.5"/>
        <polygon points="282,134 402,102 522,134" fill="#6E5042"/>
        <line x1="350" y1="132" x2="350" y2="207" stroke="#5C4033" stroke-width="3"/>
        <line x1="405" y1="132" x2="405" y2="207" stroke="#5C4033" stroke-width="3"/>
        <line x1="460" y1="132" x2="460" y2="207" stroke="#5C4033" stroke-width="3"/>
        <!-- Coffee emblem -->
        <circle cx="402" cy="118" r="11" fill="#3D7A5B" stroke="#FFF" stroke-width="2"/>
        <!-- Sakura tree -->
        <circle cx="545" cy="145" r="38" fill="#F9B7C9"/>
        <circle cx="520" cy="162" r="26" fill="#FCD4E0"/>
        <!-- Canal water -->
        <rect x="0" y="230" width="600" height="90" fill="#B6DCF2"/>
        <line x1="60" y1="255" x2="210" y2="255" stroke="#FFF" stroke-width="3" opacity="0.65" stroke-linecap="round"/>
        <line x1="340" y1="268" x2="510" y2="268" stroke="#FFF" stroke-width="3" opacity="0.65" stroke-linecap="round"/>
        <text x="300" y="302" text-anchor="middle" font-size="18" font-weight="700" fill="#4A352F">富岩運河環水公園・世界最美星巴克</text>
      </svg>`,

    takaoka_park: `
      <svg viewBox="0 0 600 320" class="art-svg" aria-label="高岡古城公園護城河櫻花插畫">
        <rect width="600" height="320" fill="#EAF6FF"/>
        <!-- Soft hills -->
        <path d="M0 185 Q160 120 320 175 T600 165 L600 220 L0 220 Z" fill="#9BC98E"/>
        <!-- Red traditional bridge -->
        <path d="M180 198 Q300 148 420 198" fill="none" stroke="#D9535E" stroke-width="14" stroke-linecap="round"/>
        <path d="M195 184 Q300 138 405 184" fill="none" stroke="#E9757F" stroke-width="5" stroke-linecap="round"/>
        <!-- Lush sakura clouds -->
        <g fill="#F9B5C8">
          <circle cx="95" cy="135" r="52"/><circle cx="165" cy="128" r="44"/>
          <circle cx="445" cy="132" r="48"/><circle cx="520" cy="138" r="52"/>
        </g>
        <g fill="#FDE0EA">
          <circle cx="125" cy="115" r="28"/><circle cx="485" cy="118" r="30"/>
        </g>
        <!-- Moat water -->
        <rect x="0" y="205" width="600" height="115" fill="#B9DDF2"/>
        <!-- Reflection -->
        <path d="M185 225 Q300 268 415 225" fill="none" stroke="#D9535E" stroke-width="9" opacity="0.35"/>
        <ellipse cx="120" cy="245" rx="68" ry="20" fill="#F9B5C8" opacity="0.45"/>
        <ellipse cx="480" cy="245" rx="68" ry="20" fill="#F9B5C8" opacity="0.45"/>
        <text x="300" y="300" text-anchor="middle" font-size="18" font-weight="700" fill="#4A352F">高岡古城公園・護城河櫻花水鏡</text>
      </svg>`,

    kenrokuen: `
      <svg viewBox="0 0 600 320" class="art-svg" aria-label="兼六園徽軫燈籠與櫻花插畫">
        <rect width="600" height="320" fill="#FFF4F7"/>
        <!-- Pond -->
        <path d="M0 195 Q280 175 600 205 L600 320 L0 320 Z" fill="#BCE0EE"/>
        <!-- Garden bank -->
        <path d="M0 160 Q170 135 280 198 L0 210 Z" fill="#82B37A"/>
        <path d="M360 198 Q480 140 600 165 L600 212 L340 212 Z" fill="#82B37A"/>
        <!-- Kotoji-toro iconic two-legged stone lantern -->
        <path d="M242 222 L254 166 L266 166 L276 210" fill="none" stroke="#8C8984" stroke-width="9" stroke-linecap="round"/>
        <rect x="242" y="140" width="32" height="26" rx="4" fill="#A8A59E" stroke="#5C4033" stroke-width="2.5"/>
        <rect x="251" y="146" width="14" height="14" fill="#FFE699"/>
        <polygon points="230,142 258,120 286,142" fill="#8C8984" stroke="#5C4033" stroke-width="2.5"/>
        <!-- Pine & Sakura canopy -->
        <circle cx="115" cy="115" r="55" fill="#F8B1C4"/>
        <circle cx="180" cy="108" r="42" fill="#FCD6E1"/>
        <circle cx="480" cy="112" r="58" fill="#F8B1C4"/>
        <circle cx="420" cy="126" r="38" fill="#709E6B"/>
        <text x="300" y="298" text-anchor="middle" font-size="18" font-weight="700" fill="#4A352F">金澤兼六園・徽軫燈籠與名園春櫻</text>
      </svg>`,

    gujo: `
      <svg viewBox="0 0 600 320" class="art-svg" aria-label="郡上八幡城插畫">
        <defs>
          <linearGradient id="g-gujo" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#D9EEFF"/>
            <stop offset="100%" stop-color="#FFF2F5"/>
          </linearGradient>
        </defs>
        <rect width="600" height="320" fill="url(#g-gujo)"/>
        <!-- Mountain hill -->
        <path d="M0 280 Q150 155 300 175 Q450 155 600 280 L600 320 L0 320 Z" fill="#7FB07A"/>
        <!-- Stone base -->
        <polygon points="225,215 245,168 355,168 375,215" fill="#A69F98" stroke="#5C4033" stroke-width="3"/>
        <!-- White wooden castle keep -->
        <rect x="248" y="125" width="104" height="43" fill="#FFFFFF" stroke="#5C4033" stroke-width="3"/>
        <polygon points="230,127 300,104 370,127" fill="#54626F"/>
        <rect x="266" y="88" width="68" height="32" fill="#FFFFFF" stroke="#5C4033" stroke-width="3"/>
        <polygon points="248,90 300,62 352,90" fill="#54626F"/>
        <!-- Sakura around mountain -->
        <g fill="#F9B5C7">
          <circle cx="165" cy="195" r="36"/><circle cx="215" cy="212" r="30"/>
          <circle cx="388" cy="208" r="34"/><circle cx="440" cy="195" r="38"/>
        </g>
        <text x="300" y="302" text-anchor="middle" font-size="18" font-weight="700" fill="#4A352F">郡上八幡城・群山與春櫻中的天空之城</text>
      </svg>`,

    monet: `
      <svg viewBox="0 0 600 320" class="art-svg" aria-label="莫內池與淡墨櫻插畫">
        <rect width="600" height="320" fill="#D4F0F7"/>
        <!-- Clear emerald pond ripples -->
        <ellipse cx="300" cy="180" rx="260" ry="110" fill="#8ED3D9" opacity="0.65"/>
        <ellipse cx="300" cy="185" rx="200" ry="82" fill="#A6E3DF" opacity="0.7"/>
        <!-- Lily pads -->
        <circle cx="170" cy="155" r="24" fill="#63A36B"/>
        <circle cx="425" cy="165" r="26" fill="#63A36B"/>
        <circle cx="220" cy="222" r="20" fill="#73B57B"/>
        <circle cx="380" cy="218" r="22" fill="#73B57B"/>
        <!-- Pink lotus/waterlily -->
        <circle cx="170" cy="152" r="10" fill="#F8A3BC"/>
        <circle cx="425" cy="162" r="11" fill="#F8A3BC"/>
        <!-- Cute Koi fish -->
        <ellipse cx="295" cy="175" rx="28" ry="11" fill="#FF7F50"/>
        <polygon points="268,175 252,165 252,185" fill="#FF7F50"/>
        <circle cx="308" cy="173" r="3" fill="#FFF"/>
        <ellipse cx="330" cy="208" rx="22" ry="9" fill="#FFFFFF" stroke="#E86A58" stroke-width="2"/>
        <polygon points="352,208 364,200 364,216" fill="#E86A58"/>
        <!-- Floating sakura petals -->
        <ellipse cx="110" cy="100" rx="10" ry="6" fill="#F9B5C7"/>
        <ellipse cx="490" cy="110" rx="10" ry="6" fill="#F9B5C7"/>
        <text x="300" y="302" text-anchor="middle" font-size="18" font-weight="700" fill="#4A352F">莫內池錦鯉秘境 ／ 千年根尾谷淡墨櫻</text>
      </svg>`,

    airport_ebi: `
      <svg viewBox="0 0 600 320" class="art-svg" aria-label="中部國際機場與蝦餅插畫">
        <defs>
          <linearGradient id="g-air" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#D4EBFF"/>
            <stop offset="100%" stop-color="#FFF0F5"/>
          </linearGradient>
        </defs>
        <rect width="600" height="320" fill="url(#g-air)"/>
        <!-- Clouds -->
        <g fill="#FFFFFF" opacity="0.9">
          <circle cx="120" cy="82" r="26"/><circle cx="148" cy="78" r="32"/><circle cx="176" cy="84" r="24"/>
          <circle cx="430" cy="72" r="24"/><circle cx="458" cy="68" r="30"/><circle cx="486" cy="75" r="22"/>
        </g>
        <!-- Cute Peach-tinted airplane -->
        <g transform="translate(230, 105) rotate(-8)">
          <ellipse cx="75" cy="30" rx="72" ry="18" fill="#FFFFFF" stroke="#E06C9F" stroke-width="3.5"/>
          <polygon points="62,14 96,-14 108,14" fill="#F28BB2"/>
          <polygon points="58,44 90,72 106,44" fill="#F28BB2"/>
          <polygon points="10,22 -6,-2 24,18" fill="#E06C9F"/>
          <circle cx="118" cy="27" r="4" fill="#70A8D6"/>
          <circle cx="102" cy="27" r="4" fill="#70A8D6"/>
          <circle cx="86" cy="27" r="4" fill="#70A8D6"/>
        </g>
        <!-- Shrimp Cracker Souvenir Bag -->
        <rect x="220" y="192" width="160" height="82" rx="14" fill="#FFE4C4" stroke="#C96A4B" stroke-width="3.5"/>
        <circle cx="270" cy="233" r="20" fill="#F4A261" stroke="#A64B2A" stroke-width="2.5"/>
        <circle cx="328" cy="233" r="20" fill="#F6BD60" stroke="#A64B2A" stroke-width="2.5"/>
        <text x="300" y="302" text-anchor="middle" font-size="18" font-weight="700" fill="#4A352F">中部國際機場・必買蝦餅之里＆快樂返台</text>
      </svg>`,

    hotel_city: `
      <svg viewBox="0 0 600 220" class="art-svg" aria-label="名古屋伏見舒適飯店插畫">
        <rect width="600" height="220" fill="#FFF3F6"/>
        <rect x="195" y="42" width="210" height="145" rx="14" fill="#FFFFFF" stroke="#D9889B" stroke-width="3.5"/>
        <rect x="218" y="64" width="32" height="28" rx="5" fill="#FFE6A7"/>
        <rect x="266" y="64" width="32" height="28" rx="5" fill="#FFE6A7"/>
        <rect x="314" y="64" width="32" height="28" rx="5" fill="#FFE6A7"/>
        <rect x="362" y="64" width="24" height="28" rx="5" fill="#FFE6A7"/>
        <rect x="218" y="106" width="32" height="28" rx="5" fill="#CFE8FA"/>
        <rect x="266" y="106" width="32" height="28" rx="5" fill="#CFE8FA"/>
        <rect x="314" y="106" width="32" height="28" rx="5" fill="#CFE8FA"/>
        <rect x="275" y="148" width="50" height="39" rx="6" fill="#F29EB2"/>
        <circle cx="135" cy="135" r="38" fill="#F9B8C9"/>
        <circle cx="465" cy="135" r="38" fill="#F9B8C9"/>
        <rect x="0" y="185" width="600" height="35" fill="#CBE2BE"/>
      </svg>`,

    hotel_onsen: `
      <svg viewBox="0 0 600 220" class="art-svg" aria-label="伊那溫泉飯店插畫">
        <rect width="600" height="220" fill="#F6F9F2"/>
        <path d="M0 160 Q180 95 360 155 T600 140 L600 220 L0 220 Z" fill="#A9CFA0"/>
        <rect x="175" y="60" width="250" height="125" rx="14" fill="#FFFDF8" stroke="#7A9E7E" stroke-width="3.5"/>
        <polygon points="160,64 300,26 440,64" fill="#8C6A5D"/>
        <!-- Onsen mark -->
        <circle cx="300" cy="122" r="32" fill="#FCE2E8" stroke="#E06C88" stroke-width="3"/>
        <text x="300" y="133" text-anchor="middle" font-size="30">♨️</text>
        <circle cx="110" cy="135" r="36" fill="#F8B5C6"/>
        <circle cx="490" cy="135" r="36" fill="#F8B5C6"/>
      </svg>`,

    hotel_suimeikan: `
      <svg viewBox="0 0 600 220" class="art-svg" aria-label="下呂溫泉水明館插畫">
        <defs>
          <linearGradient id="g-sui" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#FFEAD8"/>
            <stop offset="100%" stop-color="#FFF6EE"/>
          </linearGradient>
        </defs>
        <rect width="600" height="220" fill="url(#g-sui)"/>
        <path d="M0 155 Q200 95 400 150 T600 135 L600 220 L0 220 Z" fill="#90BD8A"/>
        <!-- Traditional Japanese Ryokan -->
        <rect x="145" y="75" width="310" height="105" rx="8" fill="#FFFDF6" stroke="#6E4E3D" stroke-width="3.5"/>
        <polygon points="122,78 300,32 478,78" fill="#6E4E3D"/>
        <rect x="175" y="95" width="55" height="45" fill="#FFE6A3" stroke="#6E4E3D" stroke-width="2.5"/>
        <rect x="370" y="95" width="55" height="45" fill="#FFE6A3" stroke="#6E4E3D" stroke-width="2.5"/>
        <!-- Warm Onsen Pool in front -->
        <ellipse cx="300" cy="172" rx="88" ry="26" fill="#A5DCF2" stroke="#8C7B70" stroke-width="4"/>
        <path d="M272 152 Q265 135 275 122 M300 148 Q293 130 303 116 M328 152 Q321 135 331 122" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>
        <circle cx="95" cy="128" r="42" fill="#F9B3C5"/>
        <circle cx="508" cy="128" r="42" fill="#F9B3C5"/>
      </svg>`,

    hotel_wakyu: `
      <svg viewBox="0 0 600 220" class="art-svg" aria-label="富山概念飯店和休插畫">
        <rect width="600" height="220" fill="#F4F8FC"/>
        <!-- Distant Tateyama snow peaks -->
        <polygon points="30,170 150,70 270,170" fill="#C4DAED"/>
        <polygon points="330,170 460,65 580,170" fill="#B5CFE6"/>
        <!-- Modern Japanese Hotel -->
        <rect x="185" y="48" width="230" height="138" rx="14" fill="#FFFDF9" stroke="#7A6558" stroke-width="3.5"/>
        <rect x="208" y="72" width="184" height="24" rx="6" fill="#E8D7C5"/>
        <rect x="208" y="110" width="50" height="32" rx="5" fill="#FFE8B0"/>
        <rect x="275" y="110" width="50" height="32" rx="5" fill="#FFE8B0"/>
        <rect x="342" y="110" width="50" height="32" rx="5" fill="#FFE8B0"/>
        <rect x="0" y="184" width="600" height="36" fill="#C8DEC0"/>
        <circle cx="122" cy="142" r="36" fill="#F8B5C6"/>
        <circle cx="480" cy="142" r="36" fill="#F8B5C6"/>
      </svg>`,

    home_sweet: `
      <svg viewBox="0 0 600 220" class="art-svg" aria-label="平安返家插畫">
        <rect width="600" height="220" fill="#FFF2F6"/>
        <circle cx="300" cy="110" r="78" fill="#FFE3EC"/>
        <text x="300" y="128" text-anchor="middle" font-size="68">🌸🏡✈️</text>
      </svg>`
  };
  return svgs[key] || svgs.hotel_city;
}

// Render localized regional SVG map with animated wobbling car / train
function renderRegionalMapSVG(day) {
  const m = day.routeMap;
  const isTrain = day.transportMode === "train";

  // Regional watercolor terrain decor
  let decorSvg = "";
  if (m.decor === "alps" || m.decor === "mountain" || m.decor === "valley") {
    decorSvg = `
      <polygon points="20,165 110,65 200,165" fill="#D5E6F2" opacity="0.7"/>
      <polygon points="110,65 88,92 110,85 132,94" fill="#FFFFFF" opacity="0.9"/>
      <polygon points="365,160 470,52 575,160" fill="#CDE0EE" opacity="0.65"/>
      <polygon points="470,52 444,82 468,75 494,85" fill="#FFFFFF" opacity="0.9"/>
      <path d="M0 225 Q180 175 340 218 T600 205 L600 260 L0 260 Z" fill="#DDF0D4" opacity="0.7"/>
    `;
  } else if (m.decor === "village" || m.decor === "return") {
    decorSvg = `
      <path d="M0 190 Q150 130 310 185 T600 170 L600 260 L0 260 Z" fill="#E1F1D8" opacity="0.75"/>
      <path d="M40 250 Q240 205 420 238 T600 215" fill="none" stroke="#C5E4F7" stroke-width="16" opacity="0.75"/>
    `;
  } else {
    decorSvg = `
      <path d="M0 205 Q190 165 370 200 T600 185 L600 260 L0 260 Z" fill="#E4F2DA" opacity="0.7"/>
      <path d="M0 235 Q250 210 600 232" fill="none" stroke="#CBE7F8" stroke-width="14" opacity="0.75"/>
    `;
  }

  // Cute Ghibli Sakura Trees scattered around map
  const trees = `
    <g opacity="0.88">
      <circle cx="48" cy="78" r="18" fill="#FAD0DC"/><circle cx="62" cy="72" r="14" fill="#F7B3C6"/>
      <circle cx="548" cy="64" r="20" fill="#FAD0DC"/><circle cx="534" cy="72" r="14" fill="#F7B3C6"/>
      <circle cx="290" cy="48" r="15" fill="#FCE0E8"/><circle cx="305" cy="44" r="12" fill="#F7B3C6"/>
    </g>
  `;

  // Stop pins & clear readable labels
  const stopsSvg = m.stops.map((s, idx) => {
    const isStart = idx === 0;
    const isEnd = idx === m.stops.length - 1;
    const pinColor = isStart ? "#6AA878" : (isEnd ? "#E05A7A" : "#F08DA5");
    // Place label above or below intelligently to prevent overlap
    const labelY = (s.y < 120) ? s.y + 34 : s.y - 26;
    const subY = (s.y < 120) ? s.y + 50 : s.y - 11;
    return `
      <g class="map-stop">
        <circle cx="${s.x}" cy="${s.y}" r="14" fill="#FFFFFF" stroke="${pinColor}" stroke-width="3.5"/>
        <text x="${s.x}" y="${s.y + 5}" text-anchor="middle" font-size="14">${s.icon}</text>
        <text x="${s.x}" y="${labelY}" text-anchor="${s.anchor}" font-size="14.5" font-weight="800" fill="#4A352F" stroke="#FFF9F5" stroke-width="4" paint-order="stroke">${s.label}</text>
        <text x="${s.x}" y="${subY}" text-anchor="${s.anchor}" font-size="11.5" font-weight="600" fill="#8C636B" stroke="#FFF9F5" stroke-width="3" paint-order="stroke">${s.sub}</text>
      </g>
    `;
  }).join("");

  // Cute Ghibli Car or Train sprite (centered at 0,0, moved by JS along path)
  const vehicleSprite = isTrain ? `
    <g class="vehicle-wobble">
      <rect x="-20" y="-14" width="40" height="20" rx="7" fill="#FFFDF9" stroke="#5C4033" stroke-width="2.5"/>
      <rect x="-20" y="-2" width="40" height="7" fill="#E87A90"/>
      <rect x="-14" y="-10" width="9" height="7" rx="2" fill="#BCE3FA"/>
      <rect x="-2" y="-10" width="9" height="7" rx="2" fill="#BCE3FA"/>
      <rect x="10" y="-10" width="7" height="7" rx="2" fill="#BCE3FA"/>
      <circle cx="-11" cy="8" r="4" fill="#5C4033"/>
      <circle cx="11" cy="8" r="4" fill="#5C4033"/>
    </g>
  ` : `
    <g class="vehicle-wobble">
      <!-- Cute Ghibli cream & sakura roadtrip car -->
      <path d="M-19 2 L-16 -10 Q-14 -16 -6 -16 L6 -16 Q13 -16 16 -8 L20 2 Z" fill="#FFF9EC" stroke="#5C4033" stroke-width="2.5"/>
      <rect x="-22" y="-2" width="44" height="12" rx="6" fill="#F492AA" stroke="#5C4033" stroke-width="2.5"/>
      <rect x="-11" y="-12" width="9" height="8" rx="2" fill="#CBEAFD"/>
      <rect x="1" y="-12" width="10" height="8" rx="2" fill="#CBEAFD"/>
      <!-- Little headlight -->
      <circle cx="20" cy="3" r="2.8" fill="#FFE680"/>
      <!-- Wheels -->
      <circle cx="-12" cy="11" r="5" fill="#5C4033"/>
      <circle cx="-12" cy="11" r="2" fill="#FFF"/>
      <circle cx="12" cy="11" r="5" fill="#5C4033"/>
      <circle cx="12" cy="11" r="2" fill="#FFF"/>
      <!-- Little sakura blossom on roof -->
      <circle cx="0" cy="-18" r="4.5" fill="#FAD0DC" stroke="#E06C88" stroke-width="1.2"/>
    </g>
  `;

  return `
    <svg id="regional-route-svg" viewBox="0 0 600 260" class="route-svg" role="img" aria-label="${day.routeSummary}">
      <rect width="600" height="260" rx="20" fill="${m.bgTint}"/>
      ${decorSvg}
      ${trees}
      <!-- Region label pill -->
      <rect x="14" y="14" width="235" height="28" rx="14" fill="#FFFFFF" opacity="0.92" stroke="#F4C2CF" stroke-width="1.5"/>
      <text x="28" y="33" font-size="13" font-weight="700" fill="#9E4B63">🗺️ ${m.regionTag}</text>

      <!-- Route road shadow & dashed curve -->
      <path d="${m.pathD}" fill="none" stroke="#FFFFFF" stroke-width="12" stroke-linecap="round" opacity="0.9"/>
      <path id="route-motion-path" d="${m.pathD}" fill="none" stroke="${m.themeColor}" stroke-width="5" stroke-dasharray="10 8" stroke-linecap="round"/>
      <path id="route-progress-path" d="${m.pathD}" fill="none" stroke="#E05A7A" stroke-width="5.5" stroke-linecap="round" opacity="0.85"/>

      ${stopsSvg}

      <!-- Animated Vehicle -->
      <g id="route-vehicle" transform="translate(${m.stops[0].x}, ${m.stops[0].y})">
        ${vehicleSprite}
      </g>
    </svg>
  `;
}
