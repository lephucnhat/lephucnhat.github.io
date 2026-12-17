/* ==========================================================================
   HTX DU LỊCH VÀ TRẢI NGHIỆM CAM LỘ — COMPREHENSIVE HERITAGE & OCOP DATA V2.0
   10G Vùng Cùa & Cam Lộ • 8 Danh thắng Lịch sử/Tâm linh/Sinh thái • 16 Đặc sản OCOP
   Centralized MEDIA_CONFIG (0 link 404, 2x LANCZOS WebP)
   ========================================================================== */
(function () {
  'use strict';

  var ASSET_VER = '?v=20261217a';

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
    ocopNguCocAnhTu: './assets/img/ocop-ngu-coc-anh-tu.webp' + ASSET_VER,
    ocopAnXuan5Sao: './assets/img/ocop-an-xuan-5sao.webp' + ASSET_VER,
    ocopDauSuperGreen: './assets/img/ocop-dau-super-green.webp' + ASSET_VER,
    ocopNgheTruongSon: './assets/img/ocop-tinh-bot-nghe-truong-son.webp' + ASSET_VER,
    destChoPhien: './assets/img/dest-cho-phien-tieu-truong-an.webp' + ASSET_VER,
    destChuaCamLo: './assets/img/dest-chua-cam-lo-giac-nhien.webp' + ASSET_VER,
    destHoNghiaHy: './assets/img/dest-ho-nghia-hy-tan-lam.webp' + ASSET_VER
  };

  /* ---------------- 1. HUYỀN THOẠI 10G (5G TRUYỀN THỐNG + 5G MỞ RỘNG) ---------------- */
  var G_STORIES = [
    {
      id: 'gieng-cua',
      code: 'G1 • 5G Truyền thống',
      isExpanded: false,
      title: 'Giếng Cùa Đá Ong',
      tagline: 'Mạch ngầm trong vắt qua tầng đá ong & đáy gỗ trai trăm năm',
      mediaKey: 'g1GiengCua',
      summary: 'Hệ thống giếng cổ xếp đá ong không vữa tại thôn Mai Lộc, đáy lót gỗ trai quý lọc nước ngọt mát quanh năm không cạn.',
      story: 'Giữa thung lũng đất đỏ bazan vùng Cùa (xã Cam Lộ, Quảng Trị), những chiếc giếng cổ như Giếng Cây Thị, Giếng Cây Bàng là chứng nhân hàng thế kỷ của cư dân mở cõi. Thành giếng được xếp hoàn toàn bằng đá ong bản địa khít tự nhiên không cần vữa, dưới đáy lót ván gỗ trai quý giúp giữ mạch nước ngầm luôn trong vắt, mùa hè mát lạnh như suối nguồn, mùa đông ấm dịu.',
      experience: 'Dạo bước dưới tán cổ thụ làng Mai Lộc, tự tay kéo gàu nước giếng cổ rửa mặt mát lành và nghe các bậc cao niên kể tích mở làng bên chân đồi bazan.',
      specialtyId: 'gao-sach-cam-an',
      specialtyName: 'Gạo Sạch Cam An & Trà chè vằng pha nước Giếng Cùa',
      voucherSpotId: 'spot-vuon-tieu-gieng-co'
    },
    {
      id: 'ga-cua',
      code: 'G2 • 5G Truyền thống',
      isExpanded: false,
      title: 'Gà Cùa Tiến Vua',
      tagline: '“Ngày ăn mối, tối ngủ cây” — Mỹ vị OCOP trứ danh đất bazan',
      mediaKey: 'g2GaCua',
      summary: 'Giống gà kiến bản địa chân nhỏ, lông mượt, chạy nhảy tự nhiên dưới tán vườn tiêu, thịt săn chắc ngọt thơm từng thớ.',
      story: 'Người Quảng Trị có câu truyền tụng về giống Gà Cùa từng là sản vật quý tiến Vua: gà được các Tổ hợp tác nuôi thả tự nhiên trên các triền đồi đất đỏ, ban ngày bới mối và côn trùng dưới gốc tiêu, ban đêm bay lên ngủ trên cành cây cao. Nhờ vận động tự nhiên, thịt Gà Cùa săn chắc, da vàng giòn tự nhiên, béo thanh mà không ngậy, nay đã được chuẩn hóa thành sản phẩm OCOP đặc trưng của Cam Lộ.',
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
      summary: 'Vẻ đẹp mộc mạc, chịu thương chịu khó và bàn tay khéo léo của những người phụ nữ giữ lửa các làng nghề OCOP Cam Lộ.',
      story: 'Tắm mình trong khí hậu trong lành của thung lũng bazan và dòng nước giếng đá ong ngọt mát, con gái xứ Cùa xưa nay nổi tiếng với làn da mịn màng, giọng nói dịu dàng và đức tính tảo tần. Cũng chính từ bàn tay khéo léo và nghị lực của những người phụ nữ Cam Lộ hôm nay — từ những mẻ cao Định Sơn, cánh đồng dược liệu hữu cơ An Xuân đến xưởng ngũ cốc Bảng Đông — đã đưa nông sản quê nhà vươn tầm quốc gia và quốc tế.',
      experience: 'Cùng các nghệ nhân nữ bản địa học cách phân loại hạt tiêu chín đỏ, rang ngũ cốc mộc và sao trà thảo mộc thủ công.',
      specialtyId: 'gift-tinh-hoa-dat-cua',
      specialtyName: 'Bộ Quà Tinh Hoa Đất Cùa do phụ nữ HTX chế tác',
      voucherSpotId: 'spot-lang-nghe-dinh-son'
    },
    {
      id: 'gao-cua',
      code: 'G4 • 5G Truyền thống',
      isExpanded: false,
      title: 'Gạo Cùa & Bún Sòng',
      tagline: 'Hạt ngọc phù sa đất đỏ & làng bún Cẩm Thạch 600 năm tuổi',
      mediaKey: 'g4GaoCua',
      summary: 'Hạt gạo trắng trong từ đồng đất bazan vùng Cùa và đồng bãi Cam An ven sông Hiếu, làm nên cơm niêu dẻo ngọt và sợi bún Sòng trứ danh.',
      story: 'Thung lũng Cùa và cánh đồng Cam An ven sông Hiếu được thiên nhiên ưu ái lớp đất giàu khoáng chất cùng mạch nước ngầm tinh khiết. Không chỉ cho ra hạt Gạo Cùa, Gạo sạch Cam An (OCOP 3 sao) nấu cơm dẻo thơm ngọt hậu, hạt gạo quê hương còn được các nghệ nhân làng Cẩm Thạch ngâm ủ công phu suốt nhiều ngày đêm theo bí quyết từ thế kỷ XIV để kéo nên sợi “Bún Sòng” trắng trong, dai mềm thanh khiết.',
      experience: 'Buổi sáng thưởng thức tô Bún Sòng Cẩm Thạch nóng hổi bên chợ phiên, buổi trưa ăn cơm niêu Gạo Cùa nấu nước giếng cổ cùng gà đồi nướng.',
      specialtyId: 'gao-sach-cam-an',
      specialtyName: 'Gạo Sạch Hữu Cơ Cam An OCOP 3 Sao (Túi 2kg)',
      voucherSpotId: 'spot-am-thuc-ga-cua'
    },
    {
      id: 'gia-vi-cua',
      code: 'G5 • 5G Truyền thống',
      isExpanded: false,
      title: 'Gia Vị Cùa OCOP',
      tagline: 'Hồ tiêu Cùa OCOP 4 sao cay sâu, Nghệ đỏ Curcumin & Dầu Super Green',
      mediaKey: 'g5GiaViCua',
      summary: 'Hạt tiêu Cùa nhỏ chắc giàu tinh dầu piperine, kết hợp tinh bột nghệ đỏ bazan và dầu lạc, dầu mè ép nguyên chất đạt chuẩn OCOP 4 sao.',
      story: 'Thổ nhưỡng đất đỏ bazan và biên độ nhiệt ngày đêm nơi chân Trường Sơn đã tạo nên thương hiệu Hồ tiêu Cùa (HTX Hồ tiêu Cùa — OCOP 4 sao) hạt nhỏ nhưng nặng chắc, vị cay sâu, hậu thơm nồng khó quên. Cùng trên dải đất ấy, củ nghệ đỏ xứ Cùa cho hàm lượng Curcumin vượt trội và những mẻ lạc giòn được ép thành dòng dầu thực vật Super Green (Từ Phong — OCOP 4 sao) vàng óng, nâng niu bữa ăn lành sạch của triệu gia đình Việt.',
      experience: 'Tham quan vườn tiêu xanh mướt leo trụ sống, trải nghiệm hái tiêu chín cây, xay tiêu cối đá và thử vị dầu lạc ép nguyên chất.',
      specialtyId: 'tieu-cua-4sao',
      specialtyName: 'Hồ Tiêu Cùa OCOP 4 Sao & Dầu Lạc Super Green',
      voucherSpotId: 'spot-vuon-tieu-gieng-co'
    },
    {
      id: 'giot-cao-dinh-son',
      code: 'G6 • Mở rộng 5G+',
      isExpanded: true,
      title: 'Giọt Cao Dược Liệu 5 Sao',
      tagline: 'Từ làng nghề Định Sơn đỏ lửa đến OCOP 5 Sao Quốc gia xuất khẩu Mỹ',
      mediaKey: 'ocopAnXuan5Sao',
      summary: 'Thủ phủ dược liệu Quảng Trị: Làng nghề Định Sơn (OCOP 4 sao) và Dược liệu hữu cơ An Xuân đạt chuẩn GACP-WHO & OCOP 5 Sao Quốc gia.',
      story: 'Cam Lộ được mệnh danh là “thủ phủ cây dược liệu” của tỉnh Quảng Trị. Từ những lò nấu cao truyền thống tại thôn Định Sơn (Mai Thị Thủy, Lê Hồng Nhạn) đến vùng nguyên liệu cà gai leo, chè vằng, cần tây canh tác hữu cơ theo chuẩn GACP-WHO của An Xuân, người Cam Lộ đã ứng dụng công nghệ cô đặc chân không và sấy phun hòa tan hiện đại để mang về chứng nhận OCOP 5 Sao Cấp Quốc Gia đầu tiên của tỉnh, xuất khẩu chính ngạch sang thị trường Hoa Kỳ.',
      experience: 'Tham quan vùng trồng dược liệu xanh mướt, xem quy trình chiết xuất cao chân không tại Định Sơn – An Xuân và thưởng trà thảo mộc miễn phí.',
      specialtyId: 'cao-ca-gai-leo-an-xuan-5sao',
      specialtyName: 'Cao Cà Gai Leo Hòa Tan An Xuân (OCOP 5 Sao Quốc Gia)',
      voucherSpotId: 'spot-lang-nghe-dinh-son'
    },
    {
      id: 'gia-quoc-son-phong',
      code: 'G7 • Mở rộng 5G+',
      isExpanded: true,
      title: 'Gia Quốc Sơn Phòng',
      tagline: 'Hào khí Thành Tân Sở – Vua Hàm Nghi & Thủ phủ Ngoại giao 1973',
      mediaKey: 'g7GiaQuocTanSo',
      summary: 'Hội tụ hai di tích lịch sử tầm vóc quốc gia: Sơn phòng Tân Sở ban Chiếu Cần Vương (1885) & Trụ sở CP CMLT CHMNVN (1973–1975).',
      story: 'Hiếm có vùng đất nào hội tụ hai dấu mốc lịch sử quốc gia đặc biệt như Cam Lộ. Ngày 13/7/1885, tại Sơn phòng Tân Sở rộng gần 23ha bao bọc bởi hào sâu lũy tre đặc giữa vùng Cùa, Vua Hàm Nghi và Tôn Thất Thuyết đã phát đi Chiếu Cần Vương chấn động non sông. Gần 90 năm sau (1973–1975), Cam Lộ lại trở thành Thủ phủ của Chính phủ Cách mạng lâm thời CHMNVN, đón Chủ tịch Fidel Castro và hơn 40 đại sứ quốc tế trình quốc thư.',
      experience: 'Dâng hương tại Đền thờ Vua Hàm Nghi trong khuôn viên Thành Tân Sở và tham quan Khu Di tích Quốc gia đặc biệt Trụ sở Chính phủ CMLT.',
      specialtyId: 'gift-di-san-tan-so',
      specialtyName: 'Bộ Quà Ngoại Giao VIP “Di Sản Tân Sở”',
      voucherSpotId: 'spot-khong-gian-tan-so'
    },
    {
      id: 'gio-doi-chua-lanh',
      code: 'G8 • Mở rộng 5G+',
      isExpanded: true,
      title: 'Gió Đồi & Hồ Nghĩa Hy',
      tagline: 'Nhịp sống chậm bên mặt gương Hồ Nghĩa Hy 60ha & tinh dầu Trường Sơn',
      mediaKey: 'destHoNghiaHy',
      summary: 'Không gian du lịch sinh thái – chữa lành giữa Hồ Nghĩa Hy 60ha phẳng lặng, Lèn đá Tân Lâm kỳ vĩ và hương tinh dầu tràm Trường Sơn.',
      story: 'Chỉ vài phút rời nút giao Cao tốc Bắc – Nam và Quốc lộ 9, Cam Lộ mở ra bức tranh thiên nhiên thanh bình với mặt hồ Nghĩa Hy rộng 60ha xanh biếc soi bóng đồi thông, những triền tiêu vùng Cùa trập trùng và dãy lèn đá vôi Tân Lâm kỳ vĩ. Giữa làn gió mát từ đại ngàn Trường Sơn, ngâm chân trong nước ấm pha tinh dầu tràm và lá tắm thảo dược HTX Trường Sơn là liệu pháp chữa lành tự nhiên tuyệt diệu.',
      experience: 'Ngắm hoàng hôn bên bờ Hồ Nghĩa Hy 60ha, đạp xe xuyên đồi tiêu vùng Cùa và thư giãn với liệu pháp lá tắm dược liệu Trường Sơn.',
      specialtyId: 'tinh-dau-la-tam-truong-son',
      specialtyName: 'Tinh Chất Lá Tắm & Tinh Dầu Tràm Trường Sơn (OCOP 3 Sao)',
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
      story: 'Tại thôn Bảng Đông (xã Cam Nghĩa – vùng Cùa, xã Cam Lộ), Cơ sở nông sản Anh Tú của chị Lê Thị Ánh Nga đã nâng tầm những mùa đậu đen xanh lòng, đậu đỏ, đậu xanh, đậu ngự, đậu quyên, mè sẻ trên đất đỏ bazan thành dòng Bột Ngũ Cốc 22 loại hạt trứ danh. Không hương liệu, không chất bảo quản, không pha độn: mỗi thức hạt được nhặt tay từng hạt lép, canh lửa rang riêng đúng độ chín vàng để giữ trọn vị “Ngon từ Chất” và chữ “Thật từ Tâm” hiếu thảo.',
      experience: 'Ghé thăm không gian Bảng Đông – Vùng Cùa, tận mắt xem mẻ đậu quê rang mộc dậy hương và thưởng thức ly Ngũ cốc Anh Tú 22 hạt pha ấm sánh mịn.',
      specialtyId: 'ngu-coc-anh-tu',
      specialtyName: 'Bột Ngũ Cốc Anh Tú Đặc Biệt 22 Loại Hạt (250.000đ)',
      voucherSpotId: 'spot-ngu-coc-anh-tu'
    },
    {
      id: 'giao-thuong-tieu-truong-an',
      code: 'G10 • Mở rộng 5G+',
      isExpanded: true,
      title: 'Giao Thương Tiểu Trường An',
      tagline: 'Chợ phiên Cam Lộ 5 thế kỷ trên bến dưới thuyền & Bảo tháp 38m',
      mediaKey: 'destChoPhien',
      summary: 'Thương cảng cổ hình thành từ thế kỷ XVI–XVII bên Bến Đuồi sông Hiếu (họp mùng 3, 8, 13, 18, 23, 28 Âm lịch), kết nối Chùa Cam Lộ & Đền Huyền Trân.',
      story: 'Từ thế kỷ XVI–XVII dưới thời các Chúa Nguyễn, Cam Lộ đã là trung tâm mậu dịch sầm uất bậc nhất Bắc Trung Bộ kéo dài từ Bến Đuồi ven sông Hiếu đến đình làng Cam Lộ — nơi thuyền buôn quy tụ mật ong, hồ tiêu, trầm hương, sản vật Trường Sơn giao thương cùng thương nhân Nhật Bản, Trung Hoa, phương Tây, được sử sách ca tụng là “Tiểu Trường An”. Suốt 500 năm qua, Chợ phiên Cam Lộ vẫn giữ nhịp họp 6 phiên mỗi tháng (mùng 3, 8, 13, 18, 23, 28 Âm lịch), bên cạnh tiếng chuông thanh tịnh từ Bảo tháp Giác Nhiên cao 38m của Chùa Cam Lộ.',
      experience: 'Trải nghiệm đi chợ phiên Cam Lộ đúng ngày mùng 3, 8, 13, 18, 23, 28 Âm lịch, thưởng thức quà quê và chiêm bái Bảo tháp Xá Lợi Phật cao nhất Việt Nam.',
      specialtyId: 'gift-hao-khi-duong-9',
      specialtyName: 'Bộ Quà OCOP “Hào Khí Đường 9” & Nông sản Chợ Phiên',
      voucherSpotId: 'spot-cho-phien-chua-cam-lo'
    }
  ];

  /* ---------------- 2. CẨM NANG 08 DANH THẮNG & ĐIỂM ĐẾN DU LỊCH CAM LỘ ---------------- */
  var DESTINATIONS = [
    {
      id: 'dest-1-cho-phien',
      category: 'heritage',
      badge: 'Thương cảng 500 năm • 6 phiên/tháng',
      title: 'Chợ Phiên Cam Lộ — “Tiểu Trường An” Bên Dòng Sông Hiếu',
      subtitle: 'Họp định kỳ ngày mùng 3, 8, 13, 18, 23, 28 Âm lịch hằng tháng',
      mediaKey: 'destChoPhien',
      summary: 'Hình thành từ thế kỷ XVI–XVII từ Bến Đuồi ven sông Hiếu, từng đón thương thuyền quốc tế và mang danh hiệu “Chợ Kháng chiến” kiên cường.',
      story: 'Được mệnh danh là “Tiểu Trường An” của xứ Đàng Trong từ thế kỷ XVI–XVII, Chợ phiên Cam Lộ nằm ở vị trí giao thoa huyết mạch giữa miền ngược Trường Sơn – Lào và miền xuôi cửa biển Cửa Việt. Cảnh trên bến dưới thuyền tấp nập sản vật rừng nguồn, trầu cau, hồ tiêu, chè vằng, bánh quê vẫn sống động qua 6 phiên chợ mỗi tháng (3, 8, 13, 18, 23, 28 Âm lịch). Đến chợ phiên từ tinh mơ, du khách sẽ bắt gặp trọn vẹn hồn cốt mộc mạc, hào sảng của người Quảng Trị.',
      experience: 'Đi chợ sớm từ 06:00–09:30 vào đúng ngày phiên Âm lịch, ăn bún Sòng nóng, mua chè vằng khô, nghệ đỏ, mật ong rừng và trò chuyện cùng các mẹ, các o buôn gánh bán bưng.',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Cho+Cam+Lo+Quang+Tri',
      specialtyId: 'gift-hao-khi-duong-9',
      specialtyName: 'Bộ Quà OCOP Hào Khí Đường 9',
      voucherSpotId: 'spot-cho-phien-chua-cam-lo'
    },
    {
      id: 'dest-2-tan-so',
      category: 'heritage',
      badge: 'Di tích Quốc gia • Năm 1885',
      title: 'Sơn Phòng Tân Sở & Đền Thờ Vua Hàm Nghi',
      subtitle: 'Kinh đô kháng chiến phát đi Chiếu Cần Vương chấn động non sông',
      mediaKey: 'g7GiaQuocTanSo',
      summary: 'Tòa thành quân sự gần 23ha giữa lòng đất đỏ vùng Cùa (Mai Đàn) với hệ thống hào sâu, lũy tre dày đặc bảo vệ Vua Hàm Nghi năm 1885.',
      story: 'Được Phụ chính đại thần Tôn Thất Thuyết bí mật cho xây dựng từ năm 1883 giữa thung lũng vùng Cùa hiểm yếu, Sơn phòng Tân Sở trở thành “kinh đô kháng chiến” ngay sau biến cố Kinh thành Huế thất thủ tháng 7/1885. Chính tại mảnh đất đỏ Mai Đàn này, ngày 13/7/1885, vị vua trẻ Hàm Nghi đã ban Chiếu Cần Vương kêu gọi sĩ phu và nhân dân cả nước đứng lên giữ nước. Ngày nay, Đền thờ Vua Hàm Nghi uy nghiêm giữa vùng Cùa là điểm về nguồn thiêng liêng của mọi thế hệ.',
      experience: 'Dâng hương tưởng niệm Vua Hàm Nghi và các bậc tiền nhân Cần Vương, tìm hiểu kiến trúc thành đất – lũy tre Việt Nam thế kỷ XIX.',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Di+tich+Thanh+Tan+So+Cam+Lo+Quang+Tri',
      specialtyId: 'gift-di-san-tan-so',
      specialtyName: 'Bộ Quà Ngoại Giao VIP “Di Sản Tân Sở”',
      voucherSpotId: 'spot-khong-gian-tan-so'
    },
    {
      id: 'dest-3-tru-so-cmlt',
      category: 'heritage',
      badge: 'Di tích Quốc gia đặc biệt • 1973–1975',
      title: 'Trụ Sở Chính Phủ Cách Mạng Lâm Thời CHMNVN',
      subtitle: '“Thủ phủ Ngoại giao” đón Chủ tịch Fidel Castro & hơn 40 đoàn đại sứ',
      mediaKey: 'heroValley',
      summary: 'Trung tâm đầu não ngoại giao quốc tế của vùng giải phóng miền Nam ngay tại trung tâm Cam Lộ sau Hiệp định Paris 1973.',
      story: 'Tháng 6/1973, Chính phủ Cách mạng lâm thời Cộng hòa miền Nam Việt Nam chính thức đặt trụ sở làm việc tại Cam Lộ. Chỉ trong thời gian ngắn xây dựng thần tốc, khu di tích với Nhà làm việc Chính phủ, Nhà tiếp khách quốc tế và khu lưu trú các đoàn ngoại giao đã đón tiếp hơn 40 đại sứ các quốc gia trên thế giới đến trình quốc thư, đặc biệt là chuyến thăm lịch sử của Lãnh tụ Cuba Fidel Castro tháng 9/1973 — biểu tượng bất diệt của khát vọng hòa bình và độc lập dân tộc.',
      experience: 'Tham quan phòng họp Hội đồng Chính phủ, nhà trưng bày kỷ vật ngoại giao 1973–1975 và chụp ảnh lưu niệm dưới hàng cây xanh lịch sử.',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Tru+so+Chinh+phu+Cach+mang+lam+thoi+Cam+Lo+Quang+Tri',
      specialtyId: 'cao-ca-gai-leo-an-xuan-5sao',
      specialtyName: 'Cao Cà Gai Leo Hòa Tan An Xuân (OCOP 5 Sao)',
      voucherSpotId: 'spot-combo-toan-tuyen'
    },
    {
      id: 'dest-4-chua-cam-lo',
      category: 'spiritual',
      badge: 'Kỷ lục Việt Nam • Bảo tháp 38m',
      title: 'Chùa Cam Lộ & Bảo Tháp Giác Nhiên Tôn Trí Xá Lợi Phật',
      subtitle: 'Bảo tháp thờ Phật và tôn trí Ngọc Xá Lợi Phật cao nhất Việt Nam',
      mediaKey: 'destChuaCamLo',
      summary: 'Ngôi danh lam gần 90 năm tuổi soi bóng bên dòng sông Hiếu với kiến trúc Bảo tháp Giác Nhiên cao 38m uy nghiêm, thanh tịnh.',
      story: 'Tọa lạc bên bờ sông Hiếu hiền hòa, Chùa Cam Lộ là chốn tâm linh an yên bậc nhất Quảng Trị được khai sơn từ gần một thế kỷ trước. Điểm nhấn kiến trúc kỳ vĩ của chùa là Bảo tháp Giác Nhiên cao 38m chạm khắc tinh xảo, được Tổ chức Kỷ lục Việt Nam xác lập kỷ lục “Bảo tháp thờ Phật và tôn trí Ngọc xá lợi Phật cao nhất Việt Nam”. Tiếng chuông chùa ngân vang mỗi chiều hòa cùng gió sông Hiếu mang lại sự tĩnh tại sâu lắng cho du khách thập phương.',
      experience: 'Chiêm bái Ngọc Xá Lợi Phật tại Bảo tháp Giác Nhiên, tản bộ trong khuôn viên thiền môn thanh tịnh và ngắm toàn cảnh sông Hiếu từ trên cao.',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Chua+Cam+Lo+Quang+Tri',
      specialtyId: 'tra-can-tay-tia-to-an-xuan',
      specialtyName: 'Trà Thảo Mộc Thanh Lọc An Xuân (OCOP 4 Sao)',
      voucherSpotId: 'spot-cho-phien-chua-cam-lo'
    },
    {
      id: 'dest-5-huyen-tran-kim-dau',
      category: 'spiritual',
      badge: 'Thế kỷ XIV • Giao thoa Việt – Chăm',
      title: 'Đền Thờ Huyền Trân Công Chúa & Phế Tích Tháp Chàm Kim Đâu',
      subtitle: 'Tri ân bậc công chúa mở cõi Châu Ô – Lý & di vật Bò thần Nandin cổ',
      mediaKey: 'g3GaiCua',
      summary: 'Quần thể tâm linh – khảo cổ tại làng Kim Đâu (Cam An) ghi dấu cuộc hôn nhân lịch sử mở mang bờ cõi Đại Việt từ năm 1306.',
      story: 'Tại làng cổ Kim Đâu, ngôi đền thờ Công chúa Huyền Trân — ái nữ Phật hoàng Trần Nhân Tông, người đã gác lại tình riêng về làm dâu xứ Chiêm Thành năm 1306 để đem về hai châu Ô, Lý (vùng Thuận Hóa – Quảng Trị, Huế ngày nay) — luôn nghi ngút khói hương tri ân của bao thế hệ cư dân. Ngay kề bên là phế tích Tháp Chàm Kim Đâu ngàn năm tuổi, nơi các nhà khảo cổ đã phát hiện bức tượng Bò thần Nandin tạc liền khối bằng sa thạch tuyệt mỹ.',
      experience: 'Dâng hương tưởng niệm Công chúa mở cõi Huyền Trân, tìm hiểu tầng văn hóa giao thoa Việt – Chăm và cánh đồng lúa sạch Cam An.',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Den+tho+Huyen+Tran+Cong+Chua+Kim+Dau+Cam+An+Cam+Lo',
      specialtyId: 'gao-sach-cam-an',
      specialtyName: 'Gạo Sạch Hữu Cơ Cam An (OCOP 3 Sao)',
      voucherSpotId: 'spot-combo-toan-tuyen'
    },
    {
      id: 'dest-6-tan-lam-hang-doi',
      category: 'spiritual',
      badge: 'Di chỉ Tiền sử • Địa chất Karst QL9',
      title: 'Lèn Đá Tân Lâm – Hang Dơi & Núi Đầu Mầu Đường 9',
      subtitle: 'Dấu tích cư trú người nguyên thủy hàng vạn năm trên cửa ngõ phía Tây',
      mediaKey: 'destHoNghiaHy',
      summary: 'Hệ thống lèn đá vôi dựng đứng kỳ vĩ dọc Quốc lộ 9 với Hang Dơi ở độ cao 70m, lưu giữ công cụ di chỉ khảo cổ thời tiền sử.',
      story: 'Nằm bên trục Quốc lộ 9 hướng lên đại ngàn Trường Sơn, cụm Lèn đá Tân Lâm và Núi Đầu Mầu sừng sững như bức bình phong đá vôi nhiệt đới kỳ vĩ. Tại Lèn 4, cửa Hang Dơi mở ra ở độ cao 70m so với mặt đất với lòng hang rộng, sâu và thoáng mát — nơi giới khảo cổ học đã tìm thấy nhiều di vật chứng minh người nguyên thủy từng sinh sống từ hàng vạn năm trước. Khu vực Đầu Mầu – Tân Lâm cũng là tọa độ lịch sử hào hùng trong các chiến dịch Đường 9.',
      experience: 'Chiêm ngưỡng cảnh quan núi đá vôi karst Tân Lâm – Đầu Mầu trên cung đường Đông – Tây và nghe thuyết minh khảo cổ học – lịch sử Đường 9.',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Tan+Lam+Cam+Thanh+Cam+Lo+Quang+Tri',
      specialtyId: 'tinh-dau-la-tam-truong-son',
      specialtyName: 'Tinh Dầu Tràm & Lá Tắm HTX Dược Liệu Trường Sơn',
      voucherSpotId: 'spot-combo-toan-tuyen'
    },
    {
      id: 'dest-7-ho-nghia-hy-gieng-co',
      category: 'eco',
      badge: 'Sinh thái 60ha • Giếng đá ong cổ',
      title: 'Hồ Sinh Thái Nghĩa Hy (60ha) & Giếng Cổ Đá Ong Mai Lộc',
      subtitle: '“Lá phổi ngọc bích” soi bóng đồi thông và mạch nước đáy gỗ trai trăm năm',
      mediaKey: 'g1GiengCua',
      summary: 'Hồ nước ngọt 60ha phẳng lặng giữa triền đồi xanh mát kết nối cùng hệ thống Giếng Cây Thị, Giếng Cây Bàng cổ kính vùng Cùa.',
      story: 'Nếu Giếng cổ Mai Lộc (xếp đá ong tự nhiên, đáy lót gỗ trai quý) là mạch sống ngầm nuôi dưỡng tâm hồn làng cổ vùng Cùa suốt hàng trăm năm, thì Hồ Nghĩa Hy rộng 60ha lại như tấm gương ngọc bích khổng lồ ôm trọn bóng mây và rừng thông xanh mát của Cam Lộ. Vào buổi bình minh sương giăng mặt nước hay chiều hoàng hôn nhuộm vàng đồi tiêu, đây là tọa độ dã ngoại, đạp xe và hít thở khí trời trong lành bậc nhất khu vực.',
      experience: 'Đạp xe ven hồ Nghĩa Hy đón hoàng hôn, ghé làng cổ Mai Lộc vốc gàu nước giếng đá ong mát lạnh và thưởng thức gà Cùa nhà vườn.',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Ho+Nghia+Hy+Cam+Lo+Quang+Tri',
      specialtyId: 'tieu-cua-4sao',
      specialtyName: 'Hồ Tiêu Cùa OCOP 4 Sao & Muối Tiêu Lá Chanh',
      voucherSpotId: 'spot-vuon-tieu-gieng-co'
    },
    {
      id: 'dest-8-lang-nghe-dinh-son-cam-thach',
      category: 'eco',
      badge: 'Làng nghề 600 năm & Thủ phủ OCOP',
      title: 'Làng Bún Sòng Cẩm Thạch, Làng Cao Định Sơn & Ngũ Cốc Bảng Đông',
      subtitle: 'Hành trình chạm tay vào ngọn lửa nghề truyền thống và nông nghiệp xanh',
      mediaKey: 'g6GiotCaoDinhSon',
      summary: 'Kết nối 3 tọa độ nghề trứ danh: Làng bún Cẩm Thạch từ thế kỷ XIV, Làng nghề nấu cao dược liệu Định Sơn và xưởng Ngũ cốc 22 hạt Bảng Đông.',
      story: 'Sức sống mãnh liệt của Cam Lộ nằm ở những làng nghề không ngừng đổi mới trên nền di sản cha ông. Tại làng Cẩm Thạch, nghề làm Bún Sòng truyền từ thế kỷ XIV vẫn đỏ lửa mỗi bình minh cho ra sợi bún trắng ngần, dai thơm vị gạo quê. Tiến lên Định Sơn và Bảng Đông, hương thơm thảo mộc của chè vằng, cà gai leo cô đặc chân không quyện cùng mùi thơm bùi của 22 thức hạt ngũ cốc Anh Tú rang mộc tạo nên bức tranh du lịch nông nghiệp trải nghiệm đầy cuốn hút.',
      experience: 'Thưởng thức quà sáng Bún Sòng chính gốc, tham quan xưởng cô cao dược liệu Định Sơn và uống ly ngũ cốc 22 hạt nóng hổi tại thôn Bảng Đông.',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Lang+nghe+cao+duoc+lieu+Dinh+Son+Cam+Lo+Quang+Tri',
      specialtyId: 'ngu-coc-anh-tu',
      specialtyName: 'Bột Ngũ Cốc Anh Tú 22 Hạt & Cao Chè Vằng Định Sơn',
      voucherSpotId: 'spot-ngu-coc-anh-tu'
    }
  ];

  /* ---------------- 3. HAI TUYẾN HÀNH TRÌNH DU LỊCH & BẢN ĐỒ SỐ ---------------- */
  var ITINERARY_STOPS = [
    // TUYẾN A (core): 1 NGÀY TINH HOA DI SẢN & 5G+ VÙNG CÙA
    {
      id: 'stop-1',
      route: 'core',
      session: 'sang',
      sessionLabel: 'Tuyến 1 Ngày • Buổi Sáng (Cửa Ngõ)',
      time: '08:00 – 09:20',
      title: 'Di tích Quốc gia đặc biệt Trụ sở Chính phủ CMLT CHMNVN',
      desc: 'Khởi hành ngay giao điểm Quốc lộ 9 – Cao tốc Bắc Nam. Tham quan “Thủ phủ Ngoại giao” 1973–1975, nơi đón Chủ tịch Fidel Castro và hơn 40 đại sứ quốc tế.',
      mapX: 556,
      mapY: 122,
      shortMapLabel: '1. Trụ sở CP CMLT',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Tru+so+Chinh+phu+Cach+mang+lam+thoi+Cam+Lo+Quang+Tri',
      voucherSpotId: 'spot-combo-toan-tuyen'
    },
    {
      id: 'stop-2',
      route: 'core',
      session: 'sang',
      sessionLabel: 'Tuyến 1 Ngày • Buổi Sáng (Kinh Đô Kháng Chiến)',
      time: '09:35 – 11:05',
      title: 'Sơn Phòng Tân Sở & Đền Thờ Vua Hàm Nghi',
      desc: 'Tiến vào thung lũng đất đỏ vùng Cùa, dâng hương tại Đền thờ Vua Hàm Nghi, tìm hiểu hệ thống hào lũy tre Tân Sở và bối cảnh ra đời Chiếu Cần Vương (13/7/1885).',
      mapX: 248,
      mapY: 215,
      shortMapLabel: '2. Thành Tân Sở',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Di+tich+Thanh+Tan+So+Cam+Chinh+Cam+Lo+Quang+Tri',
      voucherSpotId: 'spot-khong-gian-tan-so'
    },
    {
      id: 'stop-3',
      route: 'core',
      session: 'trua',
      sessionLabel: 'Tuyến 1 Ngày • Buổi Trưa (Mạch Nguồn Cổ)',
      time: '11:15 – 12:00',
      title: 'Giếng Cổ Đá Ong Mai Lộc (Giếng Cùa Đáy Gỗ Trai)',
      desc: 'Dừng chân bên Giếng Cây Thị – Giếng Cây Bàng xếp bằng đá ong tự nhiên đáy lót gỗ trai trăm năm, trải nghiệm mạch nước ngọt lành nuôi dưỡng bao thế hệ.',
      mapX: 126,
      mapY: 274,
      shortMapLabel: '3. Giếng Cổ Cùa',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Gieng+co+vung+Cua+Cam+Chinh+Cam+Lo+Quang+Tri',
      voucherSpotId: 'spot-vuon-tieu-gieng-co'
    },
    {
      id: 'stop-4',
      route: 'core',
      session: 'trua',
      sessionLabel: 'Tuyến 1 Ngày • Buổi Trưa (Mỹ Vị 5G)',
      time: '12:10 – 13:50',
      title: 'Mâm Cơm Di Sản: Gà Cùa Tiến Vua – Gạo Cùa – Muối Tiêu',
      desc: 'Nghỉ trưa nhà vườn sinh thái, thưởng thức Gà Cùa nướng than hoa chấm muối tiêu Cùa lá chanh, cơm Gạo Cùa nấu nước giếng cổ, rau vườn xào dầu lạc Super Green.',
      mapX: 256,
      mapY: 322,
      shortMapLabel: '4. Ẩm thực Gà Cùa',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Am+thuc+Ga+Cua+Cam+Nghia+Cam+Lo+Quang+Tri',
      voucherSpotId: 'spot-am-thuc-ga-cua'
    },
    {
      id: 'stop-5',
      route: 'core',
      session: 'chieu',
      sessionLabel: 'Tuyến 1 Ngày • Buổi Chiều (Thủ Phủ Dược Liệu)',
      time: '14:05 – 15:30',
      title: 'Làng Nghề Cao Định Sơn, Dược Liệu An Xuân 5 Sao & Ngũ Cốc Bảng Đông',
      desc: 'Khám phá quy trình cô cao chân không Định Sơn – An Xuân (OCOP 4–5 sao) và ghé thôn Bảng Đông thưởng thức ly Ngũ cốc Anh Tú 22 hạt “Ngon từ Chất, Thật từ Tâm”.',
      mapX: 432,
      mapY: 196,
      shortMapLabel: '5. Định Sơn-Bảng Đông',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Lang+nghe+cao+duoc+lieu+Dinh+Son+Cam+Nghia+Cam+Lo+Quang+Tri',
      voucherSpotId: 'spot-lang-nghe-dinh-son'
    },
    {
      id: 'stop-6',
      route: 'core',
      session: 'chieu',
      sessionLabel: 'Tuyến 1 Ngày • Buổi Chiều (Đồi Tiêu & Quà OCOP)',
      time: '15:40 – 17:15',
      title: 'Vườn Hồ Tiêu Cùa OCOP 4 Sao & Showroom Quà Biếu Cửa Ngõ QL9',
      desc: 'Check-in đồi tiêu xanh mướt đón gió Trường Sơn, chọn 03 Bộ Quà OCOP chính gốc trước khi kết nối thuận tiện ra lại Cao tốc Bắc Nam / Quốc lộ 9.',
      mapX: 396,
      mapY: 286,
      shortMapLabel: '6. Đồi Tiêu OCOP',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Ho+tieu+Cua+Cam+Nghia+Cam+Lo+Quang+Tri',
      voucherSpotId: 'spot-vuon-tieu-gieng-co'
    },

    // TUYẾN B (extended): KHÁM PHÁ MỞ RỘNG TIỂU TRƯỜNG AN – TÂM LINH – HỒ SINH THÁI
    {
      id: 'ext-1',
      route: 'extended',
      session: 'sang',
      sessionLabel: 'Tuyến Mở Rộng • Tinh Mơ (Thương Cảng Cổ)',
      time: '06:30 – 08:15',
      title: 'Chợ Phiên Cam Lộ “Tiểu Trường An” & Quà Sáng Bún Sòng Cẩm Thạch',
      desc: 'Hòa mình vào không khí chợ quê 500 năm tuổi bên Bến Đuồi sông Hiếu (đặc biệt đúng các ngày 3, 8, 13, 18, 23, 28 Âm lịch) và thưởng thức tô Bún Sòng làng nghề 600 năm.',
      mapX: 540,
      mapY: 96,
      shortMapLabel: '1. Chợ Tiểu Trường An',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Cho+Cam+Lo+Quang+Tri',
      voucherSpotId: 'spot-cho-phien-chua-cam-lo'
    },
    {
      id: 'ext-2',
      route: 'extended',
      session: 'sang',
      sessionLabel: 'Tuyến Mở Rộng • Buổi Sáng (Kỷ Lục Tâm Linh)',
      time: '08:30 – 09:50',
      title: 'Chùa Cam Lộ & Bảo Tháp Giác Nhiên Cao 38m (Kỷ Lục Việt Nam)',
      desc: 'Chiêm bái ngôi bảo tháp thờ Phật và tôn trí Ngọc Xá Lợi Phật cao nhất Việt Nam soi bóng bên sông Hiếu thanh bình.',
      mapX: 468,
      mapY: 84,
      shortMapLabel: '2. Bảo tháp 38m',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Chua+Cam+Lo+Quang+Tri',
      voucherSpotId: 'spot-cho-phien-chua-cam-lo'
    },
    {
      id: 'ext-3',
      route: 'extended',
      session: 'sang',
      sessionLabel: 'Tuyến Mở Rộng • Cuối Sáng (Cội Nguồn Mở Cõi)',
      time: '10:05 – 11:20',
      title: 'Đền Thờ Huyền Trân Công Chúa & Phế Tích Tháp Chàm Kim Đâu',
      desc: 'Về làng cổ Kim Đâu (Cam An) tri ân Công chúa mở cõi Châu Ô – Lý thế kỷ XIV và tìm hiểu dấu tích giao thoa văn hóa Việt – Chăm ngàn năm.',
      mapX: 575,
      mapY: 185,
      shortMapLabel: '3. Đền Huyền Trân',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Kim+Dau+Cam+An+Cam+Lo+Quang+Tri',
      voucherSpotId: 'spot-combo-toan-tuyen'
    },
    {
      id: 'ext-4',
      route: 'extended',
      session: 'trua',
      sessionLabel: 'Tuyến Mở Rộng • Buổi Trưa (Ẩm Thực Sinh Thái)',
      time: '11:45 – 13:45',
      title: 'Nghỉ Trưa Nhà Vườn Vùng Cùa & Thưởng Trà Hữu Cơ An Xuân 5 Sao',
      desc: 'Dùng mâm cơm Gà Cùa, rau đồi sạch, cơm gạo Cam An và tráng miệng bằng tách trà cần tây – tía tô hữu cơ hoặc cao cà gai leo hòa tan thanh mát.',
      mapX: 288,
      mapY: 292,
      shortMapLabel: '4. Nhà vườn Vùng Cùa',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Cam+Chinh+Cam+Lo+Quang+Tri',
      voucherSpotId: 'spot-am-thuc-ga-cua'
    },
    {
      id: 'ext-5',
      route: 'extended',
      session: 'chieu',
      sessionLabel: 'Tuyến Mở Rộng • Đầu Chiều (Kỳ Quan Địa Chất)',
      time: '14:10 – 15:30',
      title: 'Lèn Đá Tân Lâm – Hang Dơi (Cao 70m) & Dấu Ấn Đường 9 Đầu Mầu',
      desc: 'Khám phá bức tường lèn đá vôi karst hùng vĩ trên Quốc lộ 9, tìm hiểu di chỉ người tiền sử Hang Dơi và huyền thoại tuyến lửa Đường 9.',
      mapX: 98,
      mapY: 132,
      shortMapLabel: '5. Lèn đá Tân Lâm',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Tan+Lam+Cam+Thanh+Cam+Lo+Quang+Tri',
      voucherSpotId: 'spot-combo-toan-tuyen'
    },
    {
      id: 'ext-6',
      route: 'extended',
      session: 'chieu',
      sessionLabel: 'Tuyến Mở Rộng • Hoàng Hôn (Chữa Lành Bên Hồ)',
      time: '15:45 – 17:30',
      title: 'Ngắm Hoàng Hôn Hồ Nghĩa Hy (60ha) & Trải Nghiệm Tinh Dầu Trường Sơn',
      desc: 'Thư giãn bên mặt hồ nước ngọt rộng 60ha phẳng lặng soi bóng rừng thông, trải nghiệm tinh dầu tràm – lá tắm thảo dược Trường Sơn và chọn quà OCOP mang về.',
      mapX: 350,
      mapY: 242,
      shortMapLabel: '6. Hồ Nghĩa Hy 60ha',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Ho+Nghia+Hy+Cam+Lo+Quang+Tri',
      voucherSpotId: 'spot-ngu-coc-anh-tu'
    }
  ];

  /* ---------------- 4. TRẠM E-VOUCHER 3 KHÔNG ---------------- */
  var VOUCHER_SPOTS = [
    {
      id: 'spot-combo-toan-tuyen',
      name: 'Toàn tuyến Du lịch Cam Lộ – Tiểu Trường An – Vùng Cùa (Đa điểm)',
      perk: 'Tặng 01 phần Trà thảo mộc Định Sơn / An Xuân chào mừng + Giảm 5% toàn bộ điểm liên kết HTX'
    },
    {
      id: 'spot-am-thuc-ga-cua',
      name: 'Không gian Ẩm thực Sinh thái Gà Cùa – Gạo Cùa – Bún Sòng',
      perk: 'Tặng bình nước Chè vằng tươi mát lành + Giảm 5% mâm cơm Gà Cùa đặc sản'
    },
    {
      id: 'spot-lang-nghe-dinh-son',
      name: 'Tổ hợp Làng nghề Cao Định Sơn & Dược liệu Hữu cơ An Xuân (OCOP 4–5 Sao)',
      perk: 'Thưởng thức trà cao dược liệu GACP-WHO miễn phí + Giảm 5% khi mua Cao dược liệu tại xưởng'
    },
    {
      id: 'spot-ngu-coc-anh-tu',
      name: 'Cơ sở Nông sản & Bột Ngũ Cốc Anh Tú (Thôn Bảng Đông – Vùng Cùa)',
      perk: 'Mời thưởng thức 01 ly Ngũ cốc 22 hạt pha ấm miễn phí + Giảm 5% khi mua quà tại xưởng'
    },
    {
      id: 'spot-vuon-tieu-gieng-co',
      name: 'Tổ hợp Vườn Hồ tiêu Cùa OCOP 4 Sao, Giếng cổ Mai Lộc & Hồ Nghĩa Hy',
      perk: 'Tặng gói thử Muối tiêu Cùa rang cối đá + Giảm 5% nông sản vườn đồi'
    },
    {
      id: 'spot-cho-phien-chua-cam-lo',
      name: 'Tuyến Chợ phiên Cam Lộ “Tiểu Trường An” & Chùa Cam Lộ (Bảo tháp 38m)',
      perk: 'Tặng cẩm nang lịch phiên chợ Âm lịch + Giảm 5% tại quầy trưng bày OCOP trung tâm'
    },
    {
      id: 'spot-khong-gian-tan-so',
      name: 'Trạm Trà Di sản & Quà tặng OCOP Thành Tân Sở – Đường 9',
      perk: 'Tặng thiệp kể chuyện 10G Di sản Cam Lộ + Giảm 5% Bộ quà OCOP lẻ tại quầy'
    }
  ];

  /* ---------------- 5. HỆ SINH THÁI 16 SẢN PHẨM & BỘ QUÀ OCOP CHÍNH GỐC CAM LỘ ---------------- */
  var PRODUCTS = [
    {
      id: 'gift-hao-khi-duong-9',
      category: 'gift',
      ocopStars: 4,
      isGiftSet: true,
      isVip: false,
      badge: 'Bộ Quà Hội Nghị • Bán chạy',
      producer: 'HTX Du lịch và Trải nghiệm Cam Lộ tuyển chọn',
      title: 'Bộ\u00A0Quà OCOP “Hào\u00A0Khí Đường\u00A09”',
      retailPrice: 350000,
      wholesalePrice: 320000,
      wholesaleMinQty: 30,
      wholesaleLabel: 'Giá sỉ B2G / Đoàn thể (≥ 30 bộ): 320.000đ/bộ',
      mediaKey: 'giftHaoKhiDuong9',
      items: [
        '01 Hộp Cao Chè Vằng Định Sơn OCOP 4 Sao (thanh nhiệt, mát gan)',
        '01 Hũ Hồ Tiêu Đen Cùa OCOP 4 Sao hạt chắc giàu tinh dầu (100g)',
        '01 Hũ Muối Tiêu Cùa Lá Chanh rang cối đá thủ công (120g)',
        'Hộp quà mỹ thuật trang trọng & Thiệp song ngữ kể chuyện Đường 9 – Cam Lộ'
      ],
      story: 'Lấy cảm hứng từ trục Quốc lộ 9 huyền thoại đi qua cửa ngõ Cam Lộ, bộ quà “Hào Khí Đường 9” gói trọn 3 hương vị mộc mạc mà sâu nặng nghĩa tình đất lửa: vị đắng dịu ngọt hậu của Cao chè vằng Định Sơn và vị cay nồng ấm áp của Hồ tiêu Cùa đất đỏ bazan. Đây là lựa chọn hàng đầu cho các đoàn đại biểu về nguồn, hội nghị cơ quan với mức ngân sách hợp lý và đầy đủ hóa đơn chứng từ.'
    },
    {
      id: 'gift-tinh-hoa-dat-cua',
      category: 'gift',
      ocopStars: 4,
      isGiftSet: true,
      isVip: false,
      badge: 'Bộ Quà Doanh Nghiệp • OCOP 4 Sao',
      producer: 'Liên kết Làng nghề Định Sơn – HTX Hồ tiêu Cùa – Từ Phong',
      title: 'Bộ\u00A0Quà OCOP “Tinh\u00A0Hoa Đất\u00A0Cùa”',
      retailPrice: 650000,
      wholesalePrice: 600000,
      wholesaleMinQty: 20,
      wholesaleLabel: 'Giá sỉ B2G / B2B (≥ 20 bộ): 600.000đ/bộ',
      mediaKey: 'giftTinhHoaDatCua',
      items: [
        '01 Hộp Cao Cà Gai Leo Định Sơn cô đặc chân không OCOP 4 Sao',
        '01 Hộp Trà Cần Tây / Tía Tô Hữu Cơ An Xuân hoặc Cao Chè Vằng 4 Sao',
        '01 Hũ thủy tinh Hồ Tiêu Cùa OCOP 4 Sao thượng hạng (150g)',
        '01 Chai Dầu Lạc Nguyên Chất Super Green OCOP 4 Sao (350ml)',
        'Hộp cứng sắc xanh rừng sâu ép kim sang trọng & túi xách đồng bộ'
      ],
      story: '“Tinh Hoa Đất Cùa” là cuộc hội ngộ của 4 sản vật đạt chuẩn OCOP 4 Sao tiêu biểu bậc nhất trên thềm đất đỏ bazan Cam Lộ. Mỗi món quà trong hộp đều mang tính ứng dụng thiết thực cho sức khỏe hằng ngày của gia đình người nhận — từ bảo vệ lá gan, thanh lọc cơ thể đến chăm chút căn bếp lành sạch.'
    },
    {
      id: 'gift-di-san-tan-so',
      category: 'gift',
      ocopStars: 5,
      isGiftSet: true,
      isVip: true,
      badge: 'Quà Ngoại Giao VIP • Hội Tụ 5 Sao',
      producer: 'Tuyển phẩm Quốc gia An Xuân 5★ • Anh Tú • Định Sơn • HTX Tiêu Cùa',
      title: 'Bộ\u00A0Quà Thượng\u00A0Phẩm “Di\u00A0Sản Tân\u00A0Sở”',
      retailPrice: 1250000,
      wholesalePrice: 1150000,
      wholesaleMinQty: 10,
      wholesaleLabel: 'Giá sỉ Ngoại giao VIP (≥ 10 bộ): 1.150.000đ/bộ',
      mediaKey: 'giftDiSanTanSo',
      items: [
        '01 Hộp Cao Cà Gai Leo Hòa Tan An Xuân — Chuẩn OCOP 5 Sao Quốc Gia',
        '01 Hộp Bột Ngũ Cốc Anh Tú 22 Loại Hạt Bảng Đông (“Ngon từ Chất, Thật từ Tâm”)',
        '01 Hũ Cao An Xoa hoặc Cao Đinh Lăng Định Sơn bồi bổ khí huyết',
        '01 Hũ Tiêu Sọ Cùa OCOP 4 Sao tuyển chọn & 01 Chai Dầu Mè Super Green 4 Sao',
        'Ấn phẩm kể chuyện Sơn phòng Tân Sở – Vua Hàm Nghi & Thủ phủ Ngoại giao 1973'
      ],
      story: 'Mang tên kinh đô kháng chiến Sơn phòng Tân Sở (1885), bộ quà thượng phẩm VIP quy tụ những “viên ngọc quý” nhất của kinh tế nông nghiệp Cam Lộ: sản phẩm OCOP 5 Sao Quốc gia xuất khẩu Mỹ của An Xuân, Bột ngũ cốc 22 hạt Anh Tú rang mộc từ tâm, Tiêu sọ Cùa 4 sao và Cao dược liệu quý Định Sơn. Xứng tầm món quà ngoại giao trang trọng biếu tặng lãnh đạo, đối tác quốc tế và bậc sinh thành.'
    },
    {
      id: 'cao-ca-gai-leo-an-xuan-5sao',
      category: 'herbal',
      ocopStars: 5,
      isGiftSet: false,
      isVip: true,
      badge: '★★★★★ OCOP 5 Sao • Xuất khẩu Mỹ',
      producer: 'Công ty TNHH Dược liệu Hữu cơ An Xuân (Cam Lộ, Quảng Trị)',
      title: 'Cao\u00A0Cà\u00A0Gai\u00A0Leo Hòa\u00A0Tan An\u00A0Xuân — OCOP 5\u00A0Sao Quốc\u00A0Gia',
      retailPrice: 295000,
      wholesalePrice: 265000,
      wholesaleMinQty: 15,
      wholesaleLabel: 'Sỉ B2G / Đại lý ≥ 15 hộp: 265.000đ',
      mediaKey: 'ocopAnXuan5Sao',
      items: [
        'Sản phẩm OCOP 5 Sao cấp Quốc gia đầu tiên của tỉnh Quảng Trị, xuất khẩu chính ngạch sang Hoa Kỳ',
        'Vùng nguyên liệu canh tác hữu cơ chuẩn GACP-WHO tại Cam Lộ; dạng bột cốm hòa tan tiện lợi giúp giải độc gan, hạ men gan, bảo vệ tế bào gan'
      ],
      story: 'Trên những gò đồi nắng gió khắc nghiệt của Cam Lộ, cây cà gai leo lại tích tụ hàm lượng hoạt chất Glycoalkaloid bảo vệ gan cao vượt trội. Bằng khát vọng đưa dược liệu đất lửa bước ra thế giới, Dược liệu Hữu cơ An Xuân đã chuẩn hóa vùng trồng tuần hoàn đạt chuẩn GACP-WHO và đầu tư công nghệ chiết xuất – sấy phun bột hòa tan hiện đại. Kết quả là tấm “hộ chiếu vàng” OCOP 5 Sao Cấp Quốc Gia đầu tiên của Quảng Trị cùng những lô hàng xuất khẩu chính ngạch sang thị trường Mỹ khó tính.'
    },
    {
      id: 'ngu-coc-anh-tu',
      category: 'spice',
      ocopStars: 4,
      isGiftSet: false,
      isVip: true,
      badge: 'Ngon từ Chất • Thật từ Tâm',
      producer: 'Cơ sở sản xuất nông sản Anh Tú (Nghệ nhân Lê Thị Ánh Nga — Thôn Bảng Đông, Vùng Cùa)',
      title: 'Bột\u00A0Ngũ\u00A0Cốc Anh\u00A0Tú Đặc\u00A0Biệt 22\u00A0Loại\u00A0Hạt (500g)',
      retailPrice: 250000,
      wholesalePrice: 225000,
      wholesaleMinQty: 15,
      wholesaleLabel: 'Sỉ HTX / B2G ≥ 15 hộp: 225.000đ',
      mediaKey: 'ocopNguCocAnhTu',
      items: [
        'Phối trộn 22+ thức hạt vàng: Đậu đen xanh lòng, đậu đỏ, đậu xanh, đậu ngự, đậu quyên, mè sẻ Bảng Đông – Vùng Cùa cùng hạt sen, óc chó, mắc ca, hạnh nhân, yến mạch, hạt chia',
        'Đãi rửa sạch, phơi nắng già, rang mộc tách mẻ đúng độ lửa, 0% hương liệu & bảo quản — bồi bổ người cao tuổi, lợi sữa mẹ sau sinh, tốt cho người tiểu đường & ăn chay'
      ],
      story: 'Khởi nguồn từ căn bếp đỏ lửa tại thôn Bảng Đông (xã Cam Nghĩa – vùng Cùa) của chị Lê Thị Ánh Nga với mong ước làm ra ly sữa hạt thật sạch cho cha mẹ già và con trẻ, Bột Ngũ Cốc Anh Tú gói trọn triết lý “Ngon từ Chất – Thật từ Tâm”. Từng loại đậu quê trồng trên đất đỏ bazan được bà con thu hoạch khi chín già, nhặt tay từng hạt lép và rang tách mẻ riêng biệt để hạt nhỏ không cháy, hạt lớn chín thấu tận tâm, tạo nên hương thơm bùi quyến rũ tự nhiên ngay khi vừa chạm nước ấm.'
    },
    {
      id: 'tieu-cua-4sao',
      category: 'spice',
      ocopStars: 4,
      isGiftSet: false,
      isVip: false,
      badge: '★★★★ OCOP 4 Sao • Chỉ dẫn Vùng Cùa',
      producer: 'Hợp tác xã Hồ tiêu Cùa (Cam Chính – Cam Nghĩa, Cam Lộ)',
      title: 'Hồ\u00A0Tiêu Cùa OCOP 4\u00A0Sao Hạt\u00A0Chắc Thượng\u00A0Hạng (150g)',
      retailPrice: 120000,
      wholesalePrice: 105000,
      wholesaleMinQty: 20,
      wholesaleLabel: 'Sỉ ≥ 20 hũ: 105.000đ',
      mediaKey: 'ocopTieuCua',
      items: [
        'Trồng hữu cơ sinh học trên thềm đất đỏ bazan cổ vùng Cùa, thu hái khi chùm tiêu chín đỏ tự nhiên trên cây',
        'Hạt nhỏ nhưng đặc ruột, hàm lượng tinh dầu Piperine cao bậc nhất, vị cay sâu đằm thắm và hương thơm nồng nàn'
      ],
      story: 'Hơn một thế kỷ bén rễ trên thung lũng đất đỏ bazan vùng Cùa, cây hồ tiêu nơi đây đón nắng gió Lào ban ngày và sương núi Trường Sơn ban đêm nên kết tinh hạt tiêu nhỏ săn chắc, nặng tay khác hẳn tiêu vùng khác. Chỉ cần xoay nhẹ cối tiêu Cùa lên bát cháo nóng hay đĩa gà nướng, làn hương cay nồng thanh quý lập tức lan tỏa đánh thức mọi giác quan — xứng danh đặc sản OCOP 4 Sao niềm tự hào của người Cam Lộ.'
    },
    {
      id: 'cao-che-vang',
      category: 'herbal',
      ocopStars: 4,
      isGiftSet: false,
      isVip: false,
      badge: '★★★★ OCOP 4 Sao • Làng nghề Định Sơn',
      producer: 'Công ty TNHH Cao dược liệu Định Sơn Mai Thị Thủy & Làng nghề Định Sơn',
      title: 'Cao\u00A0Chè\u00A0Vằng Định\u00A0Sơn Cô\u00A0Đặc OCOP 4\u00A0Sao (Hộp 25 miếng)',
      retailPrice: 95000,
      wholesalePrice: 82000,
      wholesaleMinQty: 20,
      wholesaleLabel: 'Sỉ ≥ 20 hộp: 82.000đ',
      mediaKey: 'ocopCaoDuocLieu',
      items: [
        'Chiết xuất 100% từ lá và thân cây vằng sẻ Quảng Trị bằng hệ thống nồi cô đặc chân không khép kín',
        'Thanh nhiệt, giải độc mát gan, hỗ trợ giấc ngủ sâu cho người lớn tuổi và đặc biệt lợi sữa, nhanh phục hồi cho phụ nữ sau sinh'
      ],
      story: 'Từ bao đời nay, bát nước chè vằng đắng đầu môi mà ngọt dịu nơi cuống họng đã là “thức uống quốc dân” giữ gìn sức khỏe của người Quảng Trị. Làng nghề nấu cao dược liệu Định Sơn (Cam Lộ) với gần 20 năm kinh nghiệm đã chuyển mình từ bếp củi thủ công sang hệ thống chiết xuất điện – cô đặc chân không hiện đại, giữ nguyên màu hổ phách óng ả và dược tính quý của lá vằng sẻ gò đồi, đạt chuẩn OCOP 4 Sao cấp tỉnh.'
    },
    {
      id: 'cao-ca-gai-leo',
      category: 'herbal',
      ocopStars: 4,
      isGiftSet: false,
      isVip: false,
      badge: '★★★★ OCOP 4 Sao • Định Sơn',
      producer: 'Làng nghề Cao dược liệu Định Sơn (Mai Thị Thủy / Lê Hồng Nhạn)',
      title: 'Cao\u00A0Cà\u00A0Gai\u00A0Leo Định\u00A0Sơn Cô\u00A0Đặc Chân\u00A0Không (Hũ 100g)',
      retailPrice: 165000,
      wholesalePrice: 148000,
      wholesaleMinQty: 20,
      wholesaleLabel: 'Sỉ ≥ 20 hũ: 148.000đ',
      mediaKey: 'ocopCaoDuocLieu',
      items: [
        'Cao sệt nguyên chất cô đặc từ cà gai leo thu hái đúng tuổi dược tính tại vùng gò đồi Cam Lộ',
        'Hỗ trợ bảo vệ gan, giải độc bia rượu, giảm men gan cao, dễ dàng pha cùng nước ấm uống hằng ngày'
      ],
      story: 'Mỗi hũ Cao cà gai leo Định Sơn 100g là thành quả chắt lọc từ hàng kilôgam cành lá và rễ cà gai leo tươi phơi sương nắng chuẩn sạch, đun chiết liên tục nhiều giờ trong nồi chân không áp suất thấp để không làm biến đổi hoạt chất quý. Sản phẩm đạt chuẩn OCOP 4 Sao và là món quà sức khỏe thiết thực được du khách tìm mua nhiều nhất khi ghé Cam Lộ.'
    },
    {
      id: 'tra-can-tay-tia-to-an-xuan',
      category: 'herbal',
      ocopStars: 4,
      isGiftSet: false,
      isVip: false,
      badge: '★★★★ OCOP 4 Sao • Nông nghiệp Tuần hoàn',
      producer: 'Công ty TNHH Dược liệu Hữu cơ An Xuân (Cam Lộ)',
      title: 'Bộ\u00A0Đôi Trà\u00A0Cần\u00A0Tây & Trà\u00A0Tía\u00A0Tô Hữu\u00A0Cơ An\u00A0Xuân (OCOP 4\u00A0Sao)',
      retailPrice: 115000,
      wholesalePrice: 98000,
      wholesaleMinQty: 20,
      wholesaleLabel: 'Sỉ ≥ 20 hộp: 98.000đ',
      mediaKey: 'ocopAnXuan5Sao',
      items: [
        'Sấy lạnh giữ trọn sắc xanh, hương thơm tự nhiên và vitamin từ vườn dược liệu hữu cơ tuần hoàn không hóa chất',
        'Thanh lọc cơ thể, hỗ trợ cân bằng huyết áp, giảm cholesterol, dưỡng da sáng mịn và thư giãn tinh thần'
      ],
      story: 'Không chỉ nổi danh với cà gai leo, những luống cần tây và tía tô tím trồng theo mô hình nông nghiệp hữu cơ tuần hoàn tại Cam Lộ của An Xuân còn chinh phục hội đồng OCOP 4 Sao và xuất khẩu quốc tế. Từng túi lọc trà mang hương thơm thanh khiết của thảo mộc tươi sấy lạnh, mở ra thói quen sống xanh lành mạnh cho người bận rộn.'
    },
    {
      id: 'dau-lac-ep-lanh',
      category: 'spice',
      ocopStars: 4,
      isGiftSet: false,
      isVip: false,
      badge: '★★★★ OCOP 4 Sao • Super Green Từ Phong',
      producer: 'Công ty TNHH MTV Từ Phong (Cụm CN Cam Thành, Cam Lộ)',
      title: 'Dầu\u00A0Lạc & Dầu\u00A0Mè Nguyên\u00A0Chất Super\u00A0Green (OCOP 4\u00A0Sao • 500ml)',
      retailPrice: 145000,
      wholesalePrice: 128000,
      wholesaleMinQty: 20,
      wholesaleLabel: 'Sỉ ≥ 20 chai: 128.000đ',
      mediaKey: 'ocopDauSuperGreen',
      items: [
        'Đạt chuẩn OCOP 4 Sao & Giải thưởng Sản phẩm Công nghiệp Nông thôn Tiêu biểu cấp Quốc gia',
        '100% ép vật lý từ hạt đậu phộng (lạc) và mè sẻ phơi nắng già Quảng Trị, giàu Vitamin E & Omega tốt cho tim mạch và trẻ nhỏ'
      ],
      story: 'Ai từng thưởng thức bữa cơm quê Quảng Trị đều nhớ mãi mùi thơm ngậy dậy lên từ chén dầu lạc khử hành tăm phi vàng. Tại Cụm công nghiệp Cam Thành (Cam Lộ), thương hiệu Super Green của Công ty Từ Phong đã nâng tầm nghề ép dầu truyền thống bằng dây chuyền lọc vật lý đa tầng vô trùng: giữ trọn sắc vàng hổ phách, hương thơm bùi nguyên bản và dưỡng chất tự nhiên cho cả trẻ ăn dặm lẫn người lớn tuổi, không một giọt phụ gia bảo quản.'
    },
    {
      id: 'cao-an-xoa',
      category: 'herbal',
      ocopStars: 4,
      isGiftSet: false,
      isVip: false,
      badge: '★★★★ Tinh hoa Định Sơn • An Xoa & Lạc Tiên',
      producer: 'Làng nghề Nấu cao Dược liệu Định Sơn (Cam Lộ)',
      title: 'Cao\u00A0An\u00A0Xoa & Lạc\u00A0Tiên Định\u00A0Sơn Dưỡng\u00A0Gan An\u00A0Thần (Hũ 100g)',
      retailPrice: 185000,
      wholesalePrice: 165000,
      wholesaleMinQty: 15,
      wholesaleLabel: 'Sỉ ≥ 15 hũ: 165.000đ',
      mediaKey: 'ocopCaoDuocLieu',
      items: [
        'Kết hợp dược liệu an xoa lành tính bảo vệ tế bào gan và thảo dược lạc tiên giúp an thần, ngủ sâu tự nhiên',
        'Hương thơm thảo mộc dịu nhẹ, vị thanh dễ uống cho người trung niên và cao tuổi mất ngủ lâu ngày'
      ],
      story: 'Hiểu nỗi trăn trở của người trung niên và cao tuổi thường trằn trọc mất ngủ do nóng gan, suy nhược, các nghệ nhân làng nghề Định Sơn đã chắt lọc dòng cao thảo mộc từ cây an xoa và đọt lạc tiên gò đồi. Một tách trà cao ấm áp mỗi tối giúp êm dịu thần kinh, đưa giấc ngủ về nhẹ nhàng và tươi tỉnh khi sớm mai thức dậy.'
    },
    {
      id: 'cao-dinh-lang',
      category: 'herbal',
      ocopStars: 3,
      isGiftSet: false,
      isVip: false,
      badge: '★★★ OCOP 3 Sao • Nhân sâm người Việt',
      producer: 'Làng nghề Nấu cao Dược liệu Định Sơn (Cam Lộ)',
      title: 'Cao\u00A0Đinh\u00A0Lăng Định\u00A0Sơn Bồi\u00A0Bổ Khí\u00A0Huyết (Hũ 100g)',
      retailPrice: 195000,
      wholesalePrice: 175000,
      wholesaleMinQty: 15,
      wholesaleLabel: 'Sỉ ≥ 15 hũ: 175.000đ',
      mediaKey: 'ocopCaoDuocLieu',
      items: [
        'Chiết xuất từ củ và lá đinh lăng nếp lá nhỏ lâu năm trồng trên đất đồi Cam Lộ giàu Saponin tự nhiên',
        'Hỗ trợ hoạt huyết dưỡng não, cải thiện trí nhớ, giảm đau mỏi tiền đình và phục hồi thể lực bền bỉ'
      ],
      story: 'Được Hải Thượng Lãn Ông và y học hiện đại ví như “nhân sâm của người Việt”, cây đinh lăng nếp trồng trên đất đồi bazan pha cát của Cam Lộ tích lũy nguồn Saponin và axit amin dồi dào. Qua bàn tay cô cao chuẩn mực của làng nghề Định Sơn, từng thìa cao đinh lăng trở thành món quà hiếu kính bồi bổ khí huyết, minh mẫn trí lực cho ông bà, cha mẹ.'
    },
    {
      id: 'tinh-bot-nghe-cua',
      category: 'herbal',
      ocopStars: 3,
      isGiftSet: false,
      isVip: false,
      badge: '★★★ OCOP 3 Sao • Nghệ Đỏ Đất Bazan',
      producer: 'Tổ hợp tác Nông sản & Tinh bột nghệ Vùng Cùa (Cam Lộ)',
      title: 'Tinh\u00A0Bột Nghệ\u00A0Đỏ Xứ\u00A0Cùa Nguyên\u00A0Chất Giàu\u00A0Curcumin (250g)',
      retailPrice: 160000,
      wholesalePrice: 140000,
      wholesaleMinQty: 15,
      wholesaleLabel: 'Sỉ ≥ 15 hũ: 140.000đ',
      mediaKey: 'ocopNgheTruongSon',
      items: [
        'Chế biến từ củ nghệ đỏ bản địa trồng trên đất đỏ bazan vùng Cùa, tách bỏ hoàn toàn dầu nóng và bã xơ',
        'Hàm lượng Curcumin tự nhiên cao, mịn tan không hăng đắng — êm dịu dạ dày, lành sẹo và dưỡng sáng da phụ nữ sau sinh'
      ],
      story: 'Củ nghệ trồng trên thung lũng đất đỏ bazan vùng Cùa tuy củ nhỏ chắc nhưng ruột đỏ cam rực rỡ, hàm lượng Curcumin tự nhiên cao gấp nhiều lần nghệ trồng đất bãi thông thường. Qua quy trình nghiền lọc ly tâm tách sạch tinh dầu gây nóng gan và sấy lạnh khép kín, Tinh bột nghệ xứ Cùa đạt chuẩn OCOP 3 Sao giữ được sắc vàng óng mịn màng, uống cùng mật ong rừng mỗi sáng giúp êm dạ dày và hồng hào khí sắc.'
    },
    {
      id: 'tinh-dau-la-tam-truong-son',
      category: 'herbal',
      ocopStars: 3,
      isGiftSet: false,
      isVip: false,
      badge: '★★★ OCOP 3 Sao • Dược liệu Trường Sơn',
      producer: 'Hợp tác xã Dược liệu Trường Sơn (Cam Lộ, Quảng Trị)',
      title: 'Tinh\u00A0Chất Lá\u00A0Tắm Thảo\u00A0Dược & Tinh\u00A0Dầu Tràm Trường\u00A0Sơn',
      retailPrice: 135000,
      wholesalePrice: 118000,
      wholesaleMinQty: 20,
      wholesaleLabel: 'Sỉ ≥ 20 chai: 118.000đ',
      mediaKey: 'ocopNgheTruongSon',
      items: [
        'Chưng cất từ lá tràm gió tự nhiên và bài thuốc lá tắm thảo mộc bản địa dưới chân dãy Trường Sơn',
        'Giữ ấm hô hấp, phòng cảm lạnh, làm dịu rôm sảy mẩn ngứa, an toàn tuyệt đối cho trẻ sơ sinh, mẹ và bé'
      ],
      story: 'Từ những cánh rừng tràm gió và vườn cây thuốc bản địa nơi cửa ngõ Trường Sơn, HTX Dược liệu Trường Sơn (Cam Lộ) đã chưng cất nên dòng Tinh dầu tràm nguyên chất và Tinh chất dược liệu lá tắm cho mẹ và bé đạt chuẩn OCOP 3 Sao. Mùi hương tràm gió thanh ấm quyện thảo mộc quê nhà như vòng tay dịu dàng của mẹ chở che giấc ngủ bình yên cho trẻ thơ.'
    },
    {
      id: 'gao-sach-cam-an',
      category: 'spice',
      ocopStars: 3,
      isGiftSet: false,
      isVip: false,
      badge: '★★★ OCOP 3 Sao • Cội nguồn Bún Sòng',
      producer: 'Hợp tác xã Nông nghiệp Cam An & Vùng lúa sạch Xứ Cùa',
      title: 'Gạo\u00A0Sạch Hữu\u00A0Cơ Cam\u00A0An — Hạt\u00A0Ngọc Sông\u00A0Hiếu (Túi 2kg)',
      retailPrice: 85000,
      wholesalePrice: 74000,
      wholesaleMinQty: 20,
      wholesaleLabel: 'Sỉ ≥ 20 túi: 74.000đ',
      mediaKey: 'g4GaoCua',
      items: [
        'Canh tác theo quy trình sạch an toàn sinh học ven phù sa sông Hiếu và lòng chảo đất đỏ vùng Cùa, đạt chuẩn OCOP 3 Sao',
        'Hạt gạo thon trắng trong, xát dối giữ cám vitamin B1, nấu cơm dẻo mềm ngọt hậu, để nguội vẫn thơm ngon'
      ],
      story: 'Được nuôi dưỡng bởi nguồn phù sa trong lành của dòng sông Hiếu và cánh đồng cổ Cam An — cái nôi của làng nghề Bún Sòng Cẩm Thạch 600 năm tuổi, Gạo sạch Cam An (OCOP 3 Sao) kết tinh vị ngọt thanh thuần khiết của đồng quê Quảng Trị. Từng bữa cơm chiều khói bếp thơm lừng ăn cùng Gà Cùa và muối mè rang khiến ai đi xa cũng nhớ về.'
    },
    {
      id: 'muoi-tieu-cua',
      category: 'spice',
      ocopStars: 3,
      isGiftSet: false,
      isVip: false,
      badge: 'Chuẩn vị Gà Cùa • Rang cối đá',
      producer: 'Tổ hợp tác Chế biến Gia vị Bản địa Vùng Cùa',
      title: 'Muối\u00A0Tiêu Cùa Rang\u00A0Cối\u00A0Đá Lá\u00A0Chanh Thủ\u00A0Công (Hũ 150g)',
      retailPrice: 55000,
      wholesalePrice: 46000,
      wholesaleMinQty: 30,
      wholesaleLabel: 'Sỉ ≥ 30 hũ: 46.000đ',
      mediaKey: 'ocopTieuCua',
      items: [
        'Muối hạt biển hầm chín giòn trộn cùng Hồ tiêu Cùa OCOP 4 sao giã dập và lá chanh vườn đồi sấy thơm',
        'Thức chấm “linh hồn” cho món Gà Cùa nướng, trứng luộc, hải sản và trái cây miền nhiệt đới'
      ],
      story: 'Người vùng Cùa có bí quyết hầm muối biển trong nồi đất cho bay hết vị chát đắng, chỉ còn vị mặn thanh giòn rụm, rồi đem trộn cùng hạt tiêu Cùa rang vừa chín tới giã dập trên cối đá để tinh dầu quyện thẳng vào từng tinh thể muối. Điểm thêm chút hương lá chanh sẻ vườn đồi, hũ muối tiêu nhỏ bé ấy làm bừng sáng cả bàn tiệc gia đình.'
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
    destinations: DESTINATIONS,
    itineraryStops: ITINERARY_STOPS,
    voucherSpots: VOUCHER_SPOTS,
    products: PRODUCTS
  };
})();
