const img = (seed, w = 1200, h = 500) => `https://picsum.photos/seed/${seed}/${w}/${h}`;

export const promotions = [
  {
    id: 1,
    slug: 'uu-dai-thang-6',
    title: 'Ưu đãi tháng 6: Giảm đến 100 triệu đồng',
    banner: img('promo-1'),
    summary: 'Giảm giá trực tiếp lên đến 100 triệu đồng cho khách hàng đặt cọc các mẫu xe SUV trong tháng 6.',
    content:
      'Áp dụng cho tất cả khách hàng đặt cọc thành công các mẫu VELTRA Summit và VELTRA Atlas trong thời gian khuyến mãi. Mức giảm giá được áp dụng trực tiếp trên giá niêm yết, không áp dụng đồng thời với các chương trình khuyến mãi khác.',
    startDate: '2026-06-01',
    endDate: '2026-06-30',
    applicableCars: ['veltra-summit', 'veltra-atlas'],
  },
  {
    id: 2,
    slug: 'tang-goi-sac-mien-phi',
    title: 'Tặng gói sạc miễn phí 1 năm',
    banner: img('promo-2'),
    summary: 'Miễn phí 100% chi phí sạc tại hệ thống trạm sạc VELTRA Charge trong vòng 12 tháng đầu sử dụng xe.',
    content:
      'Khách hàng mua xe VELTRA trong thời gian khuyến mãi sẽ được tặng gói sạc miễn phí trị giá lên đến 12 triệu đồng, áp dụng tại toàn bộ hệ thống trạm sạc nhanh VELTRA Charge trên cả nước.',
    startDate: '2026-05-15',
    endDate: '2026-07-15',
    applicableCars: ['veltra-aero', 'veltra-nova', 'veltra-cruz', 'veltra-flux'],
  },
  {
    id: 3,
    slug: 'tra-gop-lai-suat-0',
    title: 'Trả góp lãi suất 0% trong 12 tháng đầu',
    banner: img('promo-3'),
    summary: 'Hỗ trợ vay trả góp với lãi suất 0% trong 12 tháng đầu cùng các ngân hàng đối tác của VELTRA.',
    content:
      'Chương trình áp dụng cho khách hàng vay trả góp tối thiểu 50% giá trị xe qua các ngân hàng đối tác. Thời gian vay tối đa 7 năm, hỗ trợ thủ tục giải ngân nhanh trong 48 giờ.',
    startDate: '2026-04-01',
    endDate: '2026-08-31',
    applicableCars: [],
  },
  {
    id: 4,
    slug: 'doi-xe-cu-len-doi-moi',
    title: 'Đổi xe cũ - Lên đời xe điện VELTRA',
    banner: img('promo-4'),
    summary: 'Hỗ trợ thu mua xe cũ với giá tốt và trợ giá thêm khi đổi sang xe điện VELTRA.',
    content:
      'VELTRA hợp tác cùng các đơn vị thu mua xe cũ uy tín, hỗ trợ định giá xe cũ minh bạch và trợ giá thêm tối đa 30 triệu đồng khi khách hàng đổi sang bất kỳ mẫu xe điện VELTRA nào.',
    startDate: '2026-03-01',
    endDate: '2026-12-31',
    applicableCars: [],
  },
];

export const getPromotionBySlug = (slug) => promotions.find((item) => item.slug === slug);
