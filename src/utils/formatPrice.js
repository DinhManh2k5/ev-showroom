export const formatPrice = (value) => {
  if (value === null || value === undefined) return 'Liên hệ';
  return new Intl.NumberFormat('vi-VN').format(value) + ' ₫';
};

export const formatShortPrice = (value) => {
  if (value === null || value === undefined) return 'Liên hệ';
  const millions = value / 1000000;
  if (millions >= 1000) {
    return `${(millions / 1000).toFixed(2)} tỷ`;
  }
  return `${millions.toFixed(0)} triệu`;
};

export const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' });
};

// Tính toán trả góp đơn giản: trả trước theo %, lãi suất năm cố định, chia đều theo số tháng
export const calculateInstallment = (price, downPaymentPercent = 30, months = 36, annualInterestRate = 7.5) => {
  const downPayment = price * (downPaymentPercent / 100);
  const loanAmount = price - downPayment;
  const monthlyRate = annualInterestRate / 100 / 12;
  const monthlyPayment =
    (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
  return {
    downPayment: Math.round(downPayment),
    loanAmount: Math.round(loanAmount),
    monthlyPayment: Math.round(monthlyPayment),
  };
};
