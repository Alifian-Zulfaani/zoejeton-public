import { useScrollThreshold } from '../hooks/useScrollThreshold';
import Icon from './ui/Icon';

export default function ScrollToTop() {
  const isVisible = useScrollThreshold(400);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <div
      className={`fixed bottom-8 right-8 z-50 transition-all duration-300 ${
        isVisible
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-10 pointer-events-none'
      }`}
    >
      <button
        type="button"
        onClick={scrollToTop}
        className="w-14 h-14 rounded flex items-center justify-center brutalist-btn bg-secondary text-white hover:bg-secondary-fixed-dim"
        aria-label="Kembali ke atas"
      >
        <Icon name="arrow_upward" className="w-6 h-6" strokeWidth={2.8} />
      </button>
    </div>
  );
}
