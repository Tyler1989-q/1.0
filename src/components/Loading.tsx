export default function Loading() {
  return (
    <div className="fixed inset-0 z-[100] bg-dark-surface flex flex-col items-center justify-center">
      <div className="relative w-16 h-16">
        <div className="absolute inset-0 rounded-full border-4 border-brand-gold/20" />
        <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-brand-gold animate-spin" />
      </div>
      <p className="font-teko text-xl text-brand-gold mt-4 uppercase tracking-wider animate-pulse">
        Loading...
      </p>
    </div>
  )
}
