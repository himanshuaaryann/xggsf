import { useState, useMemo } from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';
import { useInView } from '../hooks/useInView';
import { ArrowRight } from 'lucide-react';

ChartJS.register(ArcElement, Tooltip, Legend);

function formatCurrency(num: number): string {
  if (num >= 10000000) {
    return `₹${(num / 10000000).toFixed(2)} Cr`;
  }
  if (num >= 100000) {
    return `₹${(num / 100000).toFixed(2)} L`;
  }
  return `₹${num.toLocaleString('en-IN')}`;
}

function formatNumber(num: number): string {
  return num.toLocaleString('en-IN');
}

export default function EMICalculator() {
  const { ref, isInView } = useInView<HTMLDivElement>();
  const [homePrice, setHomePrice] = useState(75); // in lakhs
  const [downPaymentPercent, setDownPaymentPercent] = useState(20);
  const [interestRate, setInterestRate] = useState(8.5);
  const [tenure, setTenure] = useState(20);

  const calculations = useMemo(() => {
    const price = homePrice * 100000;
    const downPayment = (price * downPaymentPercent) / 100;
    const loanAmount = price - downPayment;
    const monthlyRate = interestRate / 12 / 100;
    const months = tenure * 12;

    const emi =
      (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, months)) /
      (Math.pow(1 + monthlyRate, months) - 1);

    const totalPayable = emi * months;
    const totalInterest = totalPayable - loanAmount;

    return {
      loanAmount,
      emi,
      totalInterest,
      totalPayable,
    };
  }, [homePrice, downPaymentPercent, interestRate, tenure]);

  const chartData = {
    labels: ['Principal', 'Interest'],
    datasets: [
      {
        data: [calculations.loanAmount, calculations.totalInterest],
        backgroundColor: ['#6B2D8B', '#E8622A'],
        borderColor: ['#6B2D8B', '#E8622A'],
        borderWidth: 0,
        hoverOffset: 8,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '65%',
    plugins: {
      legend: {
        position: 'bottom' as const,
        labels: {
          color: '#fff',
          font: { size: 13, family: 'Inter' },
          padding: 20,
          usePointStyle: true,
        },
      },
      tooltip: {
        backgroundColor: 'rgba(0,0,0,0.8)',
        titleFont: { size: 14, family: 'Inter' },
        bodyFont: { size: 13, family: 'Inter' },
        callbacks: {
          label: (context: any) => {
            const val = context.raw;
            return ` ${context.label}: ${formatCurrency(val)}`;
          },
        },
      },
    },
  };

  return (
    <section id="emi" className="py-20 sm:py-28" style={{ backgroundColor: '#1A1A2E' }}>
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-14 transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-4" style={{ backgroundColor: 'rgba(201,168,76,0.15)', color: '#C9A84C' }}>
            Financial Planning
          </span>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Plan Your Home Loan
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Use our EMI calculator to estimate your monthly payments and plan your dream home purchase
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Left - Sliders */}
          <div className={`space-y-8 transition-all duration-1000 ${isInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`}>
            {/* Home Price */}
            <div>
              <div className="flex justify-between items-center mb-3">
                <label className="text-sm font-medium text-gray-300">Home Price</label>
                <span className="text-lg font-bold" style={{ color: '#C9A84C' }}>
                  {formatCurrency(homePrice * 100000)}
                </span>
              </div>
              <input
                type="range"
                min="10"
                max="1000"
                step="5"
                value={homePrice}
                onChange={(e) => setHomePrice(Number(e.target.value))}
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>₹10L</span>
                <span>₹10Cr</span>
              </div>
            </div>

            {/* Down Payment */}
            <div>
              <div className="flex justify-between items-center mb-3">
                <label className="text-sm font-medium text-gray-300">Down Payment</label>
                <span className="text-lg font-bold" style={{ color: '#C9A84C' }}>
                  {downPaymentPercent}%
                </span>
              </div>
              <input
                type="range"
                min="5"
                max="50"
                step="1"
                value={downPaymentPercent}
                onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>5%</span>
                <span>50%</span>
              </div>
            </div>

            {/* Interest Rate */}
            <div>
              <div className="flex justify-between items-center mb-3">
                <label className="text-sm font-medium text-gray-300">Interest Rate</label>
                <span className="text-lg font-bold" style={{ color: '#C9A84C' }}>
                  {interestRate}%
                </span>
              </div>
              <input
                type="range"
                min="6"
                max="15"
                step="0.1"
                value={interestRate}
                onChange={(e) => setInterestRate(Number(e.target.value))}
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>6%</span>
                <span>15%</span>
              </div>
            </div>

            {/* Tenure */}
            <div>
              <div className="flex justify-between items-center mb-3">
                <label className="text-sm font-medium text-gray-300">Loan Tenure</label>
                <span className="text-lg font-bold" style={{ color: '#C9A84C' }}>
                  {tenure} Years
                </span>
              </div>
              <input
                type="range"
                min="5"
                max="30"
                step="1"
                value={tenure}
                onChange={(e) => setTenure(Number(e.target.value))}
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>5 Years</span>
                <span>30 Years</span>
              </div>
            </div>
          </div>

          {/* Right - Result Card */}
          <div className={`transition-all duration-1000 delay-200 ${isInView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`}>
            <div className="glass rounded-2xl p-8 h-full flex flex-col">
              {/* Chart */}
              <div className="h-56 mb-8 flex justify-center">
                <Doughnut data={chartData} options={chartOptions} />
              </div>

              {/* Results */}
              <div className="space-y-4 flex-1">
                <div className="flex justify-between items-center py-3 border-b border-white/10">
                  <span className="text-gray-400 text-sm">Loan Amount</span>
                  <span className="text-white font-semibold">{formatCurrency(calculations.loanAmount)}</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-white/10">
                  <span className="text-gray-400 text-sm">Monthly EMI</span>
                  <span className="text-2xl font-bold" style={{ color: '#C9A84C' }}>
                    ₹{formatNumber(Math.round(calculations.emi))}
                  </span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-white/10">
                  <span className="text-gray-400 text-sm">Total Interest</span>
                  <span className="text-white font-semibold">{formatCurrency(calculations.totalInterest)}</span>
                </div>
                <div className="flex justify-between items-center py-3">
                  <span className="text-gray-400 text-sm">Total Amount Payable</span>
                  <span className="text-white font-semibold">{formatCurrency(calculations.totalPayable)}</span>
                </div>
              </div>

              <a
                href="#contact"
                className="mt-8 w-full py-3.5 rounded-lg font-semibold text-center flex items-center justify-center gap-2 transition-all duration-300 hover:scale-[1.02] border-2"
                style={{ borderColor: '#C9A84C', color: '#C9A84C' }}
              >
                Talk to Our Home Loan Expert
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
