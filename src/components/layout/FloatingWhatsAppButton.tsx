import { MessageCircle } from 'lucide-react';
import { useToast } from '@/lib/toastContext';
import { openGeneralWhatsApp } from '@/lib/whatsapp';
import { cn } from '@/lib/utils';

export interface FloatingWhatsAppButtonProps {
  className?: string;
}

/**
 * Floating WhatsApp action button shown across storefront pages for general inquiries.
 */
export function FloatingWhatsAppButton({
  className,
}: FloatingWhatsAppButtonProps) {
  const { showToast } = useToast();

  const handleClick = () => {
    const result = openGeneralWhatsApp();
    if (result.demoMode) {
      showToast({
        title: 'Demo Mode Active',
        description:
          'WhatsApp inquiries are disabled on this non-commercial demo.',
        variant: 'info',
      });
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Chat with MaazHub on WhatsApp"
      className={cn(
        'fixed right-4 bottom-23 z-30 inline-flex min-h-11 items-center gap-2 rounded-pill bg-lime px-3.5 py-2.5 text-xs font-semibold text-on-lime shadow-xl transition-all duration-200 hover:-translate-y-0.5 hover:bg-lime-hover active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:right-6 lg:bottom-6',
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="animate-status-beacon pointer-events-none absolute inset-0 rounded-pill border-2 border-lime"
      />
      <MessageCircle className="size-4" aria-hidden="true" />
      <span className="hidden sm:inline">Chat on WhatsApp</span>
    </button>
  );
}
