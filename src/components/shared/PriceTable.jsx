import { Link } from 'react-router-dom';
import { formatPrice } from '../../utils/formatPrice';
import { calculateInstallment } from '../../utils/formatPrice';

const PriceTable = ({ cars }) => (
  <div className="overflow-x-auto">
    <table className="w-full min-w-[820px] text-sm">
      <thead>
        <tr className="text-left border-b border-ink/10 dark:border-white/10">
          <th className="py-4 pr-4 font-display font-semibold">Mẫu xe</th>
          <th className="py-4 pr-4 font-display font-semibold">Giá niêm yết</th>
          <th className="py-4 pr-4 font-display font-semibold">Giá ưu đãi</th>
          <th className="py-4 pr-4 font-display font-semibold">Trả góp từ</th>
          <th className="py-4 pr-4 font-display font-semibold">Trả thẳng</th>
          <th className="py-4 font-display font-semibold"></th>
        </tr>
      </thead>
      <tbody className="divide-y divide-ink/8 dark:divide-white/8">
        {cars.map((car) => {
          const { monthlyPayment } = calculateInstallment(car.oldPrice || car.price);
          return (
            <tr key={car.id} className="hover:bg-ink/[0.02] dark:hover:bg-white/[0.03] transition-colors">
              <td className="py-4 pr-4">
                <div className="flex items-center gap-3">
                  <img src={car.thumbnail} alt={car.name} className="w-16 h-12 object-cover rounded-lg" />
                  <div>
                    <p className="font-medium">{car.name}</p>
                    <p className="text-xs body-muted uppercase">{car.category}</p>
                  </div>
                </div>
              </td>
              <td className="py-4 pr-4 readout body-muted line-through">
                {car.oldPrice ? formatPrice(car.oldPrice) : '—'}
              </td>
              <td className="py-4 pr-4 readout font-semibold text-electric-500">{formatPrice(car.price)}</td>
              <td className="py-4 pr-4 readout">{formatPrice(monthlyPayment)}<span className="body-muted">/tháng</span></td>
              <td className="py-4 pr-4 readout">{formatPrice(car.price)}</td>
              <td className="py-4 text-right">
                <Link to={`/xe-dien/${car.slug}`} className="btn-ghost text-sm whitespace-nowrap">
                  Xem chi tiết
                </Link>
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  </div>
);

export default PriceTable;
