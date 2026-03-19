export default function AuthLayout({ children }) {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative">
      {/* Decorative orbs */}
      <div className="orb w-96 h-96 bg-accent/20 top-[-100px] left-[-100px]" />
      <div className="orb w-80 h-80 bg-accent-hot/15 bottom-[-80px] right-[-80px]" />

      {/* Logo / Brand */}
      <div className="absolute top-6 left-6 flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center shadow-glow">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M8 2L14 5.5V10.5L8 14L2 10.5V5.5L8 2Z" fill="white" fillOpacity="0.9"/>
            <path d="M8 6L10.5 7.5V10.5L8 12L5.5 10.5V7.5L8 6Z" fill="white"/>
          </svg>
        </div>
        <span className="font-display font-bold text-light text-sm tracking-tight">AuthFlow</span>
      </div>

      {/* Card */}
      <div className="w-full max-w-md relative z-10">
        {children}
      </div>
    </div>
  );
}
