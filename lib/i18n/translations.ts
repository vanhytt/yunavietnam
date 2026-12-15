export type Lang = 'vi' | 'zh' | 'en';

export const translations = {
  // ─── HEADER ───────────────────────────────────────────────
  header: {
    nav: {
      about:      { vi: 'Giới thiệu', zh: '关于我们', en: 'About' },
      industries: { vi: 'Lĩnh vực', zh: '业务领域', en: 'Business Areas' },
      process:    { vi: 'Kết nối Việt – Trung', zh: '中越贸易', en: 'VN–CN Trade' },
      services:   { vi: 'Dịch vụ',   zh: '服务项目', en: 'Services'   },
      products:   { vi: 'Sản phẩm', zh: '产品', en: 'Products' },
      partners:   { vi: 'Đối tác',    zh: '合作伙伴', en: 'Partners'   },
      contact:    { vi: 'Liên hệ',    zh: '联系我们', en: 'Contact'    },
    },
    cta: { vi: 'Đăng ký tư vấn', zh: '立即咨询', en: 'Get Consultation' },
  },

  about: {
    eyebrow: {
      vi: 'GIỚI THIỆU CÔNG TY',
      zh: '公司介绍',
      en: 'COMPANY INTRODUCTION',
    },
    title: {
      vi: 'CÔNG TY TNHH THƯƠNG MẠI YUNA VIỆT NAM',
      zh: '越南 YUNA 商贸责任有限公司',
      en: 'YUNA Vietnam Trading and Commerce Co., Ltd.',
    },
    founded: {
      vi: 'Thành lập từ tháng 9/2024',
      zh: '自2024年9月成立',
      en: 'Established since September 2024',
    },
    intro1: {
      vi: 'Công ty TNHH Thương mại YUNA Việt Nam là doanh nghiệp hoạt động trong lĩnh vực thương mại, xuất nhập khẩu, thương mại điện tử và kết nối đầu tư đa ngành. Được thành lập với định hướng trở thành cầu nối giữa doanh nghiệp Việt Nam và thị trường quốc tế, đặc biệt là thị trường Trung Quốc, YUNA Việt Nam tập trung vào việc kết nối nguồn hàng, phát triển chuỗi cung ứng, mở rộng thị trường phân phối và thúc đẩy các cơ hội hợp tác đầu tư.',
      zh: '越南 YUNA 商贸责任有限公司是一家从事商贸、进出口、电子商务及多行业投资对接的企业。公司秉承成为越南企业与国际市场，特别是中国市场之间桥梁的经营定位，YUNA 越南专注于对接货源、发展供应链、拓展分销市场，并推动投资合作机会。',
      en: 'YUNA Vietnam Trading and Commerce Co., Ltd. is a company operating in trade, import and export, e-commerce, and multi-sector investment connection. Established with the goal of becoming a bridge between Vietnamese enterprises and international markets, particularly the Chinese market, YUNA Vietnam focuses on sourcing connections, supply chain development, distribution market expansion, and the promotion of investment cooperation opportunities.',
    },
    intro2: {
      vi: 'Với tư duy kinh doanh linh hoạt, khả năng kết nối đối tác và định hướng phát triển dài hạn, YUNA Việt Nam không ngừng tìm kiếm những cơ hội hợp tác mới, đồng hành cùng doanh nghiệp trong quá trình tiếp cận nguồn lực, tối ưu hoạt động kinh doanh và mở rộng quy mô thị trường.',
      zh: '凭借灵活的经营思维、强大的合作伙伴对接能力和长远发展定位，YUNA 越南持续寻找新的合作机会，携手企业获取资源、优化经营活动并扩大市场规模。',
      en: 'With flexible business thinking, strong partner connection capabilities, and a long-term development orientation, YUNA Vietnam continues to seek new cooperation opportunities, supporting businesses as they access resources, optimize operations, and expand market scale.',
    },
    pillarsHeading: {
      vi: 'Hiện nay, YUNA Việt Nam tập trung phát triển hệ sinh thái kinh doanh trên bốn lĩnh vực trọng tâm:',
      zh: '目前，YUNA 越南正围绕以下四大核心领域发展业务生态：',
      en: 'YUNA Vietnam currently focuses on developing its business ecosystem across four core areas:',
    },
    pillars: [
      {
        number: '01',
        title: { vi: 'Kết nối nguồn hàng và chuỗi cung ứng Việt – Trung', zh: '对接越中货源与供应链', en: 'Vietnam-China Sourcing and Supply Chain Connections' },
        description: { vi: 'Hỗ trợ doanh nghiệp Việt Nam tìm kiếm nhà máy, nhà cung cấp, nguồn hàng hóa và đối tác sản xuất tại Trung Quốc.', zh: '协助越南企业在中国寻找工厂、供应商、货源及生产合作伙伴。', en: 'Supporting Vietnamese businesses in finding factories, suppliers, goods sources, and manufacturing partners in China.' },
      },
      {
        number: '02',
        title: { vi: 'Thương mại điện tử và phân phối', zh: '电子商务与分销', en: 'E-Commerce and Distribution' },
        description: { vi: 'Xây dựng, vận hành và phát triển hệ thống kinh doanh trên các nền tảng TikTok, Shopee, Facebook và các kênh thương mại điện tử khác.', zh: '在 TikTok、Shopee、Facebook 等平台及其他电子商务渠道上建设、运营并发展经营体系。', en: 'Building, operating, and developing business systems across TikTok, Shopee, Facebook, and other e-commerce channels.' },
      },
      {
        number: '03',
        title: { vi: 'Hỗ trợ doanh nghiệp nước ngoài tại Việt Nam', zh: '支持外国企业在越南开展业务', en: 'Supporting Foreign Businesses in Vietnam' },
        description: { vi: 'Kết nối đối tác, hỗ trợ nghiên cứu thị trường, phát triển hệ thống phân phối và tìm kiếm cơ hội kinh doanh tại Việt Nam.', zh: '对接合作伙伴，支持市场调研、分销体系建设及在越南寻找商业机会。', en: 'Connecting partners and supporting market research, distribution system development, and the search for business opportunities in Vietnam.' },
      },
      {
        number: '04',
        title: { vi: 'Kết nối đầu tư và phát triển dự án', zh: '对接投资与项目发展', en: 'Investment Connection and Project Development' },
        description: { vi: 'Kết nối nguồn vốn FDI, đặc biệt từ Trung Quốc, với các doanh nghiệp và dự án tiềm năng tại Việt Nam, góp phần thúc đẩy hợp tác đầu tư song phương.', zh: '将外商直接投资（特别是来自中国的资金）与越南具有发展潜力的企业和项目对接，推动双边投资合作。', en: 'Connecting FDI sources, particularly from China, with promising enterprises and projects in Vietnam to advance bilateral investment cooperation.' },
      },
    ],
    coreValues: {
      vi: 'YUNA Việt Nam lấy uy tín, hiệu quả hợp tác và giá trị phát triển bền vững làm nền tảng hoạt động. Chúng tôi tin rằng mỗi mối quan hệ hợp tác không chỉ tạo ra cơ hội kinh doanh trước mắt mà còn là nền móng cho những giá trị lâu dài.',
      zh: 'YUNA 越南以信誉、合作成效和可持续发展价值为经营基础。我们相信，每一份合作关系不仅能创造眼前的商业机会，更是奠定长期价值的基石。',
      en: 'YUNA Vietnam grounds its operations in credibility, cooperation efficiency, and sustainable development value. We believe that every partnership creates not only immediate business opportunities, but also a foundation for lasting value.',
    },
    slogan: {
      vi: 'YUNA VIỆT NAM – KẾT NỐI NGUỒN LỰC – KIẾN TẠO CƠ HỘI – PHÁT TRIỂN BỀN VŨNG.',
      zh: 'YUNA 越南 – 链接资源 – 创造机遇 – 稳健发展。',
      en: 'YUNA VIETNAM – CONNECTING RESOURCES – CREATING OPPORTUNITIES – SUSTAINABLE DEVELOPMENT.',
    },
  },

  visionMission: {
    eyebrow: {
      vi: 'ĐỊNH HƯỚNG CHIẾN LƯỢC',
      zh: '战略方向',
      en: 'STRATEGIC DIRECTION',
    },
    vision: {
      title: { vi: 'TẦM NHÌN', zh: '愿景', en: 'VISION' },
      paragraph1: {
        vi: 'YUNA Việt Nam hướng tới trở thành doanh nghiệp kết nối thương mại và đầu tư đa ngành uy tín, là cầu nối chiến lược giữa doanh nghiệp Việt Nam, Trung Quốc và thị trường quốc tế.',
        zh: 'YUNA 越南致力于成为值得信赖的多行业贸易与投资对接企业，成为连接越南、中国企业与国际市场的战略桥梁。',
        en: 'YUNA Vietnam strives to become a trusted multi-sector trade and investment connector, serving as a strategic bridge between Vietnamese and Chinese businesses and international markets.',
      },
      paragraph2: {
        vi: 'Chúng tôi đặt mục tiêu xây dựng một hệ sinh thái kinh doanh toàn diện, kết nối hiệu quả các nguồn lực về hàng hóa, công nghệ, vốn đầu tư, đối tác và thị trường; tạo điều kiện để doanh nghiệp mở rộng quy mô, nâng cao năng lực cạnh tranh và phát triển bền vững.',
        zh: '我们致力于构建全面的商业生态体系，高效整合商品、技术、投资资本、合作伙伴与市场资源，为企业扩大经营规模、提升竞争力并实现可持续发展创造条件。',
        en: 'We aim to build a comprehensive business ecosystem that effectively connects resources in goods, technology, investment capital, partnerships, and markets, enabling businesses to scale, strengthen their competitiveness, and grow sustainably.',
      },
    },
    mission: {
      title: { vi: 'SỨ MỆNH', zh: '使命', en: 'MISSION' },
      intro: {
        vi: 'YUNA Việt Nam mang sứ mệnh kết nối nguồn lực, thúc đẩy hợp tác và kiến tạo cơ hội phát triển cho cộng đồng doanh nghiệp.',
        zh: 'YUNA 越南肩负着连接资源、促进合作并为企业界创造发展机遇的使命。',
        en: 'YUNA Vietnam’s mission is to connect resources, foster cooperation, and create growth opportunities for the business community.',
      },
      subheading: {
        vi: 'Chúng tôi tập trung vào việc:',
        zh: '我们重点致力于：',
        en: 'We focus on:',
      },
      items: [
        {
          number: '01',
          title: { vi: 'Kết nối nguồn hàng', zh: '对接货源', en: 'Connecting Businesses to Sources' },
          description: {
            vi: 'Giúp doanh nghiệp Việt Nam tiếp cận nguồn hàng, nhà sản xuất và chuỗi cung ứng chất lượng tại Trung Quốc.',
            zh: '帮助越南企业对接中国的优质货源、生产商及供应链。',
            en: 'Helping Vietnamese businesses access quality goods, manufacturers, and supply chains in China.',
          },
        },
        {
          number: '02',
          title: { vi: 'Phát triển thị trường', zh: '拓展市场', en: 'Developing Markets' },
          description: {
            vi: 'Đồng hành cùng doanh nghiệp trong hoạt động thương mại điện tử, xây dựng thương hiệu và mở rộng hệ thống phân phối.',
            zh: '陪伴企业开展电子商务、建设品牌并拓展分销体系。',
            en: 'Supporting businesses in e-commerce, brand building, and distribution network expansion.',
          },
        },
        {
          number: '03',
          title: { vi: 'Thúc đẩy hợp tác quốc tế', zh: '促进国际合作', en: 'Advancing International Cooperation' },
          description: {
            vi: 'Hỗ trợ doanh nghiệp nước ngoài tiếp cận thị trường Việt Nam, tìm kiếm đối tác và phát triển hoạt động kinh doanh.',
            zh: '支持外国企业进入越南市场、寻找合作伙伴并拓展业务。',
            en: 'Helping foreign businesses enter the Vietnamese market, find partners, and develop their operations.',
          },
        },
        {
          number: '04',
          title: { vi: 'Kết nối đầu tư', zh: '对接投资', en: 'Connecting Investment' },
          description: {
            vi: 'Thu hút và kết nối nguồn vốn FDI với các dự án tiềm năng, góp phần thúc đẩy phát triển kinh tế.',
            zh: '吸引并对接外商直接投资与优质项目，助力经济发展。',
            en: 'Attracting and connecting FDI with promising projects to help drive economic development.',
          },
        },
        {
          number: '05',
          title: { vi: 'Kiến tạo giá trị bền vững', zh: '创造可持续价值', en: 'Creating Sustainable Value' },
          description: {
            vi: 'Xây dựng mối quan hệ hợp tác minh bạch, hiệu quả và lâu dài trên nguyên tắc cùng phát triển.',
            zh: '秉持共同发展的原则，建立透明、高效且长期的合作关系。',
            en: 'Building transparent, effective, and lasting partnerships on the principle of shared growth.',
          },
        },
      ],
    },
  },

  // ─── HERO ─────────────────────────────────────────────────
  hero: {
    badge:        { vi: 'YUNA VIỆT NAM', zh: 'YUNA 越南供应链', en: 'YUNA VIETNAM' },
    h1Line1:      { vi: 'Thu mua & cung ứng', zh: '中国源头直采与', en: 'Direct Sourcing &' },
    h1Line2:      { vi: 'hàng hóa từ ', zh: '全链路', en: 'Supply Chain from ' },
    h1Accent:     { vi: 'Trung Quốc.', zh: '供应链服务。', en: 'China.' },
    description:  { vi: 'Thành lập năm 2024, YUNA Việt Nam là đơn vị chuyên cung cấp giải pháp trọn gói về tìm nguồn hàng tận gốc, sản xuất OEM/ODM và vận chuyển chính ngạch từ Trung Quốc cho khách sỉ, doanh nghiệp và dự án.', zh: 'YUNA 越南成立于 2024 年，是一家专注于为批发商、企业及项目提供中国源头找货、OEM/ODM 定制生产及正规跨境物流清关一站式服务的专业机构。', en: 'Founded in 2024, YUNA Vietnam specializes in end-to-end China sourcing, OEM/ODM manufacturing, and official cross-border logistics solutions for wholesalers, businesses, and projects.' },
    ctaPrimary:   { vi: 'Đăng ký nhận báo giá', zh: '获取工厂报价', en: 'Request a Quote' },
    ctaSecondary: { vi: 'Gọi ngay', zh: '立即致电', en: 'Call Now' },
    microcopy:    { vi: 'Tư vấn & báo giá miễn phí trong 30 phút • Không qua trung gian', zh: '30分钟内免费咨询与报价 • 无中间商差价', en: 'Free consultation & quote within 30 mins • Zero middlemen' },
    slides: [
      { vi: 'Giám đốc Công ty TNHH Thương mại YUNA Việt Nam', zh: 'YUNA 越南贸易有限公司总经理', en: 'Director of YUNA Vietnam Trading Co., Ltd.' },
      { vi: 'Làm việc cùng đối tác SOSTRON (世窗智能)', zh: '与合作伙伴世窗智能 (SOSTRON) 洽谈合作', en: 'Working with partner SOSTRON (世窗智能)' },
      { vi: 'Cùng đối tác tại văn phòng Yuna', zh: '与合作伙伴在 Yuna 办公室合影', en: "With partners at Yuna's office" },
      { vi: 'Thăm nhà máy IFE (快意电梯)', zh: '实地考察快意电梯 (IFE) 工厂', en: 'Factory visit at IFE Elevators (快意电梯)' },
    ],
    stats: [
      { vi: 'Thành lập 2024', zh: '成立于 2024', en: 'Est. 2024' },
      { vi: '500+ Đơn hoàn thành', zh: '500+ 已完成订单', en: '500+ Completed Orders' },
      { vi: '8 Ngành hàng', zh: '8 大核心品类', en: '8 Key Industries' },
      { vi: '100% Kiểm hàng trước xuất', zh: '100% 出货前质检', en: '100% Pre-shipment QC' },
    ],
  },

  whyChoose: {
    eyebrow: { vi: 'GIÁ TRỊ CỐT LỖI', zh: '核心价值观', en: 'CORE VALUES' },
    title:   { vi: 'Giá trị cốt lõi', zh: '核心价值观', en: 'Core Values' },
    subtitle: {
      vi: 'Những nguyên tắc kim chỉ nam định hình mọi hoạt động hợp tác và phát triển bền vững tại YUNA Việt Nam.',
      zh: '指导 YUNA 越南一切合作与可持续发展的核心准则。',
      en: 'The guiding principles shaping every partnership and sustainable growth at YUNA Vietnam.',
    },
    features: [
      {
        number: '01',
        title: { vi: 'UY TÍN', zh: '诚信', en: 'INTEGRITY' },
        description: { vi: 'Giữ vững chữ tín, tạo dựng niềm tin.', zh: '坚守信誉，建立信任。', en: 'Upholding our word, building lasting trust.' },
      },
      {
        number: '02',
        title: { vi: 'KẾT NỐI', zh: '连接', en: 'CONNECTION' },
        description: { vi: 'Gắn kết đối tác, chia sẻ nguồn lực.', zh: '凝聚合作伙伴，共享优质资源。', en: 'Uniting partners, sharing vital resources.' },
      },
      {
        number: '03',
        title: { vi: 'HIỆU QUẢ', zh: '高效', en: 'EFFICIENCY' },
        description: { vi: 'Tối ưu nguồn lực, nâng cao giá trị.', zh: '优化资源配置，提升核心价值。', en: 'Optimizing resources, elevating value.' },
      },
      {
        number: '04',
        title: { vi: 'ĐỔI MỚI', zh: '创新', en: 'INNOVATION' },
        description: { vi: 'Sáng tạo, linh hoạt, thích ứng.', zh: '勇于创造，灵活应变。', en: 'Creative, agile, and adaptable.' },
      },
      {
        number: '05',
        title: { vi: 'BỀN VỮNG', zh: '可持续', en: 'SUSTAINABILITY' },
        description: { vi: 'Hợp tác lâu dài, cùng phát triển.', zh: '长期合作，携手共赢。', en: 'Long-term partnership, mutual growth.' },
      },
    ],
  },

  // ─── INDUSTRIES ───────────────────────────────────────────
  industries: {
    eyebrow: { vi: 'LĨNH VỰC HOẠT ĐỘNG', zh: '业务领域', en: 'BUSINESS SECTORS' },
    title:   { vi: 'Lĩnh vực hoạt động', zh: '核心业务领域', en: 'Core Business Areas' },
    subtitle: {
      vi: 'YUNA Việt Nam tập trung phát triển 4 lĩnh vực kinh doanh trọng tâm:',
      zh: 'YUNA 越南专注于发展四大核心业务领域：',
      en: 'YUNA Vietnam focuses on developing four core business sectors:',
    },
    items: [
      {
        number: '01',
        title: { vi: 'THƯƠNG MẠI & XUẤT NHẬP KHẨU', zh: '贸易与进出口', en: 'TRADE & IMPORT-EXPORT' },
        description: {
          vi: 'Kết nối nguồn hàng, nhà máy và chuỗi cung ứng Trung Quốc, hỗ trợ doanh nghiệp Việt Nam phát triển kinh doanh.',
          zh: '连接中国货源、工厂及供应链，助力越南企业拓展业务。',
          en: 'Connecting China sourcing, factories, and supply chains to empower Vietnamese businesses.',
        },
        ctaText: { vi: 'Kết nối hợp tác', zh: '洽谈合作', en: 'Explore Partnership' },
      },
      {
        number: '02',
        title: { vi: 'THƯƠNG MẠI ĐIỆN TỬ & PHÂN PHỐI', zh: '电子商务与分销', en: 'E-COMMERCE & DISTRIBUTION' },
        description: {
          vi: 'Vận hành các nền tảng TikTok, Shopee, Facebook; phát triển thương hiệu và hệ thống phân phối đa kênh.',
          zh: '运营 TikTok、Shopee、Facebook 等平台，打造品牌与全渠道分销体系。',
          en: 'Operating TikTok, Shopee, and Facebook platforms; building brands and omnichannel distribution systems.',
        },
        ctaText: { vi: 'Kết nối hợp tác', zh: '洽谈合作', en: 'Explore Partnership' },
      },
      {
        number: '03',
        title: { vi: 'HỖ TRỢ DOANH NGHIỆP QUỐC TẾ', zh: '国际企业支持', en: 'INTERNATIONAL BUSINESS SUPPORT' },
        description: {
          vi: 'Đồng hành cùng doanh nghiệp nước ngoài tiếp cận thị trường, kết nối đối tác và phát triển hoạt động kinh doanh tại Việt Nam.',
          zh: '陪伴外国企业开拓越南市场、对接合作伙伴并发展本地业务。',
          en: 'Accompanying foreign enterprises in market entry, partner matching, and business expansion in Vietnam.',
        },
        ctaText: { vi: 'Kết nối hợp tác', zh: '洽谈合作', en: 'Explore Partnership' },
      },
      {
        number: '04',
        title: { vi: 'KẾT NỐI ĐẦU TƯ & PHÁT TRIỂN DỰ ÁN', zh: '投资对接与项目开发', en: 'INVESTMENT MATCHING & PROJECT DEVELOPMENT' },
        description: {
          vi: 'Kết nối nguồn vốn FDI, nhà đầu tư Trung Quốc với doanh nghiệp và các dự án tiềm năng tại Việt Nam.',
          zh: '连接 FDI 资金、中国投资者与越南优质企业及潜力项目。',
          en: 'Connecting FDI capital and Chinese investors with promising enterprises and projects in Vietnam.',
        },
        ctaText: { vi: 'Kết nối hợp tác', zh: '洽谈合作', en: 'Explore Partnership' },
      },
    ],
  },

  // ─── PROCESS ──────────────────────────────────────────────
  process: {
    eyebrow: { vi: 'CẦU NỐI THƯƠNG MẠI', zh: '贸易桥梁', en: 'TRADE BRIDGE' },
    title: {
      vi: 'KẾT NỐI THƯƠNG MẠI VIỆT NAM – TRUNG QUỐC',
      zh: '越中贸易连接',
      en: 'VIETNAM – CHINA TRADE CONNECTION',
    },
    subtitle: {
      vi: 'Kết nối nguồn hàng – Mở rộng chuỗi cung ứng – Phát triển kinh doanh',
      zh: '连接货源 – 拓展供应链 – 发展业务',
      en: 'Connecting Sourcing – Expanding Supply Chains – Growing Business',
    },
    intro: {
      vi: 'YUNA Việt Nam đóng vai trò cầu nối thương mại giữa doanh nghiệp Việt Nam và Trung Quốc, hỗ trợ tìm kiếm nguồn hàng, kết nối nhà sản xuất và phát triển chuỗi cung ứng, góp phần tối ưu chi phí và nâng cao năng lực cạnh tranh cho doanh nghiệp.',
      zh: 'YUNA 越南致力于成为越南企业与中国之间的贸易桥梁，协助寻找货源、对接生产商并发展供应链，助力企业优化成本、提升竞争力。',
      en: 'YUNA Vietnam serves as a trade bridge between Vietnamese businesses and China, helping source products, connect with manufacturers, and develop supply chains to optimize costs and strengthen business competitiveness.',
    },
    activitiesHeading: {
      vi: 'CÁC HOẠT ĐỘNG TRỌNG TÂM',
      zh: '重点业务活动',
      en: 'CORE ACTIVITIES',
    },
    activities: [
      {
        number: '01',
        title: { vi: 'Tìm kiếm nguồn hàng', zh: '寻找货源', en: 'Sourcing Products' },
        description: {
          vi: 'Kết nối nhà máy, nhà cung cấp và nguồn hàng hóa tại Trung Quốc.',
          zh: '对接中国工厂、供应商及各类商品货源。',
          en: 'Connecting businesses with factories, suppliers, and product sources in China.',
        },
      },
      {
        number: '02',
        title: { vi: 'Kết nối sản xuất', zh: '对接生产', en: 'Connecting Manufacturing' },
        description: {
          vi: 'Tìm kiếm đối tác gia công, sản xuất theo yêu cầu.',
          zh: '寻找代工合作伙伴，按需求安排生产。',
          en: 'Finding manufacturing partners for contract production to specification.',
        },
      },
      {
        number: '03',
        title: { vi: 'Hỗ trợ xuất nhập khẩu', zh: '进出口支持', en: 'Import and Export Support' },
        description: {
          vi: 'Kết nối các đơn vị vận chuyển, logistics và thủ tục thương mại.',
          zh: '对接运输、物流及贸易手续服务。',
          en: 'Connecting businesses with freight, logistics, and trade procedure providers.',
        },
      },
      {
        number: '04',
        title: { vi: 'Phát triển đối tác', zh: '拓展合作伙伴', en: 'Developing Partnerships' },
        description: {
          vi: 'Kết nối doanh nghiệp Việt Nam với nhà sản xuất và đối tác Trung Quốc.',
          zh: '对接越南企业与中国生产商及合作伙伴。',
          en: 'Connecting Vietnamese businesses with Chinese manufacturers and partners.',
        },
      },
      {
        number: '05',
        title: { vi: 'Tư vấn chuỗi cung ứng', zh: '供应链咨询', en: 'Supply Chain Advisory' },
        description: {
          vi: 'Hỗ trợ tối ưu nguồn hàng, chi phí và phương án kinh doanh.',
          zh: '协助优化货源、成本及经营方案。',
          en: 'Helping optimize sourcing, costs, and business plans.',
        },
      },
    ],
    benefitsHeading: {
      vi: 'GIÁ TRỊ MANG LẠI',
      zh: '合作价值',
      en: 'VALUE DELIVERED',
    },
    benefits: [
      {
        vi: 'Tiếp cận nguồn hàng và nhà sản xuất trực tiếp.',
        zh: '直接对接货源与生产商。',
        en: 'Direct access to product sources and manufacturers.',
      },
      {
        vi: 'Mở rộng mạng lưới đối tác Việt – Trung.',
        zh: '拓展越中合作伙伴网络。',
        en: 'Expanding the Vietnam-China partner network.',
      },
      {
        vi: 'Tối ưu chi phí và thời gian tìm kiếm nguồn hàng.',
        zh: '优化货源搜寻成本与时间。',
        en: 'Optimizing the cost and time required to find products.',
      },
      {
        vi: 'Tạo cơ hội hợp tác thương mại lâu dài.',
        zh: '创造长期贸易合作机会。',
        en: 'Creating opportunities for long-term trade partnerships.',
      },
    ],
    cta: { vi: 'Kết nối ngay', zh: '立即联系', en: 'Connect Now' },
    slogan: {
      vi: 'YUNA VIỆT NAM – CẦU NỐI THƯƠNG MẠI, KẾT NỐI CƠ HỘI VIỆT – TRUNG.',
      zh: 'YUNA 越南 – 贸易桥梁，连接越中机遇。',
      en: 'YUNA VIETNAM – A TRADE BRIDGE CONNECTING VIETNAM-CHINA OPPORTUNITIES.',
    },
  },

  ecommerce: {
    eyebrow: {
      vi: 'THƯƠNG MẠI ĐIỆN TỬ & PHÂN PHỐI',
      zh: '电子商务与分销',
      en: 'E-COMMERCE & DISTRIBUTION',
    },
    title: {
      vi: 'THƯƠNG MẠI ĐIỆN TỬ VÀ PHÂN PHỐI',
      zh: '电子商务与全渠道分销',
      en: 'E-COMMERCE AND DISTRIBUTION',
    },
    subtitle: {
      vi: 'Phát triển thương hiệu – Mở rộng thị trường – Tối ưu doanh thu',
      zh: '打造品牌 – 拓展市场 – 优化营收',
      en: 'Brand Building – Market Expansion – Revenue Optimization',
    },
    intro: {
      vi: 'YUNA Việt Nam tập trung xây dựng và vận hành hệ thống kinh doanh đa kênh, ứng dụng nền tảng thương mại điện tử và các giải pháp marketing hiện đại nhằm đưa sản phẩm đến gần hơn với người tiêu dùng, nâng cao giá trị thương hiệu và mở rộng thị trường phân phối.',
      zh: 'YUNA 越南专注于构建并运营多渠道商业体系，运用电子商务平台及现代营销方案，让产品更贴近消费者，提升品牌价值并拓展分销市场。',
      en: 'YUNA Vietnam focuses on building and operating an omnichannel business system, using e-commerce platforms and modern marketing solutions to bring products closer to consumers, strengthen brand value, and expand distribution markets.',
    },
    activitiesHeading: {
      vi: 'CÁC HOẠT ĐỘNG TRỌNG TÂM',
      zh: '重点业务活动',
      en: 'CORE ACTIVITIES',
    },
    activities: [
      {
        number: '01',
        title: { vi: 'Vận hành sàn thương mại điện tử', zh: '运营电子商务平台', en: 'E-Commerce Platform Operations' },
        description: {
          vi: 'TikTok Shop, Shopee và các nền tảng bán hàng trực tuyến.',
          zh: 'TikTok Shop、Shopee 及其他在线销售平台。',
          en: 'TikTok Shop, Shopee, and other online sales platforms.',
        },
      },
      {
        number: '02',
        title: { vi: 'Marketing và phát triển thương hiệu', zh: '营销与品牌发展', en: 'Marketing and Brand Development' },
        description: {
          vi: 'Xây dựng chiến lược truyền thông, quảng bá sản phẩm.',
          zh: '制定传播策略，推广产品。',
          en: 'Developing communications strategies and promoting products.',
        },
      },
      {
        number: '03',
        title: { vi: 'Kết nối KOL/KOC', zh: '对接 KOL/KOC', en: 'KOL/KOC Partnerships' },
        description: {
          vi: 'Booking người ảnh hưởng, phát triển nội dung và gia tăng nhận diện thương hiệu.',
          zh: '对接影响者合作，开发内容并提升品牌知名度。',
          en: 'Arranging influencer partnerships, developing content, and increasing brand awareness.',
        },
      },
      {
        number: '04',
        title: { vi: 'Livestream bán hàng', zh: '直播带货', en: 'Livestream Commerce' },
        description: {
          vi: 'Xây dựng và vận hành hệ thống livestream chuyên nghiệp.',
          zh: '构建并运营专业直播体系。',
          en: 'Building and operating a professional livestreaming system.',
        },
      },
      {
        number: '05',
        title: { vi: 'Phát triển hệ thống phân phối', zh: '发展分销体系', en: 'Distribution Network Development' },
        description: {
          vi: 'Mở rộng kênh bán hàng trực tuyến và mạng lưới phân phối.',
          zh: '拓展线上销售渠道与分销网络。',
          en: 'Expanding online sales channels and distribution networks.',
        },
      },
    ],
    benefitsHeading: {
      vi: 'GIÁ TRỊ MANG LẠI',
      zh: '合作价值',
      en: 'VALUE DELIVERED',
    },
    benefits: [
      {
        vi: 'Gia tăng độ nhận diện thương hiệu.',
        zh: '提升品牌知名度。',
        en: 'Increasing brand awareness.',
      },
      {
        vi: 'Mở rộng tệp khách hàng và thị trường.',
        zh: '扩大客户群体与市场范围。',
        en: 'Expanding customer reach and markets.',
      },
      {
        vi: 'Tối ưu hiệu quả kinh doanh đa kênh.',
        zh: '优化全渠道经营成效。',
        en: 'Optimizing omnichannel business performance.',
      },
      {
        vi: 'Thúc đẩy doanh số và phát triển thương hiệu dài hạn.',
        zh: '促进销售增长与品牌长期发展。',
        en: 'Driving sales and long-term brand growth.',
      },
    ],
    platforms: [
      { vi: 'TikTok Shop', zh: 'TikTok Shop', en: 'TikTok Shop' },
      { vi: 'Shopee', zh: 'Shopee', en: 'Shopee' },
      { vi: 'Facebook', zh: 'Facebook', en: 'Facebook' },
      { vi: 'Livestream', zh: '直播', en: 'Livestream' },
      { vi: 'KOL/KOC', zh: 'KOL/KOC', en: 'KOL/KOC' },
    ],
    cta: { vi: 'Hợp tác phân phối', zh: '洽谈分销合作', en: 'Partner on Distribution' },
    slogan: {
      vi: 'YUNA VIỆT NAM – KẾT NỐI SẢN PHẨM VỚI THỊ TRƯỜNG, KẾT NỐI THƯƠNG HIỆU VỚI NGƯỜI TIÊU DÙNG.',
      zh: 'YUNA 越南 – 连接产品与市场，连接品牌与消费者。',
      en: 'YUNA VIETNAM – CONNECTING PRODUCTS WITH MARKETS, BRANDS WITH CONSUMERS.',
    },
  },

  products: {
    eyebrow: {
      vi: 'DANH MỤC SẢN PHẨM',
      zh: '产品目录',
      en: 'PRODUCT CATALOG',
    },
    title: {
      vi: 'SẢN PHẨM NỔI BẬT',
      zh: '精选产品',
      en: 'FEATURED PRODUCTS',
    },
    intro: {
      vi: 'Khám phá các sản phẩm gia dụng và tiện ích được YUNA Việt Nam lựa chọn.',
      zh: '探索由 YUNA 越南精选的家居用品与实用产品。',
      en: 'Explore home and lifestyle products selected by YUNA Vietnam.',
    },
    modelLabel: {
      vi: 'Model',
      zh: '型号',
      en: 'Model',
    },
    viewSpecifications: {
      vi: 'Xem thông số chi tiết →',
      zh: '查看详细参数 →',
      en: 'View Specifications →',
    },
    certificate: {
      vi: 'Có chứng từ',
      zh: '附相关文件',
      en: 'Documents available',
    },
    certificateFull: {
      vi: 'Có chứng từ đầy đủ',
      zh: '附完整文件',
      en: 'Full documentation available',
    },
    requestQuote: {
      vi: 'Yêu cầu báo giá sỉ mã này',
      zh: '申请此型号批发报价',
      en: 'Request a wholesale quote for this model',
    },
    close: {
      vi: 'Đóng',
      zh: '关闭',
      en: 'Close',
    },
    productQuoteNote: {
      vi: 'Tôi muốn nhận báo giá sỉ cho sản phẩm: {product}.',
      zh: '我想咨询该产品的批发报价：{product}。',
      en: 'I would like a wholesale quote for: {product}.',
    },
  },

  investment: {
    eyebrow: {
      vi: 'ĐẦU TƯ & DỰ ÁN',
      zh: '投资与项目',
      en: 'INVESTMENT & PROJECTS',
    },
    title: {
      vi: 'KẾT NỐI ĐẦU TƯ VÀ PHÁT TRIỂN DỰ ÁN',
      zh: '投资对接与项目开发',
      en: 'INVESTMENT CONNECTION AND PROJECT DEVELOPMENT',
    },
    subtitle: {
      vi: 'Kết nối nguồn vốn – Đồng hành đầu tư – Kiến tạo giá trị',
      zh: '对接资金 – 陪伴投资 – 创造价值',
      en: 'Connecting Capital – Supporting Investment – Creating Value',
    },
    intro: {
      vi: 'YUNA Việt Nam đóng vai trò cầu nối giữa nhà đầu tư quốc tế, đặc biệt là Trung Quốc, với doanh nghiệp và các dự án tiềm năng tại Việt Nam.',
      zh: 'YUNA 越南致力于成为国际投资者，特别是中国投资者，与越南企业及潜力项目之间的桥梁。',
      en: 'YUNA Vietnam serves as a bridge between international investors, particularly those from China, and promising businesses and projects in Vietnam.',
    },
    activitiesHeading: {
      vi: 'HOẠT ĐỘNG TRỌNG TÂM',
      zh: '重点活动',
      en: 'CORE ACTIVITIES',
    },
    activities: [
      {
        number: '01',
        text: {
          vi: 'Kết nối nguồn vốn đầu tư FDI Trung Quốc.',
          zh: '对接中国外商直接投资资金。',
          en: 'Connecting Chinese FDI capital.',
        },
      },
      {
        number: '02',
        text: {
          vi: 'Tìm kiếm và phát triển các dự án tiềm năng.',
          zh: '发掘并发展具有潜力的项目。',
          en: 'Identifying and developing promising projects.',
        },
      },
      {
        number: '03',
        text: {
          vi: 'Kết nối nhà đầu tư với doanh nghiệp Việt Nam.',
          zh: '对接投资者与越南企业。',
          en: 'Connecting investors with Vietnamese businesses.',
        },
      },
      {
        number: '04',
        text: {
          vi: 'Hợp tác phát triển dự án công nghiệp, thương mại và dịch vụ.',
          zh: '合作开发工业、贸易及服务业项目。',
          en: 'Collaborating on industrial, commercial, and service-sector projects.',
        },
      },
      {
        number: '05',
        text: {
          vi: 'Thúc đẩy hợp tác đầu tư song phương.',
          zh: '促进双边投资合作。',
          en: 'Promoting bilateral investment cooperation.',
        },
      },
    ],
    slogan: {
      vi: 'YUNA – KẾT NỐI NGUỒN VỐN, KIẾN TẠO CƠ HỘI ĐẦU TƯ.',
      zh: 'YUNA – 对接资本，创造投资机遇。',
      en: 'YUNA – CONNECTING CAPITAL, CREATING INVESTMENT OPPORTUNITIES.',
    },
  },

  // ─── PARTNERS ─────────────────────────────────────────────
  partners: {
    eyebrow: { vi: 'Mạng lưới tin cậy', zh: '可信赖的合作网络', en: 'Trusted Network' },
    title: {
      vi: 'NĂNG LỰC VÀ HỆ SINH THÁI ĐỐI TÁC',
      zh: '合作能力与伙伴生态系统',
      en: 'CAPABILITIES AND PARTNER ECOSYSTEM',
    },
    subtitle: {
      vi: 'Kết nối nguồn lực – Mở rộng hợp tác – Phát triển hệ sinh thái',
      zh: '连接资源 – 拓展合作 – 发展生态体系',
      en: 'Connecting Resources – Expanding Partnerships – Growing the Ecosystem',
    },
    intro: {
      vi: 'YUNA Việt Nam chú trọng xây dựng mạng lưới đối tác đa ngành trong và ngoài nước, tạo nền tảng kết nối nguồn lực và triển khai các cơ hội hợp tác thương mại, đầu tư.',
      zh: 'YUNA 越南注重构建国内外多行业合作网络，为资源对接以及贸易与投资合作机会的落地奠定基础。',
      en: 'YUNA Vietnam is committed to building a cross-sector partner network at home and abroad, creating a foundation for connecting resources and advancing trade and investment opportunities.',
    },
    ecosystemHeading: {
      vi: 'HỆ SINH THÁI ĐỐI TÁC',
      zh: '合作伙伴生态',
      en: 'PARTNER ECOSYSTEM',
    },
    ecosystem: [
      {
        vi: 'Doanh nghiệp và tổ chức kinh tế tại Việt Nam.',
        zh: '越南企业及经济组织。',
        en: 'Businesses and economic organizations in Vietnam.',
      },
      {
        vi: 'Nhà máy, nhà sản xuất và nhà cung cấp Trung Quốc.',
        zh: '中国工厂、制造商及供应商。',
        en: 'Factories, manufacturers, and suppliers in China.',
      },
      {
        vi: 'Đối tác logistics và xuất nhập khẩu.',
        zh: '物流及进出口合作伙伴。',
        en: 'Logistics and import-export partners.',
      },
      {
        vi: 'Đối tác thương mại điện tử và phân phối.',
        zh: '电子商务与分销合作伙伴。',
        en: 'E-commerce and distribution partners.',
      },
      {
        vi: 'Nhà đầu tư và đơn vị phát triển dự án.',
        zh: '投资者及项目开发机构。',
        en: 'Investors and project development organizations.',
      },
    ],
    declaration: {
      vi: 'SỨC MẠNH CỦA YUNA LÀ KHẢ NĂNG KẾT NỐI VÀ HUY ĐỘNG NGUỒN LỰC TỪ NHIỀU THỊ TRƯỜNG VÀ LĨNH VỰC.',
      zh: 'YUNA 的优势在于能够连接并整合来自多个市场与领域的资源。',
      en: 'YUNA’s strength lies in connecting and mobilizing resources across markets and sectors.',
    },
    developmentTitle: {
      vi: 'ĐỊNH HƯỚNG PHÁT TRIỂN',
      zh: '发展方向',
      en: 'DEVELOPMENT DIRECTION',
    },
    developmentSubtitle: {
      vi: 'Mở rộng hệ sinh thái – Nâng tầm hợp tác – Phát triển bền vững',
      zh: '拓展生态体系 – 提升合作水平 – 实现可持续发展',
      en: 'Expanding the Ecosystem – Advancing Partnerships – Growing Sustainably',
    },
    developmentIntro: {
      vi: 'YUNA Việt Nam hướng đến xây dựng hệ sinh thái kinh doanh đa ngành, không ngừng mở rộng quy mô hoạt động và nâng cao năng lực kết nối thương mại, đầu tư quốc tế.',
      zh: 'YUNA 越南致力于构建多行业商业生态体系，持续扩大业务规模，提升国际贸易与投资对接能力。',
      en: 'YUNA Vietnam aims to build a multi-sector business ecosystem, continually expanding its operations and strengthening its capacity to connect international trade and investment.',
    },
    strategiesHeading: {
      vi: 'ĐỊNH HƯỚNG CHIẾN LƯỢC',
      zh: '战略方向',
      en: 'STRATEGIC DIRECTIONS',
    },
    strategies: [
      {
        number: '01',
        text: {
          vi: 'Mở rộng hệ sinh thái thương mại Việt Nam – Trung Quốc.',
          zh: '拓展越中贸易生态体系。',
          en: 'Expanding the Vietnam-China trade ecosystem.',
        },
      },
      {
        number: '02',
        text: {
          vi: 'Phát triển mạng lưới doanh nghiệp và đối tác quốc tế.',
          zh: '发展企业与国际合作伙伴网络。',
          en: 'Developing a network of businesses and international partners.',
        },
      },
      {
        number: '03',
        text: {
          vi: 'Mở rộng các lĩnh vực kinh doanh tiềm năng.',
          zh: '拓展具有潜力的业务领域。',
          en: 'Expanding into promising business sectors.',
        },
      },
      {
        number: '04',
        text: {
          vi: 'Phát triển hệ thống thương mại điện tử và phân phối đa kênh.',
          zh: '发展电子商务与全渠道分销体系。',
          en: 'Developing e-commerce and omnichannel distribution systems.',
        },
      },
      {
        number: '05',
        text: {
          vi: 'Kết nối nguồn vốn và tham gia phát triển các dự án đầu tư dài hạn.',
          zh: '对接资金，参与长期投资项目的开发。',
          en: 'Connecting capital and participating in the development of long-term investment projects.',
        },
      },
    ],
    goal: {
      vi: 'MỤC TIÊU: Xây dựng YUNA trở thành đối tác kết nối thương mại và đầu tư uy tín, tạo ra giá trị thiết thực cho doanh nghiệp và cộng đồng.',
      zh: '目标：将 YUNA 打造为值得信赖的贸易与投资对接伙伴，为企业和社会创造切实价值。',
      en: 'GOAL: Establish YUNA as a trusted trade and investment partner that creates tangible value for businesses and communities.',
    },
  },

  // ─── CONTACT ──────────────────────────────────────────────
  contact: {
    title:    { vi: 'YUNA VIỆT NAM – KẾT NỐI ĐỂ CÙNG PHÁT TRIỂN', zh: 'YUNA 越南 – 携手连接，共同发展', en: 'YUNA VIETNAM – CONNECTING TO GROW TOGETHER' },
    subtitle: { vi: 'Điền thông tin, Yuna sẽ liên hệ trong thời gian sớm nhất để tư vấn nguồn hàng phù hợp.', zh: '填写信息，Yuna 将尽快联系您，提供专业采购咨询。', en: 'Fill in your details and Yuna will reach out promptly with tailored sourcing advice.' },
    checks: [
      { vi: 'Báo giá theo yêu cầu, không phát sinh ẩn', zh: '按需报价，无隐性费用', en: 'Custom quote — no hidden fees' },
      { vi: 'Tư vấn mặt hàng, số lượng, quy cách', zh: '品类、数量、规格专业咨询', en: 'Product, quantity & spec consultation' },
      { vi: 'Hỗ trợ OEM/ODM, vận chuyển, thông quan', zh: 'OEM/ODM、运输及清关协助', en: 'OEM/ODM, freight & customs support' },
    ],
    chatZalo:     { vi: 'Chat Zalo', zh: 'Zalo 咨询', en: 'Chat on Zalo' },
    form: {
      title: { vi: 'Đăng ký nhận tư vấn', zh: '提交咨询需求', en: 'Request Consultation' },
      subtitle: { vi: 'Điền thông tin để nhận báo giá chi tiết trong 30 phút', zh: '填写信息，30分钟内获取详细报价', en: 'Get a detailed quote within 30 minutes' },
      fullName: { vi: 'Họ và tên', zh: '姓名', en: 'Full Name' },
      fullNamePlaceholder: { vi: 'Nguyễn Văn A / Công ty TNHH ABC', zh: '张三 / ABC 有限公司', en: 'John Doe / ABC Company Ltd.' },
      phone: { vi: 'Số điện thoại / Zalo', zh: '电话 / Zalo', en: 'Phone / Zalo' },
      phonePlaceholder: { vi: '0981 551 439', zh: '0981 551 439', en: '0981 551 439' },
      industry: { vi: 'Ngành hàng quan tâm', zh: '感兴趣的品类', en: 'Industry of Interest' },
      industryPlaceholder: { vi: 'Chọn ngành hàng...', zh: '选择品类...', en: 'Select industry...' },
      industryOptions: [
        { vi: 'Đồ gia dụng', zh: '家用电器', en: 'Home Appliances' },
        { vi: 'Quà tặng doanh nghiệp', zh: '企业礼品', en: 'Corporate Gifts' },
        { vi: 'Robot & thiết bị thông minh', zh: '智能设备与机器人', en: 'Robots & Smart Devices' },
        { vi: 'Vải & nguyên phụ liệu', zh: '布料面料', en: 'Textiles & Fabric' },
        { vi: 'Thiết bị chiếu sáng', zh: '照明设备', en: 'Lighting Equipment' },
        { vi: 'Thiết bị xử lý nước thải', zh: '污水处理设备', en: 'Wastewater Treatment Equipment' },
        { vi: 'Pin & phụ kiện nguồn', zh: '电池与电源配件', en: 'Batteries & Power' },
        { vi: 'OEM/ODM theo yêu cầu', zh: 'OEM/ODM 定制', en: 'OEM/ODM Custom' },
        { vi: 'Ngành hàng khác', zh: '其他品类', en: 'Other Industries' },
      ],
      product: { vi: 'Sản phẩm cần tìm nguồn', zh: '需要寻源的产品', en: 'Product to Source' },
      productPlaceholder: { vi: 'Tên sản phẩm hoặc link 1688/Taobao', zh: '产品名称或 1688/淘宝链接', en: 'Product name or 1688/Taobao link' },
      quantity: { vi: 'Số lượng dự kiến', zh: '预估数量', en: 'Estimated Quantity' },
      quantityPlaceholder: { vi: 'VD: 500 cái / 10 tấn', zh: '例：500 件 / 10 吨', en: 'e.g., 500 pcs / 10 tons' },
      note: { vi: 'Ghi chú thêm', zh: '备注说明', en: 'Additional Notes' },
      notePlaceholder: { vi: 'In logo, tiêu chuẩn xuất khẩu, thời gian cần hàng...', zh: '印刷LOGO、出口标准、交货时间等...', en: 'Logo printing, export standards, delivery timeline...' },
      submit: { vi: 'Gửi yêu cầu tư vấn', zh: '提交咨询需求', en: 'Submit Request' },
      submitting: { vi: 'Đang gửi...', zh: '提交中...', en: 'Submitting...' },
      required: { vi: '(bắt buộc)', zh: '(必填)', en: '(required)' },
      successTitle: { vi: '✓ Đã nhận yêu cầu của bạn!', zh: '✓ 我们已收到您的需求！', en: '✓ Request Received!' },
      successMessage: { vi: 'Yuna sẽ liên hệ với bạn trong vòng 30 phút để tư vấn chi tiết.', zh: 'Yuna 团队将在 30 分钟内联系您，提供详细咨询。', en: 'Yuna will contact you within 30 minutes with detailed consultation.' },
      newRequest: { vi: 'Gửi yêu cầu khác', zh: '提交新需求', en: 'Submit Another Request' },
      errorTitle: { vi: 'Không thể gửi yêu cầu', zh: '无法提交需求', en: 'Unable to Submit' },
      errorMessage: { vi: 'Vui lòng thử lại hoặc liên hệ trực tiếp qua Zalo/Hotline.', zh: '请重试或通过 Zalo/热线直接联系。', en: 'Please try again or contact via Zalo/Hotline.' },
      orContact: { vi: 'hoặc liên hệ trực tiếp:', zh: '或直接联系：', en: 'or contact directly:' },
    },
  },


  // ─── FOOTER ───────────────────────────────────────────────
  footer: {
    companyName:   { vi: 'CÔNG TY TNHH THƯƠNG MẠI YUNA VIỆT NAM', zh: 'YUNA 越南贸易有限公司', en: 'YUNA VIETNAM TRADING CO., LTD' },
    industriesCol: { vi: 'NGÀNH HÀNG', zh: '供应品类', en: 'INDUSTRIES' },
    supportCol:    { vi: 'HỖ TRỢ KHÁCH HÀNG', zh: '客户支持', en: 'CUSTOMER SUPPORT' },
    connectCol:    { vi: 'KẾT NỐI VỚI CHÚNG TÔI', zh: '联系我们', en: 'CONNECT WITH US' },
    hotline:       { vi: 'Hotline:', zh: '热线电话：', en: 'Hotline:' },
    copyright:     { vi: '© 2026 Yuna Việt Nam. Bảo lưu mọi quyền.', zh: '© 2026 Yuna Việt Nam 版权所有。', en: '© 2026 Yuna Vietnam. All rights reserved.' },
    industries: [
      { vi: 'Đồ gia dụng', zh: '家用电器', en: 'Home Appliances' },
      { vi: 'Quà tặng', zh: '礼品定制', en: 'Corporate Gifts' },
      { vi: 'Robot & thiết bị thông minh', zh: '智能设备', en: 'Smart Devices' },
      { vi: 'Vải', zh: '布料面料', en: 'Textiles' },
      { vi: 'Thiết bị chiếu sáng', zh: '照明设备', en: 'Lighting Equipment' },
      { vi: 'Thiết bị xử lý nước thải', zh: '污水处理设备', en: 'Wastewater Treatment Equipment' },
    ],
    support: [
      { vi: 'Dịch vụ', zh: '服务项目', en: 'Services', href: '#dich-vu' },
      { vi: 'Kết nối Việt – Trung', zh: '中越贸易', en: 'VN–CN Trade', href: '#process' },
      { vi: 'Đối tác', zh: '合作伙伴', en: 'Partners', href: '#partners' },
      { vi: 'Đăng ký tư vấn', zh: '立即咨询', en: 'Get Consultation', href: '#contact' },
    ],
  },

  // ─── FLOATING BUTTONS ─────────────────────────────────────
  floating: {
    zalo:    { vi: 'Chat Zalo', zh: 'Zalo 咨询', en: 'Chat Zalo' },
    hotline: { vi: 'Hotline: 0981 551 439', zh: '热线: 0981 551 439', en: 'Hotline: 0981 551 439' },
  },
} as const;

export type Translations = typeof translations;

