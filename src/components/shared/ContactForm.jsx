import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Send } from 'lucide-react';

const initialForm = { name: '', phone: '', email: '', message: '' };

const ContactForm = () => {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Vui lòng nhập họ tên';
    if (!form.phone.trim()) next.phone = 'Vui lòng nhập số điện thoại';
    else if (!/^0\d{9}$/.test(form.phone.trim())) next.phone = 'Số điện thoại không hợp lệ';
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Email không hợp lệ';
    if (!form.message.trim()) next.message = 'Vui lòng nhập nội dung cần hỗ trợ';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
    setForm(initialForm);
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="card-surface p-8 text-center"
      >
        <CheckCircle2 size={48} className="mx-auto text-electric-500 mb-4" />
        <h3 className="font-display font-semibold text-lg mb-2">Cảm ơn Quý khách.</h3>
        <p className="body-muted text-sm mb-6">Chúng tôi sẽ liên hệ trong thời gian sớm nhất.</p>
        <button onClick={() => setSubmitted(false)} className="btn-outline">
          Gửi yêu cầu khác
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="card-surface p-6 sm:p-8 space-y-5">
      <div className="grid sm:grid-cols-2 gap-5">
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
      </div>

      <div>
        <label className="text-sm font-medium mb-1.5 block">Email (không bắt buộc)</label>
        <input
          type="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          placeholder="email@example.com"
          className="w-full rounded-xl border border-ink/15 dark:border-white/15 bg-transparent px-4 py-2.5 text-sm focus:border-electric-500 outline-none transition-colors"
        />
        {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
      </div>

      <div>
        <label className="text-sm font-medium mb-1.5 block">Nội dung</label>
        <textarea
          rows={4}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Quý khách cần hỗ trợ vấn đề gì?"
          className="w-full rounded-xl border border-ink/15 dark:border-white/15 bg-transparent px-4 py-2.5 text-sm focus:border-electric-500 outline-none transition-colors resize-none"
        />
        {errors.message && <p className="text-xs text-red-500 mt-1">{errors.message}</p>}
      </div>

      <button type="submit" className="btn-primary w-full">
        Gửi yêu cầu <Send size={15} />
      </button>
    </form>
  );
};

export default ContactForm;
