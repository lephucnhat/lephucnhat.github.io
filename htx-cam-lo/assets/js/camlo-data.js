/* ==========================================================================
   HTX DU LỊCH VÀ TRẢI NGHIỆM CAM LỘ — MEDIA_CONFIG & CULTURAL DATA V1.2
   Centralized MEDIA_CONFIG (0 link 404, cache-busted) • 5G+ Vùng Cùa • OCOP
   ========================================================================== */
(function () {
  'use strict';

  var ASSET_VER = '?v=20261215a';

  var MEDIA_CONFIG = {
    favicon: './assets/img/favicon.svg' + ASSET_VER,
    ogBanner: './assets/img/og-htx-cam-lo.webp' + ASSET_VER,
    heroValley: './assets/img/hero-cam-lo-valley.webp' + ASSET_VER,
    g1GiengCua: './assets/img/g1-gieng-cua.webp' + ASSET_VER,
    g2GaCua: './assets/img/g2-ga-cua.webp' + ASSET_VER,
    g3GaiCua: './assets/img/g3-gai-cua.webp' + ASSET_VER,
    g4GaoCua: './assets/img/g4-gao-cua.webp' + ASSET_VER,
    g5GiaViCua: './assets/img/g5-gia-vi-cua.webp' + ASSET_VER,
    g6GiotCaoDinhSon: './assets/img/g6-giot-cao-dinh-son.webp' + ASSET_VER,
    g7GiaQuocTanSo: './assets/img/g7-gia-quoc-tan-so.webp' + ASSET_VER,
    g8GioDoiChuaLanh: './assets/img/g8-gio-doi-chua-lanh.webp' + ASSET_VER,
    giftHaoKhiDuong9: './assets/img/gift-hao-khi-duong-9.webp' + ASSET_VER,
    giftTinhHoaDatCua: './assets/img/gift-tinh-hoa-dat-cua.webp' + ASSET_VER,
    giftDiSanTanSo: './assets/img/gift-di-san-tan-so.webp' + ASSET_VER,
    ocopCaoDuocLieu: './assets/img/ocop-cao-duoc-lieu.webp' + ASSET_VER,
    ocopTieuCua: './assets/img/ocop-tieu-cua.webp' + ASSET_VER,
    ocopDauEpLanh: './assets/img/ocop-dau-ep-lanh.webp' + ASSET_VER,
    ocopNguCocAnhTu: './assets/img/ocop-ngu-coc-anh-tu.webp' + ASSET_VER
  };

  var G_STORIES = [
    {
      id: 'gieng-cua',
      code: 'G1 • 5G Truyền thống',
      isExpanded: false,
      title: 'Giếng Cùa Đá Ong',
      tagline: 'Mạch ngầm trong vắt qua tầng đá ong & đáy gỗ trai trăm năm',
      mediaKey: 'g1GiengCua',
      summary: 'Hệ thống giếng cổ xếp đá ong không vữa tại thôn Mai Lộc, đáy lót gỗ trai quý lọc nước ngọt mát quanh năm không cạn.',
      story: 'Giữa thung lũng đất đỏ bazan vùng Cùa (xã Cam Lộ, Quảng Trị), những chiếc giếng cổ như Giếng Cây Thị, Giếng Cây Bàng là chứng nhân hàng thế kỷ của cư dân mở cõi. Thành giếng được xếp hoàn toàn bằng đá ong bản địa khít tự nhiên không cần vữa, dưới đáy lót ván gỗ trai quý giúp giữ mạch nước ngầm luôn trong vắt, mùa hè mát lạnh, mùa đông ấm dịu.',
      experience: 'Dạo bước dưới tán cổ thụ làng Mai Lộc, tự tay kéo gàu nước giếng cổ rửa mặt mát lành và nghe các bậc cao niên kể tích mở làng bên chân đồi bazan.',
      specialtyId: 'gao-thom-cua',
      specialtyName: 'Gạo thơm & Trà chè vằng pha nước Giếng Cùa',
      voucherSpotId: 'spot-vuon-tieu-gieng-co'
    },
    {
      id: 'ga-cua',
      code: 'G2 • 5G Truyền thống',
      isExpanded: false,
      title: 'Gà Cùa Tiến Vua',
      tagline: '“Ngày ăn mối, tối ngủ cây” — Mỹ vị trứ danh đất bazan',
      mediaKey: 'g2GaCua',
      summary: 'Giống gà bản địa chân nhỏ, lông mượt, chạy nhảy tự nhiên dưới tán vườn tiêu và đồi cây, thịt săn chắc ngọt thơm từng thớ.',
      story: 'Người Quảng Trị có câu truyền tụng về giống Gà Cùa từng là sản vật quý tiến Vua: gà được nuôi thả hoàn toàn tự nhiên trên các triền đồi đất đỏ, ban ngày bới mối và côn trùng dưới gốc tiêu, ban đêm bay lên ngủ trên cành cây cao. Nhờ vận động tự nhiên, thịt Gà Cùa săn chắc, da vàng giòn tự nhiên, béo thanh mà không ngậy.',
      experience: 'Thưởng thức mâm Gà Cùa nướng than hoa hoặc hấp lá chanh ngay tại nhà vườn sinh thái, chấm cùng muối tiêu Cùa rang cối đá dậy hương.',
      specialtyId: 'muoi-tieu-cua',
      specialtyName: 'Gà Cùa nhà vườn & Muối tiêu Cùa lá chanh',
      voucherSpotId: 'spot-am-thuc-ga-cua'
    },
    {
      id: 'gai-cua',
      code: 'G3 • 5G Truyền thống',
      isExpanded: false,
      title: 'Gái Cùa Đảm Đang',
      tagline: 'Duyên dáng, nết na, giữ lửa hiếu khách của miền đất nghĩa tình',
      mediaKey: 'g3GaiCua',
      summary: 'Vẻ đẹp mộc mạc, chịu thương chịu khó và tấm lòng hiếu khách chân thành của những người phụ nữ giữ nghề nơi thung lũng Cùa.',
      story: 'Tắm mình trong khí hậu trong lành của thung lũng bazan và dòng nước giếng đá ong ngọt mát, con gái xứ Cùa xưa nay nổi tiếng với làn da mịn màng, giọng nói dịu dàng và đức tính tảo tần, khéo léo. Chính đôi bàn tay các bà, các mẹ, các chị đã chăm chút từng chùm tiêu chín đỏ, canh từng mẻ cao dược liệu Định Sơn và dọn nên mâm cơm ấm áp đãi khách phương xa.',
      experience: 'Cùng các nghệ nhân nữ bản địa học cách phân loại hạt tiêu chín đỏ, sao trà thảo mộc thủ công và gói bánh quê truyền thống.',
      specialtyId: 'gift-tinh-hoa-dat-cua',
      specialtyName: 'Bộ Quà Tinh Hoa Đất Cùa do phụ nữ HTX chế tác',
      voucherSpotId: 'spot-lang-nghe-dinh-son'
    },
    {
      id: 'gao-cua',
      code: 'G4 • 5G Truyền thống',
      isExpanded: false,
      title: 'Gạo Cùa Bazan',
      tagline: 'Hạt ngọc chắt chiu từ phù sa đất đỏ và sương sớm Trường Sơn',
      mediaKey: 'g4GaoCua',
      summary: 'Lúa trồng trên cánh đồng lòng chảo bazan màu mỡ, hạt gạo trắng trong, nấu bằng nước giếng cổ cho cơm dẻo thơm ngọt hậu.',
      story: 'Khác với những vùng cát trắng gió Lào khắc nghiệt, thung lũng Cùa được thiên nhiên ưu ái lớp đất bazan phong hóa giàu khoáng chất cùng nguồn nước suối nguồn dồi dào. Hạt Gạo Cùa vì thế căng tròn, khi nấu tỏa hương thơm dịu khắp gian bếp; ăn nóng cùng Gà Cùa nướng hay chấm muối mè ép lạnh đều khiến thực khách nhớ mãi.',
      experience: 'Dùng bữa trưa thực dưỡng niêu cơm Gạo Cùa nấu bếp củi, ăn kèm gà đồi, rau rừng luộc và muối mè đen rang thơm.',
      specialtyId: 'gao-thom-cua',
      specialtyName: 'Gạo Thơm Bazan Xứ Cùa (Túi 2kg chuẩn sạch)',
      voucherSpotId: 'spot-am-thuc-ga-cua'
    },
    {
      id: 'gia-vi-cua',
      code: 'G5 • 5G Truyền thống',
      isExpanded: false,
      title: 'Gia Vị Cùa OCOP',
      tagline: 'Hồ tiêu Cùa OCOP 4 sao cay sâu nồng ấm & dầu ép lạnh nguyên bản',
      mediaKey: 'g5GiaViCua',
      summary: 'Hạt tiêu Cùa nhỏ chắc, hàm lượng tinh dầu piperine vượt trội, kết hợp muối tiêu rang cối đá và dầu lạc, dầu mè ép lạnh.',
      story: 'Thổ nhưỡng đất đỏ bazan và biên độ nhiệt ngày đêm nơi chân Trường Sơn đã tạo nên thương hiệu Hồ tiêu Cùa đạt chuẩn OCOP 4 sao cấp tỉnh. Hạt tiêu Cùa không to phồng nhưng nặng chắc, vị cay sâu, hậu thơm nồng đặc trưng mà ít vùng nào sánh kịp, là linh hồn của căn bếp Việt và món quà quý biếu đối tác.',
      experience: 'Tham quan vườn tiêu xanh mướt leo trụ sống, trải nghiệm hái tiêu chín cây, xay tiêu thủ công và nếm thử dầu lạc ép lạnh nguyên chất.',
      specialtyId: 'tieu-cua-4sao',
      specialtyName: 'Hồ Tiêu Cùa OCOP 4 Sao & Dầu Lạc Ép Lạnh',
      voucherSpotId: 'spot-vuon-tieu-gieng-co'
    },
    {
      id: 'giot-cao-dinh-son',
      code: 'G6 • Mở rộng 5G+',
      isExpanded: true,
      title: 'Giọt Cao Định Sơn',
      tagline: 'Tinh hoa làng nghề nấu cao dược liệu gần 20 năm đỏ lửa',
      mediaKey: 'g6GiotCaoDinhSon',
      summary: 'Chữ G mở rộng từ Làng nghề Định Sơn trứ danh: cô đặc chân không Cao chè vằng, Cà gai leo, An xoa, Đinh lăng chuẩn OCOP.',
      story: 'Nằm ngay cửa ngõ xã Cam Lộ, Làng nghề nấu cao dược liệu Định Sơn là niềm tự hào kinh tế xanh của địa phương. Từ những lá chè vằng sẻ, cà gai leo, an xoa, đinh lăng hấp thụ nắng gió Quảng Trị, người dân Định Sơn kết hợp bí quyết gia truyền với hệ thống nồi chiết xuất và cô đặc chân không hiện đại để chắt lọc từng “Giọt Cao Định Sơn” sánh quyện, giữ trọn hoạt chất quý chăm sóc gan và giấc ngủ.',
      experience: 'Ghé thăm xưởng nấu cao chuẩn sạch tại Định Sơn, tận mắt xem quy trình cô cao hổ phách và thưởng thức tách trà dược liệu ấm nóng miễn phí.',
      specialtyId: 'cao-che-vang',
      specialtyName: 'Cao Chè Vằng, Cà Gai Leo & An Xoa Định Sơn',
      voucherSpotId: 'spot-lang-nghe-dinh-son'
    },
    {
      id: 'gia-quoc-son-phong',
      code: 'G7 • Mở rộng 5G+',
      isExpanded: true,
      title: 'Gia Quốc Sơn Phòng',
      tagline: 'Hào khí Thành Tân Sở – Vua Hàm Nghi & Thủ phủ Ngoại giao 1973',
      mediaKey: 'g7GiaQuocTanSo',
      summary: 'Chữ G mở rộng kết tinh hai tầng di sản quốc gia: Sơn phòng Tân Sở ban Chiếu Cần Vương (1885) & Trụ sở CP CMLT CHMNVN (1973–1975).',
      story: 'Hiếm có vùng đất cấp xã nào hội tụ hai dấu mốc lịch sử tầm vóc quốc gia như Cam Lộ. Năm 1885, tại Sơn phòng Tân Sở giữa lòng vùng Cùa, Vua Hàm Nghi đã hạ Chiếu Cần Vương thắp sáng ngọn lửa yêu nước toàn dân tộc. Gần một thế kỷ sau (1973–1975), Cam Lộ tiếp tục trở thành Thủ phủ của Chính phủ Cách mạng lâm thời CHMNVN, nơi đón Chủ tịch Fidel Castro và hơn 40 đoàn đại sứ quốc tế trình quốc thư.',
      experience: 'Dâng hương tại Đền thờ Vua Hàm Nghi trong khuôn viên Thành Tân Sở và tham quan Khu Di tích Quốc gia đặc biệt Trụ sở Chính phủ CMLT.',
      specialtyId: 'gift-di-san-tan-so',
      specialtyName: 'Bộ Quà Ngoại Giao VIP “Di Sản Tân Sở”',
      voucherSpotId: 'spot-khong-gian-tan-so'
    },
    {
      id: 'gio-doi-chua-lanh',
      code: 'G8 • Mở rộng 5G+',
      isExpanded: true,
      title: 'Gió Đồi Chữa Lành',
      tagline: 'Nhịp sống chậm giữa triền đồi bazan xanh đón gió Trường Sơn',
      mediaKey: 'g8GioDoiChuaLanh',
      summary: 'Chữ G mở rộng cho xu hướng du lịch Wellness: đạp xe đường quê rợp bóng, ngâm chân thảo mộc Định Sơn và ngắm hoàng hôn đồi Cùa.',
      story: 'Rời khỏi nhịp sống đô thị ồn ào, chỉ mất vài phút rẽ từ nút giao Cao tốc Bắc – Nam và Quốc lộ 9, du khách đã bước vào khoảng không gian khoáng đạt của những triền đồi đất đỏ phủ xanh hồ tiêu, dược liệu và hồ nước phẳng lặng. Làn gió mát lành thổi từ đại ngàn Trường Sơn quyện cùng hương thảo mộc ấm dịu giúp tái tạo năng lượng thân – tâm trọn vẹn trong một ngày cuối tuần.',
      experience: 'Đạp xe xuyên vườn tiêu lúc chiều tà, ngâm chân thảo dược ấm và thưởng trà hoàng hôn nhìn về dãy núi Trường Sơn.',
      specialtyId: 'gift-hao-khi-duong-9',
      specialtyName: 'Trà Thảo Mộc Định Sơn & Bộ Quà Hào Khí Đường 9',
      voucherSpotId: 'spot-combo-toan-tuyen'
    },
    {
      id: 'gieo-hat-lanh-anh-tu',
      code: 'G9 • Mở rộng 5G+',
      isExpanded: true,
      title: 'Gieo Hạt Lành Anh Tú',
      tagline: '“Ngon từ Chất – Thật từ Tâm” — Bản giao hưởng 22 thức hạt Bảng Đông',
      mediaKey: 'ocopNguCocAnhTu',
      summary: 'Kết tinh đậu quê đất đỏ bazan thôn Bảng Đông (vùng Cùa) cùng hạt quý dinh dưỡng, rang chín từng mẻ riêng biệt từ tâm người mẹ xứ Cùa.',
      story: 'Tại thôn Bảng Đông (xã Cam Nghĩa – vùng Cùa, xã Cam Lộ), Cơ sở nông sản Anh Tú của chị Lê Thị Ánh Nga đã nâng tầm những mùa đậu đen xanh lòng, đậu đỏ, đậu xanh, đậu ngự, đậu quyên, mè sẻ do bà con canh tác trên đất đỏ bazan thành dòng Bột Ngũ Cốc 22 loại hạt trứ danh. Không hương liệu, không chất bảo quản, không độn bột: mỗi thức hạt được nhặt tay từng hạt lép, canh lửa rang riêng đúng độ chín vàng để giữ trọn vị “Ngon từ Chất” và chữ “Thật từ Tâm” hiếu thảo dành tặng người cao tuổi, mẹ bỉm sữa và mọi gia đình.',
      experience: 'Ghé thăm không gian Bảng Đông – Vùng Cùa, tận mắt xem mẻ đậu quê rang mộc dậy hương và thưởng thức ly Ngũ cốc Anh Tú 22 hạt pha ấm sánh mịn.',
      specialtyId: 'ngu-coc-anh-tu',
      specialtyName: 'Bột Ngũ Cốc Anh Tú Đặc Biệt 22 Loại Hạt (250.000đ)',
      voucherSpotId: 'spot-ngu-coc-anh-tu'
    }
  ];

  var ITINERARY_STOPS = [
    {
      id: 'stop-1',
      session: 'sang',
      sessionLabel: 'Buổi Sáng • Cửa Ngõ Lịch Sử',
      time: '08:00 – 09:30',
      title: 'Di tích Quốc gia đặc biệt Trụ sở Chính phủ CMLT CHMNVN',
      desc: 'Khởi hành ngay giao điểm Quốc lộ 9 – Cao tốc Bắc Nam. Tham quan “Thủ phủ Ngoại giao” giai đoạn 1973–1975, nhà làm việc Chính phủ, khu tiếp đón các nguyên thủ và đại sứ quốc tế.',
      mapX: 556,
      mapY: 122,
      shortMapLabel: '1. Trụ sở CP CMLT',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Tru+so+Chinh+phu+Cach+mang+lam+thoi+Cam+Lo+Quang+Tri',
      voucherSpotId: 'spot-combo-toan-tuyen'
    },
    {
      id: 'stop-2',
      session: 'sang',
      sessionLabel: 'Buổi Sáng • Kinh Đô Kháng Chiến',
      time: '09:45 – 11:15',
      title: 'Thành Tân Sở & Đền thờ Vua Hàm Nghi',
      desc: 'Tiến vào thung lũng đất đỏ vùng Cùa, dâng hương tại Đền thờ Vua Hàm Nghi, tìm hiểu hệ thống lũy tre Sơn phòng Tân Sở và bối cảnh ra đời Chiếu Cần Vương lịch sử ngày 13/7/1885.',
      mapX: 248,
      mapY: 215,
      shortMapLabel: '2. Thành Tân Sở',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Di+tich+Thanh+Tan+So+Cam+Chinh+Cam+Lo+Quang+Tri',
      voucherSpotId: 'spot-khong-gian-tan-so'
    },
    {
      id: 'stop-3',
      session: 'trua',
      sessionLabel: 'Buổi Trưa • Mạch Nguồn Cổ Thụ',
      time: '11:20 – 12:00',
      title: 'Giếng Cổ Đá Ong Mai Lộc (Giếng Cùa Trăm Năm)',
      desc: 'Dừng chân bên Giếng Cây Thị – Giếng Cây Bàng xếp bằng đá ong tự nhiên đáy lót gỗ trai, cảm nhận dòng nước mát lành nuôi dưỡng bao thế hệ người dân xứ Cùa.',
      mapX: 126,
      mapY: 274,
      shortMapLabel: '3. Giếng Cổ Cùa',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Gieng+co+vung+Cua+Cam+Chinh+Cam+Lo+Quang+Tri',
      voucherSpotId: 'spot-vuon-tieu-gieng-co'
    },
    {
      id: 'stop-4',
      session: 'trua',
      sessionLabel: 'Buổi Trưa • Mỹ Vị 5G Đất Bazan',
      time: '12:10 – 14:00',
      title: 'Thưởng Thức Mâm Cơm Di Sản: Gà Cùa – Gạo Cùa – Muối Tiêu',
      desc: 'Nghỉ trưa dưới bóng vườn mát, thưởng thức Gà Cùa “ngày ăn mối, tối ngủ cây” nướng than hoa, cơm Gạo Cùa nấu nước giếng cổ, rau vườn xào dầu lạc ép lạnh và nước chè vằng thanh nhiệt.',
      mapX: 256,
      mapY: 322,
      shortMapLabel: '4. Ẩm thực Gà Cùa',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Am+thuc+Ga+Cua+Cam+Nghia+Cam+Lo+Quang+Tri',
      voucherSpotId: 'spot-am-thuc-ga-cua'
    },
    {
      id: 'stop-5',
      session: 'chieu',
      sessionLabel: 'Buổi Chiều • Tinh Hoa Dược Liệu',
      time: '14:15 – 15:30',
      title: 'Làng Nghề Nấu Cao Dược Liệu Định Sơn',
      desc: 'Tham quan quy trình chiết xuất và cô đặc chân không Cao chè vằng, Cao cà gai leo, Cao an xoa, Cao đinh lăng; thưởng trà thảo mộc ấm bụng và nghe câu chuyện làm giàu bền vững từ cây thuốc Nam.',
      mapX: 432,
      mapY: 196,
      shortMapLabel: '5. Cao Định Sơn',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Lang+nghe+cao+duoc+lieu+Dinh+Son+Cam+Nghia+Cam+Lo+Quang+Tri',
      voucherSpotId: 'spot-lang-nghe-dinh-son'
    },
    {
      id: 'stop-6',
      session: 'chieu',
      sessionLabel: 'Buổi Chiều • Nông Nghiệp Xanh & Quà Quê',
      time: '15:45 – 17:15',
      title: 'Vườn Hồ Tiêu Cùa OCOP 4 Sao & Trạm Quà Biếu Cửa Ngõ QL9',
      desc: 'Check-in những hàng tiêu xanh mướt trên đất đỏ bazan, đón gió đồi Trường Sơn và tự tay chọn các Bộ Quà OCOP (Hào Khí Đường 9, Tinh Hoa Đất Cùa, Di Sản Tân Sở) trước khi kết nối về lại Quốc lộ 9 / Cao tốc Bắc – Nam.',
      mapX: 396,
      mapY: 286,
      shortMapLabel: '6. Vườn Tiêu OCOP',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Ho+tieu+Cua+Cam+Nghia+Cam+Lo+Quang+Tri',
      voucherSpotId: 'spot-vuon-tieu-gieng-co'
    }
  ];

  var VOUCHER_SPOTS = [
    {
      id: 'spot-combo-toan-tuyen',
      name: 'Toàn tuyến Hành trình 1 Ngày Cam Lộ – Vùng Cùa (Ưu đãi đa điểm)',
      perk: 'Tặng 01 phần Trà thảo mộc Định Sơn chào mừng + Giảm 5% toàn bộ điểm liên kết HTX'
    },
    {
      id: 'spot-am-thuc-ga-cua',
      name: 'Không gian Ẩm thực Sinh thái Gà Cùa – Gạo Cùa Bazan',
      perk: 'Tặng bình nước Chè vằng tươi mát lành + Giảm 5% mâm cơm Gà Cùa đặc sản'
    },
    {
      id: 'spot-lang-nghe-dinh-son',
      name: 'Điểm trải nghiệm Làng nghề Nấu cao Dược liệu Định Sơn',
      perk: 'Trải nghiệm thử trà cao dược liệu miễn phí + Giảm 5% khi mua Cao Định Sơn tại lò'
    },
    {
      id: 'spot-vuon-tieu-gieng-co',
      name: 'Tổ hợp Vườn Hồ tiêu Cùa OCOP 4 Sao & Giếng cổ Mai Lộc',
      perk: 'Tặng gói thử Muối tiêu Cùa rang cối đá + Giảm 5% nông sản vườn đồi'
    },
    {
      id: 'spot-khong-gian-tan-so',
      name: 'Trạm Trà Di sản & Quà tặng OCOP Tân Sở – Đường 9',
      perk: 'Tặng thiệp kể chuyện 5G+ Vùng Cùa + Giảm 5% Bộ quà OCOP lẻ tại quầy'
    },
    {
      id: 'spot-ngu-coc-anh-tu',
      name: 'Cơ sở Nông sản & Bột Ngũ Cốc Anh Tú (Thôn Bảng Đông – Vùng Cùa)',
      perk: 'Mời thưởng thức 01 ly Ngũ cốc 22 hạt pha ấm miễn phí + Giảm 5% khi mua quà tại xưởng'
    }
  ];

  var PRODUCTS = [
    {
      id: 'gift-hao-khi-duong-9',
      category: 'gift',
      isGiftSet: true,
      isVip: false,
      badge: 'Bộ Quà Hội Nghị • Bán chạy',
      title: 'Bộ\u00A0Quà OCOP “Hào\u00A0Khí Đường\u00A09”',
      retailPrice: 350000,
      wholesalePrice: 320000,
      wholesaleMinQty: 30,
      wholesaleLabel: 'Giá sỉ B2G / Đoàn thể (≥ 30 bộ): 320.000đ/bộ',
      mediaKey: 'giftHaoKhiDuong9',
      items: [
        '01 Hộp Cao Chè Vằng Định Sơn chuẩn OCOP (thanh nhiệt, mát gan)',
        '01 Hũ Hồ Tiêu Đen Cùa hạt chọn giàu tinh dầu (100g)',
        '01 Hũ Muối Tiêu Cùa Lá Chanh rang cối đá (120g)',
        'Hộp quà giấy mỹ thuật & Thiệp song ngữ kể chuyện Đường 9 – Cam Lộ'
      ]
    },
    {
      id: 'gift-tinh-hoa-dat-cua',
      category: 'gift',
      isGiftSet: true,
      isVip: false,
      badge: 'Bộ Quà Doanh Nghiệp • OCOP 4 Sao',
      title: 'Bộ\u00A0Quà OCOP “Tinh\u00A0Hoa Đất\u00A0Cùa”',
      retailPrice: 650000,
      wholesalePrice: 600000,
      wholesaleMinQty: 20,
      wholesaleLabel: 'Giá sỉ B2G / B2B (≥ 20 bộ): 600.000đ/bộ',
      mediaKey: 'giftTinhHoaDatCua',
      items: [
        '01 Hộp Cao Cà Gai Leo Định Sơn cô đặc chân không (bảo vệ lá gan)',
        '01 Hộp Cao Chè Vằng Định Sơn truyền thống',
        '01 Hũ thủy tinh Hồ Tiêu Cùa OCOP 4 Sao thượng hạng (150g)',
        '01 Chai Dầu Lạc Ép Lạnh nguyên chất xứ Cùa (350ml)',
        'Hộp cứng sang trọng sắc xanh rừng sâu & quai xách lịch sự'
      ]
    },
    {
      id: 'gift-di-san-tan-so',
      category: 'gift',
      isGiftSet: true,
      isVip: true,
      badge: 'Quà Tặng Ngoại Giao VIP',
      title: 'Bộ\u00A0Quà Thượng\u00A0Phẩm “Di\u00A0Sản Tân\u00A0Sở”',
      retailPrice: 1250000,
      wholesalePrice: 1150000,
      wholesaleMinQty: 10,
      wholesaleLabel: 'Giá sỉ Ngoại giao VIP (≥ 10 bộ): 1.150.000đ/bộ',
      mediaKey: 'giftDiSanTanSo',
      items: [
        '01 Hũ Cao An Xoa Định Sơn thượng hạng & 01 Hũ Cao Đinh Lăng bồi bổ',
        '01 Hộp Bột Ngũ Cốc Anh Tú 22 Loại Hạt Bảng Đông (hoặc Cao Cà Gai Leo đặc chế)',
        '01 Hũ Tiêu Sọ Cùa OCOP 4 Sao tuyển chọn thủ công (180g)',
        '01 Chai Dầu Mè Đen Ép Lạnh dưỡng sinh xứ Cùa (350ml)',
        '01 Hộp Trà Thảo Mộc Hoàng Cung & Ấn phẩm văn hóa Tân Sở – Vua Hàm Nghi'
      ]
    },
    {
      id: 'ngu-coc-anh-tu',
      category: 'spice',
      isGiftSet: false,
      isVip: true,
      badge: 'Ngon từ Chất • Thật từ Tâm',
      title: 'Bột\u00A0Ngũ\u00A0Cốc Anh\u00A0Tú Đặc\u00A0Biệt 22\u00A0Loại\u00A0Hạt (500g)',
      retailPrice: 250000,
      wholesalePrice: 225000,
      wholesaleMinQty: 15,
      wholesaleLabel: 'Sỉ HTX / B2G ≥ 15 hộp: 225.000đ',
      mediaKey: 'ocopNguCocAnhTu',
      items: [
        '22+ thức hạt vàng: Đậu đen xanh lòng, đậu đỏ, đậu xanh, đậu ngự, đậu quyên, mè sẻ Bảng Đông – Vùng Cùa cùng óc chó, mắc ca, hạnh nhân, hạt sen, yến mạch, hạt chia',
        'Rang mộc tách mẻ đúng độ lửa, nghiền siêu mịn 0% chất bảo quản — bồi bổ người lớn tuổi, lợi sữa mẹ sau sinh, tốt cho tim mạch & người ăn kiêng (CS Lê Thị Ánh Nga)'
      ]
    },
    {
      id: 'cao-che-vang',
      category: 'herbal',
      isGiftSet: false,
      badge: 'Làng nghề Định Sơn',
      title: 'Cao Chè Vằng Định Sơn (Hộp 25 miếng)',
      retailPrice: 95000,
      wholesalePrice: 82000,
      wholesaleMinQty: 20,
      wholesaleLabel: 'Sỉ ≥ 20 hộp: 82.000đ',
      mediaKey: 'ocopCaoDuocLieu',
      items: ['100% lá vằng sẻ Quảng Trị cô đặc chân không, thanh nhiệt, ngủ ngon']
    },
    {
      id: 'cao-ca-gai-leo',
      category: 'herbal',
      isGiftSet: false,
      badge: 'OCOP Định Sơn',
      title: 'Cao Cà Gai Leo Định Sơn Cô Đặc (Hũ 100g)',
      retailPrice: 165000,
      wholesalePrice: 148000,
      wholesaleMinQty: 20,
      wholesaleLabel: 'Sỉ ≥ 20 hũ: 148.000đ',
      mediaKey: 'ocopCaoDuocLieu',
      items: ['Hỗ trợ giải độc gan, hạ men gan từ vùng nguyên liệu sạch Cam Lộ']
    },
    {
      id: 'cao-an-xoa',
      category: 'herbal',
      isGiftSet: false,
      badge: 'Dược liệu quý',
      title: 'Cao An Xoa Định Sơn Thượng Hạng (Hũ 100g)',
      retailPrice: 185000,
      wholesalePrice: 165000,
      wholesaleMinQty: 15,
      wholesaleLabel: 'Sỉ ≥ 15 hũ: 165.000đ',
      mediaKey: 'ocopCaoDuocLieu',
      items: ['Chiết xuất chuẩn sạch, hương dịu dễ uống, chăm sóc sức khỏe trung niên']
    },
    {
      id: 'cao-dinh-lang',
      category: 'herbal',
      isGiftSet: false,
      badge: 'Bồi bổ khí huyết',
      title: 'Cao Đinh Lăng Định Sơn (Hũ 100g)',
      retailPrice: 195000,
      wholesalePrice: 175000,
      wholesaleMinQty: 15,
      wholesaleLabel: 'Sỉ ≥ 15 hũ: 175.000đ',
      mediaKey: 'ocopCaoDuocLieu',
      items: ['Tăng cường tuần hoàn, bồi bổ thể lực cho người lớn tuổi & lao động trí óc']
    },
    {
      id: 'tieu-cua-4sao',
      category: 'spice',
      isGiftSet: false,
      badge: 'OCOP 4 Sao Quảng Trị',
      title: 'Hồ Tiêu Cùa OCOP 4 Sao Hạt Chắc (Hũ 150g)',
      retailPrice: 120000,
      wholesalePrice: 105000,
      wholesaleMinQty: 20,
      wholesaleLabel: 'Sỉ ≥ 20 hũ: 105.000đ',
      mediaKey: 'ocopTieuCua',
      items: ['Trồng trên đất đỏ bazan vùng Cùa, thu hái chín đỏ, cay sâu thơm nồng']
    },
    {
      id: 'muoi-tieu-cua',
      category: 'spice',
      isGiftSet: false,
      badge: 'Chuẩn vị Gà Cùa',
      title: 'Muối Tiêu Cùa Rang Cối Đá Lá Chanh (Hũ 150g)',
      retailPrice: 55000,
      wholesalePrice: 46000,
      wholesaleMinQty: 30,
      wholesaleLabel: 'Sỉ ≥ 30 hũ: 46.000đ',
      mediaKey: 'ocopTieuCua',
      items: ['Muối biển hầm rang cùng tiêu Cùa giã dập, chấm gà nướng & trái cây tuyệt hảo']
    },
    {
      id: 'dau-lac-ep-lanh',
      category: 'spice',
      isGiftSet: false,
      badge: 'Ép lạnh nguyên chất',
      title: 'Dầu Lạc & Dầu Mè Ép Lạnh Xứ Cùa (Chai 500ml)',
      retailPrice: 135000,
      wholesalePrice: 120000,
      wholesaleMinQty: 20,
      wholesaleLabel: 'Sỉ ≥ 20 chai: 120.000đ',
      mediaKey: 'ocopDauEpLanh',
      items: ['100% đậu phụng / mè sẻ đất đồi phơi nắng già, không phụ gia bảo quản']
    },
    {
      id: 'gao-thom-cua',
      category: 'spice',
      isGiftSet: false,
      badge: 'Hạt ngọc Bazan',
      title: 'Gạo Thơm Thung Lũng Bazan Xứ Cùa (Túi 2kg)',
      retailPrice: 75000,
      wholesalePrice: 66000,
      wholesaleMinQty: 20,
      wholesaleLabel: 'Sỉ ≥ 20 túi: 66.000đ',
      mediaKey: 'g4GaoCua',
      items: ['Gạo mới xát dối giữ cám dinh dưỡng, cơm mềm dẻo ngọt hậu']
    }
  ];

  window.MEDIA_CONFIG = MEDIA_CONFIG;
  window.CAMLO_DATA = {
    coopName: 'Hợp tác xã Du lịch và Trải nghiệm Cam Lộ',
    address: 'Xã Cam Lộ, tỉnh Quảng Trị (Giao điểm Quốc lộ 9 – Cao tốc Bắc Nam)',
    hotlineDisplay: '0905 090 245',
    zaloDigits: '0905090245',
    email: 'lephucnhat.vn@gmail.com',
    gStories: G_STORIES,
    itineraryStops: ITINERARY_STOPS,
    voucherSpots: VOUCHER_SPOTS,
    products: PRODUCTS
  };
})();
