import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { CheckCircle2 } from 'lucide-react';
import Modal from '../common/Modal';
import { cars } from '../../data/cars';

const initialForm = { name: '', phone: '', carSlug: '', city: '', note: '' };

const TestDriveModal = ({ isOpen, onClose, presetCar }) => {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setForm({ ...initialForm, carSlug: presetCar?.slug || '' });
      setSubmitted(false);
      setErrors({});
    }
  }, [isOpen, presetCar]);

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Vui lòng nhập họ tên';
    if (!form.phone.trim()) next.phone = 'Vui lòng nhập số điện thoại';
    else if (!/^0\d{9}$/.test(form.phone.trim())) next.phone = 'Số điện thoại không hợp lệ';
    if (!form.carSlug) next.carSlug = 'Vui lòng chọn mẫu xe';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
    toast.success('Đăng ký lái thử thành công!');
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Đăng ký lái thử">
      {submitted ? (
        <div className="text-center py-6">
          <CheckCircle2 size={52} className="mx-auto text-electric-500 mb-4" />
          <p className="font-display font-semibold text-lg mb-1">Cảm ơn Quý khách!</p>
          <p className="body-muted text-sm">Chúng tôi sẽ liên hệ trong thời gian sớm nhất để xác nhận lịch lái thử.</p>
          <button onClick={onClose} className="btn-primary mt-6">
            Đóng
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div>
            <label className="text-sm font-medium mb-1.5 block">Họ và tên</label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Nguyễn Văn A"
              className="w-full rounded-xl border border-ink/15 dark:border-white/15 bg-transparent px-4 py-2.5 text-sm focus:border-electric-500 outline-none transition-colors"
            />
            {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
          </div>

          <div>
            <label className="text-sm font-medium mb-1.5 block">Số điện thoại</label>
            <input
              type="tel"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="09xxxxxxxx"
              className="w-full rounded-xl border border-ink/15 dark:border-white/15 bg-transparent px-4 py-2.5 text-sm focus:border-electric-500 outline-none transition-colors"
            />
            {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
          </div>

          <div>
            <label className="text-sm font-medium mb-1.5 block">Mẫu xe muốn lái thử</label>
            <select
              value={form.carSlug}
              onChange={(e) => setForm({ ...form, carSlug: e.target.value })}
              className="w-full rounded-xl border border-ink/15 dark:border-white/15 bg-transparent px-4 py-2.5 text-sm focus:border-electric-500 outline-none transition-colors"
            >
              <option value="">-- Chọn mẫu xe --</option>
              {cars.map((car) => (
                <option key={car.id} value={car.slug}>
                  {car.name}
                </option>
              ))}
            </select>
            {errors.carSlug && <p className="text-xs text-red-500 mt-1">{errors.carSlug}</p>}
          </div>

          <div>
            <label className="text-sm font-medium mb-1.5 block">Khu vực (không bắt buộc)</label>
            <input
              type="text"
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
              placeholder="VD: Đà Nẵng"
              className="w-full rounded-xl border border-ink/15 dark:border-white/15 bg-transparent px-4 py-2.5 text-sm focus:border-electric-500 outline-none transition-colors"
            />
          </div>

          <button type="submit" className="btn-primary w-full mt-2">
            Xác nhận đăng ký
          </button>
          <p className="text-xs body-muted text-center">
            Bằng việc đăng ký, bạn đồng ý để VELTRA liên hệ tư vấn qua số điện thoại đã cung cấp.
          </p>
        </form>
      )}
    </Modal>
  );
};

export default TestDriveModal;
