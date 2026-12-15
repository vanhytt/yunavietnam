export interface LocalizedText {
  vi: string;
  zh: string;
  en: string;
}

export interface Product {
  number: string;
  name: LocalizedText;
  model?: string;
  label?: string;
  image: string;
  hasCertificate: boolean;
  highlights: [LocalizedText, LocalizedText];
  specs: LocalizedText[];
}

export const products: Product[] = [
  {
    number: '01',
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
];
