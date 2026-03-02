// ─────────────────────────────────────────────────────────────────────────────
// Crystal Prompter — knowledge-base.js
// Product assistant database — no AI needed, pure keyword matching
// Update PRODUCT.images[] and PRODUCT.videoId with actual URLs/IDs
// ─────────────────────────────────────────────────────────────────────────────

// ── Product Info ──────────────────────────────────────────────────────────────
export const PRODUCT = {
  name:    'Crystal Prompter',
  model:   'Cue 24',
  tagline: 'Professional 24-Inch Teleprompter — Broadcast Quality',
  origin:  'South Korea',

  // ► UPDATE: Replace with actual product image URLs from crystalprompter.com
  images: [
    '', // Hero / main product image URL
    '', // Gallery image 2
    '', // Gallery image 3
    '', // Gallery image 4
    '', // Gallery image 5
  ],

  // ► UPDATE: YouTube video ID (the part after ?v= in the YouTube URL)
  // Example: 'dQw4w9WgXcQ'  ←  from https://youtube.com/watch?v=dQw4w9WgXcQ
  videoId: '',

  website:     'https://www.crystalprompter.com',
  productPage: 'https://www.crystalprompter.com/product',
};

// ── FAQ Database ──────────────────────────────────────────────────────────────
// keywords: strings to match in user's question (case-insensitive substring)
// answers:  one answer per language (en, ceb, fil, es, ko)
// showGallery / showVideo: triggers media in chat
const FAQS = [

  // ── 1. Greeting ─────────────────────────────────────────────────────────────
  {
    id: 'greeting',
    keywords: [
      'hello','hi ','hey ','howdy','good morning','good afternoon','good evening',
      'kumusta','maayong buntag','maayong hapon','maayong gabii',
      'magandang umaga','magandang hapon','magandang gabi',
      'hola','buenos días','buenas tardes','buenas noches',
      '안녕','안녕하세요','반갑습니다',
    ],
    answers: {
      en:  `Hello! 👋 Welcome to Crystal Prompter!\n\nI'm your product assistant. Ask me about:\n\n📌 Product info & specs\n💰 Pricing & payment\n🚚 Delivery & shipping\n🔧 Installation guide\n📸 Product gallery\n🎬 Demo video\n🏢 About the company\n\nWhat would you like to know about the Crystal Prompter Cue 24?`,
      ceb: `Kumusta! 👋 Maligayang pag-abot sa Crystal Prompter!\n\nAko ang imong product assistant. Mangutana ko bahin sa:\n\n📌 Impormasyon ug espesipikasyon sa produkto\n💰 Presyo ug bayad\n🚚 Delivery ug shipping\n🔧 Pag-install\n📸 Product gallery\n🎬 Demo video\n🏢 Bahin sa kompanya\n\nUnsa ang gusto nimong mahibal-an bahin sa Crystal Prompter Cue 24?`,
      fil: `Kumusta! 👋 Maligayang pagdating sa Crystal Prompter!\n\nAko ang inyong product assistant. Magtanong tungkol sa:\n\n📌 Impormasyon at detalye ng produkto\n💰 Presyo at bayad\n🚚 Delivery at shipping\n🔧 Pag-install\n📸 Product gallery\n🎬 Demo video\n🏢 Tungkol sa kumpanya\n\nAno ang gusto ninyong malaman tungkol sa Crystal Prompter Cue 24?`,
      es:  `¡Hola! 👋 ¡Bienvenido a Crystal Prompter!\n\nSoy su asistente de productos. Pregúnteme sobre:\n\n📌 Información y especificaciones del producto\n💰 Precios y métodos de pago\n🚚 Entrega y envío\n🔧 Guía de instalación\n📸 Galería de productos\n🎬 Video de demostración\n🏢 Sobre la empresa\n\n¿Qué le gustaría saber sobre el Crystal Prompter Cue 24?`,
      ko:  `안녕하세요! 👋 Crystal Prompter에 오신 것을 환영합니다!\n\n저는 제품 도우미입니다. 다음에 대해 질문하세요:\n\n📌 제품 정보 및 사양\n💰 가격 및 결제\n🚚 배송\n🔧 설치 가이드\n📸 제품 갤러리\n🎬 데모 동영상\n🏢 회사 소개\n\nCrystal Prompter Cue 24에 대해 무엇을 알고 싶으신가요?`,
    },
  },

  // ── 2. About / What is ──────────────────────────────────────────────────────
  {
    id: 'about',
    keywords: [
      'what is','what are','tell me about','about','describe','introduce','information','crystal prompter',
      'unsa ang','unsa siya','unsa kini',
      'ano ang','ano ito','pakilarawan','tungkol',
      'qué es','qué son','descripción','información',
      '무엇','뭐야','어떤','소개','크리스탈',
    ],
    answers: {
      en:  `"What is your company about?"\n"Can you tell me more about your company?"\n"When was your company founded?"\n"Who is the founder of your company?"\n"What services do you offer?"\n"What products do you specialize in?"\n"Where is your company located?"\n"Do you have a showroom or office?"\n"What makes your company different from others?"\n"What is your mission and vision?"\n"What kind of products do you manufacture?"\n"Are your products made locally or imported?"\n"Do you offer customized products?"\n"What industries do you serve?"\n"Do you export internationally?"\n"How many years have you been in business?"\n"Do you have certifications?"\n"Can I see your portfolio or previous projects?"\n"Do you have customer reviews?"\n"Are you an official manufacturer or distributor?"`,
      ceb: `Ang Crystal Prompter usa ka propesyonal nga teleprompter nga kompanya nga nakabase sa South Korea nga adunay kapin sa 20 ka tuig nga kasinatian.\n\nNagdisenyoha, nagprodukte, ug nagbaligya kami ug taas nga kalidad nga mga teleprompter nga gitiwala sa mga broadcaster, unibersidad, korporasyon, simbahan, ug gobyerno sa tibuok kalibutan.\n\n🔷 Flagship Product: Cue 24 — usa ka 24-pulgada nga propesyonal nga teleprompter nga nagsagol sa broadcast-grade nga kalidad ug kasayon sa paggamit.\n\nAng tanan nga produkto gihimo sa South Korea, naghatag ug premium nga kalidad sa kompetitibong presyo.`,
      fil: `Ang Crystal Prompter ay isang propesyonal na kumpanya ng teleprompter na nakabase sa South Korea na may mahigit 20 taon ng karanasan.\n\nNagdidisenyo, gumagawa, at nagbebenta kami ng mataas na kalidad na mga teleprompter na pinagkakatiwalaan ng mga broadcaster, unibersidad, korporasyon, simbahan, at gobyerno sa buong mundo.\n\n🔷 Flagship Product: Cue 24 — isang 24-pulgadang propesyonal na teleprompter na pinagsama ang broadcast-grade na kalidad at kadalian ng paggamit.\n\nLahat ng produkto ay ginagawa sa lokal na South Korea, tinitiyak ang premium na kalidad sa kompetitibong presyo.`,
      es:  `Crystal Prompter es una empresa profesional de teleprompters con sede en Corea del Sur con más de 20 años de experiencia.\n\nDiseñamos, fabricamos y vendemos teleprompters de alta calidad en los que confían emisoras, universidades, corporaciones, iglesias e instituciones gubernamentales en todo el mundo.\n\n🔷 Producto estrella: Cue 24 — un teleprompter profesional de 24 pulgadas que combina calidad de nivel broadcast con facilidad de uso.\n\nTodos los productos se fabrican localmente en Corea del Sur, garantizando calidad premium a precios competitivos.`,
      ko:  `Crystal Prompter는 20년 이상의 경험을 가진 한국의 전문 텔레프롬프터 회사입니다.\n\n전 세계 방송사, 대학교, 기업, 교회 및 정부 기관에서 신뢰하는 고품질 텔레프롬프터를 설계, 제조 및 판매합니다.\n\n🔷 대표 제품: Cue 24 — 방송 수준의 품질과 편리한 사용성을 겸비한 24인치 전문 텔레프롬프터.\n\n모든 제품은 한국에서 직접 제조하여 경쟁력 있는 가격에 프리미엄 품질을 보장합니다.`,
    },
  },

  // ── 3. Specifications ────────────────────────────────────────────────────────
  {
    id: 'specs',
    keywords: [
      'spec','specification','feature','screen size','brightness','inch','display','monitor','glass','dimension','technical','hardware','resolution','widescreen','16:9',
      'espesipikasyon','detalye','sukat','screen','pulgada',
      'espesipikasyon','mga detalye','laki','katangian',
      'especificaciones','características','tamaño','pantalla','brillo',
      '사양','스펙','특징','크기','인치','화면','모니터','밝기',
    ],
    answers: {
      en:  `Crystal Prompter Cue 24 — Full Specifications:\n\n📺 Screen: 24-inch widescreen (16:9 format)\n💡 Brightness: 1,000 cd/m² high-luminance monitor\n🔭 Glass: Low-iron polarized glass with micro-coating\n✨ Reflectance: 30% — optimized for broadcast\n🔄 Flip Control: Hardware flip board with external left/right mirror buttons\n🏗️ Design: 3-section modular system (Hood + Monitor + Base)\n⚡ Setup: Quick assembly in minutes\n📡 Compatibility: Broadcast cameras, DSLR, mirrorless, webcam setups\n\nThe 16:9 widescreen replaces traditional 4:3 formats, ideal for modern broadcast and YouTube production.`,
      ceb: `Crystal Prompter Cue 24 — Kumpletong Espesipikasyon:\n\n📺 Screen: 24-pulgada nga widescreen (16:9 format)\n💡 Kahayag: 1,000 cd/m² high-luminance monitor\n🔭 Salamin: Low-iron polarized glass nga adunay micro-coating\n✨ Reflectance: 30% — optimized para sa broadcast\n🔄 Flip Control: Hardware flip board nga adunay external left/right mirror buttons\n🏗️ Disenyo: 3-section modular system (Hood + Monitor + Base)\n⚡ Setup: Daling i-assemble sulod sa pipila ka minuto\n📡 Compatibility: Broadcast cameras, DSLR, mirrorless, webcam setups\n\nAng 16:9 widescreen nagpuli sa tradisyonal nga 4:3 formats, perpekto para sa modernong broadcast ug YouTube production.`,
      fil: `Crystal Prompter Cue 24 — Kumpletong Detalye:\n\n📺 Screen: 24-pulgadang widescreen (16:9 format)\n💡 Liwanag: 1,000 cd/m² high-luminance monitor\n🔭 Salamin: Low-iron polarized glass na may micro-coating\n✨ Reflectance: 30% — optimized para sa broadcast\n🔄 Flip Control: Hardware flip board na may external left/right mirror buttons\n🏗️ Disenyo: 3-section modular system (Hood + Monitor + Base)\n⚡ Setup: Mabilis na pag-assemble sa loob ng ilang minuto\n📡 Compatibility: Broadcast cameras, DSLR, mirrorless, webcam setups\n\nAng 16:9 widescreen ay pumapalit sa tradisyonal na 4:3 formats, perpekto para sa modernong broadcast at YouTube production.`,
      es:  `Crystal Prompter Cue 24 — Especificaciones completas:\n\n📺 Pantalla: Widescreen de 24 pulgadas (formato 16:9)\n💡 Brillo: Monitor de alta luminancia de 1,000 cd/m²\n🔭 Vidrio: Vidrio polarizado bajo en hierro con micro-recubrimiento\n✨ Reflectancia: 30% — optimizado para transmisiones\n🔄 Control flip: Tablero de volteo de hardware con botones externos\n🏗️ Diseño: Sistema modular de 3 secciones (Capucha + Monitor + Base)\n⚡ Configuración: Ensamblaje rápido en minutos\n📡 Compatibilidad: Cámaras de transmisión, DSLR, sin espejo, webcam\n\nEl widescreen 16:9 reemplaza los formatos 4:3 tradicionales, ideal para transmisiones modernas y producción de YouTube.`,
      ko:  `Crystal Prompter Cue 24 — 전체 사양:\n\n📺 화면: 24인치 와이드스크린 (16:9 형식)\n💡 밝기: 1,000 cd/m² 고휘도 모니터\n🔭 유리: 마이크로 코팅이 적용된 저철분 편광 유리\n✨ 반사율: 30% — 방송에 최적화\n🔄 플립 제어: 외부 좌/우 미러 버튼이 있는 하드웨어 플립 보드\n🏗️ 디자인: 3섹션 모듈식 시스템 (후드 + 모니터 + 베이스)\n⚡ 설치: 몇 분 만에 빠른 조립\n📡 호환성: 방송 카메라, DSLR, 미러리스, 웹캠 설정\n\n16:9 와이드스크린은 기존 4:3 형식을 대체하여 현대 방송 및 유튜브 제작에 이상적입니다.`,
    },
  },

  // ── 4. Price ─────────────────────────────────────────────────────────────────
  {
    id: 'price',
    keywords: [
      'price','cost','how much','rate','value','afford','expensive','cheap','money','dollar','peso','won','currency',
      'pila','presyo','bayad','kuwarta','barato','mahal','pila ang presyo',
      'magkano','halaga','mura',
      'precio','cuánto','costo','valor','barato','caro',
      '가격','얼마','비용','금액','원','저렴','비싸',
    ],
    answers: {
      en:  `Crystal Prompter Cue 24 Pricing:\n\n💰 Price: Low 2,000,000 KRW range\n\nCrystal Prompter achieves this competitive price by:\n• Manufacturing parts domestically in South Korea\n• Standardizing components to reduce production costs\n• Eliminating unnecessary parts — only what truly matters\n• Passing savings directly to you\n\n📞 Contact us for pricing in your local currency (USD, PHP, EUR, etc.) and available promotions:\n🌐 crystalprompter.com/product`,
      ceb: `Crystal Prompter Cue 24 Presyo:\n\n💰 Presyo: Ubos sa 2,000,000 KRW range\n\nNakab-ot sa Crystal Prompter ang kompetitibong presyo pinaagi sa:\n• Paghimo ug mga parte sa South Korea\n• Pag-standardize sa mga component aron makunan ang gastos\n• Pag-alis sa dili kinahanglanong mga parte — ang importante ra\n• Direktang paghatag sa tipanan kanimo\n\n📞 Kontaka kami para sa presyo sa imong lokal nga pera (PHP, USD, EUR, atbp.) ug mga promosyon:\n🌐 crystalprompter.com/product`,
      fil: `Crystal Prompter Cue 24 Presyo:\n\n💰 Presyo: Mababang 2,000,000 KRW na hanay\n\nNaabot ng Crystal Prompter ang kompetitibong presyo sa pamamagitan ng:\n• Paggawa ng mga bahagi sa lokal na South Korea\n• Pag-standardize ng mga component upang mabawasan ang gastos\n• Pag-aalis ng hindi kinakailangang mga bahagi — ang mahalaga lamang\n• Direktang pagtipid sa inyo\n\n📞 Makipag-ugnayan sa amin para sa presyo sa inyong lokal na pera (PHP, USD, EUR, atbp.) at mga promosyon:\n🌐 crystalprompter.com/product`,
      es:  `Precio del Crystal Prompter Cue 24:\n\n💰 Precio: Rango bajo de 2,000,000 KRW\n\nCrystal Prompter logra este precio competitivo mediante:\n• Fabricación de piezas localmente en Corea del Sur\n• Estandarización de componentes para reducir costos\n• Eliminación de piezas innecesarias — solo lo esencial\n• Transferencia directa de ahorros al cliente\n\n📞 Contáctenos para precios en su moneda local (USD, EUR, etc.) y promociones disponibles:\n🌐 crystalprompter.com/product`,
      ko:  `Crystal Prompter Cue 24 가격:\n\n💰 가격: 200만원대 초반\n\nCrystal Prompter가 경쟁력 있는 가격을 달성하는 방법:\n• 한국 내에서 부품 직접 제조\n• 부품 표준화로 생산 비용 절감\n• 불필요한 부품 제거 — 필요한 것만\n• 절감된 비용을 고객에게 직접 전달\n\n📞 현지 통화(USD, KRW, 기타) 가격 및 프로모션은 문의해 주세요:\n🌐 crystalprompter.com/product`,
    },
  },

  // ── 5. Payment ───────────────────────────────────────────────────────────────
  {
    id: 'payment',
    keywords: [
      'payment','pay','credit card','bank transfer','cash','installment','method of payment','how to pay',
      'paraan sa bayad','credit card','bank transfer','pagnabayad',
      'paraan ng bayad','credit card','bangko','pag-bayad',
      'pago','método de pago','cómo pagar','tarjeta','transferencia',
      '결제','지불','신용카드','계좌이체','어떻게 결제',
    ],
    answers: {
      en:  `Crystal Prompter Payment Methods:\n\n💳 Credit Card\n🏦 Bank Transfer (Wire Transfer)\n\nFor international orders, payment options may vary by region.\n\n📌 How to order:\n1. Visit crystalprompter.com/product\n2. Select your desired product\n3. Contact us via the inquiry form\n4. Our team will provide invoice and payment details\n\n🌐 crystalprompter.com`,
      ceb: `Mga Paraan sa Bayad sa Crystal Prompter:\n\n💳 Credit Card\n🏦 Bank Transfer (Wire Transfer)\n\nPara sa mga internasyonal nga order, ang mga opsyon sa bayad mahimong mag-ilis-ilis depende sa rehiyon.\n\n📌 Unsaon pag-order:\n1. Bisita ang crystalprompter.com/product\n2. Pilia ang imong gusto nga produkto\n3. Kontaka kami pinaagi sa inquiry form\n4. Ang among team maghatag ug invoice ug detalye sa bayad\n\n🌐 crystalprompter.com`,
      fil: `Mga Paraan ng Bayad ng Crystal Prompter:\n\n💳 Credit Card\n🏦 Bank Transfer (Wire Transfer)\n\nPara sa mga internasyonal na order, ang mga opsyon sa bayad ay maaaring mag-iba ayon sa rehiyon.\n\n📌 Paano mag-order:\n1. Bisitahin ang crystalprompter.com/product\n2. Piliin ang nais na produkto\n3. Makipag-ugnayan sa amin sa pamamagitan ng inquiry form\n4. Ang aming team ay magbibigay ng invoice at detalye ng bayad\n\n🌐 crystalprompter.com`,
      es:  `Métodos de pago de Crystal Prompter:\n\n💳 Tarjeta de crédito\n🏦 Transferencia bancaria\n\nPara pedidos internacionales, las opciones de pago pueden variar según la región.\n\n📌 Cómo pedir:\n1. Visita crystalprompter.com/product\n2. Selecciona el producto deseado\n3. Contáctenos a través del formulario de consulta\n4. Nuestro equipo proporcionará factura y detalles de pago\n\n🌐 crystalprompter.com`,
      ko:  `Crystal Prompter 결제 방법:\n\n💳 신용카드\n🏦 은행 이체 (전신 송금)\n\n해외 주문의 경우 지역에 따라 결제 옵션이 다를 수 있습니다.\n\n📌 주문 방법:\n1. crystalprompter.com/product 방문\n2. 원하는 제품 선택\n3. 문의 양식으로 연락\n4. 담당자가 청구서 및 결제 정보 제공\n\n🌐 crystalprompter.com`,
    },
  },

  // ── 6. Delivery / Shipping ───────────────────────────────────────────────────
  {
    id: 'delivery',
    keywords: [
      'delivery','shipping','ship','deliver','how long','when arrive','international','worldwide','days','weeks','estimated',
      'pagpadala','shipping','pila ka adlaw','kanus-a moabot',
      'pagpapadala','delivery','kailan','gaano katagal','internasyonal',
      'entrega','envío','enviar','cuánto tiempo','cuando llega','internacional',
      '배송','배달','언제','얼마나','국제','해외','배달 시간',
    ],
    answers: {
      en:  `Crystal Prompter Delivery Information:\n\n🇰🇷 South Korea (domestic): 3–5 business days\n🌏 International Shipping: Available to many countries worldwide\n\nShipping rates and delivery times for international orders vary by destination.\n\n📦 To get a shipping quote for your country:\n→ Visit crystalprompter.com\n→ Use the contact/inquiry form\n→ Our team will provide shipping cost and estimated delivery time\n\nAll orders are carefully packaged to ensure safe delivery.`,
      ceb: `Impormasyon sa Delivery sa Crystal Prompter:\n\n🇰🇷 South Korea (lokal): 3–5 ka araw sa negosyo\n🌏 Internasyonal nga Shipping: Available sa daghang mga bansa sa tibuok kalibutan\n\nAng mga shipping rate ug delivery time para sa mga internasyonal nga order mag-ilis-ilis depende sa destinasyon.\n\n📦 Para makakuha ug shipping quote para sa imong bansa:\n→ Bisita ang crystalprompter.com\n→ Gamiton ang contact/inquiry form\n→ Ang among team maghatag ug shipping cost ug estimated delivery time\n\nAng tanan nga mga order maampingong gi-package aron masigurado ang luwas nga delivery.`,
      fil: `Impormasyon sa Delivery ng Crystal Prompter:\n\n🇰🇷 South Korea (lokal): 3–5 araw ng negosyo\n🌏 Internasyonal na Shipping: Available sa maraming bansa sa buong mundo\n\nAng mga shipping rate at delivery time para sa mga internasyonal na order ay nag-iiba ayon sa destinasyon.\n\n📦 Para makakuha ng shipping quote para sa inyong bansa:\n→ Bisitahin ang crystalprompter.com\n→ Gamitin ang contact/inquiry form\n→ Ang aming team ay magbibigay ng shipping cost at estimated delivery time\n\nLahat ng order ay maingat na naka-package para masiguro ang ligtas na paghahatid.`,
      es:  `Información de entrega de Crystal Prompter:\n\n🇰🇷 Corea del Sur (nacional): 3–5 días hábiles\n🌏 Envío internacional: Disponible a muchos países de todo el mundo\n\nLas tarifas de envío y los tiempos de entrega para pedidos internacionales varían según el destino.\n\n📦 Para obtener una cotización de envío para su país:\n→ Visite crystalprompter.com\n→ Use el formulario de contacto/consulta\n→ Nuestro equipo proporcionará el costo de envío y el tiempo estimado de entrega\n\nTodos los pedidos se empaquetan cuidadosamente para garantizar una entrega segura.`,
      ko:  `Crystal Prompter 배송 정보:\n\n🇰🇷 한국 (국내): 영업일 기준 3–5일\n🌏 국제 배송: 전 세계 많은 국가로 가능\n\n해외 주문의 배송비 및 배송 시간은 목적지에 따라 다릅니다.\n\n📦 귀하의 국가로의 배송 견적을 받으려면:\n→ crystalprompter.com 방문\n→ 문의 양식 사용\n→ 담당자가 배송비 및 예상 배송 시간 안내\n\n모든 주문은 안전한 배송을 보장하기 위해 꼼꼼하게 포장됩니다.`,
    },
  },

  // ── 7. Installation / Setup ──────────────────────────────────────────────────
  {
    id: 'installation',
    showGallery: false,
    keywords: [
      'install','setup','assemble','set up','how to set','how to assemble','put together','mount','connect','easy to set','step','guide',
      'i-install','setup','i-set up','ibutang','i-connect','pag-assemble','unsaon',
      'i-install','pag-setup','i-assemble','ilagay','ikonekta','mag-set up','paano',
      'instalar','configurar','ensamblar','montar','cómo instalar','cómo configurar','pasos',
      '설치','셋업','조립','어떻게 설치','설정','단계',
    ],
    answers: {
      en:  `Crystal Prompter Cue 24 — Installation Guide:\n\n1️⃣ Place the base/stand on a stable surface\n2️⃣ Mount the monitor securely onto the stand\n3️⃣ Attach the hood unit (with glass) to the monitor frame\n4️⃣ Connect the display cable from the monitor to your device\n5️⃣ Press the hardware flip button to set correct left-right screen orientation\n6️⃣ Adjust the angle & height to align with your camera lens\n7️⃣ Install your teleprompter software and mirror the display output\n\n✅ Total setup time: Just a few minutes!\n\nThe 3-section modular design makes disassembly equally fast for on-location shoots.`,
      ceb: `Crystal Prompter Cue 24 — Installation Guide:\n\n1️⃣ Ibutang ang base/stand sa lig-on nga lugar\n2️⃣ I-mount ang monitor sa stand\n3️⃣ I-attach ang hood unit (nga adunay salamin) sa monitor frame\n4️⃣ I-connect ang display cable gikan sa monitor sa imong device\n5️⃣ Pindota ang hardware flip button para sa tamang left-right screen orientation\n6️⃣ I-adjust ang angle ug taas aron ma-align sa imong camera lens\n7️⃣ I-install ang imong teleprompter software ug i-mirror ang display output\n\n✅ Total setup time: Pipila lang ka minuto!\n\nAng 3-section modular design nagpahimulos usab ug daling pag-disassemble para sa on-location nga mga shoot.`,
      fil: `Crystal Prompter Cue 24 — Installation Guide:\n\n1️⃣ Ilagay ang base/stand sa matatag na lugar\n2️⃣ I-mount ang monitor sa stand\n3️⃣ I-attach ang hood unit (na may salamin) sa monitor frame\n4️⃣ I-connect ang display cable mula sa monitor sa inyong device\n5️⃣ Pindutin ang hardware flip button para sa tamang left-right screen orientation\n6️⃣ I-adjust ang anggulo at taas upang ma-align sa inyong camera lens\n7️⃣ I-install ang inyong teleprompter software at i-mirror ang display output\n\n✅ Kabuuang oras ng setup: Ilang minuto lamang!\n\nAng 3-section modular design ay nagbibigay din ng mabilis na disassembly para sa on-location na mga shoot.`,
      es:  `Crystal Prompter Cue 24 — Guía de instalación:\n\n1️⃣ Coloque la base/soporte en una superficie estable\n2️⃣ Monte el monitor de forma segura en el soporte\n3️⃣ Conecte la unidad de capucha (con vidrio) al marco del monitor\n4️⃣ Conecte el cable de pantalla del monitor a su dispositivo\n5️⃣ Presione el botón de volteo de hardware para la orientación correcta\n6️⃣ Ajuste el ángulo y la altura para alinearse con el lente de su cámara\n7️⃣ Instale su software de teleprompter y refleje la salida de pantalla\n\n✅ Tiempo total de configuración: ¡Solo unos minutos!\n\nEl diseño modular de 3 secciones permite un desmontaje igualmente rápido para rodajes en exteriores.`,
      ko:  `Crystal Prompter Cue 24 — 설치 가이드:\n\n1️⃣ 베이스/스탠드를 안정적인 표면에 놓으세요\n2️⃣ 스탠드에 모니터를 안전하게 장착하세요\n3️⃣ 후드 유닛(유리 포함)을 모니터 프레임에 부착하세요\n4️⃣ 모니터에서 기기로 디스플레이 케이블을 연결하세요\n5️⃣ 하드웨어 플립 버튼을 눌러 올바른 좌우 화면 방향을 설정하세요\n6️⃣ 카메라 렌즈에 맞도록 각도와 높이를 조정하세요\n7️⃣ 텔레프롬프터 소프트웨어를 설치하고 디스플레이 출력을 미러링하세요\n\n✅ 총 설치 시간: 몇 분 만에 완료!\n\n3섹션 모듈식 디자인으로 현장 촬영을 위한 분해도 빠르게 가능합니다.`,
    },
  },

  // ── 8. Target Users / Who is it for ─────────────────────────────────────────
  {
    id: 'target',
    keywords: [
      'who is it for','for whom','target','user','professional','broadcaster','youtuber','church','corporate','student','beginner','suitable','use case',
      'para kang kinsa','para kanino','pwede gamiton','angay',
      'para kanino','sino','pwedeng gamitin','angkop',
      'para quién','quién puede','adecuado para','usuario',
      '누가','위한','적합','대상','사용자',
    ],
    answers: {
      en:  `The Crystal Prompter Cue 24 is designed for:\n\n📡 Broadcast journalists & news anchors\n🎬 Video content creators & YouTubers\n🏢 Corporate presenters & executives\n⛪ Church & event speakers\n🎓 Universities & educational institutions\n🎥 Film studios & advertising agencies\n🏛️ Government institutions\n🌟 Beginners & professionals alike\n\nWhether you're just starting out or a seasoned broadcaster, Crystal Prompter delivers the performance you need to read scripts naturally and confidently on camera — maintaining direct eye contact with your audience at all times.`,
      ceb: `Ang Crystal Prompter Cue 24 gipamuhat alang sa:\n\n📡 Mga broadcast journalist ug news anchor\n🎬 Mga video content creator ug YouTuber\n🏢 Mga corporate presenter ug executive\n⛪ Mga nagsumod sa simbahan ug evento\n🎓 Mga unibersidad ug institusyong pang-edukasyon\n🎥 Mga film studio ug advertising agency\n🏛️ Mga institusyong pamahalaang\n🌟 Mga bag-uhan ug propesyonal\n\nBisan bag-uhan ka o eksperiyadong broadcaster, ang Crystal Prompter naghatag sa performance nga kinahanglan nimo aron mabasa ang mga script nga natural ug may pagtuo — pinagsaligan ang direktang eye contact sa imong audience sa tanan nga oras.`,
      fil: `Ang Crystal Prompter Cue 24 ay dinisenyo para sa:\n\n📡 Mga broadcast journalist at news anchor\n🎬 Mga video content creator at YouTuber\n🏢 Mga corporate presenter at executive\n⛪ Mga ispiker sa simbahan at evento\n🎓 Mga unibersidad at institusyong pang-edukasyon\n🎥 Mga film studio at advertising agency\n🏛️ Mga institusyong pampamahalaan\n🌟 Mga baguhan at propesyonal\n\nMaging baguhan ka man o bihasang broadcaster, ang Crystal Prompter ay nagbibigay ng pagganap na kailangan mo upang mabasa ang mga script nang natural at may kumpiyansa — pinapanatili ang direktang eye contact sa inyong audience sa lahat ng oras.`,
      es:  `El Crystal Prompter Cue 24 está diseñado para:\n\n📡 Periodistas de broadcast y presentadores de noticias\n🎬 Creadores de contenido de video y YouTubers\n🏢 Presentadores corporativos y ejecutivos\n⛪ Oradores de iglesias y eventos\n🎓 Universidades e instituciones educativas\n🎥 Estudios cinematográficos y agencias de publicidad\n🏛️ Instituciones gubernamentales\n🌟 Principiantes y profesionales\n\nYa sea que esté comenzando o sea un experimentado presentador, Crystal Prompter ofrece el rendimiento que necesita para leer guiones de forma natural y con confianza ante la cámara, manteniendo contacto visual directo con su audiencia en todo momento.`,
      ko:  `Crystal Prompter Cue 24는 다음을 위해 설계되었습니다:\n\n📡 방송 저널리스트 및 뉴스 앵커\n🎬 동영상 콘텐츠 크리에이터 및 유튜버\n🏢 기업 발표자 및 임원\n⛪ 교회 및 행사 연설자\n🎓 대학교 및 교육 기관\n🎥 영화 스튜디오 및 광고 대행사\n🏛️ 정부 기관\n🌟 초보자 및 전문가 모두\n\n초보자든 숙련된 방송인이든 Crystal Prompter는 카메라 앞에서 자연스럽고 자신감 있게 대본을 읽으며 항상 시청자와 직접 눈 맞춤을 유지하는 데 필요한 성능을 제공합니다.`,
    },
  },

  // ── 9. Products / Models ─────────────────────────────────────────────────────
  {
    id: 'models',
    keywords: [
      'model','models','product line','lineup','available','range','series','cue24','cue 24','12 inch','27 inch','pgm monitor','all products',
      'produkto','modelo','available nga',
      'produkto','modelo','mga available',
      'modelo','producto','línea','disponible','serie',
      '모델','제품','라인업','시리즈','종류',
    ],
    answers: {
      en:  `Crystal Prompter Product Lineup:\n\n🔷 Cue 24 (Flagship)\n   24-inch professional, 1000 cd/m² brightness, hardware flip board\n   → Perfect for studios & professional shoots\n\n🔷 12-inch iPad Teleprompter\n   Ultra-simple design for effortless on-site performance\n\n🔷 27-inch Teleprompter\n   Lightweight & affordable DIY design for easy monitor mounting\n\n🔷 Angle-Adjustable PGM Monitor\n   Built-in screen flip function, designed specifically for teleprompters\n\nVisit crystalprompter.com/product for the complete catalog.`,
      ceb: `Crystal Prompter Product Lineup:\n\n🔷 Cue 24 (Flagship)\n   24-pulgada nga propesyonal, 1000 cd/m² brightness, hardware flip board\n   → Perpekto para sa mga studio ug propesyonal nga shoot\n\n🔷 12-pulgada nga iPad Teleprompter\n   Ultra-simple nga disenyo para sa daling on-site performance\n\n🔷 27-pulgada nga Teleprompter\n   Magaan ug abot-kayang DIY nga disenyo para sa daling pag-mount sa monitor\n\n🔷 Angle-Adjustable PGM Monitor\n   Built-in screen flip function, espesyal nga gipamuhat para sa teleprompter\n\nBisita ang crystalprompter.com/product para sa kumpletong catalog.`,
      fil: `Crystal Prompter Product Lineup:\n\n🔷 Cue 24 (Flagship)\n   24-pulgadang propesyonal, 1000 cd/m² na liwanag, hardware flip board\n   → Perpekto para sa mga studio at propesyonal na shoot\n\n🔷 12-pulgadang iPad Teleprompter\n   Ultra-simple na disenyo para sa madaling on-site na pagganap\n\n🔷 27-pulgadang Teleprompter\n   Magaan at abot-kayang DIY na disenyo para sa madaling pag-mount ng monitor\n\n🔷 Angle-Adjustable PGM Monitor\n   Built-in screen flip function, espesyal na dinisenyo para sa teleprompter\n\nBisitahin ang crystalprompter.com/product para sa kumpletong catalog.`,
      es:  `Línea de productos Crystal Prompter:\n\n🔷 Cue 24 (Insignia)\n   Profesional de 24 pulgadas, 1000 cd/m² de brillo, tablero flip de hardware\n   → Perfecto para estudios y rodajes profesionales\n\n🔷 Teleprompter de iPad de 12 pulgadas\n   Diseño ultra simple para un rendimiento sin esfuerzo en el lugar\n\n🔷 Teleprompter de 27 pulgadas\n   Diseño DIY ligero y asequible para fácil montaje del monitor\n\n🔷 Monitor PGM de ángulo ajustable\n   Función de volteo de pantalla incorporada, diseñada específicamente para teleprompters\n\nVisite crystalprompter.com/product para el catálogo completo.`,
      ko:  `Crystal Prompter 제품 라인업:\n\n🔷 Cue 24 (주력 제품)\n   24인치 전문, 1000 cd/m² 밝기, 하드웨어 플립 보드\n   → 스튜디오 및 전문 촬영에 적합\n\n🔷 12인치 iPad 텔레프롬프터\n   현장 성능을 위한 초간단 디자인\n\n🔷 27인치 텔레프롬프터\n   모니터를 쉽게 장착할 수 있는 가볍고 경제적인 DIY 디자인\n\n🔷 각도 조절 PGM 모니터\n   텔레프롬프터 전용으로 설계된 내장 화면 전환 기능\n\n전체 카탈로그는 crystalprompter.com/product를 방문해 주세요.`,
    },
  },

  // ── 10. Glass / Optics ──────────────────────────────────────────────────────
  {
    id: 'glass',
    keywords: [
      'glass','optics','reflection','reflectance','mirror','optical','transparent','clarity','clear','polarized','beam splitter',
      'salamin','klaro','transparente','refleksyon',
      'salamin','malinaw','transparente','refleksyon',
      'vidrio','óptica','reflejo','transparente','claridad','espejo',
      '유리','광학','반사','투명','선명','편광',
    ],
    answers: {
      en:  `Crystal Prompter's Premium Glass Technology:\n\n🔭 Type: Low-iron polarized glass with micro-coating\n✨ Reflectance: 30% — precision-optimized for broadcasting\n🎯 How it works: The glass reflects your script text clearly while remaining transparent to the camera behind it\n👁️ Result: Talent reads naturally with no visible eye movement, maintaining direct eye contact with the audience\n\n🏆 Advantage over standard glass:\n• Low-iron content = superior clarity\n• Minimal color distortion\n• Micro-coating reduces glare\n• Professional broadcast quality`,
      ceb: `Premium Glass Technology sa Crystal Prompter:\n\n🔭 Klase: Low-iron polarized glass nga adunay micro-coating\n✨ Reflectance: 30% — precision-optimized para sa broadcasting\n🎯 Giunsa kini paglihok: Ang salamin nagpakita ug klaro nga texto sa imong script samtang nagpabilin nga transparent sa kamera sa likod niini\n👁️ Resulta: Ang talent nagbasa nga natural nga walay makita nga paglihok sa mata, nagpadayon ug direktang eye contact sa audience\n\n🏆 Benepisyo kumpara sa standard nga salamin:\n• Low-iron content = mas superior nga kaklaro\n• Minimal nga color distortion\n• Micro-coating nagkunhod ug glare\n• Propesyonal nga broadcast quality`,
      fil: `Premium Glass Technology ng Crystal Prompter:\n\n🔭 Uri: Low-iron polarized glass na may micro-coating\n✨ Reflectance: 30% — precision-optimized para sa broadcasting\n🎯 Paano ito gumagana: Ang salamin ay malinaw na nagpapakita ng inyong script text habang nananatiling transparent sa camera sa likod nito\n👁️ Resulta: Natural na nagbabasa ang talent nang walang makitang galaw ng mata, pinapanatili ang direktang eye contact sa audience\n\n🏆 Kalamangan kumpara sa karaniwang salamin:\n• Low-iron content = mas mahusay na kalinawan\n• Minimal na color distortion\n• Micro-coating nagbabawas ng glare\n• Propesyonal na broadcast quality`,
      es:  `Tecnología de vidrio premium de Crystal Prompter:\n\n🔭 Tipo: Vidrio polarizado bajo en hierro con micro-recubrimiento\n✨ Reflectancia: 30% — optimizado con precisión para transmisiones\n🎯 Cómo funciona: El vidrio refleja claramente el texto de su guión mientras permanece transparente para la cámara detrás\n👁️ Resultado: El talento lee de forma natural sin movimiento visible de los ojos, manteniendo contacto visual directo\n\n🏆 Ventaja sobre el vidrio estándar:\n• Bajo en hierro = claridad superior\n• Mínima distorsión de color\n• El micro-recubrimiento reduce el deslumbramiento\n• Calidad de broadcast profesional`,
      ko:  `Crystal Prompter 프리미엄 유리 기술:\n\n🔭 유형: 마이크로 코팅이 적용된 저철분 편광 유리\n✨ 반사율: 30% — 방송에 정밀 최적화\n🎯 작동 원리: 유리는 뒤의 카메라에 투명하게 유지하면서 대본 텍스트를 선명하게 반사합니다\n👁️ 결과: 탤런트가 눈 움직임 없이 자연스럽게 읽어 시청자와 항상 직접 눈 맞춤\n\n🏆 일반 유리 대비 장점:\n• 저철분 = 우수한 선명도\n• 최소한의 색상 왜곡\n• 마이크로 코팅으로 눈부심 감소\n• 전문 방송 수준의 품질`,
    },
  },

  // ── 11. Warranty / Support ───────────────────────────────────────────────────
  {
    id: 'warranty',
    keywords: [
      'warranty','guarantee','support','repair','broken','defect','after sales','service','customer service',
      'garantiya','warranty','suporta','pag-ayo','nasira',
      'garantiya','warranty','suporta','pagkumpuni','nasira',
      'garantía','servicio','reparación','soporte','postventa',
      '보증','워런티','수리','서비스','AS','고장','지원',
    ],
    answers: {
      en:  `Crystal Prompter After-Sales Support:\n\n🛡️ The Cue 24 comes with a manufacturer warranty\n\nFor warranty details, repairs, or after-sales support:\n\n🌐 Website: crystalprompter.com\n📋 Contact/Inquiry form available on the website\n\n💡 Our team is dedicated to ensuring you get the most from your Crystal Prompter.\n\nAs the manufacturer, we handle all warranty claims directly — no third-party service centers needed.`,
      ceb: `Crystal Prompter After-Sales Support:\n\n🛡️ Ang Cue 24 adunay garantiya gikan sa manufacturer\n\nPara sa detalye sa garantiya, pag-ayo, o suporta pagkatapos ng pagpalit:\n\n🌐 Website: crystalprompter.com\n📋 Contact/Inquiry form available sa website\n\n💡 Ang among team nagsisig aron masigurado nga makuha nimo ang pinaka-dako sa imong Crystal Prompter.\n\nBilang manufacturer, among gi-handle ang tanan nga warranty claims direkta — walay kinahanglanang third-party service center.`,
      fil: `Crystal Prompter After-Sales Support:\n\n🛡️ Ang Cue 24 ay may kasamang garantiya mula sa manufacturer\n\nPara sa mga detalye ng garantiya, pagkumpuni, o suporta pagkatapos ng pagbili:\n\n🌐 Website: crystalprompter.com\n📋 Available ang Contact/Inquiry form sa website\n\n💡 Ang aming team ay nakatuon sa pagtiyak na makuha ninyo ang pinakamataas mula sa inyong Crystal Prompter.\n\nBilang manufacturer, direkta naming hawak ang lahat ng warranty claims — hindi na kailangan ng third-party service centers.`,
      es:  `Soporte postventa de Crystal Prompter:\n\n🛡️ El Cue 24 viene con garantía del fabricante\n\nPara detalles de garantía, reparaciones o soporte postventa:\n\n🌐 Sitio web: crystalprompter.com\n📋 Formulario de contacto/consulta disponible en el sitio web\n\n💡 Nuestro equipo está dedicado a garantizar que obtenga el máximo provecho de su Crystal Prompter.\n\nComo fabricante, manejamos todas las reclamaciones de garantía directamente, sin necesidad de centros de servicio de terceros.`,
      ko:  `Crystal Prompter 애프터 서비스:\n\n🛡️ Cue 24에는 제조사 보증이 포함되어 있습니다\n\n보증 세부 사항, 수리 또는 애프터 서비스:\n\n🌐 웹사이트: crystalprompter.com\n📋 웹사이트에서 문의 양식 이용 가능\n\n💡 저희 팀은 Crystal Prompter를 최대한 활용할 수 있도록 최선을 다하고 있습니다.\n\n제조사로서 모든 보증 클레임을 직접 처리합니다 — 서드파티 서비스 센터 불필요.`,
    },
  },

  // ── 12. Gallery / Photos ─────────────────────────────────────────────────────
  {
    id: 'gallery',
    showGallery: true,
    keywords: [
      'gallery','photo','picture','image','show','look like','appearance','design','show product','visual',
      'gallery','litrato','hulagway','ipakita','tan-awa',
      'gallery','larawan','litrato','ipakita','hitsura',
      'galería','foto','imagen','mostrar','aspecto','diseño',
      '갤러리','사진','이미지','보여줘','모습','외관',
    ],
    answers: {
      en:  `Here are the Crystal Prompter Cue 24 product photos! 📸\n\nThe Cue 24 features a sleek professional design:\n• Premium 24-inch widescreen display\n• Clean modular hood with low-iron polarized glass\n• Sturdy adjustable stand/base\n• Hardware flip control panel\n\nFor the full product gallery in high resolution, visit:\n🌐 crystalprompter.com/product`,
      ceb: `Ania ang mga litrato sa Crystal Prompter Cue 24! 📸\n\nAng Cue 24 adunay elegante ug propesyonal nga disenyo:\n• Premium 24-pulgada nga widescreen display\n• Clean modular hood nga adunay low-iron polarized glass\n• Lig-on nga adjustable stand/base\n• Hardware flip control panel\n\nPara sa kumpletong product gallery sa high resolution, bisita:\n🌐 crystalprompter.com/product`,
      fil: `Narito ang mga larawan ng Crystal Prompter Cue 24! 📸\n\nAng Cue 24 ay may elegante at propesyonal na disenyo:\n• Premium 24-pulgadang widescreen display\n• Malinaw na modular hood na may low-iron polarized glass\n• Matibay na adjustable stand/base\n• Hardware flip control panel\n\nPara sa kumpletong product gallery sa mataas na resolusyon, bisitahin:\n🌐 crystalprompter.com/product`,
      es:  `¡Aquí están las fotos del producto Crystal Prompter Cue 24! 📸\n\nEl Cue 24 presenta un diseño elegante y profesional:\n• Pantalla widescreen premium de 24 pulgadas\n• Capucha modular limpia con vidrio polarizado bajo en hierro\n• Base/soporte ajustable resistente\n• Panel de control flip de hardware\n\nPara la galería completa en alta resolución, visita:\n🌐 crystalprompter.com/product`,
      ko:  `Crystal Prompter Cue 24 제품 사진입니다! 📸\n\nCue 24는 세련되고 전문적인 디자인을 갖추고 있습니다:\n• 프리미엄 24인치 와이드스크린 디스플레이\n• 저철분 편광 유리가 있는 깔끔한 모듈식 후드\n• 견고한 조절 가능한 스탠드/베이스\n• 하드웨어 플립 컨트롤 패널\n\n고해상도 전체 갤러리는 다음을 방문하세요:\n🌐 crystalprompter.com/product`,
    },
  },

  // ── 13. Video / Demo ─────────────────────────────────────────────────────────
  {
    id: 'video',
    showVideo: true,
    keywords: [
      'video','demo','demonstration','how it works','watch','youtube','showcase','preview','show video',
      'video','demo','makita','demonstration','youtube',
      'video','demo','ipakita','demonstration','youtube','palabas',
      'video','demo','demostración','ver','youtube','presentación',
      '비디오','동영상','데모','시연','유튜브','보여줘','영상',
    ],
    answers: {
      en:  `Watch the Crystal Prompter Cue 24 demo! 🎬\n\nThe demonstration showcases:\n• Professional studio setup from start to finish\n• Crystal-clear display through polarized glass\n• Hardware flip board in action\n• Quick 3-section assembly\n• Real-world broadcast production use\n\nVisit crystalprompter.com for more video content.`,
      ceb: `Tan-awa ang Crystal Prompter Cue 24 demo! 🎬\n\nAng demonstration nagpakita ug:\n• Propesyonal nga studio setup gikan sa sinugdan hangtod sa katapusan\n• Crystal-clear nga display pinaagi sa polarized glass\n• Hardware flip board sa aksyon\n• Daling 3-section assembly\n• Tinuod nga broadcast production nga paggamit\n\nBisita ang crystalprompter.com para sa dugang video content.`,
      fil: `Panoorin ang Crystal Prompter Cue 24 demo! 🎬\n\nIpinakita ng demonstrasyon ang:\n• Propesyonal na studio setup mula simula hanggang katapusan\n• Crystal-clear na display sa pamamagitan ng polarized glass\n• Hardware flip board sa aksyon\n• Mabilis na 3-section assembly\n• Totoong paggamit sa broadcast production\n\nBisitahin ang crystalprompter.com para sa karagdagang video content.`,
      es:  `¡Ve la demo del Crystal Prompter Cue 24! 🎬\n\nLa demostración muestra:\n• Configuración profesional de estudio de principio a fin\n• Pantalla cristalina a través del vidrio polarizado\n• Tablero de volteo de hardware en acción\n• Ensamblaje rápido de 3 secciones\n• Uso real en producción de broadcast\n\nVisita crystalprompter.com para más contenido de video.`,
      ko:  `Crystal Prompter Cue 24 데모를 시청하세요! 🎬\n\n시연에서 보여주는 것:\n• 처음부터 끝까지 전문 스튜디오 설정\n• 편광 유리를 통한 선명한 디스플레이\n• 하드웨어 플립 보드 작동\n• 빠른 3섹션 조립\n• 실제 방송 제작 사용\n\n더 많은 동영상 콘텐츠는 crystalprompter.com을 방문해 주세요.`,
    },
  },

  // ── 14. Contact / How to Order ───────────────────────────────────────────────
  {
    id: 'contact',
    keywords: [
      'contact','order','buy','purchase','where to buy','how to order','email','reach','inquire','website',
      'kontaka','palita','palit','asa palita','mag-order','email',
      'makipag-ugnayan','bumili','mag-order','saan bilhin','email',
      'contacto','comprar','pedir','dónde comprar','cómo pedir','correo',
      '연락','구매','주문','어디서','이메일','문의',
    ],
    answers: {
      en:  `Ready to get your Crystal Prompter Cue 24?\n\n🌐 Official Website: crystalprompter.com\n🛒 Product Page: crystalprompter.com/product\n\n📌 How to order:\n1. Visit crystalprompter.com/product\n2. Browse and select your product\n3. Use the inquiry/contact form\n4. Our team will send you a quote and payment details\n5. Complete payment and your order is confirmed!\n\n✉️ We respond to all inquiries promptly.`,
      ceb: `Andam na ba kay makuha ang imong Crystal Prompter Cue 24?\n\n🌐 Opisyal nga Website: crystalprompter.com\n🛒 Product Page: crystalprompter.com/product\n\n📌 Unsaon pag-order:\n1. Bisita ang crystalprompter.com/product\n2. I-browse ug pilia ang imong produkto\n3. Gamiton ang inquiry/contact form\n4. Ang among team magpadala ug quote ug detalye sa bayad\n5. Kompleto ang bayad ug ma-confirm na ang imong order!\n\n✉️ Mopubos kami sa tanan nga mga inquiry sa dayon.`,
      fil: `Handa na bang makuha ang inyong Crystal Prompter Cue 24?\n\n🌐 Opisyal na Website: crystalprompter.com\n🛒 Product Page: crystalprompter.com/product\n\n📌 Paano mag-order:\n1. Bisitahin ang crystalprompter.com/product\n2. I-browse at piliin ang inyong produkto\n3. Gamitin ang inquiry/contact form\n4. Ang aming team ay magpapadala ng quote at detalye ng bayad\n5. Kumpletuhin ang bayad at makumpirma na ang inyong order!\n\n✉️ Sagot kami sa lahat ng mga inquiry nang mabilis.`,
      es:  `¿Listo para obtener su Crystal Prompter Cue 24?\n\n🌐 Sitio web oficial: crystalprompter.com\n🛒 Página del producto: crystalprompter.com/product\n\n📌 Cómo pedir:\n1. Visita crystalprompter.com/product\n2. Busca y selecciona tu producto\n3. Usa el formulario de consulta/contacto\n4. Nuestro equipo te enviará una cotización y detalles de pago\n5. ¡Completa el pago y tu pedido quedará confirmado!\n\n✉️ Respondemos a todas las consultas con prontitud.`,
      ko:  `Crystal Prompter Cue 24를 구매할 준비가 되셨나요?\n\n🌐 공식 웹사이트: crystalprompter.com\n🛒 제품 페이지: crystalprompter.com/product\n\n📌 주문 방법:\n1. crystalprompter.com/product 방문\n2. 제품 검색 및 선택\n3. 문의/연락 양식 사용\n4. 담당자가 견적 및 결제 정보 발송\n5. 결제 완료 후 주문 확정!\n\n✉️ 모든 문의에 신속하게 응답합니다.`,
    },
  },

  // ── 15. Company Background ───────────────────────────────────────────────────
  {
    id: 'company',
    keywords: [
      'company','brand','who made','manufacturer','korea','history','founded','experience','years','background','origin',
      'kompanya','brand','kinsa naghimo','korea','kasaysayan',
      'kumpanya','brand','sino gumawa','korea','kasaysayan','nagtayo',
      'empresa','marca','fabricante','corea','historia','fundada',
      '회사','브랜드','제조사','한국','역사','창립','배경',
    ],
    answers: {
      en:  `About Crystal Prompter:\n\n🏢 Headquarters: South Korea\n📅 Experience: 20+ years in teleprompter design & manufacturing\n🎯 Mission: Produce the world's best teleprompters at accessible prices\n\nCrystal Prompter controls the entire process:\n• Design & engineering\n• Domestic manufacturing\n• Direct sales & distribution\n• Customer support\n\nBy cutting out middlemen and manufacturing locally, they deliver broadcast-quality teleprompters at prices far below international competitors.\n\nUsed by: Major broadcasters, universities, government agencies, and content creators worldwide.`,
      ceb: `Bahin sa Crystal Prompter:\n\n🏢 Headquarters: South Korea\n📅 Kasinatian: 20+ ka tuig sa teleprompter design ug manufacturing\n🎯 Misyon: Maghimo sa pinaka-maayo nga mga teleprompter sa kalibutan sa abot-kayang presyo\n\nAng Crystal Prompter nag-kontrol sa tibuok proseso:\n• Design ug engineering\n• Lokal nga manufacturing\n• Direktang benta ug distribusyon\n• Customer support\n\nPinaagi sa pag-alis sa mga middlemen ug lokal nga pagprodukte, naghatag sila ug broadcast-quality nga mga teleprompter sa presyo nga mas ubos kaysa sa mga internasyonal nga kakompetensya.\n\nGigamit sa: Mga nag-unang broadcaster, unibersidad, ahensyang pamahalaang, ug mga content creator sa tibuok kalibutan.`,
      fil: `Tungkol sa Crystal Prompter:\n\n🏢 Headquarters: South Korea\n📅 Karanasan: 20+ taon sa teleprompter design at manufacturing\n🎯 Misyon: Gumawa ng pinakamahusay na teleprompter sa mundo sa abot-kayang presyo\n\nKinokontrol ng Crystal Prompter ang buong proseso:\n• Disenyo at engineering\n• Lokal na manufacturing\n• Direktang pagbebenta at distribusyon\n• Suporta ng customer\n\nSa pamamagitan ng pag-aalis ng mga middlemen at lokal na paggawa, nagbibigay sila ng broadcast-quality na teleprompter sa presyong mas mababa kaysa sa mga internasyonal na kakumpitensya.\n\nGinamit ng: Mga pangunahing broadcaster, unibersidad, ahensyang pampamahalaan, at mga content creator sa buong mundo.`,
      es:  `Acerca de Crystal Prompter:\n\n🏢 Sede: Corea del Sur\n📅 Experiencia: Más de 20 años en diseño y fabricación de teleprompters\n🎯 Misión: Producir los mejores teleprompters del mundo a precios accesibles\n\nCrystal Prompter controla todo el proceso:\n• Diseño e ingeniería\n• Fabricación local\n• Ventas directas y distribución\n• Soporte al cliente\n\nAl eliminar intermediarios y fabricar localmente, ofrecen teleprompters de calidad broadcast a precios muy por debajo de la competencia internacional.\n\nUsados por: Grandes emisoras, universidades, agencias gubernamentales y creadores de contenido en todo el mundo.`,
      ko:  `Crystal Prompter 소개:\n\n🏢 본사: 한국\n📅 경험: 텔레프롬프터 설계 및 제조 20년 이상\n🎯 미션: 합리적인 가격에 세계 최고의 텔레프롬프터 생산\n\nCrystal Prompter는 전 과정을 직접 관리합니다:\n• 설계 및 엔지니어링\n• 국내 제조\n• 직접 판매 및 유통\n• 고객 지원\n\n중간 유통을 없애고 국내 제조를 통해 국제 경쟁사보다 훨씬 저렴한 가격에 방송 품질의 텔레프롬프터를 제공합니다.\n\n사용처: 전 세계 주요 방송사, 대학교, 정부 기관, 콘텐츠 크리에이터.`,
    },
  },

];

// ── Fallback ────────────────────────────────────────────────────────────────────
const FALLBACK = {
  en:  `I'm not sure about that. You can ask me about:\n\n• 📌 About Crystal Prompter\n• 📋 Specifications\n• 💰 Price & payment\n• 🚚 Delivery & shipping\n• 🔧 Installation\n• 📸 Photos/Gallery\n• 🎬 Demo video\n• 🏢 Company info\n• 📞 How to order\n\nOr visit: crystalprompter.com`,
  ceb: `Dili ko sigurado ana. Mahimo kang mangutana bahin sa:\n\n• 📌 Bahin sa Crystal Prompter\n• 📋 Mga Espesipikasyon\n• 💰 Presyo ug bayad\n• 🚚 Delivery ug shipping\n• 🔧 Pag-install\n• 📸 Mga litrato/Gallery\n• 🎬 Demo video\n• 🏢 Impormasyon sa kompanya\n• 📞 Unsaon pag-order\n\nO bisita: crystalprompter.com`,
  fil: `Hindi ako sigurado doon. Magtanong kayo tungkol sa:\n\n• 📌 Tungkol sa Crystal Prompter\n• 📋 Mga Detalye\n• 💰 Presyo at bayad\n• 🚚 Delivery at shipping\n• 🔧 Pag-install\n• 📸 Mga larawan/Gallery\n• 🎬 Demo video\n• 🏢 Impormasyon ng kumpanya\n• 📞 Paano mag-order\n\nO bisitahin: crystalprompter.com`,
  es:  `No estoy seguro de eso. Puede preguntar sobre:\n\n• 📌 Sobre Crystal Prompter\n• 📋 Especificaciones\n• 💰 Precio y pago\n• 🚚 Entrega y envío\n• 🔧 Instalación\n• 📸 Fotos/Galería\n• 🎬 Video de demostración\n• 🏢 Información de la empresa\n• 📞 Cómo pedir\n\nO visite: crystalprompter.com`,
  ko:  `잘 모르겠습니다. 다음에 대해 질문해 주세요:\n\n• 📌 Crystal Prompter 소개\n• 📋 사양\n• 💰 가격 및 결제\n• 🚚 배송\n• 🔧 설치\n• 📸 사진/갤러리\n• 🎬 데모 동영상\n• 🏢 회사 정보\n• 📞 주문 방법\n\n또는 방문: crystalprompter.com`,
};

// ── Language detection ──────────────────────────────────────────────────────────
export function detectLanguage(text) {
  if (!text) return 'en';
  const t = text.trim();

  // Korean (Hangul block)
  if (/[\uAC00-\uD7AF\u1100-\u11FF\u3130-\u318F]/.test(t)) return 'ko';

  // Spanish markers
  if (/[¿¡]/.test(t)) return 'es';
  if (/\b(qué|cómo|cuánto|dónde|cuándo|precio|envío|instalar|comprar)\b/i.test(t)) return 'es';

  const lower = t.toLowerCase();

  // Cebuano-specific words (not common in Filipino)
  const cebWords = ['unsa','dili','naa ','unta','akong','imong','giunsa','adto','anhi','dinhi','pila ang','maayong','bisaya'];
  const cebScore = cebWords.filter(w => lower.includes(w)).length;

  // Filipino words
  const filWords = ['ang ','mga ','magkano','paano','bakit','naman','talaga','saan','anong','kumusta','salamat'];
  const filScore = filWords.filter(w => lower.includes(w)).length;

  if (cebScore > 0 && cebScore >= filScore) return 'ceb';
  if (filScore >= 1) return 'fil';

  return 'en';
}

// ── Keyword matching ─────────────────────────────────────────────────────────────
function normalize(str) {
  return (str || '').toLowerCase()
    .replace(/[^\w\s\u1100-\u11FF\u3130-\u318F\uAC00-\uD7AF]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function findAnswer(query, lang) {
  const q = normalize(query);
  if (!q) return null;

  let bestScore = 0;
  let bestFaq   = null;

  for (const faq of FAQS) {
    let score = 0;
    for (const kw of faq.keywords) {
      const normKw = normalize(kw);
      if (normKw && q.includes(normKw)) {
        score += Math.max(1, Math.floor(normKw.replace(/\s+/g,'').length / 3));
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestFaq   = faq;
    }
  }

  const resolvedLang = (!lang || lang === 'auto') ? 'en' : lang;

  if (!bestFaq || bestScore === 0) {
    return {
      text:        FALLBACK[resolvedLang] || FALLBACK.en,
      id:          'fallback',
      showGallery: false,
      showVideo:   false,
    };
  }

  const answers = bestFaq.answers || {};
  const text = answers[resolvedLang] || answers.en || FALLBACK.en;

  return {
    text,
    id:          bestFaq.id,
    showGallery: !!bestFaq.showGallery,
    showVideo:   !!bestFaq.showVideo,
  };
}

// ── Welcome text ──────────────────────────────────────────────────────────────────
export function getWelcomeText(lang) {
  const msgs = {
    en:  `👋 Hi! I'm your Crystal Prompter assistant.\n\nAsk me anything about the Crystal Prompter Cue 24:\n📋 Specs  |  💰 Price  |  🔧 Install  |  🚚 Delivery  |  💳 Payment  |  📸 Gallery  |  🎬 Video\n\nType your question or tap the mic 🎙️`,
    ceb: `👋 Kumusta! Ako ang imong Crystal Prompter assistant.\n\nMangutana ko bisan unsa bahin sa Crystal Prompter Cue 24:\n📋 Specs  |  💰 Presyo  |  🔧 Pag-install  |  🚚 Delivery  |  💳 Bayad  |  📸 Gallery  |  🎬 Video\n\nI-type ang imong pangutana o i-tap ang mic 🎙️`,
    fil: `👋 Kumusta! Ako ang inyong Crystal Prompter assistant.\n\nTanungin ninyo ako ng kahit ano tungkol sa Crystal Prompter Cue 24:\n📋 Specs  |  💰 Presyo  |  🔧 Install  |  🚚 Delivery  |  💳 Bayad  |  📸 Gallery  |  🎬 Video\n\nI-type ang inyong tanong o i-tap ang mic 🎙️`,
    es:  `👋 ¡Hola! Soy su asistente de Crystal Prompter.\n\nPregúnteme cualquier cosa sobre el Crystal Prompter Cue 24:\n📋 Specs  |  💰 Precio  |  🔧 Instalar  |  🚚 Entrega  |  💳 Pago  |  📸 Galería  |  🎬 Video\n\nEscriba su pregunta o toque el micrófono 🎙️`,
    ko:  `👋 안녕하세요! 저는 Crystal Prompter 도우미입니다.\n\nCrystal Prompter Cue 24에 대해 무엇이든 물어보세요:\n📋 사양  |  💰 가격  |  🔧 설치  |  🚚 배송  |  💳 결제  |  📸 갤러리  |  🎬 동영상\n\n질문을 입력하거나 마이크를 탭하세요 🎙️`,
  };
  return msgs[lang] || msgs.en;
}
