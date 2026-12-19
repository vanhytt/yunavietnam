export interface LocalizedText {
  vi: string;
  zh: string;
  en: string;
}

export type ProductCategory =
  | 'home-appliances'
  | 'air-fryer'
  | 'corporate-gifts'
  | 'kitchen-other'
  | 'bathroom';

export interface Product {
  number: string;
  slug: string;
  category: ProductCategory;
  name: LocalizedText;
  description: LocalizedText;
  price: LocalizedText;
  model?: string;
  label?: string;
  image?: string;
  additionalImages?: string[];
  hasDealerPrice?: boolean;
  hasCertificate: boolean;
  highlights: [LocalizedText, LocalizedText];
  specs: LocalizedText[];
}

type ProductEntry = Omit<Product, 'slug' | 'description' | 'price'> &
  Partial<Pick<Product, 'slug' | 'description' | 'price'>>;

interface AirFryerVariant {
  model: string;
  capacity: string;
  power: string;
  dimensions: string;
  weight: string;
  price: LocalizedText;
}

const airFryerVariants: AirFryerVariant[] = [
  { model: 'GLA-3011', capacity: '4.0L', power: '1250W', dimensions: '32.3 × 32.3 × 35.5 cm', weight: '3.6 / 5 kg', price: { vi: '630.432đ', zh: '630,432 越南盾', en: 'VND 630,432' } },
  { model: 'GLA-3011B', capacity: '4.0L', power: '1250W', dimensions: '32.3 × 32.3 × 35.5 cm', weight: '3.6 / 5 kg', price: { vi: '630.432đ', zh: '630,432 越南盾', en: 'VND 630,432' } },
  { model: 'GLA-5011', capacity: '5.0L', power: '1250W', dimensions: '38 × 32.5 × 33.5 cm', weight: '3.6 / 5 kg', price: { vi: '644.640đ', zh: '644,640 越南盾', en: 'VND 644,640' } },
  { model: 'GLA-5012', capacity: '5.0L', power: '1250W', dimensions: '38 × 32.5 × 33.5 cm', weight: '3.6 / 5 kg', price: { vi: '715.680đ', zh: '715,680 越南盾', en: 'VND 715,680' } },
  { model: 'GLA-6011-D', capacity: '6.0L', power: '1500W', dimensions: '36.7 × 36.7 × 35.5 cm', weight: '4.7 / 5.7 kg', price: { vi: '715.680đ - 781.984đ', zh: '715,680 - 781,984 越南盾', en: 'VND 715,680 - 781,984' } },
  { model: 'GLA-6011B-D', capacity: '6.0L', power: '1500W', dimensions: '36.7 × 36.7 × 35.5 cm', weight: '4.7 / 5.7 kg', price: { vi: '715.680đ - 781.984đ', zh: '715,680 - 781,984 越南盾', en: 'VND 715,680 - 781,984' } },
  { model: 'GLA-6012-D', capacity: '6.0L', power: '1500W', dimensions: '36.7 × 36.7 × 35.5 cm', weight: '4.7 / 5.7 kg', price: { vi: '715.680đ - 781.984đ', zh: '715,680 - 781,984 越南盾', en: 'VND 715,680 - 781,984' } },
  { model: 'GLA-6012B-D', capacity: '6.0L', power: '1500W', dimensions: '36.7 × 36.7 × 35.5 cm', weight: '4.7 / 5.7 kg', price: { vi: '715.680đ - 781.984đ', zh: '715,680 - 781,984 越南盾', en: 'VND 715,680 - 781,984' } },
  { model: 'GLA-505', capacity: '7.0L', power: '1800W', dimensions: '38 × 38 × 41.5 cm', weight: '4.7 / 5.7 kg', price: { vi: '912.224đ', zh: '912,224 越南盾', en: 'VND 912,224' } },
  { model: 'GLA-506', capacity: '7.0L', power: '1800W', dimensions: '38 × 38 × 41.5 cm', weight: '4.7 / 5.7 kg', price: { vi: '978.528đ', zh: '978,528 越南盾', en: 'VND 978,528' } },
];

const airFryerProducts: ProductEntry[] = airFryerVariants.map((variant, index) => ({
  number: `AF-${String(index + 1).padStart(2, '0')}`,
  category: 'air-fryer',
  name: {
    vi: `Nồi chiên không dầu ${variant.model} ${variant.capacity}`,
    zh: `${variant.model} ${variant.capacity} 空气炸锅`,
    en: `${variant.capacity} Air Fryer ${variant.model}`,
  },
  model: variant.model,
  image: `/images/products/noi-chien-khong-dau/air-fryer-${variant.model.toLowerCase()}.jpg`,
  price: variant.price,
  hasDealerPrice: true,
  hasCertificate: false,
  highlights: [
    {
      vi: `Dung tích ${variant.capacity} | Công suất ${variant.power}`,
      zh: `容量 ${variant.capacity} | 功率 ${variant.power}`,
      en: `${variant.capacity} capacity | ${variant.power} power`,
    },
    {
      vi: `Giá đại lý tham khảo: ${variant.price.vi}`,
      zh: `经销商参考价：${variant.price.zh}`,
      en: `Indicative dealer price: ${variant.price.en}`,
    },
  ],
  specs: [
    {
      vi: `Dung tích: ${variant.capacity} | Điện áp: 220V, 50Hz | Công suất: ${variant.power}`,
      zh: `容量：${variant.capacity} | 电压：220V，50Hz | 功率：${variant.power}`,
      en: `Capacity: ${variant.capacity} | Voltage: 220V, 50Hz | Power: ${variant.power}`,
    },
    {
      vi: `Kích thước: ${variant.dimensions} | Trọng lượng: ${variant.weight}`,
      zh: `尺寸：${variant.dimensions} | 重量：${variant.weight}`,
      en: `Dimensions: ${variant.dimensions} | Weight: ${variant.weight}`,
    },
    {
      vi: `Giá đại lý tham khảo: ${variant.price.vi}`,
      zh: `经销商参考价：${variant.price.zh}`,
      en: `Indicative dealer price: ${variant.price.en}`,
    },
  ],
}));

const contactPrice: LocalizedText = {
  vi: 'Liên hệ',
  zh: '请联系咨询',
  en: 'Contact us',
};

function slugify(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

const productEntries: ProductEntry[] = [
  {
    number: '01',
    category: 'home-appliances',
    label: 'LOẠI 1',
    name: {
      vi: 'Nồi Lẩu Điện Đa Năng',
      zh: '多功能电火锅',
      en: 'Multifunctional Electric Hot Pot',
    },
    model: 'YUNA-LHT28',
    image: '/images/products/01-noi-lau-dien-da-nang-yuna-lht28.png',
    hasCertificate: true,
    highlights: [
      { vi: 'Công suất 1000W', zh: '功率 1000W', en: '1000W power' },
      { vi: 'Dung tích tùy chọn 3L / 3.5L / 4L', zh: '可选容量：3L / 3.5L / 4L', en: '3L / 3.5L / 4L capacity options' },
    ],
    specs: [
      { vi: 'Màu sắc: Trắng và Xanh dương', zh: '颜色：白色和蓝色', en: 'Colors: White and blue' },
      { vi: 'Công suất lớn: 1000W | Nguồn điện đầu vào: 220V', zh: '大功率：1000W | 输入电压：220V', en: 'High power: 1000W | Input voltage: 220V' },
      { vi: 'Chất liệu: Vỏ nhựa chịu nhiệt độ bền cao; lòng nồi tráng men chống dính phủ lớp vân đá cao cấp; tay cầm chống nóng', zh: '材质：耐高温耐用塑料外壳；内胆采用高档仿石纹不粘搪瓷涂层；防烫手柄', en: 'Materials: Durable heat-resistant plastic housing; premium stone-pattern non-stick enamel-coated inner pot; heat-resistant handles' },
      { vi: 'Công dụng đa năng: Nấu canh, cháo, xào nấu, lẩu hấp, chiên, rán', zh: '多功能用途：煮汤、煮粥、炒菜、火锅、蒸、煎炸', en: 'Multifunctional cooking: Soups, porridge, stir-frying, hot pot, steaming, and frying' },
      { vi: 'Kích thước tùy chọn: 3L (đường kính 24cm, cao 21.5cm) | 3.5L (đường kính 26cm, cao 21.5cm) | 4L (đường kính 28cm, cao 21.5cm) — chiều cao lồng hấp 7cm', zh: '可选尺寸：3L（直径24cm，高21.5cm）| 3.5L（直径26cm，高21.5cm）| 4L（直径28cm，高21.5cm）— 蒸笼高度7cm', en: 'Size options: 3L (24cm diameter, 21.5cm high) | 3.5L (26cm diameter, 21.5cm high) | 4L (28cm diameter, 21.5cm high) — steamer height 7cm' },
      { vi: 'Bảo hành: 12 tháng', zh: '保修：12个月', en: 'Warranty: 12 months' },
    ],
  },
  {
    number: '02',
    category: 'home-appliances',
    name: { vi: 'Bếp từ đôi', zh: '双头电磁炉', en: 'Double Induction Cooktop' },
    model: 'YUNA 9526',
    image: '/images/products/02-bep-tu-doi-yuna-9526.png',
    hasCertificate: false,
    highlights: [
      { vi: 'Tổng công suất 4000W', zh: '总功率 4000W', en: '4000W total power' },
      { vi: '2 vùng nấu, Booster đến 2000W mỗi vùng', zh: '双灶区，每区 Booster 功率最高 2000W', en: '2 cooking zones, up to 2000W Booster per zone' },
    ],
    specs: [
      { vi: 'Bo mạch EMC | Điện áp: 220V | Tổng công suất: 4000W', zh: 'EMC 电路板 | 电压：220V | 总功率：4000W', en: 'EMC circuit board | Voltage: 220V | Total power: 4000W' },
      { vi: 'Công suất bếp trái: 1800W (Booster 2000W) | Công suất bếp phải: 1800W (Booster 2000W)', zh: '左灶功率：1800W（Booster 2000W）| 右灶功率：1800W（Booster 2000W）', en: 'Left zone: 1800W (2000W Booster) | Right zone: 1800W (2000W Booster)' },
      { vi: 'Thiết kế: Lắp âm bàn hoặc đặt bàn, mặt kính đánh bóng kích thước 730 × 420 mm', zh: '设计：可嵌入式或台式安装，抛光玻璃面板尺寸 730 × 420 mm', en: 'Design: Built-in or countertop installation, polished glass surface measuring 730 × 420 mm' },
      { vi: 'Linh kiện: Phích cắm VDE (2 × 1.5mm² × 1.5m lõi đồng), cuộn dây nhôm, vỏ kim loại', zh: '组件：VDE 插头（2 × 1.5mm² × 1.5m 铜芯线）、铝线圈、金属外壳', en: 'Components: VDE plug (2 × 1.5mm² × 1.5m copper-core cable), aluminum coil, metal housing' },
      { vi: 'Tính năng an toàn: Hẹn giờ, khóa an toàn trẻ em, tự động tắt, cảnh báo nhiệt dư', zh: '安全功能：定时、儿童安全锁、自动关机、余热警示', en: 'Safety features: Timer, child safety lock, automatic shut-off, residual heat warning' },
    ],
  },
  {
    number: '03',
    category: 'home-appliances',
    name: { vi: 'Bếp từ ba', zh: '三头电磁炉', en: 'Triple Induction Cooktop' },
    model: 'ALP-IM56-F',
    image: '/images/products/03-bep-tu-ba-alp-im56-f.png',
    hasCertificate: false,
    highlights: [
      { vi: 'Tổng công suất 5300W', zh: '总功率 5300W', en: '5300W total power' },
      { vi: '3 vùng nấu cảm ứng', zh: '3 个感应加热区', en: '3 induction cooking zones' },
    ],
    specs: [
      { vi: 'Điện áp: 220V – 240V, 50/60Hz | Tổng công suất: 5300W (3 vùng cảm ứng: trái trước 1500W, trái sau 1800W, phải 2000W)', zh: '电压：220V – 240V，50/60Hz | 总功率：5300W（三个感应区：左前1500W、左后1800W、右侧2000W）', en: 'Voltage: 220V–240V, 50/60Hz | Total power: 5300W (3 induction zones: front left 1500W, rear left 1800W, right 2000W)' },
      { vi: 'Thiết kế: Mặt pha lê đánh bóng (520 × 590 mm), vỏ kim loại nguyên bản, điều khiển cảm biến chạm', zh: '设计：抛光晶面板（520 × 590 mm）、原装金属外壳、触控感应操作', en: 'Design: Polished crystal surface (520 × 590 mm), original metal housing, touch sensor controls' },
      { vi: 'Kích thước sản phẩm: 520 × 590 × 80 mm | Kích thước khoét đá lắp sẵn: 495 × 565 × 100 mm', zh: '产品尺寸：520 × 590 × 80 mm | 预留台面开孔尺寸：495 × 565 × 100 mm', en: 'Product dimensions: 520 × 590 × 80 mm | Countertop cut-out dimensions: 495 × 565 × 100 mm' },
      { vi: 'Linh kiện & Tiện ích: Dây nguồn cáp đồng 3 × 4mm² × 1.5m, ba cuộn dây nhôm, IGBT Trung Quốc, có Booster tăng cường và hẹn giờ 99 phút', zh: '组件与功能：3 × 4mm² × 1.5m 铜芯电源线、三个铝线圈、中国 IGBT，配有 Booster 增强功能和 99 分钟定时', en: 'Components and features: 3 × 4mm² × 1.5m copper-core power cable, three aluminum coils, China-made IGBT, Booster function and 99-minute timer' },
    ],
  },
  {
    number: '04',
    category: 'home-appliances',
    name: { vi: 'Nồi cơm điện Yuna', zh: 'Yuna 电饭煲', en: 'Yuna Rice Cooker' },
    model: 'JR-T705DL',
    image: '/images/products/04-noi-com-dien-yuna-jr-t705dl.png',
    hasCertificate: true,
    highlights: [
      { vi: 'Dung tích 1.8L, phù hợp 4–6 người', zh: '容量 1.8L，适合 4–6 人', en: '1.8L capacity, suitable for 4–6 people' },
      { vi: 'Công suất 800W', zh: '功率 800W', en: '800W power' },
    ],
    specs: [
      { vi: 'Dung tích: 1.8L (phù hợp gia đình 4 – 6 người) | Trọng lượng: 3.4kg', zh: '容量：1.8L（适合 4–6 人家庭）| 重量：3.4kg', en: 'Capacity: 1.8L (suitable for a family of 4–6) | Weight: 3.4kg' },
      { vi: 'Công suất: 800W | Điện áp: 220V ~ 50Hz | Công nghệ nấu: 1D (tỏa nhiệt 1 hướng)', zh: '功率：800W | 电压：220V ~ 50Hz | 加热技术：1D（单向加热）', en: 'Power: 800W | Voltage: 220V ~ 50Hz | Cooking technology: 1D (single-direction heat distribution)' },
      { vi: 'Thiết kế: Nồi cơm điện nắp gài, nút gạt cơ học, chế độ Nấu cơm / Giữ ấm, dây điện rời, màu trắng phối họa tiết hồng', zh: '设计：翻盖式电饭煲，机械拨杆，煮饭/保温模式，可拆卸电源线，白色搭配粉色图案', en: 'Design: Hinged-lid rice cooker, mechanical switch, Cook/Keep Warm modes, detachable power cord, white with pink accents' },
      { vi: 'Chất liệu: Vỏ nhựa cao cấp chịu nhiệt; lòng nồi hợp kim nhôm phủ chống dính Whitford (USA)', zh: '材质：优质耐热塑料外壳；内胆为铝合金并带有 Whitford（美国）不粘涂层', en: 'Materials: Premium heat-resistant plastic housing; aluminum-alloy inner pot with Whitford (USA) non-stick coating' },
    ],
  },
  {
    number: '05',
    category: 'home-appliances',
    name: { vi: 'Nồi cơm điện cao tần', zh: 'IH 电饭煲', en: 'Induction Heating Rice Cooker' },
    model: 'BIH-30A',
    image: '/images/products/05-noi-com-dien-cao-tan-bih-30a.png',
    hasCertificate: false,
    highlights: [
      { vi: 'Dung tích 3L | Công suất 1100W', zh: '容量 3L | 功率 1100W', en: '3L capacity | 1100W power' },
      { vi: 'Lòng nồi SUS304 dày 2.0mm', zh: '2.0mm 厚 SUS304 内胆', en: '2.0mm-thick SUS304 inner pot' },
    ],
    specs: [
      { vi: 'Nguồn điện: 220–240V | Công suất: 1100W | Dung tích: 3L (dung tích gạo 1.2L, 2–6 cốc)', zh: '电源：220–240V | 功率：1100W | 容量：3L（米容量1.2L，2–6杯）', en: 'Power supply: 220–240V | Power: 1100W | Capacity: 3L (rice capacity 1.2L, 2–6 cups)' },
      { vi: 'Điều khiển: Màn hình cảm ứng, màn hình LED, tấm acrylic, cảm biến nhiệt độ trên & dưới chính xác', zh: '控制：触摸屏、LED 显示屏、亚克力面板，上下精准温度传感器', en: 'Controls: Touch panel, LED display, acrylic panel, precise upper and lower temperature sensors' },
      { vi: 'Lòng nồi: Thép không gỉ SUS304 dày 2.0mm, trọng lượng 800g', zh: '内胆：2.0mm 厚 SUS304 不锈钢，重量 800g', en: 'Inner pot: 2.0mm-thick SUS304 stainless steel, weighing 800g' },
      { vi: 'Chức năng: Đa chế độ nấu, tùy chọn độ mềm/cứng (Vừa, hơi cứng, hơi mềm), hẹn giờ 24h, giữ ấm 12h', zh: '功能：多种烹饪模式，可选软硬程度（适中、偏硬、偏软），24小时预约，12小时保温', en: 'Functions: Multiple cooking modes, texture selection (Regular, Slightly Firm, Slightly Soft), 24-hour timer, 12-hour keep-warm' },
      { vi: 'Phụ kiện đi kèm: Muỗng cơm, cốc đong, dây nguồn, khay giảm đường', zh: '配件：饭勺、量杯、电源线、减糖托盘', en: 'Included accessories: Rice paddle, measuring cup, power cord, sugar-reduction tray' },
    ],
  },
  {
    number: '06',
    category: 'home-appliances',
    name: { vi: 'Chảo inox 3 lớp YUNA', zh: 'YUNA 三层不锈钢煎锅', en: 'YUNA 3-Layer Stainless Steel Pan' },
    model: 'YUNA1439',
    image: '/images/products/06-chao-inox-3-lop-yuna1439.png',
    hasCertificate: false,
    highlights: [
      { vi: 'Size 26cm | Dày 2.0mm', zh: '尺寸 26cm | 厚度 2.0mm', en: '26cm size | 2.0mm thick' },
      { vi: 'Inox 304 cấu tạo 3 lớp liền thân', zh: '304 不锈钢一体三层结构', en: 'One-piece 3-layer 304 stainless steel construction' },
    ],
    specs: [
      { vi: 'Kích thước: Size 26cm | Chiều cao thành chảo: 6.2cm | Độ dày: 2.0mm | Trọng lượng: 1.0kg', zh: '尺寸：26cm | 锅边高度：6.2cm | 厚度：2.0mm | 重量：1.0kg', en: 'Dimensions: 26cm size | Pan wall height: 6.2cm | Thickness: 2.0mm | Weight: 1.0kg' },
      { vi: 'Chất liệu & Cấu tạo: Inox 304 cao cấp cấu tạo 3 lớp liền thân giúp truyền nhiệt đều, giữ nhiệt tốt', zh: '材质与结构：优质 304 不锈钢一体三层结构，导热均匀、保温性好', en: 'Materials and construction: Premium 304 stainless steel, one-piece 3-layer construction for even heat distribution and heat retention' },
      { vi: 'Tương thích: Dùng cho mọi loại bếp (bếp gas, bếp từ, bếp hồng ngoại)', zh: '适用炉具：适用于各种炉具（燃气灶、电磁炉、红外线炉）', en: 'Compatibility: Suitable for all cooktops (gas, induction, and infrared)' },
    ],
  },
  {
    number: '07',
    category: 'home-appliances',
    name: { vi: 'Nồi cơm điện / Nồi đa năng YUNA', zh: 'YUNA 电饭煲 / 多功能锅', en: 'YUNA Rice Cooker / Multi-Cooker' },
    image: '/images/products/07-noi-com-dien-da-nang-yuna.png',
    hasCertificate: false,
    highlights: [
      { vi: 'Dung tích 3.5L | Công suất 1000W', zh: '容量 3.5L | 功率 1000W', en: '3.5L capacity | 1000W power' },
      { vi: 'Lòng nồi gang đúc tháo rời', zh: '可拆卸铸铁内锅', en: 'Removable cast-iron inner pot' },
    ],
    specs: [
      { vi: 'Dung tích: 3.5 Lít | Công suất: 1000W (nấu nhanh, tiết kiệm điện) | Điện áp: 220V – 50Hz', zh: '容量：3.5L | 功率：1000W（快速烹饪，节能）| 电压：220V – 50Hz', en: 'Capacity: 3.5L | Power: 1000W (fast cooking, energy-saving) | Voltage: 220V – 50Hz' },
      { vi: 'Chất liệu: Vỏ PP chịu nhiệt + Lòng nồi gang đúc (tách rời được) + Nắp kính cường lực', zh: '材质：耐热 PP 外壳 + 可拆卸铸铁内锅 + 钢化玻璃锅盖', en: 'Materials: Heat-resistant PP housing + removable cast-iron inner pot + tempered-glass lid' },
      { vi: 'Kích thước & Trọng lượng: 39.8 × 38.1 × 20.9 cm | Nặng 5.1kg (thực tế) / 5.8kg (cả bao bì)', zh: '尺寸与重量：39.8 × 38.1 × 20.9 cm | 净重 5.1kg / 含包装重 5.8kg', en: 'Dimensions and weight: 39.8 × 38.1 × 20.9 cm | 5.1kg net / 5.8kg including packaging' },
    ],
  },
  {
    number: '08',
    category: 'home-appliances',
    name: { vi: 'Nồi Điện Mini YUNA Đa Năng', zh: 'YUNA 多功能迷你电锅', en: 'YUNA Multifunction Mini Electric Pot' },
    model: 'YUNA-NL6458',
    image: '/images/products/08-noi-dien-mini-yuna-nl6458.png',
    hasCertificate: true,
    highlights: [
      { vi: 'Công suất 300W – 600W', zh: '功率 300W–600W', en: '300W–600W power' },
      { vi: 'Dung tích bình chứa nước 2.0L', zh: '水箱容量 2.0L', en: '2.0L water reservoir capacity' },
    ],
    specs: [
      { vi: 'Công suất: 300W – 600W | Nguồn điện: 220V – 50Hz | Dung tích bình chứa nước: 2.0 Lít', zh: '功率：300W–600W | 电源：220V – 50Hz | 水箱容量：2.0L', en: 'Power: 300W–600W | Power supply: 220V – 50Hz | Water reservoir capacity: 2.0L' },
      { vi: 'Trọng lượng: 1kg | Màu sắc: Trắng', zh: '重量：1kg | 颜色：白色', en: 'Weight: 1kg | Color: White' },
      { vi: 'Bộ sản phẩm Full Box: 1 nồi đa năng, 1 khay hấp nhựa PP (tùy phân loại), 1 HDSD, 1 dây điện, 1 hộp', zh: '完整包装：多功能锅 1 个、PP 塑料蒸架 1 个（视款式而定）、说明书 1 份、电源线 1 条、包装盒 1 个', en: 'Full box contents: 1 multi-cooker, 1 PP plastic steamer tray (depending on variant), 1 user manual, 1 power cord, 1 box' },
    ],
  },
  {
    number: '09',
    category: 'home-appliances',
    name: { vi: 'Ấm Siêu Tốc 1.8L Thủy Tinh Đáy Inox Cao Cấp', zh: '1.8L 高级玻璃电热水壶（不锈钢底）', en: '1.8L Premium Glass Electric Kettle with Stainless Steel Base' },
    model: 'JR-T506',
    image: '/images/products/09-am-sieu-toc-thuy-tinh-jr-t506.png',
    hasCertificate: true,
    highlights: [
      { vi: 'Dung tích 1.8L | Công suất 1500W', zh: '容量 1.8L | 功率 1500W', en: '1.8L capacity | 1500W power' },
      { vi: 'Thủy tinh chịu nhiệt trên 200°C', zh: '耐热玻璃，耐温超过 200°C', en: 'Heat-resistant glass rated above 200°C' },
    ],
    specs: [
      { vi: 'Dung tích: 1.8L | Công suất: 1500W | Điện áp: 220V – 50Hz', zh: '容量：1.8L | 功率：1500W | 电压：220V – 50Hz', en: 'Capacity: 1.8L | Power: 1500W | Voltage: 220V – 50Hz' },
      { vi: 'Chất liệu: Thủy tinh chịu nhiệt (>200°C) + Inox 304 + Nhựa ABS cao cấp', zh: '材质：耐热玻璃（>200°C）+ 304 不锈钢 + 优质 ABS 塑料', en: 'Materials: Heat-resistant glass (>200°C) + 304 stainless steel + premium ABS plastic' },
      { vi: 'Kích thước & Dây điện: ~210 × 180 × 230 mm | Độ dài dây ~0.7m | Đế xoay 360° tiện lợi', zh: '尺寸与电源线：约 210 × 180 × 230 mm | 电源线长约 0.7m | 便捷 360° 旋转底座', en: 'Dimensions and cord: ~210 × 180 × 230 mm | Cord length ~0.7m | Convenient 360° swivel base' },
      { vi: 'Tính năng: Đèn LED báo, bảng hiển thị mực nước, tự ngắt khi sôi/cạn nước, chức năng giữ ấm', zh: '功能：LED 指示灯、水位显示窗、水沸或干烧时自动断电、保温功能', en: 'Features: LED indicator, water-level window, auto shut-off when boiling or dry, keep-warm function' },
      { vi: 'Bảo hành: 12 tháng', zh: '保修：12个月', en: 'Warranty: 12 months' },
    ],
  },
  {
    number: '10',
    category: 'home-appliances',
    name: { vi: 'Ấm Đun Siêu Tốc Tự Ngắt 2 Lớp', zh: '双层自动断电电热水壶', en: 'Double-Wall Auto Shut-Off Electric Kettle' },
    model: 'JR-H208',
    image: '/images/products/10-am-dun-sieu-toc-2-lop-jr-h208.png',
    hasCertificate: true,
    highlights: [
      { vi: 'Dung tích 1.8L | Công suất 1500W', zh: '容量 1.8L | 功率 1500W', en: '1.8L capacity | 1500W power' },
      { vi: 'Tự ngắt khi sôi và cạn nước', zh: '水沸或干烧时自动断电', en: 'Auto shut-off when boiling or empty' },
    ],
    specs: [
      { vi: 'Dung tích: 1.8 Lít | Công suất: 1500W | Khối lượng: 0.95kg | Màu sắc: Trắng và Hồng', zh: '容量：1.8L | 功率：1500W | 重量：0.95kg | 颜色：白色和粉色', en: 'Capacity: 1.8L | Power: 1500W | Weight: 0.95kg | Colors: White and pink' },
      { vi: 'Chất liệu: Ấm 2 lớp inox cao cấp & nhựa cách nhiệt', zh: '材质：优质双层不锈钢壶身与隔热塑料', en: 'Materials: Premium double-wall stainless steel and heat-insulating plastic' },
      { vi: 'Tiện ích & An toàn: Đế xoay 360°, có lọc bã trà, đèn báo hoạt động, tự ngắt khi nước sôi và cạn nước', zh: '便利与安全：360° 旋转底座、茶渣滤网、工作指示灯、水沸或干烧时自动断电', en: 'Convenience and safety: 360° swivel base, tea-leaf filter, operation indicator, auto shut-off when water boils or runs dry' },
    ],
  },
  {
    number: '11',
    category: 'home-appliances',
    name: { vi: 'Cốc Cafe Inox 304', zh: '304 不锈钢咖啡杯', en: '304 Stainless Steel Coffee Cup' },
    image: '/images/products/11-coc-cafe-inox-304.jpeg',
    hasCertificate: false,
    highlights: [
      { vi: 'Dung tích 500ml', zh: '容量 500ml', en: '500ml capacity' },
      { vi: 'Inox 304 cao cấp, có nắp tiện lợi', zh: '优质 304 不锈钢，配便捷杯盖', en: 'Premium 304 stainless steel with a convenient lid' },
    ],
    specs: [
      { vi: 'Chất liệu: Inox 304 cao cấp, nắp nhựa tiện lợi | Dung tích: 500ml', zh: '材质：优质 304 不锈钢，配便捷塑料杯盖 | 容量：500ml', en: 'Materials: Premium 304 stainless steel with a convenient plastic lid | Capacity: 500ml' },
    ],
  },
  {
    number: '12',
    category: 'home-appliances',
    name: { vi: 'Quạt Tích Điện Kẹp Bàn Mini YUNA 5 Mức Độ', zh: 'YUNA 五档迷你夹式充电风扇', en: 'YUNA 5-Speed Mini Clip-On Rechargeable Fan' },
    image: '/images/products/12-quat-tich-dien-kep-ban-yuna.png',
    hasCertificate: false,
    highlights: [
      { vi: 'Pin 5000mAh', zh: '5000mAh 电池', en: '5000mAh battery' },
      { vi: '5 cấp độ gió | Sạc Type-C', zh: '5 档风速 | Type-C 充电', en: '5 fan speeds | Type-C charging' },
    ],
    specs: [
      { vi: 'Dung lượng pin: 5000mAh (Mức 1 dùng ~4 tiếng liên tục; mức 3–5 dùng 2–3 tiếng liên tục)', zh: '电池容量：5000mAh（1 档可连续使用约 4 小时；3–5 档可连续使用 2–3 小时）', en: 'Battery capacity: 5000mAh (about 4 hours of continuous use on level 1; 2–3 hours on levels 3–5)' },
      { vi: 'Tính năng: 5 cấp độ gió, tích hợp đèn ngủ, cổng sạc Type-C | Màu sắc: Trắng', zh: '功能：5 档风速、内置夜灯、Type-C 充电接口 | 颜色：白色', en: 'Features: 5 fan speeds, built-in night light, Type-C charging port | Color: White' },
    ],
  },
  {
    number: '13',
    category: 'home-appliances',
    name: { vi: 'Quạt Tích Điện Đeo Cổ Không Cánh', zh: '无叶挂脖充电风扇', en: 'Bladeless Rechargeable Neck Fan' },
    image: '/images/products/13-quat-tich-dien-deo-co.png',
    hasCertificate: false,
    highlights: [
      { vi: 'Pin 4800mAh | Công suất tối đa 9W', zh: '4800mAh 电池 | 最大功率 9W', en: '4800mAh battery | 9W maximum power' },
      { vi: 'Thời lượng sử dụng 2–12 giờ', zh: '续航时间 2–12 小时', en: '2–12 hours of use' },
    ],
    specs: [
      { vi: 'Pin & Sạc: Pin 18650 dung lượng 4800mAh (3.7V), sạc 5 giờ, dùng liên tục 2 – 12 giờ tùy mức gió | Công suất tối đa: 9W | Input: DC 5.0V – 1.0A', zh: '电池与充电：18650 电池，容量 4800mAh（3.7V），充电 5 小时，根据风速可连续使用 2–12 小时 | 最大功率：9W | 输入：DC 5.0V – 1.0A', en: 'Battery and charging: 18650 battery, 4800mAh (3.7V), 5-hour charge, 2–12 hours of continuous use depending on fan speed | Max power: 9W | Input: DC 5.0V – 1.0A' },
      { vi: 'Kích thước & Trọng lượng: 225 × 195 × 55 mm | Nặng 440g | Chất liệu: TPE dẻo', zh: '尺寸与重量：225 × 195 × 55 mm | 重量：440g | 材质：柔性 TPE', en: 'Dimensions and weight: 225 × 195 × 55 mm | Weight: 440g | Material: Flexible TPE' },
      { vi: 'Công nghệ: Hai tua bin không cánh chống rối tóc, biên độ thổi rộng 360° không thổi thẳng vào mặt, 4 khoang dẫn gió hội tụ, cổng tua bin kín chống bụi/mồ hôi, màn hình LED 3 chế độ gió', zh: '技术：双无叶涡轮设计，防止缠发；360° 广角送风，不直吹面部；4 个聚风导风腔；密封涡轮口防尘防汗；LED 显示屏，3 档风速', en: 'Technology: Dual bladeless turbines to prevent hair tangling; wide 360° airflow that does not blow directly at the face; 4 converging air ducts; sealed turbine ports protect against dust and sweat; LED display with 3 fan modes' },
      { vi: 'Bảo hành: 12 tháng', zh: '保修：12个月', en: 'Warranty: 12 months' },
    ],
  },
  {
    number: '14',
    category: 'home-appliances',
    name: { vi: 'Quạt cầm tay mini DOMORA tốc độ cao', zh: 'DOMORA 高速迷你手持风扇', en: 'DOMORA High-Speed Mini Handheld Fan' },
    image: '/images/products/14-quat-cam-tay-mini-domora.png',
    hasCertificate: false,
    highlights: [
      { vi: 'Tốc độ gió tối đa 9m/giây', zh: '最高风速 9m/s', en: 'Maximum wind speed 9m/s' },
      { vi: 'Pin 4000mAh | Sạc Type-C', zh: '4000mAh 电池 | Type-C 充电', en: '4000mAh battery | Type-C charging' },
    ],
    specs: [
      { vi: 'Hiệu năng: Động cơ không chổi than 13.000 vòng/phút, 5 cánh quạt tua bin, tốc độ gió tối đa tới 9m/giây', zh: '性能：无刷电机，转速 13,000 转/分钟，5 叶涡轮风扇，最高风速可达 9m/s', en: 'Performance: 13,000 rpm brushless motor, 5-blade turbine fan, maximum wind speed up to 9m/s' },
      { vi: 'Pin & Tiện ích: Pin 4000mAh, cổng sạc Type-C, màn hình LED hiển thị, kèm dây đeo di động', zh: '电池与功能：4000mAh 电池、Type-C 充电接口、LED 显示屏，附便携挂绳', en: 'Battery and features: 4000mAh battery, Type-C charging port, LED display, includes a portable lanyard' },
      { vi: 'Kích thước & Trọng lượng: 125 × 61 × 36 mm | Khối lượng: 151g', zh: '尺寸与重量：125 × 61 × 36 mm | 重量：151g', en: 'Dimensions and weight: 125 × 61 × 36 mm | Weight: 151g' },
    ],
  },
  {
    number: '15',
    category: 'home-appliances',
    name: { vi: 'Set Cốc Sứ Kèm Hộp Quà Cao Cấp', zh: '高级陶瓷杯礼盒套装', en: 'Premium Ceramic Cup Gift Set' },
    image: '/images/products/15-set-coc-su-hop-qua.png',
    hasCertificate: false,
    highlights: [
      { vi: 'Gốm sứ cao cấp phủ men bóng', zh: '优质亮面釉陶瓷', en: 'Premium glazed ceramic' },
      { vi: 'Đầy đủ cốc, thìa, nắp và hộp quà', zh: '配有杯子、勺子、杯盖和礼盒', en: 'Includes cup, spoon, lid, and gift box' },
    ],
    specs: [
      { vi: 'Chất liệu: Gốm sứ cao cấp phủ men bóng | Màu sắc: Trắng / Hồng / Xanh / Đỏ', zh: '材质：优质亮面釉陶瓷 | 颜色：白色 / 粉色 / 蓝色 / 红色', en: 'Material: Premium glazed ceramic | Colors: White / Pink / Blue / Red' },
      { vi: 'Bộ sản phẩm đầy đủ: 1 cốc sứ, 1 thìa inox, 1 nắp cốc, 1 hộp quà sang trọng, 1 túi quà', zh: '套装内容：陶瓷杯 1 个、不锈钢勺 1 把、杯盖 1 个、高档礼盒 1 个、礼品袋 1 个', en: 'Complete set: 1 ceramic cup, 1 stainless steel spoon, 1 cup lid, 1 premium gift box, 1 gift bag' },
    ],
  },
  {
    number: '16',
    category: 'home-appliances',
    name: { vi: 'Thớt Gỗ Xà Cừ Tự Nhiên', zh: '天然非洲楝木砧板', en: 'Natural Mahogany Cutting Board' },
    image: '/images/products/16-thot-go-xa-cu.png',
    hasCertificate: false,
    highlights: [
      { vi: 'Gỗ xà cừ tự nhiên nguyên khối', zh: '整块天然非洲楝木', en: 'Solid natural mahogany wood' },
      { vi: 'Đường kính 26 ± 2.5cm | Dày 2.5cm', zh: '直径 26 ± 2.5cm | 厚 2.5cm', en: '26 ± 2.5cm diameter | 2.5cm thick' },
    ],
    specs: [
      { vi: 'Chất liệu: Gỗ xà cừ tự nhiên nguyên khối | Màu sắc: Nâu gỗ', zh: '材质：整块天然非洲楝木 | 颜色：木棕色', en: 'Material: Solid natural mahogany wood | Color: Wood brown' },
      { vi: 'Kích thước: Đường kính 26 ± 2.5 cm (khoảng 25 – 26 cm), độ dày 2.5 cm', zh: '尺寸：直径 26 ± 2.5 cm（约 25–26 cm），厚度 2.5 cm', en: 'Dimensions: 26 ± 2.5 cm diameter (approximately 25–26 cm), 2.5 cm thick' },
    ],
  },
  ...airFryerProducts,
  {
    number: 'CG-01',
    category: 'corporate-gifts',
    name: { vi: 'Bộ Quà Tặng Sổ Da & Bút Ký', zh: '皮面笔记本与签字笔礼盒', en: 'Leather Notebook and Pen Gift Set' },
    model: 'BO2-102-M13',
    image: '/images/products/gift-bo2-102-m13.png',
    hasCertificate: false,
    highlights: [
      { vi: 'Màu xanh navy | Hộp và túi quà đồng bộ', zh: '海军蓝 | 配套礼盒与礼袋', en: 'Navy blue | Matching gift box and bag' },
      { vi: 'Sổ da, bút ký kim loại và ngòi thay thế', zh: '皮面笔记本、金属签字笔及替换笔芯', en: 'Leather notebook, metal pen, and spare refill' },
    ],
    specs: [
      { vi: 'Màu sắc: Xanh Navy', zh: '颜色：海军蓝', en: 'Color: Navy blue' },
      { vi: 'Kích thước hộp quà: 255 × 245 mm | Túi giấy: 258 × 285 mm', zh: '礼盒尺寸：255 × 245 mm | 纸袋：258 × 285 mm', en: 'Gift box: 255 × 245 mm | Paper bag: 258 × 285 mm' },
      { vi: 'Gồm: 1 sổ da gáy còng kẻ chéo, 1 bút ký kim loại, 1 ngòi bút thay thế, hộp và túi quà đồng bộ', zh: '包含：斜纹活页皮面笔记本 1 本、金属签字笔 1 支、替换笔芯 1 支、配套礼盒和礼袋', en: 'Includes: 1 cross-textured ring-bound leather notebook, 1 metal pen, 1 spare refill, matching gift box and bag' },
    ],
  },
  {
    number: 'CG-02',
    category: 'corporate-gifts',
    name: { vi: 'Bộ Quà Tặng Sổ & Bút Xám Xanh Pastel', zh: '灰蓝粉彩笔记本与签字笔礼盒', en: 'Pastel Blue-Gray Notebook and Pen Gift Set' },
    image: '/images/products/gift-blue-set.png',
    hasCertificate: false,
    highlights: [
      { vi: 'Sổ xám sọc chéo phối xanh dương nhạt', zh: '灰色斜纹笔记本搭配浅蓝色', en: 'Gray cross-textured notebook with light blue accents' },
      { vi: 'Hộp cứng xanh navy, kèm ngòi bút thay thế', zh: '海军蓝硬盒，附替换笔芯', en: 'Navy hard box with a spare pen refill' },
    ],
    specs: [
      { vi: 'Màu sắc: Xám sọc chéo phối xanh dương nhạt', zh: '颜色：灰色斜纹搭配浅蓝色', en: 'Color: Gray cross-texture with light blue accents' },
      { vi: 'Gồm: 1 sổ da, 1 bút ký, 1 ngòi bút thay thế trong hộp cứng xanh navy', zh: '包含：皮面笔记本 1 本、签字笔 1 支、替换笔芯 1 支，装于海军蓝硬盒', en: 'Includes: 1 leather notebook, 1 pen, and 1 spare refill in a navy hard box' },
    ],
  },
  {
    number: 'CG-03',
    category: 'corporate-gifts',
    name: { vi: 'Bộ Quà Tặng 4 Món Cao Cấp', zh: '四件套高档礼品套装', en: 'Premium Four-Piece Gift Set' },
    image: '/images/products/gift-4-items.png',
    hasCertificate: false,
    highlights: [
      { vi: 'Bộ 4 món màu xanh navy', zh: '海军蓝四件套', en: 'Four-piece set in navy blue' },
      { vi: 'Có thể khắc tên hoặc logo theo yêu cầu', zh: '可按需刻印姓名或标志', en: 'Name or logo engraving available on request' },
    ],
    specs: [
      { vi: 'Màu sắc: Xanh Navy', zh: '颜色：海军蓝', en: 'Color: Navy blue' },
      { vi: 'Gồm: 1 bình giữ nhiệt, 1 bút ký, 1 sổ da, 1 ô gấp gọn, hộp và túi quà cao cấp', zh: '包含：保温杯 1 个、签字笔 1 支、皮面笔记本 1 本、折叠伞 1 把、高档礼盒和礼袋', en: 'Includes: 1 insulated bottle, 1 pen, 1 leather notebook, 1 compact folding umbrella, premium gift box and bag' },
      { vi: 'Hỗ trợ khắc tên hoặc logo theo yêu cầu', zh: '可按需刻印姓名或标志', en: 'Name or logo engraving available on request' },
    ],
  },
  {
    number: 'CG-04',
    category: 'corporate-gifts',
    name: { vi: 'Bộ Quà Tặng 3 Món Đỏ Đô', zh: '酒红色三件套礼品', en: 'Burgundy Three-Piece Gift Set' },
    image: '/images/products/gift-red-cup.png',
    hasCertificate: false,
    highlights: [
      { vi: 'Đỏ đô phối trắng', zh: '酒红色搭配白色', en: 'Burgundy with white accents' },
      { vi: 'Có thể khắc tên hoặc lời chúc', zh: '可刻印姓名或祝福语', en: 'Name or message engraving available' },
    ],
    specs: [
      { vi: 'Màu sắc: Đỏ đô phối trắng', zh: '颜色：酒红色搭配白色', en: 'Color: Burgundy with white accents' },
      { vi: 'Gồm: 1 sổ da khóa nam châm, 1 bút ký kim loại, 1 cốc giữ nhiệt có nắp', zh: '包含：磁吸扣皮面笔记本 1 本、金属签字笔 1 支、带盖保温杯 1 个', en: 'Includes: 1 magnetic-closure leather notebook, 1 metal pen, and 1 lidded insulated cup' },
      { vi: 'Hỗ trợ khắc tên hoặc lời chúc theo yêu cầu', zh: '可按需刻印姓名或祝福语', en: 'Name or message engraving available on request' },
    ],
  },
  {
    number: 'CG-05',
    category: 'corporate-gifts',
    name: { vi: 'Bộ Quà Tặng 3 Món Xanh Ngọc', zh: '薄荷绿三件套礼品', en: 'Jade Green Three-Piece Gift Set' },
    image: '/images/products/gift-green-thermos.png',
    hasCertificate: false,
    highlights: [
      { vi: 'Xanh ngọc pastel', zh: '薄荷绿粉彩色', en: 'Pastel jade green' },
      { vi: 'Hộp cứng cao cấp đồng bộ', zh: '配套高档硬盒', en: 'Matching premium hard box' },
    ],
    specs: [
      { vi: 'Màu sắc: Xanh ngọc pastel', zh: '颜色：薄荷绿粉彩色', en: 'Color: Pastel jade green' },
      { vi: 'Gồm: 1 sổ da khâu viền khóa kim loại, 1 bút ký đồng bộ, 1 bình giữ nhiệt inox, hộp cứng cao cấp', zh: '包含：金属扣包边缝线皮面笔记本 1 本、配套签字笔 1 支、不锈钢保温瓶 1 个、高档硬盒', en: 'Includes: 1 stitched-edge leather notebook with metal clasp, 1 matching pen, 1 stainless-steel insulated bottle, premium hard box' },
    ],
  },
  {
    number: 'KO-01',
    category: 'kitchen-other',
    name: { vi: 'Bếp từ đơn, đôi và ba', zh: '单头、双头及三头电磁炉', en: 'Single, Double, and Triple Induction Cooktops' },
    model: 'ALP-102S, ALP-107A, ALP-106, ALP-156, ALP-132, ALP-133B, ALP-IM53-F, ALP-IM56-F, HS0T1, IS20-T01, LY-T52, LY-A16, LY-DS5 PLUS, LY-DS19, LY-TS1',
    image: '/images/products/thiet-bi-gia-dung/gia-dung-p02-03.jpg',
    additionalImages: [
      '/images/products/thiet-bi-gia-dung/gia-dung-p03-02.jpg',
      '/images/products/thiet-bi-gia-dung/gia-dung-p04-01.jpg',
      '/images/products/thiet-bi-gia-dung/gia-dung-p04-03.jpg',
      '/images/products/thiet-bi-gia-dung/gia-dung-p04-04.jpg',
    ],
    price: { vi: '416.080đ - 4.243.440đ', zh: '416,080 - 4,243,440 越南盾', en: 'VND 416,080 - 4,243,440' },
    hasDealerPrice: true,
    hasCertificate: false,
    highlights: [
      { vi: 'Công suất 1350W - 5800W', zh: '功率 1350W - 5800W', en: 'Power range: 1350W - 5800W' },
      { vi: 'Giá đại lý từ 416.080đ', zh: '经销商参考价 416,080 越南盾起', en: 'Indicative dealer prices from VND 416,080' },
    ],
    specs: [
      { vi: 'Mã sản phẩm: ALP-102S, ALP-107A, ALP-106, ALP-156, ALP-132, ALP-133B, ALP-IM53-F, ALP-IM56-F, HS0T1, IS20-T01, LY-T52, LY-A16, LY-DS5 PLUS, LY-DS19, LY-TS1', zh: '型号：ALP-102S、ALP-107A、ALP-106、ALP-156、ALP-132、ALP-133B、ALP-IM53-F、ALP-IM56-F、HS0T1、IS20-T01、LY-T52、LY-A16、LY-DS5 PLUS、LY-DS19、LY-TS1', en: 'Models: ALP-102S, ALP-107A, ALP-106, ALP-156, ALP-132, ALP-133B, ALP-IM53-F, ALP-IM56-F, HS0T1, IS20-T01, LY-T52, LY-A16, LY-DS5 PLUS, LY-DS19, LY-TS1' },
      { vi: 'Công suất: 1350W - 5800W', zh: '功率：1350W - 5800W', en: 'Power: 1350W - 5800W' },
      { vi: 'Giá đại lý tham khảo: 416.080đ - 4.243.440đ', zh: '经销商参考价：416,080 - 4,243,440 越南盾', en: 'Indicative dealer prices: VND 416,080 - 4,243,440' },
    ],
  },
  {
    number: 'KO-02',
    category: 'kitchen-other',
    name: { vi: 'Máy hút mùi', zh: '抽油烟机', en: 'Range Hoods' },
    model: 'KZ4, KC, KN3, ki2-1',
    image: '/images/products/KO-02-may-hut-mui.jpg',
    price: { vi: '2.769.008đ - 3.275.760đ', zh: '2,769,008 - 3,275,760 越南盾', en: 'VND 2,769,008 - 3,275,760' },
    hasDealerPrice: true,
    hasCertificate: false,
    highlights: [
      { vi: '4 dòng máy hút mùi', zh: '4 款抽油烟机', en: 'Four range hood models' },
      { vi: 'Giá đại lý từ 2.769.008đ', zh: '经销商参考价 2,769,008 越南盾起', en: 'Indicative dealer prices from VND 2,769,008' },
    ],
    specs: [
      { vi: 'Mã sản phẩm: KZ4, KC, KN3, ki2-1', zh: '型号：KZ4、KC、KN3、ki2-1', en: 'Models: KZ4, KC, KN3, ki2-1' },
      { vi: 'Giá đại lý tham khảo: 2.769.008đ - 3.275.760đ', zh: '经销商参考价：2,769,008 - 3,275,760 越南盾', en: 'Indicative dealer prices: VND 2,769,008 - 3,275,760' },
    ],
  },
  {
    number: 'KO-03',
    category: 'kitchen-other',
    name: { vi: 'Lò nướng', zh: '电烤箱', en: 'Ovens' },
    model: 'JK09A01 9L, JK16A01 16L, JK25A01 25L, JK48A01 48L',
    image: '/images/products/thiet-bi-gia-dung/gia-dung-p06-02.jpg',
    additionalImages: [
      '/images/products/thiet-bi-gia-dung/gia-dung-p06-06.jpg',
      '/images/products/thiet-bi-gia-dung/gia-dung-p07-01.jpg',
    ],
    price: { vi: '396.192đ - 915.440đ', zh: '396,192 - 915,440 越南盾', en: 'VND 396,192 - 915,440' },
    hasDealerPrice: true,
    hasCertificate: false,
    highlights: [
      { vi: 'Dung tích 9L - 48L | Công suất 650W - 2000W', zh: '容量 9L - 48L | 功率 650W - 2000W', en: 'Capacity: 9L - 48L | Power: 650W - 2000W' },
      { vi: 'Giá đại lý từ 396.192đ', zh: '经销商参考价 396,192 越南盾起', en: 'Indicative dealer prices from VND 396,192' },
    ],
    specs: [
      { vi: 'Model và dung tích: JK09A01 9L, JK16A01 16L, JK25A01 25L, JK48A01 48L', zh: '型号与容量：JK09A01 9L、JK16A01 16L、JK25A01 25L、JK48A01 48L', en: 'Models and capacity: JK09A01 9L, JK16A01 16L, JK25A01 25L, JK48A01 48L' },
      { vi: 'Công suất: 650W - 2000W | Hẹn giờ: 30 - 60 phút', zh: '功率：650W - 2000W | 定时：30 - 60 分钟', en: 'Power: 650W - 2000W | Timer: 30 - 60 minutes' },
      { vi: 'Giá đại lý tham khảo: 396.192đ - 915.440đ', zh: '经销商参考价：396,192 - 915,440 越南盾', en: 'Indicative dealer prices: VND 396,192 - 915,440' },
    ],
  },
  {
    number: 'KO-04',
    category: 'kitchen-other',
    name: { vi: 'Ấm siêu tốc 1.8L', zh: '1.8L 电热水壶', en: '1.8L Electric Kettles' },
    model: 'jr-bh2, jr-j505, jr-j4, jr-h208, JR-J5',
    image: '/images/products/thiet-bi-gia-dung/gia-dung-p07-04.jpg',
    additionalImages: ['/images/products/thiet-bi-gia-dung/gia-dung-p07-07.jpg'],
    price: { vi: '105.776đ - 179.184đ', zh: '105,776 - 179,184 越南盾', en: 'VND 105,776 - 179,184' },
    hasDealerPrice: true,
    hasCertificate: false,
    highlights: [
      { vi: 'Dung tích 1.8L', zh: '容量 1.8L', en: '1.8L capacity' },
      { vi: 'Giá đại lý từ 105.776đ', zh: '经销商参考价 105,776 越南盾起', en: 'Indicative dealer prices from VND 105,776' },
    ],
    specs: [
      { vi: 'Mã sản phẩm: jr-bh2, jr-j505, jr-j4, jr-h208, JR-J5 | Dung tích: 1.8L', zh: '型号：jr-bh2、jr-j505、jr-j4、jr-h208、JR-J5 | 容量：1.8L', en: 'Models: jr-bh2, jr-j505, jr-j4, jr-h208, JR-J5 | Capacity: 1.8L' },
      { vi: 'Giá đại lý tham khảo: 105.776đ - 179.184đ', zh: '经销商参考价：105,776 - 179,184 越南盾', en: 'Indicative dealer prices: VND 105,776 - 179,184' },
    ],
  },
  {
    number: 'KO-05',
    category: 'kitchen-other',
    name: { vi: 'Nồi cơm điện 1.8L', zh: '1.8L 电饭煲', en: '1.8L Rice Cookers' },
    model: 'jr-704DL, jr-705DL, JR-706DL, Yuna 001, Yuna 002',
    image: '/images/products/thiet-bi-gia-dung/gia-dung-p08-01.jpg',
    additionalImages: ['/images/products/thiet-bi-gia-dung/gia-dung-p08-02.jpg'],
    price: { vi: '265.488đ - 561.488đ', zh: '265,488 - 561,488 越南盾', en: 'VND 265,488 - 561,488' },
    hasDealerPrice: true,
    hasCertificate: false,
    highlights: [
      { vi: 'Dung tích 1.8L', zh: '容量 1.8L', en: '1.8L capacity' },
      { vi: 'Giá đại lý từ 265.488đ', zh: '经销商参考价 265,488 越南盾起', en: 'Indicative dealer prices from VND 265,488' },
    ],
    specs: [
      { vi: 'Mã sản phẩm: jr-704DL, jr-705DL, JR-706DL, Yuna 001, Yuna 002 | Dung tích: 1.8L', zh: '型号：jr-704DL、jr-705DL、JR-706DL、Yuna 001、Yuna 002 | 容量：1.8L', en: 'Models: jr-704DL, jr-705DL, JR-706DL, Yuna 001, Yuna 002 | Capacity: 1.8L' },
      { vi: 'Giá đại lý tham khảo: 265.488đ - 561.488đ', zh: '经销商参考价：265,488 - 561,488 越南盾', en: 'Indicative dealer prices: VND 265,488 - 561,488' },
    ],
  },
  {
    number: 'KO-06',
    category: 'kitchen-other',
    name: { vi: 'Bộ nồi nhà bếp Inox 201', zh: '201 不锈钢锅具套装', en: '201 Stainless Steel Cookware Sets' },
    model: 'L009, C026, C022, G020, G666, Y001',
    image: '/images/products/KO-06-bo-noi-inox-201.jpg',
    price: { vi: '140.294đ - 791.274đ', zh: '140,294 - 791,274 越南盾', en: 'VND 140,294 - 791,274' },
    hasDealerPrice: true,
    hasCertificate: false,
    highlights: [
      { vi: '6 dòng bộ nồi Inox 201', zh: '6 款 201 不锈钢锅具套装', en: 'Six 201 stainless-steel cookware sets' },
      { vi: 'Giá đại lý từ 140.294đ', zh: '经销商参考价 140,294 越南盾起', en: 'Indicative dealer prices from VND 140,294' },
    ],
    specs: [
      { vi: 'Mã sản phẩm: L009, C026, C022, G020, G666, Y001 | Chất liệu: Inox 201', zh: '型号：L009、C026、C022、G020、G666、Y001 | 材质：201 不锈钢', en: 'Models: L009, C026, C022, G020, G666, Y001 | Material: 201 stainless steel' },
      { vi: 'Giá đại lý tham khảo: 140.294đ - 791.274đ', zh: '经销商参考价：140,294 - 791,274 越南盾', en: 'Indicative dealer prices: VND 140,294 - 791,274' },
    ],
  },
  {
    number: 'KO-07',
    category: 'kitchen-other',
    name: { vi: 'Chậu rửa chén Đen / Bạc', zh: '黑色 / 银色厨房水槽', en: 'Black / Silver Kitchen Sinks' },
    model: 'HR6545, HR7545, WR7545, HF7545, SF7545, LR6845, LR7545',
    image: '/images/products/KO-07-chau-rua-chen.jpg',
    price: { vi: '1.087.728đ - 2.399.600đ', zh: '1,087,728 - 2,399,600 越南盾', en: 'VND 1,087,728 - 2,399,600' },
    hasDealerPrice: true,
    hasCertificate: false,
    highlights: [
      { vi: '7 mẫu chậu rửa chén', zh: '7 款厨房水槽', en: 'Seven kitchen sink models' },
      { vi: 'Giá đại lý từ 1.087.728đ', zh: '经销商参考价 1,087,728 越南盾起', en: 'Indicative dealer prices from VND 1,087,728' },
    ],
    specs: [
      { vi: 'Mã sản phẩm: HR6545, HR7545, WR7545, HF7545, SF7545, LR6845, LR7545', zh: '型号：HR6545、HR7545、WR7545、HF7545、SF7545、LR6845、LR7545', en: 'Models: HR6545, HR7545, WR7545, HF7545, SF7545, LR6845, LR7545' },
      { vi: 'Màu sắc: Đen / Bạc', zh: '颜色：黑色 / 银色', en: 'Colors: Black / Silver' },
      { vi: 'Giá đại lý tham khảo: 1.087.728đ - 2.399.600đ', zh: '经销商参考价：1,087,728 - 2,399,600 越南盾', en: 'Indicative dealer prices: VND 1,087,728 - 2,399,600' },
    ],
  },
  {
    number: 'KO-08',
    category: 'kitchen-other',
    name: { vi: 'Hộp đựng thực phẩm thủy tinh borosilicate', zh: '硼硅玻璃食品保鲜盒', en: 'Borosilicate Glass Food Containers' },
    model: 'LHB-HL, LHB-HS, LHB-HR',
    image: '/images/products/thiet-bi-gia-dung/gia-dung-p11-07.jpg',
    additionalImages: ['/images/products/thiet-bi-gia-dung/gia-dung-p12-03.jpg'],
    price: { vi: '28.645đ - 96.536đ', zh: '28,645 - 96,536 越南盾', en: 'VND 28,645 - 96,536' },
    hasDealerPrice: true,
    hasCertificate: false,
    highlights: [
      { vi: 'Dung tích 320ml - 2260ml', zh: '容量 320ml - 2260ml', en: 'Capacity: 320ml - 2260ml' },
      { vi: 'Giá đại lý từ 28.645đ', zh: '经销商参考价 28,645 越南盾起', en: 'Indicative dealer prices from VND 28,645' },
    ],
    specs: [
      { vi: 'Mã sản phẩm: LHB-HL, LHB-HS, LHB-HR | Dung tích: 320ml - 2260ml', zh: '型号：LHB-HL、LHB-HS、LHB-HR | 容量：320ml - 2260ml', en: 'Models: LHB-HL, LHB-HS, LHB-HR | Capacity: 320ml - 2260ml' },
      { vi: 'Chất liệu: Thủy tinh borosilicate', zh: '材质：硼硅玻璃', en: 'Material: Borosilicate glass' },
      { vi: 'Giá đại lý tham khảo: 28.645đ - 96.536đ', zh: '经销商参考价：28,645 - 96,536 越南盾', en: 'Indicative dealer prices: VND 28,645 - 96,536' },
    ],
  },
  {
    number: 'KO-09',
    category: 'kitchen-other',
    name: { vi: 'Máy lọc nước RO & Cây nước nóng lạnh', zh: 'RO 净水器与冷热饮水机', en: 'RO Water Purifiers and Hot/Cold Water Dispensers' },
    model: 'GSK-S7, GSK-K7, GSK-K9, SSK CSL, Bút đo TDS, Lõi RO',
    image: '/images/products/KO-09-may-loc-nuoc-ro.jpg',
    price: { vi: '39.000đ - 4.146.000đ', zh: '39,000 - 4,146,000 越南盾', en: 'VND 39,000 - 4,146,000' },
    hasDealerPrice: true,
    hasCertificate: false,
    highlights: [
      { vi: 'Máy lọc RO, cây nước, bút đo TDS và lõi lọc', zh: 'RO 净水器、饮水机、TDS 测试笔及滤芯', en: 'RO purifiers, dispensers, TDS meters, and filters' },
      { vi: 'Giá đại lý từ 39.000đ', zh: '经销商参考价 39,000 越南盾起', en: 'Indicative dealer prices from VND 39,000' },
    ],
    specs: [
      { vi: 'Danh mục: GSK-S7, GSK-K7, GSK-K9, SSK CSL, bút đo TDS, lõi RO', zh: '产品：GSK-S7、GSK-K7、GSK-K9、SSK CSL、TDS 测试笔、RO 滤芯', en: 'Range: GSK-S7, GSK-K7, GSK-K9, SSK CSL, TDS meter, RO filters' },
      { vi: 'Giá đại lý tham khảo: 39.000đ - 4.146.000đ', zh: '经销商参考价：39,000 - 4,146,000 越南盾', en: 'Indicative dealer prices: VND 39,000 - 4,146,000' },
    ],
  },
  {
    number: 'KO-10',
    category: 'kitchen-other',
    name: { vi: 'Quạt trần DC & Két sắt', zh: '直流吊扇与保险箱', en: 'DC Ceiling Fans and Safes' },
    model: 'DC228-54", DC128L-54", DC168-54", SDC-60", BMT85, BMT36, BMT86',
    image: '/images/products/KO-10-quat-tran-dc.jpg',
    additionalImages: ['/images/products/KO-10-ket-sat.jpg'],
    price: { vi: '798.880đ - 5.291.200đ', zh: '798,880 - 5,291,200 越南盾', en: 'VND 798,880 - 5,291,200' },
    hasDealerPrice: true,
    hasCertificate: false,
    highlights: [
      { vi: 'Dòng quạt trần DC và két sắt', zh: '直流吊扇与保险箱系列', en: 'DC ceiling fan and safe range' },
      { vi: 'Giá đại lý từ 798.880đ', zh: '经销商参考价 798,880 越南盾起', en: 'Indicative dealer prices from VND 798,880' },
    ],
    specs: [
      { vi: 'Quạt trần: DC228-54", DC128L-54", DC168-54", SDC-60" | Két sắt: BMT85, BMT36, BMT86', zh: '吊扇：DC228-54"、DC128L-54"、DC168-54"、SDC-60" | 保险箱：BMT85、BMT36、BMT86', en: 'Ceiling fans: DC228-54", DC128L-54", DC168-54", SDC-60" | Safes: BMT85, BMT36, BMT86' },
      { vi: 'Giá đại lý tham khảo: 798.880đ - 5.291.200đ', zh: '经销商参考价：798,880 - 5,291,200 越南盾', en: 'Indicative dealer prices: VND 798,880 - 5,291,200' },
    ],
  },
  {
    number: 'BA-01',
    category: 'bathroom',
    name: { vi: 'Bồn cầu liền khối', zh: '连体马桶', en: 'One-Piece Toilets' },
    model: '130, 127, 123, 126, 091, 088, 9221, 9220, 9210, 9206, 9186, 893, 829, 899x, 892, 890, 822, LE6384, 871, 8012AE, 8012AB, TM914, TM910, TM41, TM1981, TM1913',
    image: '/images/products/BA-01-bon-cau-lien-khoi.jpg',
    price: { vi: '1.336.800đ - 2.742.240đ', zh: '1,336,800 - 2,742,240 越南盾', en: 'VND 1,336,800 - 2,742,240' },
    hasDealerPrice: true,
    hasCertificate: false,
    highlights: [
      { vi: '26 mã bồn cầu liền khối', zh: '26 款连体马桶', en: '26 one-piece toilet models' },
      { vi: 'Giá đại lý từ 1.336.800đ', zh: '经销商参考价 1,336,800 越南盾起', en: 'Indicative dealer prices from VND 1,336,800' },
    ],
    specs: [
      { vi: 'Mã sản phẩm: 130, 127, 123, 126, 091, 088, 9221, 9220, 9210, 9206, 9186, 893, 829, 899x, 892, 890, 822, LE6384, 871, 8012AE, 8012AB, TM914, TM910, TM41, TM1981, TM1913', zh: '型号：130、127、123、126、091、088、9221、9220、9210、9206、9186、893、829、899x、892、890、822、LE6384、871、8012AE、8012AB、TM914、TM910、TM41、TM1981、TM1913', en: 'Models: 130, 127, 123, 126, 091, 088, 9221, 9220, 9210, 9206, 9186, 893, 829, 899x, 892, 890, 822, LE6384, 871, 8012AE, 8012AB, TM914, TM910, TM41, TM1981, TM1913' },
      { vi: 'Giá đại lý tham khảo: 1.336.800đ - 2.742.240đ', zh: '经销商参考价：1,336,800 - 2,742,240 越南盾', en: 'Indicative dealer prices: VND 1,336,800 - 2,742,240' },
    ],
  },
  {
    number: 'BA-02',
    category: 'bathroom',
    name: { vi: 'Tủ PVC, tủ nhôm và chậu gốm', zh: 'PVC 浴室柜、铝柜与陶瓷盆', en: 'PVC Cabinets, Aluminum Cabinets, and Ceramic Basins' },
    model: 'C8020, 1199D, 1190A, X803, 3004',
    image: '/images/products/thiet-bi-nha-tam/nha-tam-p10-06.png',
    additionalImages: [
      '/images/products/thiet-bi-nha-tam/nha-tam-p10-07.png',
      '/images/products/thiet-bi-nha-tam/nha-tam-p11-06.png',
      '/images/products/thiet-bi-nha-tam/nha-tam-p11-09.png',
      '/images/products/thiet-bi-nha-tam/nha-tam-p12-08.png',
      '/images/products/thiet-bi-nha-tam/nha-tam-p12-09.png',
      '/images/products/thiet-bi-nha-tam/nha-tam-p12-10.png',
    ],
    price: { vi: '991.200đ - 2.235.360đ', zh: '991,200 - 2,235,360 越南盾', en: 'VND 991,200 - 2,235,360' },
    hasDealerPrice: true,
    hasCertificate: false,
    highlights: [
      { vi: 'Kích thước 60 - 100cm', zh: '尺寸 60 - 100cm', en: 'Sizes: 60 - 100cm' },
      { vi: 'Giá đại lý từ 991.200đ', zh: '经销商参考价 991,200 越南盾起', en: 'Indicative dealer prices from VND 991,200' },
    ],
    specs: [
      { vi: 'Mã sản phẩm: C8020, 1199D, 1190A, X803, 3004 | Kích thước: 60 - 100cm', zh: '型号：C8020、1199D、1190A、X803、3004 | 尺寸：60 - 100cm', en: 'Models: C8020, 1199D, 1190A, X803, 3004 | Sizes: 60 - 100cm' },
      { vi: 'Danh mục: Tủ PVC, tủ nhôm và chậu gốm', zh: '类别：PVC 浴室柜、铝柜与陶瓷盆', en: 'Range: PVC cabinets, aluminum cabinets, and ceramic basins' },
      { vi: 'Giá đại lý tham khảo: 991.200đ - 2.235.360đ', zh: '经销商参考价：991,200 - 2,235,360 越南盾', en: 'Indicative dealer prices: VND 991,200 - 2,235,360' },
    ],
  },
  {
    number: 'BA-03',
    category: 'bathroom',
    name: { vi: 'Lavabo, chậu đá và gương LED 3 màu', zh: '洗手盆、岩板盆与三色 LED 镜', en: 'Basins, Stone Sinks, and Three-Color LED Mirrors' },
    model: 'KL-Y001, KL-Y003, KL-Y005, Y031-N-1, Y005-1, Y006-1, Y003-Y-2, Y001-N-5/3/2',
    image: '/images/products/thiet-bi-nha-tam/nha-tam-p11-02.png',
    additionalImages: [
      '/images/products/thiet-bi-nha-tam/nha-tam-p11-04.png',
      '/images/products/thiet-bi-nha-tam/nha-tam-p11-08.png',
      '/images/products/thiet-bi-nha-tam/nha-tam-p11-11.png',
      '/images/products/thiet-bi-nha-tam/nha-tam-p12-11.png',
      '/images/products/thiet-bi-nha-tam/nha-tam-p12-12.png',
      '/images/products/thiet-bi-nha-tam/nha-tam-p14-08.png',
      '/images/products/thiet-bi-nha-tam/nha-tam-p14-09.png',
    ],
    price: { vi: '1.290.720đ - 2.373.600đ', zh: '1,290,720 - 2,373,600 越南盾', en: 'VND 1,290,720 - 2,373,600' },
    hasDealerPrice: true,
    hasCertificate: false,
    highlights: [
      { vi: 'Lavabo, chậu đá và gương LED', zh: '洗手盆、岩板盆与 LED 镜', en: 'Basins, stone sinks, and LED mirrors' },
      { vi: 'Giá đại lý từ 1.290.720đ', zh: '经销商参考价 1,290,720 越南盾起', en: 'Indicative dealer prices from VND 1,290,720' },
    ],
    specs: [
      { vi: 'Mã sản phẩm: KL-Y001, KL-Y003, KL-Y005, Y031-N-1, Y005-1, Y006-1, Y003-Y-2, Y001-N-5/3/2', zh: '型号：KL-Y001、KL-Y003、KL-Y005、Y031-N-1、Y005-1、Y006-1、Y003-Y-2、Y001-N-5/3/2', en: 'Models: KL-Y001, KL-Y003, KL-Y005, Y031-N-1, Y005-1, Y006-1, Y003-Y-2, Y001-N-5/3/2' },
      { vi: 'Gương LED hỗ trợ 3 màu', zh: 'LED 镜支持三种灯光颜色', en: 'LED mirrors with three light colors' },
      { vi: 'Giá đại lý tham khảo: 1.290.720đ - 2.373.600đ', zh: '经销商参考价：1,290,720 - 2,373,600 越南盾', en: 'Indicative dealer prices: VND 1,290,720 - 2,373,600' },
    ],
  },
  {
    number: 'BA-04',
    category: 'bathroom',
    name: { vi: 'Bình nóng lạnh', zh: '热水器', en: 'Water Heaters' },
    model: 'DXIJ-15ED, DXIL-30ED, DXSC-30V, Y8A2-D, KC, Y6U, Y8B-D, CR, CU',
    image: '/images/products/BA-04-binh-nong-lanh.jpg',
    price: { vi: '1.181.600đ - 2.496.160đ', zh: '1,181,600 - 2,496,160 越南盾', en: 'VND 1,181,600 - 2,496,160' },
    hasDealerPrice: true,
    hasCertificate: false,
    highlights: [
      { vi: 'Dung tích 6L - 100L', zh: '容量 6L - 100L', en: 'Capacity: 6L - 100L' },
      { vi: 'Giá đại lý từ 1.181.600đ', zh: '经销商参考价 1,181,600 越南盾起', en: 'Indicative dealer prices from VND 1,181,600' },
    ],
    specs: [
      { vi: 'Mã sản phẩm: DXIJ-15ED, DXIL-30ED, DXSC-30V, Y8A2-D, KC, Y6U, Y8B-D, CR, CU', zh: '型号：DXIJ-15ED、DXIL-30ED、DXSC-30V、Y8A2-D、KC、Y6U、Y8B-D、CR、CU', en: 'Models: DXIJ-15ED, DXIL-30ED, DXSC-30V, Y8A2-D, KC, Y6U, Y8B-D, CR, CU' },
      { vi: 'Dung tích trong danh mục: 6L - 100L', zh: '目录容量：6L - 100L', en: 'Catalog capacity range: 6L - 100L' },
      { vi: 'Giá đại lý tham khảo: 1.181.600đ - 2.496.160đ', zh: '经销商参考价：1,181,600 - 2,496,160 越南盾', en: 'Indicative dealer prices: VND 1,181,600 - 2,496,160' },
    ],
  },
  {
    number: 'BA-05',
    category: 'bathroom',
    name: { vi: 'Sen cây', zh: '花洒套装', en: 'Shower Systems' },
    model: 'JH-S698, YJ-003LSH, JH-S001, XY-018LSH, YJ-001LSH, TLY-011-BL, ZJ-013, JH-S700, PZ-008GR, XY-017LSH, HFW-005LSH, SF-002SS, JM-HM02, JH-JY02',
    image: '/images/products/BA-05-sen-cay.jpg',
    price: { vi: '432.467đ - 1.603.923đ', zh: '432,467 - 1,603,923 越南盾', en: 'VND 432,467 - 1,603,923' },
    hasDealerPrice: true,
    hasCertificate: false,
    highlights: [
      { vi: '14 mẫu sen cây', zh: '14 款花洒套装', en: '14 shower system models' },
      { vi: 'Giá đại lý từ 432.467đ', zh: '经销商参考价 432,467 越南盾起', en: 'Indicative dealer prices from VND 432,467' },
    ],
    specs: [
      { vi: 'Mã sản phẩm: JH-S698, YJ-003LSH, JH-S001, XY-018LSH, YJ-001LSH, TLY-011-BL, ZJ-013, JH-S700, PZ-008GR, XY-017LSH, HFW-005LSH, SF-002SS, JM-HM02, JH-JY02', zh: '型号：JH-S698、YJ-003LSH、JH-S001、XY-018LSH、YJ-001LSH、TLY-011-BL、ZJ-013、JH-S700、PZ-008GR、XY-017LSH、HFW-005LSH、SF-002SS、JM-HM02、JH-JY02', en: 'Models: JH-S698, YJ-003LSH, JH-S001, XY-018LSH, YJ-001LSH, TLY-011-BL, ZJ-013, JH-S700, PZ-008GR, XY-017LSH, HFW-005LSH, SF-002SS, JM-HM02, JH-JY02' },
      { vi: 'Giá đại lý tham khảo: 432.467đ - 1.603.923đ', zh: '经销商参考价：432,467 - 1,603,923 越南盾', en: 'Indicative dealer prices: VND 432,467 - 1,603,923' },
    ],
  },
  {
    number: 'BA-06',
    category: 'bathroom',
    name: { vi: 'Vòi nước', zh: '水龙头', en: 'Faucets' },
    model: '66132, 66162, 98061, 86810, JH-0145, JH-698, JH-0125, JH-0134, JH-0135, JH-0124, JH-86811, YS-C01, JH-87021, YS-K02, 66022-10, 8232X',
    image: '/images/products/BA-06-voi-nuoc.jpg',
    price: { vi: '193.469đ - 602.480đ', zh: '193,469 - 602,480 越南盾', en: 'VND 193,469 - 602,480' },
    hasDealerPrice: true,
    hasCertificate: false,
    highlights: [
      { vi: 'Chất liệu kẽm, Inox 304/201 và Crom', zh: '材质包括锌合金、304/201 不锈钢及铬', en: 'Zinc alloy, 304/201 stainless steel, and chrome options' },
      { vi: 'Giá đại lý từ 193.469đ', zh: '经销商参考价 193,469 越南盾起', en: 'Indicative dealer prices from VND 193,469' },
    ],
    specs: [
      { vi: 'Mã sản phẩm: 66132, 66162, 98061, 86810, JH-0145, JH-698, JH-0125, JH-0134, JH-0135, JH-0124, JH-86811, YS-C01, JH-87021, YS-K02, 66022-10, 8232X', zh: '型号：66132、66162、98061、86810、JH-0145、JH-698、JH-0125、JH-0134、JH-0135、JH-0124、JH-86811、YS-C01、JH-87021、YS-K02、66022-10、8232X', en: 'Models: 66132, 66162, 98061, 86810, JH-0145, JH-698, JH-0125, JH-0134, JH-0135, JH-0124, JH-86811, YS-C01, JH-87021, YS-K02, 66022-10, 8232X' },
      { vi: 'Chất liệu: Kẽm, Inox 304, Inox 201 hoặc Crom', zh: '材质：锌合金、304 不锈钢、201 不锈钢或铬', en: 'Materials: Zinc alloy, 304 stainless steel, 201 stainless steel, or chrome' },
      { vi: 'Giá đại lý tham khảo: 193.469đ - 602.480đ', zh: '经销商参考价：193,469 - 602,480 越南盾', en: 'Indicative dealer prices: VND 193,469 - 602,480' },
    ],
  },
];

export const products: Product[] = productEntries.map((product) => ({
  ...product,
  slug: product.slug ?? `${slugify(product.name.en)}-${product.number.toLowerCase()}`,
  description: product.description ?? product.highlights[0],
  price: product.price ?? (product.hasDealerPrice ? product.highlights[1] : contactPrice),
}));
