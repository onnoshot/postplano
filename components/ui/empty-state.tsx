import { RippleButton } from "./ripple-button";

interface EmptyStateProps {
  type?: "accounts" | "data" | "default";
  title: string;
  description: string;
  actionText?: string;
  onAction?: () => void;
}

export function EmptyState({ type = "default", title, description, actionText, onAction }: EmptyStateProps) {
  // Inline SVG Illustrations based on type
  const renderIllustration = () => {
    switch (type) {
      case "accounts":
        return (
          <svg aria-hidden="true" width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="mb-6 opacity-80">
            <rect x="20" y="30" width="80" height="60" rx="8" fill="var(--muted)" />
            <path d="M40 50h40M40 65h20" stroke="var(--muted-foreground)" strokeWidth="4" strokeLinecap="round" />
            <circle cx="90" cy="90" r="20" fill="var(--primary)" fillOpacity="0.2" />
            <path d="M84 90h12M90 84v12" stroke="var(--primary)" strokeWidth="3" strokeLinecap="round" />
          </svg>
        );
      case "data":
        return (
          <svg aria-hidden="true" width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="mb-6 opacity-80">
            <path d="M20 100V20M20 100h80" stroke="var(--muted-foreground)" strokeWidth="4" strokeLinecap="round" />
            <path d="M35 80l20-30 20 15 25-35" stroke="var(--primary)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="100" cy="30" r="15" fill="var(--secondary)" fillOpacity="0.2" />
            <path d="M96 30l3-3m0 0l-3-3m3 3h-8" stroke="var(--secondary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        );
      default:
        return (
          <svg aria-hidden="true" width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="mb-6 opacity-80">
            <rect x="30" y="30" width="60" height="60" rx="12" fill="var(--muted)" />
            <path d="M50 50l10 10 20-20" stroke="var(--muted-foreground)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        );
    }
  };

  return (
    <div className="flex flex-col items-center justify-center p-12 text-center bg-white rounded-xl border border-dashed border-border shadow-sm max-w-xl mx-auto w-full">
      {renderIllustration()}
      
      <h3 className="text-xl font-bold text-foreground mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground max-w-sm mb-8">{description}</p>
      
      {actionText && onAction && (
        <RippleButton 
          onClick={onAction}
          className="bg-primary hover:bg-primary/90 text-primary-foreground font-medium px-6 py-2.5 rounded-lg transition-colors"
        >
          {actionText}
        </RippleButton>
      )}
    </div>
  );
}
