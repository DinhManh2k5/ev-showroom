const img = (seed, w = 900, h = 600) => `https://picsum.photos/seed/${seed}/${w}/${h}`;

export const news = [
  {
    id: 1,
    slug: 'veltra-ra-mat-zenith',
    title: 'VELTRA chính thức ra mắt Zenith - Sedan flagship thế hệ mới',
    date: '2026-06-12',
    thumbnail: img('news-1'),
    excerpt:
      'VELTRA Zenith chính thức trình làng với tầm hoạt động 580km, công suất 408 mã lực và công nghệ sạc siêu nhanh 250kW.',
    content: [
      'VELTRA vừa chính thức giới thiệu Zenith - mẫu sedan flagship đại diện cho tinh hoa công nghệ và thiết kế của thương hiệu tại thị trường Việt Nam.',
      'Với khối pin NMC 108 kWh, Zenith đạt tầm hoạt động lên đến 580km trong một lần sạc đầy, đáp ứng tốt nhu cầu di chuyển liên tỉnh.',
      'Công nghệ sạc nhanh 250kW cho phép Zenith nạp từ 10% lên 80% chỉ trong 18 phút, giúp khách hàng tiết kiệm đáng kể thời gian chờ sạc.',
      'Phiên bản Signature giới hạn còn được trang bị ghế massage toàn thân, nội thất da Nappa và hệ thống âm thanh Dolby Atmos 20 loa.',
    ],
  },
  {
    id: 2,
    slug: 'cong-nghe-pin-lfp-uu-diem',
    title: 'Công nghệ pin LFP trên xe điện VELTRA: An toàn và bền vững hơn',
    date: '2026-05-28',
    thumbnail: img('news-2'),
    excerpt: 'Tìm hiểu vì sao VELTRA lựa chọn pin LFP cho nhiều mẫu xe phổ thông, mang lại độ an toàn cao và tuổi thọ vượt trội.',
    content: [
      'Pin LFP (Lithium Iron Phosphate) đang trở thành xu hướng phổ biến trên các mẫu xe điện phổ thông nhờ độ ổn định nhiệt cao.',
      'So với pin NMC truyền thống, pin LFP có khả năng chịu nhiệt tốt hơn, giảm thiểu rủi ro cháy nổ trong điều kiện vận hành khắc nghiệt.',
      'Tuổi thọ pin LFP cũng vượt trội với khả năng chịu được hơn 3000 chu kỳ sạc trước khi suy giảm dung lượng đáng kể.',
      'VELTRA áp dụng công nghệ này trên các mẫu Aero, Nova, Pico, Horizon và Flux nhằm tối ưu chi phí sở hữu cho khách hàng.',
    ],
  },
  {
    id: 3,
    slug: 'huong-dan-sac-xe-dien-tai-nha',
    title: 'Hướng dẫn lắp đặt trạm sạc xe điện tại nhà cho khách hàng VELTRA',
    date: '2026-05-15',
    thumbnail: img('news-3'),
    excerpt: 'Quy trình lắp đặt trạm sạc tại nhà đơn giản, an toàn cùng đội ngũ kỹ thuật VELTRA hỗ trợ tận nơi.',
    content: [
      'VELTRA cung cấp dịch vụ khảo sát và lắp đặt trạm sạc tại nhà miễn phí cho khách hàng mua xe trong chương trình ưu đãi.',
      'Đội ngũ kỹ thuật sẽ khảo sát hệ thống điện, vị trí đỗ xe để đề xuất phương án lắp đặt phù hợp và an toàn nhất.',
      'Trạm sạc AC tiêu chuẩn 7.4kW giúp sạc đầy pin trong khoảng 6-8 giờ, phù hợp sạc qua đêm tại nhà.',
      'Toàn bộ quy trình lắp đặt được hoàn thành trong 1 ngày làm việc với đầy đủ giấy tờ bảo hành.',
    ],
  },
  {
    id: 4,
    slug: 'veltra-mo-rong-tram-sac-toan-quoc',
    title: 'VELTRA mở rộng hệ thống trạm sạc nhanh trên toàn quốc',
    date: '2026-04-30',
    thumbnail: img('news-4'),
    excerpt: 'Hệ thống trạm sạc nhanh VELTRA Charge tiếp tục mở rộng, phủ sóng các tuyến quốc lộ và trung tâm thành phố lớn.',
    content: [
      'Tính đến quý 2 năm 2026, VELTRA đã đưa vào hoạt động hơn 200 trạm sạc nhanh tại các thành phố lớn và tuyến đường cao tốc trọng điểm.',
      'Mỗi trạm sạc được trang bị từ 4-8 cổng sạc công suất từ 120kW đến 250kW, đáp ứng đồng thời nhiều phương tiện.',
      'Khách hàng sở hữu xe VELTRA được tích hợp sẵn ứng dụng tìm trạm sạc và thanh toán nhanh chóng qua app.',
      'Kế hoạch đến cuối năm 2026, VELTRA dự kiến nâng tổng số trạm sạc lên 350 điểm trên cả nước.',
    ],
  },
  {
    id: 5,
    slug: 'danh-gia-van-hanh-veltra-summit',
    title: 'Đánh giá vận hành thực tế VELTRA Summit sau 5000km',
    date: '2026-04-10',
    thumbnail: img('news-5'),
    excerpt: 'Những trải nghiệm thực tế từ khách hàng sau hành trình 5000km cùng VELTRA Summit trên nhiều địa hình khác nhau.',
    content: [
      'Sau hơn 5000km vận hành thực tế, VELTRA Summit cho thấy khả năng tiêu hao năng lượng ổn định ở mức 18kWh/100km.',
      'Hệ thống treo khí nén được đánh giá cao về độ êm ái khi di chuyển qua các cung đường đèo dốc, sỏi đá.',
      'Khả năng cách âm tốt giúp khoang lái luôn yên tĩnh ngay cả khi vận hành ở tốc độ cao trên cao tốc.',
      'Đại diện VELTRA cho biết sẽ tiếp tục thu thập phản hồi để cải tiến phần mềm điều khiển trong các bản cập nhật tiếp theo.',
    ],
  },
  {
    id: 6,
    slug: 'chinh-sach-bao-hanh-pin-10-nam',
    title: 'VELTRA công bố chính sách bảo hành pin 10 năm cho toàn bộ sản phẩm',
    date: '2026-03-22',
    thumbnail: img('news-6'),
    excerpt: 'Chính sách bảo hành pin dài hạn thể hiện cam kết của VELTRA về chất lượng và độ bền sản phẩm.',
    content: [
      'VELTRA chính thức áp dụng chính sách bảo hành pin lên đến 10 năm hoặc 200.000km cho các mẫu xe trong danh mục sản phẩm.',
      'Chính sách này áp dụng cho cả pin LFP và NMC, đảm bảo dung lượng pin không suy giảm quá 30% trong thời gian bảo hành.',
      'Khách hàng có thể kiểm tra tình trạng pin định kỳ tại các trung tâm dịch vụ chính hãng trên toàn quốc.',
      'Đây được xem là một trong những chính sách bảo hành pin dài hạn nhất trên thị trường xe điện Việt Nam hiện nay.',
    ],
  },
];

export const getNewsBySlug = (slug) => news.find((item) => item.slug === slug);
export const getLatestNews = (count = 3) => news.slice(0, count);
