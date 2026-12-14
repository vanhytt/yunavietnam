export type Lang = 'vi' | 'zh' | 'en';

export const translations = {
  // ─── HEADER ───────────────────────────────────────────────
  header: {
    nav: {
      about:      { vi: 'Giới thiệu', zh: '关于我们', en: 'About' },
      services:   { vi: 'Dịch vụ',   zh: '服务项目', en: 'Services'   },
      industries: { vi: 'Ngành hàng', zh: '供应品类', en: 'Industries' },
      process:    { vi: 'Quy trình',  zh: '合作流程', en: 'Process'    },
      partners:   { vi: 'Đối tác',    zh: '合作伙伴', en: 'Partners'   },
      contact:    { vi: 'Liên hệ',    zh: '联系我们', en: 'Contact'    },
    },
    cta: { vi: 'Đăng ký tư vấn', zh: '立即咨询', en: 'Get Consultation' },
  },

  about: {
    eyebrow: {
      vi: 'VỀ YUNA VIỆT NAM',
      zh: '关于 YUNA 越南',
      en: 'ABOUT YUNA VIETNAM',
    },
    title: {
      vi: 'Đối tác chiến lược kết nối nguồn hàng & sản xuất Trung – Việt',
      zh: '连接中越源头供应链与生产制造的战略合作伙伴',
      en: 'Your Strategic Partner for China–Vietnam Sourcing & Manufacturing',
    },
    description: {
      vi: 'Chính thức thành lập từ tháng 9/2024, Công ty TNHH YUNA Việt Nam hoạt động chuyên sâu trong lĩnh vực tìm nguồn hàng tận gốc tại xưởng, gia công OEM/ODM theo yêu cầu, hỗ trợ thanh toán quốc tế và vận chuyển chính ngạch từ Trung Quốc về Việt Nam. Với đội ngũ am hiểu thị trường bản địa và mạng lưới nhà máy trực tiếp, YUNA đồng hành cùng khách sỉ, doanh nghiệp và các dự án lớn tối ưu chi phí, kiểm soát chất lượng chặt chẽ và rút ngắn thời gian đưa sản phẩm ra thị trường.',
      zh: 'YUNA 越南正式成立于 2024 年 9 月，深耕中国工厂源头找货、OEM/ODM 定制生产、跨境支付及中越正规清关物流领域。凭借本土化专业团队与一手工厂资源，YUNA 致力于为批发商、企业及大型项目优化采购成本、严控产品质量并缩短产品上市周期。',
      en: 'Officially established in September 2024, YUNA Vietnam operates in direct factory sourcing, custom OEM/ODM manufacturing, cross-border payment support, and official China–Vietnam logistics. Backed by an experienced local team and direct factory network, we help wholesalers, enterprises, and major projects optimize costs, ensure strict quality control, and accelerate time-to-market.',
    },
    highlights: [
      {
        value: { vi: 'Tháng 9/2024', zh: '2024年9月', en: 'Sep 2024' },
        description: { vi: 'Chính thức thành lập & vận hành', zh: '正式成立并投入运营', en: 'Officially Established' },
      },
      {
        value: { vi: 'Giá tại xưởng', zh: '工厂直供价', en: 'Factory Direct' },
        description: { vi: 'Làm việc trực tiếp không qua trung gian', zh: '直接对接厂家，减少中间环节', en: 'Zero middleman markup' },
      },
      {
        value: { vi: 'Trọn gói A–Z', zh: '全流程一站式', en: 'End-to-End' },
        description: { vi: 'Tìm nguồn, OEM/ODM đến thông quan', zh: '从找货、定制到清关交付', en: 'From sourcing to customs clearance' },
      },
    ],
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
    eyebrow: { vi: 'Giá trị cốt lõi', zh: '核心优势', en: 'Core Values' },
    title:   { vi: 'Vì sao chọn Yuna', zh: '为什么选择 Yuna', en: 'Why Choose Yuna' },
    subtitle: { vi: 'Dịch vụ trọn gói cho khách sỉ, doanh nghiệp và dự án nhập hàng từ Trung Quốc.', zh: '为批发商、企业及工程项目提供一站式中国采购服务。', en: 'Turnkey China sourcing solutions for wholesalers, enterprises, and commercial projects.' },
    features: [
      { title: { vi: 'Nguồn tận gốc – Giá tại xưởng', zh: '源头直采 — 工厂直供价', en: 'Factory-Direct Sourcing & Pricing' }, desc: { vi: 'Làm việc trực tiếp với nhà máy, lược bớt khâu trung gian để giá cạnh tranh hơn.', zh: '直接与制造商合作，消除中间环节，确保价格竞争力。', en: 'Work directly with manufacturers, cutting middlemen to deliver factory-competitive pricing.' } },
      { title: { vi: 'OEM/ODM theo yêu cầu', zh: 'OEM/ODM 定制服务', en: 'OEM/ODM on Demand' }, desc: { vi: 'Sản xuất theo mẫu mã, bao bì và thương hiệu riêng của khách.', zh: '按客户要求定制产品规格、包装及品牌标识。', en: 'Custom manufacturing to your spec, packaging, and private label.' } },
      { title: { vi: 'Hỗ trợ thanh toán Alipay, WeChat Pay', zh: '支持支付宝、微信支付', en: 'Alipay & WeChat Pay Support' }, desc: { vi: 'Thanh toán cho nhà cung cấp Trung Quốc nhanh gọn, minh bạch.', zh: '快速、透明地完成对中国供应商的付款。', en: 'Fast, transparent payments to Chinese suppliers in their preferred channels.' } },
      { title: { vi: 'Vận chuyển & hỗ trợ thông quan', zh: '跨境运输与清关协助', en: 'Freight & Customs Clearance' }, desc: { vi: 'Sắp xếp vận chuyển và hỗ trợ thủ tục để hàng về đúng hẹn.', zh: '统筹物流安排，协助处理海关手续，确保准时到货。', en: 'End-to-end freight coordination and customs support for on-time delivery.' } },
      { title: { vi: 'Bảo hành & hỗ trợ chất lượng', zh: '质量保障与售后支持', en: 'Quality Assurance & After-Sales' }, desc: { vi: 'Kiểm hàng trước khi xuất, hỗ trợ xử lý sau bán khi có phát sinh.', zh: '出货前严格质检，出现问题及时跟进处理。', en: 'Pre-shipment QC inspection and responsive after-sales handling.' } },
      { title: { vi: 'Phục vụ khách sỉ, doanh nghiệp & dự án', zh: '服务批发商、企业及工程项目', en: 'Wholesale, Enterprise & Project Orders' }, desc: { vi: 'Đáp ứng đơn số lượng lớn, đơn định kỳ và nhu cầu theo dự án.', zh: '支持大批量采购、周期性订单及项目专项采购需求。', en: 'Bulk orders, recurring procurement, and project-based supply all supported.' } },
    ],
  },

  // ─── INDUSTRIES ───────────────────────────────────────────
  industries: {
    eyebrow: { vi: 'Danh mục cung ứng', zh: '供应品类', en: 'Supply Categories' },
    title:   { vi: 'Ngành hàng Yuna cung ứng', zh: 'Yuna 覆盖的供应品类', en: 'Industries Yuna Supplies' },
    subtitle: { vi: 'Đa ngành hàng, một đầu mối làm việc. Không thấy mặt hàng của bạn? Cứ gửi yêu cầu, Yuna sẽ tìm nguồn.', zh: '多品类覆盖，单一对接窗口。找不到您的品类？直接发送需求，Yuna 负责寻源。', en: "Multi-category, one point of contact. Don't see your product? Send a request and Yuna will source it." },
    items: [
      { title: { vi: 'Đồ gia dụng', zh: '家用电器', en: 'Home Appliances' }, desc: { vi: 'Nồi chiên, ấm siêu tốc, nồi lẩu mini, nồi cơm điện, quạt...', zh: '空气炸锅、电热水壶、迷你火锅锅、电饭煲、风扇等', en: 'Air fryers, kettles, mini hot pots, rice cookers, fans...' }, badge: { vi: 'Giá tại xưởng', zh: '工厂直供价', en: 'Factory Price' } },
      { title: { vi: 'Quà tặng', zh: '礼品定制', en: 'Corporate Gifts' }, desc: { vi: 'Cốc giữ nhiệt, bút, quà tặng doanh nghiệp in logo.', zh: '保温杯、钢笔、企业定制礼品印刷LOGO', en: 'Thermal mugs, pens, logo-branded corporate gifts.' }, badge: { vi: 'In logo OEM', zh: 'OEM 印刷', en: 'OEM Logo Print' } },
      { title: { vi: 'Robot & thiết bị thông minh', zh: '智能设备与机器人', en: 'Robots & Smart Devices' }, desc: { vi: 'Robot và thiết bị điện tử thông minh theo nhu cầu.', zh: '按需采购机器人及智能电子设备', en: 'Robots and smart electronics sourced to spec.' }, badge: { vi: 'Sourcing theo mẫu', zh: '按样寻源', en: 'Sample Sourcing' } },
      { title: { vi: 'Vải', zh: '布料面料', en: 'Textiles & Fabric' }, desc: { vi: 'Vải các loại cho sản xuất và kinh doanh.', zh: '各类面料，用于生产制造和商业销售', en: 'All fabric types for manufacturing and retail.' }, badge: { vi: 'Sỉ cuộn / Tấn', zh: '整卷/吨级批发', en: 'Roll / Ton Wholesale' } },
      { title: { vi: 'Thiết bị chiếu sáng', zh: '照明设备', en: 'Lighting Equipment' }, desc: { vi: 'Đèn LED dân dụng, đèn công nghiệp, đèn trang trí và giải pháp chiếu sáng dự án.', zh: '民用LED灯具、工业照明、装饰灯具及工程项目照明解决方案。', en: 'Residential LED, industrial lighting, decorative fixtures, and commercial project solutions.' }, badge: { vi: 'Chiếu sáng công trình', zh: '工程照明', en: 'Project Lighting' } },
      { title: { vi: 'Thiết bị xử lý nước thải', zh: '污水处理设备', en: 'Wastewater Treatment Equipment' }, desc: { vi: 'Máy bơm, máy thổi khí, vật liệu lọc và thiết bị xử lý nước thải công nghiệp.', zh: '水泵、鼓风机、滤料及工业污水处理成套设备。', en: 'Pumps, air blowers, filter media, and industrial wastewater treatment systems.' }, badge: { vi: 'Giải pháp môi trường', zh: '环保工程', en: 'Environmental Tech' } },
      { title: { vi: 'Pin', zh: '电池', en: 'Batteries' }, desc: { vi: 'Pin và phụ kiện nguồn theo tiêu chuẩn yêu cầu.', zh: '电池及电源配件，符合客户技术标准', en: 'Batteries and power accessories to your standards.' }, badge: { vi: 'Tiêu chuẩn YC', zh: '客户标准', en: 'Client Standards' } },
    ],
    requestLink: { vi: 'Yêu cầu tìm nguồn', zh: '发起寻源请求', en: 'Request Sourcing' },
    customTitle: { vi: 'Ngành khác theo yêu cầu', zh: '其他品类按需定制', en: 'Other Categories on Request' },
    customDesc:  { vi: 'Gửi yêu cầu, Yuna tìm nguồn và báo giá', zh: '发送需求，Yuna 负责寻源并报价', en: 'Send a request — Yuna sources and quotes' },
    customCta:   { vi: 'Nhận báo giá', zh: '获取报价', en: 'Get a Quote' },
  },

  // ─── PROCESS ──────────────────────────────────────────────
  process: {
    eyebrow: { vi: 'Quy trình 6 bước', zh: '六步合作流程', en: '6-Step Process' },
    title:   { vi: 'Quy trình làm việc', zh: '合作工作流程', en: 'How We Work' },
    subtitle: { vi: '6 bước rõ ràng, từ lúc bạn gửi yêu cầu đến khi nhận hàng.', zh: '清晰的六步流程，从提交需求到货物交付全程透明。', en: '6 clear steps from your first request to goods delivered.' },
    steps: [
      { label: { vi: 'BƯỚC 01', zh: '第 01 步', en: 'STEP 01' }, title: { vi: 'Tiếp nhận yêu cầu', zh: '需求接收', en: 'Requirement Intake' }, desc: { vi: 'Bạn gửi nhu cầu: mặt hàng, số lượng, tiêu chuẩn, ngân sách.', zh: '您提交需求：品类、数量、规格及预算。', en: 'You submit your needs: product, quantity, specs, and budget.' }, deliverable: { vi: '✓ Tư vấn & lên phương án miễn phí', zh: '✓ 免费咨询与方案制定', en: '✓ Free consultation & proposal' } },
      { label: { vi: 'BƯỚC 02', zh: '第 02 步', en: 'STEP 02' }, title: { vi: 'Tìm nguồn & báo giá', zh: '寻源与报价', en: 'Sourcing & Quotation' }, desc: { vi: 'Yuna chọn nhà máy phù hợp, gửi báo giá và mẫu tham khảo.', zh: 'Yuna 筛选合适工厂，发送报价及参考样品。', en: 'Yuna selects the right factory and sends a quote with reference samples.' }, deliverable: { vi: '✓ Báo giá gốc tại xưởng trong 24h', zh: '✓ 24小时内提供工厂原始报价', en: '✓ Factory quote within 24 hours' } },
      { label: { vi: 'BƯỚC 03', zh: '第 03 步', en: 'STEP 03' }, title: { vi: 'Đặt hàng / ODM • OEM • OBM • EMS • JDM', zh: '下单采购与生产 (ODM/OEM/OBM/EMS/JDM)', en: 'Ordering & Manufacturing (ODM/OEM/OBM/EMS/JDM)' }, desc: { vi: 'Chốt đơn, thanh toán qua Alipay/WeChat Pay và triển khai sản xuất linh hoạt theo các hình thức ODM, OEM, OBM, EMS, JDM theo đúng tiêu chuẩn yêu cầu.', zh: '确认订单，支持支付宝/微信支付，按客户标准灵活承接 ODM、OEM、OBM、EMS、JDM 等多种模式定制生产。', en: 'Order confirmation, seamless Alipay/WeChat Pay settlement, and flexible manufacturing across ODM, OEM, OBM, EMS, and JDM standards.' }, deliverable: { vi: '✓ Hợp đồng & thanh toán minh bạch', zh: '✓ 合同签署与透明付款', en: '✓ Contract & transparent payment' } },
      { label: { vi: 'BƯỚC 04', zh: '第 04 步', en: 'STEP 04' }, title: { vi: 'Kiểm hàng', zh: '货物质检', en: 'QC Inspection' }, desc: { vi: 'Kiểm tra số lượng và chất lượng trước khi xuất xưởng.', zh: '出厂前对数量和质量进行严格检验。', en: 'Quantity and quality checked before goods leave the factory.' }, deliverable: { vi: '✓ Gửi ảnh/video QC thực tế tại kho TQ', zh: '✓ 实拍照片/视频质检报告', en: '✓ Real-time QC photos/videos from CN warehouse' } },
      { label: { vi: 'BƯỚC 05', zh: '第 05 步', en: 'STEP 05' }, title: { vi: 'Vận chuyển & thông quan', zh: '运输与清关', en: 'Freight & Customs' }, desc: { vi: 'Gom hàng, vận chuyển về Việt Nam và hỗ trợ thủ tục thông quan.', zh: '拼货整合，运往越南，全程协助清关手续。', en: 'Cargo consolidation, shipping to Vietnam, full customs support.' }, deliverable: { vi: '✓ Theo dõi vận đơn xuyên suốt', zh: '✓ 全程货运追踪', en: '✓ End-to-end shipment tracking' } },
      { label: { vi: 'BƯỚC 06', zh: '第 06 步', en: 'STEP 06' }, title: { vi: 'Giao hàng & bảo hành', zh: '交货与售后保障', en: 'Delivery & After-Sales' }, desc: { vi: 'Giao đến kho của bạn, hỗ trợ bảo hành và xử lý sau bán.', zh: '送货至您的仓库，提供质保及售后跟进服务。', en: 'Delivered to your warehouse with warranty and after-sales support.' }, deliverable: { vi: '✓ Giao tận kho & hỗ trợ sau bán', zh: '✓ 仓库直送与售后支持', en: '✓ Door-to-warehouse delivery & after-sales' } },
    ],
  },

  // ─── PARTNERS ─────────────────────────────────────────────
  partners: {
    eyebrow: { vi: 'Mạng lưới tin cậy', zh: '可信赖的合作网络', en: 'Trusted Network' },
    title:   { vi: 'Khách hàng & đối tác của chúng tôi', zh: '我们的客户与合作伙伴', en: 'Our Clients & Partners' },
    subtitle: { vi: 'Những doanh nghiệp đã đồng hành cùng Yuna.', zh: '与 Yuna 携手共进的企业。', en: 'Businesses that have partnered with Yuna.' },
  },

  // ─── CONTACT ──────────────────────────────────────────────
  contact: {
    title:    { vi: 'Đăng ký nhận tư vấn & báo giá', zh: '立即咨询与索取报价', en: 'Get Consultation & Quotation' },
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
      { vi: 'Quy trình', zh: '合作流程', en: 'Process', href: '#quy-trinh' },
      { vi: 'Đối tác', zh: '合作伙伴', en: 'Partners', href: '#doi-tac' },
      { vi: 'Đăng ký tư vấn', zh: '立即咨询', en: 'Get Consultation', href: '#lien-he' },
    ],
  },

  // ─── FLOATING BUTTONS ─────────────────────────────────────
  floating: {
    zalo:    { vi: 'Chat Zalo', zh: 'Zalo 咨询', en: 'Chat Zalo' },
    hotline: { vi: 'Hotline: 0981 551 439', zh: '热线: 0981 551 439', en: 'Hotline: 0981 551 439' },
  },
} as const;

export type Translations = typeof translations;

