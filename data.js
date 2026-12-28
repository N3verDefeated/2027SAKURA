// 2027 日本中部賞櫻自駕 — 同行者輕量版旅遊資料（依行程表 v4）
const TRIP_META = {
  title: "春櫻漫旅 2027",
  subtitle: "日本中部・北陸賞櫻自駕",
  dates: "2027/04/04（日）– 04/10（六）",
  duration: "7 天 6 夜",
  travelers: "4 位大人",
  rate: 0.207,
  flights: {
    outbound: "去程 4/4（日）樂桃 MM724｜桃園 02:10 → 中部國際機場 06:00（4/3 晚間報到）",
    inbound: "回程 4/10（六）樂桃 MM723｜中部國際機場 22:45 → 桃園 4/11 00:55"
  }
};

const BUDGET_ITEMS = [
  { cat: "✈️ 機票", item: "樂桃 Standard（四人來回，含託運 20kg）", twd: 54840, jpy: 0, note: "已購票" },
  { cat: "🏨 住宿", item: "六晚四人房費（含水明館一泊二食）", twd: 0, jpy: 153718, note: "伏見1晚＋伊那1晚＋下呂1晚＋富山3晚" },
  { cat: "🚗 租車", item: "Budget 雪胎車＋安心保險＋異地還車", twd: 0, jpy: 103455, note: "4/5 取車 → 4/10 機場還車" },
  { cat: "🛣️ 高速費", item: "ETC / CEP 高速公路通行費", twd: 0, jpy: 22000, note: "依實際方案結算" },
  { cat: "⛽ 油資與停車", item: "自駕加油＋各景點與飯店停車費", twd: 0, jpy: 23000, note: "油資 ¥14,000＋停車 ¥9,000" },
  { cat: "🚃 大眾運輸", item: "名鐵、地鐵、高岡金澤鐵道與新幹線", twd: 0, jpy: 24000, note: "D1 與 D6 四人合計" },
  { cat: "🎫 門票體驗", item: "高遠城、兼六園、遊船等門票", twd: 0, jpy: 18000, note: "遊船視當日時間選配" },
  { cat: "🍜 餐飲美食", item: "外食、拉麵、壽司、點心與咖啡", twd: 0, jpy: 110000, note: "水明館晚餐已含於住宿" },
  { cat: "📶 網卡保險", item: "四人漫遊網卡與旅平險", twd: 4800, jpy: 0, note: "行前統一辦理" },
  { cat: "🎁 伴手禮預備", item: "機場蝦餅、寶可夢中心與公用採買", twd: 0, jpy: 20000, note: "個人購物可記在下方" }
];

const DAYS_DATA = [
  {
    id: 1,
    shortLabel: "D1",
    date: "4/4（日）",
    areaTitle: "名古屋市區",
    theme: "抵達名古屋・市區河畔櫻花與鶴舞夜櫻",
    transportMode: "train",
    transportLabel: "🚃 名鐵・地鐵・青波線（尚未取車）",
    driveTime: "機場進城約 1 小時",
    routeSummary: "中部國際機場 → 名古屋伏見 → 河畔賞櫻 → 寶可夢中心 → 鶴舞公園",
    hotelName: "名古屋伏見舒適飯店",
    hotelEn: "Comfort Hotel Nagoya Fushimi",
    routeMap: {
      regionTag: "愛知・名古屋市區圈",
      themeColor: "#E87A90",
      bgTint: "#FFF5F7",
      // Regional localized coordinates (viewBox 0 0 600 260)
      pathD: "M 72 212 C 130 198, 155 155, 205 132 C 265 104, 330 92, 395 108 C 455 122, 495 152, 528 128",
      stops: [
        { x: 72, y: 212, label: "中部機場", sub: "06:00 抵達", icon: "✈️", anchor: "start" },
        { x: 205, y: 132, label: "伏見飯店", sub: "先寄行李", icon: "🏨", anchor: "middle" },
        { x: 315, y: 98, label: "荒子川/山崎川", sub: "花況二選一", icon: "🌸", anchor: "middle" },
        { x: 425, y: 118, label: "寶可夢中心", sub: "矢場町", icon: "⚡", anchor: "middle" },
        { x: 528, y: 128, label: "鶴舞公園", sub: "日夜櫻祭", icon: "🌙", anchor: "end" }
      ],
      decor: "city"
    },
    spots: [
      {
        name: "荒子川公園 ／ 山崎川四季之道",
        romaji: "Arakogawa Kōen / Yamazakigawa",
        tag: "🌸 賞櫻二選一",
        tagType: "sakura",
        image: "./images/d1_river_sakura.jpg",
        highlight: "抵達名古屋的第一場春櫻！兩處皆為名古屋極受歡迎的河岸櫻花步道，粉櫻垂映水面，散步氛圍輕鬆寫意。",
        eatOrTip: "💡 小提醒：清晨紅眼班機抵達，先到伏見飯店寄放行李。若班機延誤或大家太累，可彈性跳過上午賞櫻、改去咖啡廳補眠吃早午餐！"
      },
      {
        name: "名古屋寶可夢中心",
        romaji: "Pokémon Center Nagoya",
        tag: "🛍️ 逛街購物",
        tagType: "shop",
        image: "./images/d1_pokemon.jpg",
        svgArt: "pokemon",
        highlight: "位於矢場町站旁的名古屋 PARCO 東館 2F，空間明亮好逛，有許多日本限定周邊與可愛的寶可夢布偶。",
        eatOrTip: "💡 小提醒：這天是星期日，人潮可能較多，建議提早留意現場是否需要抽整理券入場，順便在榮／矢場町商圈享用午餐。"
      },
      {
        name: "鶴舞公園・日櫻與夜櫻祭",
        romaji: "Tsuruma Kōen",
        tag: "🌙 必看夜櫻",
        tagType: "night",
        image: "./images/d1_tsuruma.jpg",
        highlight: "名列日本櫻花名所 100 選！歐風噴水池與大片染井吉野櫻交織，傍晚點燈後熱鬧非凡，能體驗最道地的日本花見屋台文化。",
        eatOrTip: "🍢 必吃與提醒：園區周邊有許多祭典小吃攤販，傍晚氣溫轉涼記得帶件防風外套，逛完搭地鐵鶴舞線就能輕鬆回伏見。"
      }
    ],
    hotel: {
      name: "名古屋伏見舒適飯店",
      romaji: "Comfort Hotel Nagoya Fushimi",
      image: "./images/hotel_fushimi.jpg",
      svgArt: "hotel_city",
      badges: ["🍳 附免費自助早餐", "🚇 地鐵伏見站步行可達", "🧳 清晨可先寄放行李"],
      desc: "地理位置極佳的商務飯店，位處名古屋站與榮商圈之間，搭地鐵逛街、賞夜櫻都超順路。房型乾淨舒適，隔天一早享用完豐盛早餐後，就能精神滿滿去取車展開自駕旅程！"
    }
  },
  {
    id: 2,
    shortLabel: "D2",
    date: "4/5（一）",
    areaTitle: "南信州・伊那高遠",
    theme: "名古屋取車出發・駒根豬排與天下第一櫻",
    transportMode: "car",
    transportLabel: "🚗 自駕啟程（中央自動車道）",
    driveTime: "分段車程約 3 小時+",
    routeSummary: "名古屋取車 → 惠那峽／光前寺（選停）→ 駒根午餐 → 高遠城日夜櫻 → 伊那",
    hotelName: "Hotel Route-Inn Ina Inter",
    hotelEn: "伊那交流道旁・附大浴場",
    routeMap: {
      regionTag: "中央道・名古屋 ➔ 南信州伊那谷",
      themeColor: "#E06C88",
      bgTint: "#FFF6F2",
      pathD: "M 68 205 C 145 190, 200 145, 285 130 C 370 115, 445 92, 526 112",
      stops: [
        { x: 68, y: 205, label: "名古屋", sub: "取車出發", icon: "🚗", anchor: "start" },
        { x: 185, y: 158, label: "惠那峽", sub: "選停", icon: "🏞️", anchor: "middle" },
        { x: 300, y: 126, label: "光前寺・駒根", sub: "明治亭午餐", icon: "🍛", anchor: "middle" },
        { x: 432, y: 98, label: "高遠城址", sub: "天下第一櫻", icon: "🌸", anchor: "middle" },
        { x: 526, y: 112, label: "伊那市", sub: "溫泉飯店", icon: "🏨", anchor: "end" }
      ],
      decor: "valley"
    },
    spots: [
      {
        name: "惠那峽 ／ 光前寺",
        romaji: "Ena-kyō / Kōzenji",
        tag: "✨ 沿途選停",
        tagType: "optional",
        image: "./images/d2_enakyo.jpg",
        secondImage: "./images/d2_kozenji.jpg",
        highlight: "沿著中央道往長野前進的兩處秘境：惠那峽擁有碧綠溪谷與奇岩櫻花；光前寺則是古杉參道與優雅枝垂櫻交織的千年名剎。",
        eatOrTip: "💡 小提醒：為了把最精華的時間留給下午的高遠城，這兩站最多挑一處停留，若遇車多塞車就直接前往駒根吃午餐。"
      },
      {
        name: "明治亭 駒根本店",
        romaji: "Meijitei Komagane Honten",
        tag: "🍽️ 必吃名物",
        tagType: "food",
        image: "./images/d2_meijitei.jpg",
        svgArt: "katsudon",
        highlight: "來到長野駒根絕不能錯過的靈魂美食——「醬汁豬排丼（ソースかつ丼）」！厚切酥脆炸豬排淋上秘製微甜鹹香醬汁，搭配爽口高麗菜絲，超級下飯。",
        eatOrTip: "💡 小提醒：人氣名店若排隊太長，也可以彈性外帶便當，帶到櫻花樹下來場浪漫的春櫻野餐！"
      },
      {
        name: "六道堤（六道の堤）",
        romaji: "Rokudō no Tsutsumi",
        tag: "✨ 花況選停",
        tagType: "optional",
        image: "./images/d2_rokudo.jpg",
        svgArt: "rokudo",
        highlight: "伊那市在地人私藏的賞櫻景點，整排盛開的櫻花倒映在寧靜池面上，天氣晴朗時還能遠眺白雪覆頂的南阿爾卑斯山脈。",
        eatOrTip: "💡 小提醒：視當日花況與車位決定是否快閃 20–30 分鐘拍照。"
      },
      {
        name: "高遠城址公園・天下第一櫻",
        romaji: "Takatō Jōshi Kōen",
        tag: "🌸 此生必看・日夜櫻",
        tagType: "sakura",
        image: "./images/d2_takato.jpg",
        highlight: "名列「日本三大櫻花名所」！園內約 1,500 株高遠特有品種「小彼岸櫻」，花瓣呈現更濃郁嬌嫩的粉紅色，滿開時宛如粉色星雲籠罩山城，傍晚點燈後更夢幻！",
        eatOrTip: "🧥 必備提醒：山城傍晚降溫非常快，務必帶足保暖衣物與圍巾！下午先賞日櫻、順道在園內吃點熱食，接著直接迎接絕美夜櫻。"
      }
    ],
    hotel: {
      name: "Hotel Route-Inn Ina Inter",
      romaji: "ホテルルートイン伊那インター",
      image: "./images/hotel_ina.jpg",
      svgArt: "hotel_onsen",
      badges: ["♨️ 館內大浴場泡湯", "🅿️ 免費平面停車", "🍳 附自助早餐"],
      desc: "距離伊那交流道超近，賞完高遠夜櫻開車下山就能輕鬆入住，避開山城塞車！館內設有寬敞大浴場，逛完微冷的夜櫻後泡個熱湯最療癒，隔天還能免費享用熱騰騰的自助早餐。"
    }
  },
  {
    id: 3,
    shortLabel: "D3",
    date: "4/6（二）",
    areaTitle: "飛驒高山 ➔ 下呂溫泉",
    theme: "高山古街漫步・千年臥龍櫻與日本三大名泉",
    transportMode: "car",
    transportLabel: "🚗 自駕・山區景觀公路",
    driveTime: "約 4–5 小時",
    routeSummary: "伊那 → 飛驒高山（三町老街・中橋）→ 臥龍櫻（選停）→ 下呂溫泉水明館",
    hotelName: "下呂溫泉 水明館",
    hotelEn: "日本三大名泉・一泊二食會席",
    routeMap: {
      regionTag: "長野伊那 ➔ 岐阜飛驒高山 ➔ 下呂溫泉",
      themeColor: "#D96B82",
      bgTint: "#F7FAF5",
      pathD: "M 518 168 C 430 140, 355 95, 255 96 C 185 97, 130 140, 88 202",
      stops: [
        { x: 518, y: 168, label: "伊那出發", sub: "穿越山林", icon: "🚗", anchor: "end" },
        { x: 255, y: 96, label: "飛驒高山", sub: "老街・中橋", icon: "🏯", anchor: "middle" },
        { x: 155, y: 132, label: "臥龍櫻", sub: "千年古櫻(選停)", icon: "🌸", anchor: "middle" },
        { x: 88, y: 202, label: "下呂溫泉", sub: "水明館一泊二食", icon: "♨️", anchor: "start" }
      ],
      decor: "mountain"
    },
    spots: [
      {
        name: "飛驒高山・三町老街、中橋與宮川",
        romaji: "Sanmachi / Nakabashi / Miyagawa",
        tag: "🏮 古都散策",
        tagType: "sakura",
        image: "./images/d3_takayama.jpg",
        highlight: "素有「飛驒小京都」美譽！江戶時代保留至今的木造町家老街充滿風情，朱紅色的「中橋」搭配宮川兩岸盛開的櫻花，是高山最經典的明信片視角。",
        eatOrTip: "🍣 必吃推薦：午餐別吃太飽（晚上水明館有大餐！），推薦品嚐入口即化的「飛驒牛炙燒握壽司」、高山拉麵、烤糰子或濃郁飛驒牛乳冰淇淋。"
      },
      {
        name: "飛驒一之宮・臥龍櫻",
        romaji: "Hida Ichinomiya / Garyū-zakura",
        tag: "✨ 千年古櫻（選停）",
        tagType: "optional",
        image: "./images/d3_garyuzakura.jpg",
        highlight: "日本國家指定天然紀念物，樹齡超過 1,100 年的江戶彼岸櫻！寬闊的枝幹橫向伸展如巨龍匍匐大地，孤高而壯麗，站在樹下能感受到滿滿的生命力。",
        eatOrTip: "💡 小提醒：位於高山前往下呂的順路上，若當日尚未開花或時間較趕，會優先直達下呂溫泉水明館享受泡湯！"
      }
    ],
    hotel: {
      name: "下呂溫泉 水明館",
      romaji: "Gero Onsen Suimeikan",
      image: "./images/hotel_suimeikan.jpg",
      awardImage: "./images/hotel_suimeikan_award.jpg",
      svgArt: "hotel_suimeikan",
      badges: ["🏆 日本百選旅館・綜合第 1 名", "♨️ 日本三大名泉・美人湯", "🍱 常磐餐廳・和洋會席晚餐", "👘 42㎡ 日式榻榻米大房", "🅿️ 免費停車"],
      desc: "榮獲第 51 屆《日本專家評選飯店・旅館百選》綜合第 1 名（款待、料理雙冠王）的頂級溫泉旅館！下呂溫泉與有馬、草津並稱「日本三大名泉」，泉質滑潤有「美人湯」之稱。水明館擁有檜木大浴場、野天風呂與高樓展望浴場三大名湯，傍晚抵達後先悠閒泡湯、逛溫泉街，晚上在常磐餐廳享用精緻和洋會席料理，隔天還有豐盛早餐與晨湯！"
    }
  },
  {
    id: 4,
    shortLabel: "D4",
    date: "4/7（三）",
    areaTitle: "白川鄉 ➔ 富山市區",
    theme: "世界遺產合掌村・最美星巴克與松川夜櫻",
    transportMode: "car",
    transportLabel: "🚗 自駕・東海北陸道",
    driveTime: "約 3.5 小時",
    routeSummary: "下呂溫泉 → 白川鄉合掌村 → 富岩運河環水公園星巴克 → 松川夜櫻",
    hotelName: "概念飯店 和休（連住 3 晚）",
    hotelEn: "Concept Hotel Wakyu・富山站前",
    routeMap: {
      regionTag: "岐阜下呂 ➔ 白川鄉 ➔ 富山市",
      themeColor: "#E87A90",
      bgTint: "#F5F9FC",
      pathD: "M 105 215 C 125 162, 195 142, 268 122 C 350 100, 425 95, 515 78",
      stops: [
        { x: 105, y: 215, label: "下呂溫泉", sub: "晨湯退房", icon: "♨️", anchor: "start" },
        { x: 268, y: 122, label: "白川鄉合掌村", sub: "世界遺產・午餐", icon: "🏡", anchor: "middle" },
        { x: 422, y: 92, label: "環水公園星巴克", sub: "運河午茶", icon: "☕", anchor: "middle" },
        { x: 515, y: 78, label: "松川・富山和休", sub: "夜櫻連住3晚", icon: "🌸", anchor: "end" }
      ],
      decor: "village"
    },
    spots: [
      {
        name: "白川鄉合掌村",
        romaji: "Shirakawa-gō Ogimachi",
        tag: "🏡 世界遺產",
        tagType: "sakura",
        image: "./images/d4_shirakawago.jpg",
        highlight: "宛如走進吉卜力童話世界！厚實的茅草人字屋頂在春日裡褪去大雪，換上翠綠山景與點點粉櫻相伴。登上城山展望台還能俯瞰整座合掌聚落的全景。",
        eatOrTip: "🍡 必吃推薦：合掌村內必嚐飛驒牛可樂餅、五平餅、烤飛驒牛串與道地蕎麥麵。記得先停村營「せせらぎ公園」停車場再走過吊橋進村！"
      },
      {
        name: "富岩運河環水公園・星巴克",
        romaji: "Fugan Unga Kansui Kōen Starbucks",
        tag: "☕ 世界最美星巴克",
        tagType: "food",
        image: "./images/d4_starbucks.jpg",
        svgArt: "starbucks_toyama",
        highlight: "曾獲選「全球最美星巴克」之一！大片落地玻璃面向開闊運河與天門橋，春天時河岸櫻花綻放，買杯咖啡坐在戶外草皮看著夕陽與水景，超級愜意。",
        eatOrTip: "💡 小提醒：傍晚就在富山站內的「とやマルシェ」大啖鮮甜的富山灣白蝦丼、螢烏賊或迴轉壽司！"
      },
      {
        name: "松川河岸・富山城址公園夜櫻",
        romaji: "Matsukawa / Toyama Jōshi Kōen",
        tag: "🌙 必看夜櫻",
        tagType: "night",
        image: "./images/d4_matsukawa_night.jpg",
        highlight: "同樣名列日本櫻花名所 100 選！約 500 株櫻花沿著松川兩岸綿延盛開，夜間燈光點亮後，平靜水面映出完美對稱的粉色倒影，美得像一幅水彩畫。",
        eatOrTip: "💡 小提醒：這晚先悠閒沿著河岸散步賞夜櫻，白天的松川遊覽船預留到最後一天早上視時間體驗。"
      }
    ],
    hotel: {
      name: "概念飯店 和休（連住 3 晚）",
      romaji: "Concept Hotel Wakyu",
      image: "./images/hotel_wakyu.jpg",
      svgArt: "hotel_wakyu",
      badges: ["🛏️ 連住三晚免搬行李", "🍳 附早餐", "🚉 近富山站超方便"],
      desc: "接下來三天以富山市為大本營，完全不用每天收行李！和休飯店融合現代與日式溫潤設計，距離富山車站、環水公園與美食街都非常近，無論開車出遊或搭新幹線都超省力。"
    }
  },
  {
    id: 5,
    shortLabel: "D5",
    date: "4/8（四）",
    areaTitle: "朝日舟川 ➔ 新潟高田城",
    theme: "此生必看！舟川春之四重奏與日本三大夜櫻之首",
    transportMode: "car",
    transportLabel: "🚗 自駕・北陸自動車道（來回富山）",
    driveTime: "往返約 4–5 小時",
    routeSummary: "富山 → 朝日町舟川「春之四重奏」→ 上越午餐 → 高田城址公園日夜櫻 → 返回富山",
    hotelName: "概念飯店 和休（第 2 晚）",
    hotelEn: "免換飯店・輕鬆回房休息",
    routeMap: {
      regionTag: "富山灣岸 ➔ 朝日町舟川 ➔ 新潟上越",
      themeColor: "#E06C88",
      bgTint: "#F4F9FF",
      pathD: "M 78 192 C 165 152, 235 128, 305 112 C 390 92, 462 84, 524 98",
      stops: [
        { x: 78, y: 192, label: "富山市", sub: "早上出發", icon: "🚗", anchor: "start" },
        { x: 288, y: 116, label: "朝日町舟川", sub: "春之四重奏", icon: "🌷", anchor: "middle" },
        { x: 430, y: 92, label: "上越市", sub: "在地午餐", icon: "🍜", anchor: "middle" },
        { x: 524, y: 98, label: "高田城址公園", sub: "三大夜櫻之首", icon: "🌙", anchor: "end" }
      ],
      decor: "alps"
    },
    spots: [
      {
        name: "朝日町舟川・春之四重奏",
        romaji: "Asahi Funagawa Haru no Shijūsō",
        tag: "🌸 奇蹟絕景",
        tagType: "sakura",
        image: "./images/d5_funagawa.jpg",
        highlight: "全旅程最夢幻的奇蹟畫面！潔白的北阿爾卑斯雪山、粉紅櫻花隧道、金黃油菜花田與火紅鬱金香，四重色彩在同一視野中奇蹟同框，美到令人屏息。",
        eatOrTip: "📸 拍照小提醒：上午順光時雪山最清晰，建議穿淺色系衣服拍照超上鏡！賞花季周邊有交通管制，依現場指引停車即可。"
      },
      {
        name: "新潟上越・高田城址公園（日夜櫻）",
        romaji: "Takada Jōshi Kōen",
        tag: "🌙 日本三大夜櫻之首",
        tagType: "night",
        image: "./images/d5_takada.jpg",
        highlight: "與上野、弘前並列「日本三大夜櫻」！約 4,000 株櫻花環繞護城河與古城三重櫓，超過 3,000 盞雪洞燈籠齊亮，在「極樂橋」與護城河畔可拍到古城、櫻花、水鏡三位一體的絕世美景。",
        eatOrTip: "🍢 必吃與提醒：公園內祭典氣氛濃厚，有超多屋台小吃可提前解決晚餐。夜間開車回富山約 2 小時，大家可以在車上放音樂陪駕駛聊天喔！"
      }
    ],
    hotel: {
      name: "概念飯店 和休（連住第 2 晚）",
      romaji: "Concept Hotel Wakyu",
      image: "./images/hotel_wakyu.jpg",
      svgArt: "hotel_wakyu",
      badges: ["🛏️ 續住免整理行李", "🚗 夜間返程輕鬆回房"],
      desc: "賞完高田城震撼夜櫻後，直接回到熟悉的和休飯店好好睡一覺！明天不開車，改搭優雅的北陸鐵道與新幹線一日遊，讓辛苦的駕駛好好放鬆一下。"
    }
  },
  {
    id: 6,
    shortLabel: "D6",
    date: "4/9（五）",
    areaTitle: "高岡 ➔ 金澤（鐵道日）",
    theme: "哆啦A夢電車・日本三名園兼六園與新幹線體驗",
    transportMode: "train",
    transportLabel: "🚄 鐵道一日遊（在來線・萬葉線・北陸新幹線）",
    driveTime: "租車留飯店・輕鬆搭火車",
    routeSummary: "富山站 → 高岡（哆啦A夢・古城公園）→ 金澤（金澤城・兼六園・寶可夢）→ 新幹線回富山",
    hotelName: "概念飯店 和休（第 3 晚）",
    hotelEn: "今晚整理行李・準備明早返程",
    routeMap: {
      regionTag: "北陸鐵道之旅・富山 ➔ 高岡 ➔ 金澤",
      themeColor: "#D86C92",
      bgTint: "#FDF6FA",
      pathD: "M 520 112 C 445 102, 370 105, 300 120 C 220 138, 152 162, 82 185",
      stops: [
        { x: 520, y: 112, label: "富山站", sub: "搭在來線出發", icon: "🚉", anchor: "end" },
        { x: 325, y: 115, label: "高岡", sub: "哆啦A夢・古城", icon: "🔔", anchor: "middle" },
        { x: 165, y: 158, label: "金澤城・兼六園", sub: "日本三名園", icon: "🌸", anchor: "middle" },
        { x: 82, y: 185, label: "金澤站", sub: "新幹線回富山", icon: "🚄", anchor: "start" }
      ],
      decor: "rail"
    },
    spots: [
      {
        name: "高岡 哆啦A夢散步道 & 萬葉線電車",
        romaji: "Doraemon no Sanpomichi / Man'yōsen",
        tag: "🔔 可愛打卡",
        tagType: "sakura",
        image: "./images/d6_doraemon.jpg",
        highlight: "高岡是哆啦A夢作者藤子・F・不二雄的故鄉！車站前的散步道有 12 座超可愛角色銅像，還有機會搭到從裡到外都是哆啦A夢彩繪的「萬葉線主題路面電車」！",
        eatOrTip: "💡 小提醒：電車班次固定，如果到站剛好快發車就先去搭，銅像散步道回程再慢慢拍！"
      },
      {
        name: "高岡古城公園",
        romaji: "Takaoka Kojō Kōen",
        tag: "🌸 護城河櫻花",
        tagType: "sakura",
        image: "./images/d6_takaoka_park.jpg",
        svgArt: "takaoka_park",
        highlight: "加賀前田家二代藩主建造的古城遺址，護城河面積佔全園三分之一！約 1,800 株櫻花垂落在水面，紅橋、古樹與粉色水鏡交織，清幽又好拍。",
        eatOrTip: "💡 小提醒：散步賞櫻完回到高岡站，接著搭在來線約 40 分鐘就能抵達金澤吃午餐。"
      },
      {
        name: "金澤城公園 & 兼六園",
        romaji: "Kanazawa-jō Kōen / Kenroku-en",
        tag: "🌸 日本三名園",
        tagType: "sakura",
        image: "./images/d6_kenrokuen.jpg",
        svgArt: "kenrokuen",
        highlight: "日本三大名園之首「兼六園」！招牌徽軫石燈籠、霞之池、曲水與滿園櫻花構成極致日式庭園美學；對面的金澤城公園石垣配粉櫻同樣氣勢非凡。",
        eatOrTip: "🍦 必吃推薦：來金澤一定要吃一支閃亮亮的「金箔霜淇淋」，還可以在茶屋喝杯宇治抹茶配和菓子！"
      },
      {
        name: "金澤寶可夢中心 & 車站晚餐",
        romaji: "Pokémon Center Kanazawa / Hyakubangai",
        tag: "🛍️ 購物美食",
        tagType: "shop",
        image: "./images/d6_pokemon.jpg",
        svgArt: "pokemon",
        highlight: "位於金澤站東口 FORUS 5F，門口有超華麗的美納斯迎賓雕像！逛完後就在車站「百番街」享用加賀料理、金澤咖哩或迴轉壽司。",
        eatOrTip: "🚄 體驗亮點：回程搭乘帥氣的「北陸新幹線」，只要約 20 分鐘就能咻一下回到富山站！"
      }
    ],
    hotel: {
      name: "概念飯店 和休（連住第 3 晚）",
      romaji: "Concept Hotel Wakyu",
      image: "./images/hotel_wakyu.jpg",
      svgArt: "hotel_wakyu",
      badges: ["🧳 整理戰利品與秤重", "✈️ 明天準備返程"],
      desc: "北陸行程的最後一晚！回到飯店可以悠閒整理這幾天買的伴手禮與戰利品，確認託運 20kg 與手提 7kg 額度，養足精神迎接最後一天的公路返程。"
    }
  },
  {
    id: 7,
    shortLabel: "D7",
    date: "4/10（六）",
    areaTitle: "郡上八幡 ➔ 中部機場返台",
    theme: "天空之城郡上八幡・機場必買蝦餅與滿載而歸",
    transportMode: "car",
    transportLabel: "🚗 自駕南下 ➔ ✈️ 樂桃 MM723 返台",
    driveTime: "直達機場約 4–5 小時",
    routeSummary: "富山（松川遊船選配）→ 郡上八幡城 → 莫內池／淡墨櫻（選停）→ 中部國際機場",
    hotelName: "溫暖的家（4/11 00:55 抵達桃園）",
    hotelEn: "樂桃 MM723｜22:45 中部國際機場起飛",
    routeMap: {
      regionTag: "富山南下 ➔ 岐阜郡上 ➔ 中部國際機場",
      themeColor: "#E87A90",
      bgTint: "#FFF7F4",
      pathD: "M 495 72 C 420 105, 345 128, 275 152 C 200 178, 138 195, 76 210",
      stops: [
        { x: 495, y: 72, label: "富山出發", sub: "遊船選配", icon: "⛵", anchor: "end" },
        { x: 318, y: 136, label: "郡上八幡城", sub: "老街午餐", icon: "🏯", anchor: "middle" },
        { x: 196, y: 178, label: "莫內池/淡墨櫻", sub: "視時間選停", icon: "🪷", anchor: "middle" },
        { x: 76, y: 210, label: "中部機場", sub: "還車・蝦餅・飛回", icon: "✈️", anchor: "start" }
      ],
      decor: "return"
    },
    spots: [
      {
        name: "富山・松川遊覽船",
        romaji: "Matsukawa Yūransen",
        tag: "✨ 早起選配",
        tagType: "optional",
        image: "./images/d7_matsukawa_boat.jpg",
        highlight: "搭乘紅白復古小船緩緩穿過松川的櫻花隧道，從水面仰望垂墜的粉色花海，是陸地上感受不到的浪漫視角（航程約 30 分鐘）。",
        eatOrTip: "💡 小提醒：先辦理退房再視早班船次決定是否搭乘；若想悠閒南下，也可以 08:30 直接出發前往郡上八幡。"
      },
      {
        name: "郡上八幡城 & 城下町老街",
        romaji: "Gujō Hachiman-jō",
        tag: "🏯 天空之城",
        tagType: "sakura",
        image: "./images/d7_gujo.jpg",
        svgArt: "gujo",
        highlight: "日本最古老的木造重建天守閣！佇立在山頂被櫻花與群山環繞，山腳下的城下町以清澈水渠與食品模型工藝聞名，散步起來靜謐迷人。",
        eatOrTip: "🍽️ 午餐推薦：在郡上老街品嚐飛驒牛料理、手打蕎麥麵或香烤香魚，感受岐阜山城慢步調。"
      },
      {
        name: "莫內池 ／ 根尾谷淡墨櫻",
        romaji: "Monet no Ike / Neodani Usuzumi-zakura",
        tag: "✨ 順路選停",
        tagType: "optional",
        image: "./images/d7_monet.jpg",
        secondImage: "./images/d7_usuzumi.jpg",
        svgArt: "monet",
        highlight: "兩處岐阜夢幻秘境：莫內池泉水清澈見底，錦鯉悠游睡蓮間宛如印象派油畫；淡墨櫻則是樹齡超過 1,500 年的日本三大巨櫻之一。",
        eatOrTip: "💡 小提醒：這兩站皆為彈性選停（最多擇一），若時間較緊或遇週六車潮，就直接開往中部國際機場最安心！"
      },
      {
        name: "中部國際機場・必買蝦餅與返台",
        romaji: "Chūbu Kokusai Kūkō / Ebi Senbei no Sato",
        tag: "🦐 伴手禮＆返程",
        tagType: "food",
        image: "./images/d7_airport_ebi.jpg",
        secondImage: "./images/d7_airport_flight.jpg",
        svgArt: "airport_ebi",
        highlight: "還車後直衝第 1 航廈的名古屋人氣名店「えびせんべいの里（蝦餅之里）」！綜合蝦餅超大包又涮嘴，是帶回台灣送親友的第一名伴手禮。",
        eatOrTip: "✈️ 返程小提醒：蝦餅店營業至 21:00，建議 19:00 前還完車先買好蝦餅整理進託運行李，20:15 前往樂桃櫃檯輕鬆報到（MM723 22:45 起飛）。"
      }
    ],
    hotel: {
      name: "平安返抵台灣・美好回憶滿滿",
      romaji: "桃園國際機場 4/11（日）00:55 抵達",
      svgArt: "home_sweet",
      badges: ["✈️ 樂桃 MM723", "🦐 記得留行李空間放蝦餅", "🌸 7天賞櫻大滿貫"],
      desc: "七天六夜的日本中部北陸櫻花自駕之旅圓滿畫下句點！從名古屋的鶴舞夜櫻、南信州天下第一櫻、下呂美人湯、世界遺產合掌村，到舟川春之四重奏與高田城夜櫻，每一幕都是專屬於我們四人的春日回憶。"
    }
  }
];
